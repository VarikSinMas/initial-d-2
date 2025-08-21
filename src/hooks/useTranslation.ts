"use client";

import { useState, useEffect } from 'react';

// Imports estáticos de las traducciones
import esTranslations from '@/locales/es.json';
import enTranslations from '@/locales/en.json';
import jaTranslations from '@/locales/ja.json';

// Tipos para los idiomas soportados
export type Language = 'es' | 'en' | 'ja';

// Tipo para las traducciones
type TranslationKey = string;

// Cache para las traducciones cargadas con imports estáticos
const translationCache: Record<Language, any> = {
  es: esTranslations,
  en: enTranslations,
  ja: jaTranslations
};

// Hook principal de traducción
export function useTranslation() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('es');
  const [translations, setTranslations] = useState<any>(translationCache.es);
  const [isLoading, setIsLoading] = useState(true);

  // Función para cargar traducciones
  const loadTranslations = (lang: Language) => {
    const newTranslations = translationCache[lang];
    if (newTranslations) {
      console.log('Cargando traducciones para', lang, '- nav.home:', newTranslations.nav?.home);
      setTranslations({...newTranslations}); // Crear nuevo objeto para forzar re-render
    } else {
      // Fallback a español
      setTranslations({...translationCache.es});
    }
    setIsLoading(false);
  };

  // Función para cambiar idioma
  const changeLanguage = (lang: Language) => {
    console.log('useTranslation: Cambiando idioma a', lang);
    setCurrentLanguage(lang);
    localStorage.setItem('preferred-language', lang);
    loadTranslations(lang);
    
    // Actualizar el atributo lang del HTML
    document.documentElement.lang = lang;
  };

  // Función para obtener traducción por clave
  const t = (key: TranslationKey, fallback?: string): string => {
    const keys = key.split('.');
    let value = translations;
    
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }
    
    if (typeof value === 'string') {
      // Solo log para claves específicas para no saturar
      if (key === 'nav.home') {
        console.log(`t("${key}") = "${value}" (idioma: ${currentLanguage})`);
      }
      return value;
    }
    
    // Si no encuentra la traducción, devuelve el fallback o la clave
    console.log(`Traducción no encontrada: "${key}" (idioma: ${currentLanguage})`);
    return fallback || key;
  };

  // Función para obtener objeto completo de traducciones
  const getTranslations = (key: TranslationKey) => {
    const keys = key.split('.');
    let value = translations;
    
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }
    
    return value || {};
  };

  // Inicialización del hook
  useEffect(() => {
    // Cargar idioma preferido del localStorage
    const savedLang = localStorage.getItem('preferred-language') as Language;
    const preferredLang = savedLang || 'es';
    
    setCurrentLanguage(preferredLang);
    loadTranslations(preferredLang);
  }, []);

  // Información sobre idiomas disponibles
  const languages = {
    es: { name: 'Español', flag: '🇪🇸', code: 'es' },
    en: { name: 'English', flag: '🇺🇸', code: 'en' },
    ja: { name: '日本語', flag: '🇯🇵', code: 'ja' }
  } as const;

  return {
    currentLanguage,
    changeLanguage,
    t,
    getTranslations,
    languages,
    isLoading
  };
}

// Hook específico para metadatos SEO
export function useTranslationMeta() {
  const { t, currentLanguage } = useTranslation();
  
  const getPageMeta = (pageKey: string, defaultTitle?: string, defaultDesc?: string) => {
    return {
      title: t(`meta.${pageKey}.title`, defaultTitle),
      description: t(`meta.${pageKey}.description`, defaultDesc),
      lang: currentLanguage
    };
  };

  return { getPageMeta, currentLanguage };
}
