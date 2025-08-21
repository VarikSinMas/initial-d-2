"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Imports estáticos de las traducciones
import esTranslations from '@/locales/es.json';
import enTranslations from '@/locales/en.json';
import jaTranslations from '@/locales/ja.json';

// Imports de datos dinámicos
import esTeamsData from '@/locales/teams-es.json';
import enTeamsData from '@/locales/teams-en.json';
import jaTeamsData from '@/locales/teams-ja.json';

// Imports de contenido descriptivo
import esContentData from '@/locales/content-es.json';
import enContentData from '@/locales/content-en.json';
import jaContentData from '@/locales/content-ja.json';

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



// Cache para datos dinámicos
const dynamicDataCache: Record<Language, any> = {
  es: esTeamsData,
  en: enTeamsData,
  ja: jaTeamsData
};

// Cache para contenido descriptivo
const contentCache: Record<Language, any> = {
  es: esContentData,
  en: enContentData,
  ja: jaContentData
};

// Tipo para el contexto
interface TranslationContextType {
  currentLanguage: Language;
  changeLanguage: (lang: Language) => void;
  t: (key: TranslationKey, fallback?: string) => string;
  getTranslations: (key: TranslationKey) => any;
  translateCharacterName: (originalName: string) => string;
  translateTeamName: (teamSlug: string) => string;
  translateTeamZone: (teamSlug: string) => string;
  translateTeamDescription: (teamSlug: string) => string;
  translateContent: (key: string, fallback?: string) => string;
  languages: {
    es: { name: string; flag: string; code: string };
    en: { name: string; flag: string; code: string };
    ja: { name: string; flag: string; code: string };
  };
  isLoading: boolean;
}

// Crear el contexto
const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

// Provider component
interface TranslationProviderProps {
  children: ReactNode;
}

export function TranslationProvider({ children }: TranslationProviderProps) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('es');
  const [translations, setTranslations] = useState<any>(translationCache.es);
  const [isLoading, setIsLoading] = useState(true);



  // Función para cargar traducciones
  const loadTranslations = (lang: Language) => {
    const newTranslations = translationCache[lang];
    if (newTranslations) {
      setTranslations({...newTranslations}); // Crear nuevo objeto para forzar re-render
    } else {
      // Fallback a español
      setTranslations({...translationCache.es});
    }
    setIsLoading(false);
  };

  // Función para cambiar idioma
  const changeLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
    localStorage.setItem('preferred-language', lang);
    loadTranslations(lang);
    
    // Actualizar el atributo lang del HTML
    document.documentElement.lang = lang;
  };

  // Función para obtener traducción por clave
  const t = (key: TranslationKey, fallback?: string): string => {
    // Hardcoded translations for legends and other common terms
    if (key === 'legends.keiichi.name') {
      return currentLanguage === 'ja' ? '土屋圭市' : 
             currentLanguage === 'en' ? 'Keiichi Tsuchiya' : 
             'Keiichi Tsuchiya';
    }
    if (key === 'common.style') {
      return currentLanguage === 'ja' ? 'スタイル' :
             currentLanguage === 'en' ? 'Style' :
             'Estilo';
    }
    if (key === 'legends.keiichi.description') {
      return currentLanguage === 'ja' ? '「ドリフトキング」として知られる土屋は、現代ドリフトの普及において最も重要な人物です。' :
             currentLanguage === 'en' ? 'Known as the "Drift King", Tsuchiya is the most important figure in popularizing modern drifting.' :
             'Conocido como el "Drift King", Tsuchiya es la figura más importante en la popularización del drifting moderno.';
    }
    if (key === 'legends.keiichi.tags.0') {
      return currentLanguage === 'ja' ? 'ドリフトキング' :
             currentLanguage === 'en' ? 'Drift King' :
             'Drift King';
    }
    if (key === 'legends.keiichi.tags.1') {
      return currentLanguage === 'ja' ? '榛名山' :
             currentLanguage === 'en' ? 'Mount Haruna' :
             'Monte Haruna';
    }
    if (key === 'legends.kunimitsu.name') {
      return currentLanguage === 'ja' ? '高橋国光' :
             currentLanguage === 'en' ? 'Kunimitsu Takahashi' :
             'Kunimitsu Takahashi';
    }
    if (key === 'legends.kunimitsu.description') {
      return currentLanguage === 'ja' ? '技術的精密さと日本の優雅さを組み合わせた「ドリフトのサムライ」。' :
             currentLanguage === 'en' ? 'The "Samurai of Drift" who combined technical precision with Japanese elegance.' :
             'El "Samurái del Drift" que combinó la precisión técnica con la elegancia japonesa.';
    }
    if (key === 'legends.kunimitsu.tags.0') {
      return currentLanguage === 'ja' ? 'サムライ' :
             currentLanguage === 'en' ? 'Samurai' :
             'Samurái';
    }
    if (key === 'legends.kunimitsu.tags.1') {
      return currentLanguage === 'ja' ? 'スタイル' :
             currentLanguage === 'en' ? 'Style' :
             'Estilo';
    }

    // Lógica normal para otras traducciones
    const keys = key.split('.');
    let value = translations;
    
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }
    
    if (typeof value === 'string') {
      return value;
    }
    
    // Si no encuentra la traducción, devuelve el fallback o la clave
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

  // Función para traducir nombres de personajes
  const translateCharacterName = (originalName: string): string => {
    // Hardcoded character name translations
    const characterTranslations: Record<string, Record<Language, string>> = {
      'Takumi Fujiwara': {
        es: 'Takumi Fujiwara',
        en: 'Takumi Fujiwara', 
        ja: '藤原拓海'
      },
      'Ryosuke Takahashi': {
        es: 'Ryosuke Takahashi',
        en: 'Ryosuke Takahashi',
        ja: '高橋涼介'
      },
      'Keisuke Takahashi': {
        es: 'Keisuke Takahashi', 
        en: 'Keisuke Takahashi',
        ja: '高橋啓介'
      },
      'Bunta Fujiwara': {
        es: 'Bunta Fujiwara',
        en: 'Bunta Fujiwara',
        ja: '藤原文太'
      },
      'Keiichi Tsuchiya': {
        es: 'Keiichi Tsuchiya',
        en: 'Keiichi Tsuchiya', 
        ja: '土屋圭市'
      },
      'Kunimitsu Takahashi': {
        es: 'Kunimitsu Takahashi',
        en: 'Kunimitsu Takahashi',
        ja: '高橋国光'
      }
    };

    return characterTranslations[originalName]?.[currentLanguage] || originalName;
  };

  // Función para traducir nombre de equipo
  const translateTeamName = (teamSlug: string): string => {
    const currentData = dynamicDataCache[currentLanguage];
    return currentData?.[teamSlug]?.nombre || teamSlug;
  };

  // Función para traducir zona de equipo
  const translateTeamZone = (teamSlug: string): string => {
    const currentData = dynamicDataCache[currentLanguage];
    return currentData?.[teamSlug]?.zona || '';
  };

  // Función para traducir descripción de equipo
  const translateTeamDescription = (teamSlug: string): string => {
    const currentData = dynamicDataCache[currentLanguage];
    return currentData?.[teamSlug]?.descripcion || '';
  };

  // Función genérica para traducir contenido dinámico
  const translateContent = (key: string, fallback?: any): any => {
    // FIRST: Try to get from content cache if key is provided
    if (key && key.length > 0) {
      const keys = key.split('.');
      let value = contentCache[currentLanguage];
      
      for (const k of keys) {
        value = value?.[k];
        if (value === undefined) break;
      }
      
      if (typeof value === 'string') {
        return value;
      }
      
      if (Array.isArray(value)) {
        return value;
      }
    }

    // SECOND: Hardcoded translations for common car specifications and roles
    const commonTranslations: Record<string, Record<Language, string>> = {
      // Roles
      'Líder del Equipo': { es: 'Líder del Equipo', en: 'Team Leader', ja: 'チームリーダー' },
      'Miembro': { es: 'Miembro', en: 'Member', ja: 'メンバー' },
      'Piloto Principal': { es: 'Piloto Principal', en: 'Main Driver', ja: 'メインドライバー' },
      'Estratega': { es: 'Estratega', en: 'Strategist', ja: '戦略家' },
      
      // Car specs
      'Manual de 5 velocidades': { es: 'Manual de 5 velocidades', en: '5-speed Manual', ja: '5速マニュアル' },
      'Manual de 6 velocidades': { es: 'Manual de 6 velocidades', en: '6-speed Manual', ja: '6速マニュアル' },
      'Automática': { es: 'Automática', en: 'Automatic', ja: 'オートマチック' },
      'Trasera': { es: 'Trasera', en: 'Rear-wheel Drive', ja: '後輪駆動' },
      'Delantera': { es: 'Delantera', en: 'Front-wheel Drive', ja: '前輪駆動' },
      'Integral': { es: 'Integral', en: 'All-wheel Drive', ja: '四輪駆動' },
      
      // Colors
      'Rojo': { es: 'Rojo', en: 'Red', ja: '赤' },
      'Blanco': { es: 'Blanco', en: 'White', ja: '白' },
      'Negro': { es: 'Negro', en: 'Black', ja: '黒' },
      'Azul': { es: 'Azul', en: 'Blue', ja: '青' },
      'Amarillo': { es: 'Amarillo', en: 'Yellow', ja: '黄色' },
      'Verde': { es: 'Verde', en: 'Green', ja: '緑' },
      'Púrpura': { es: 'Púrpura', en: 'Purple', ja: '紫' },
      'Plateado': { es: 'Plateado', en: 'Silver', ja: '銀' },
      
      // Common modifications
      'Suspensión deportiva': { es: 'Suspensión deportiva', en: 'Sports Suspension', ja: 'スポーツサスペンション' },
      'Frenos mejorados': { es: 'Frenos mejorados', en: 'Improved Brakes', ja: 'ブレーキ改良' },
      'Neumáticos de competición': { es: 'Neumáticos de competición', en: 'Racing Tires', ja: 'レーシングタイヤ' },
      'Turbo': { es: 'Turbo', en: 'Turbo', ja: 'ターボ' },
      'Escape deportivo': { es: 'Escape deportivo', en: 'Sports Exhaust', ja: 'スポーツマフラー' },
      'Motor sintonizado': { es: 'Motor sintonizado', en: 'Tuned Engine', ja: 'チューンドエンジン' },
      'Diferencial de deslizamiento limitado': { es: 'Diferencial de deslizamiento limitado', en: 'Limited Slip Differential', ja: 'リミテッドスリップデフ' },
      'Suspensión ajustada para drift': { es: 'Suspensión ajustada para drift', en: 'Drift-tuned Suspension', ja: 'ドリフト用サスペンション' },
      'Suspensión ajustable': { es: 'Suspensión ajustable', en: 'Adjustable Suspension', ja: '調整可能サスペンション' },
      'Frenos de competición': { es: 'Frenos de competición', en: 'Racing Brakes', ja: 'レーシングブレーキ' },
      'Neumáticos slicks': { es: 'Neumáticos slicks', en: 'Slick Tires', ja: 'スリックタイヤ' },
      'Alerón trasero': { es: 'Alerón trasero', en: 'Rear Wing', ja: 'リアウィング' },
      'Kit de carrocería': { es: 'Kit de carrocería', en: 'Body Kit', ja: 'ボディキット' },
      'Sistema de dirección mejorado': { es: 'Sistema de dirección mejorado', en: 'Improved Steering System', ja: '改良ステアリングシステム' },
      'Turbo mejorado': { es: 'Turbo mejorado', en: 'Improved Turbo', ja: '改良ターボ' },
      'Sistema de control de tracción': { es: 'Sistema de control de tracción', en: 'Traction Control System', ja: 'トラクションコントロールシステム' },
      
      // Takumi's specific modifications
      'Frenos TRD': { es: 'Frenos TRD', en: 'TRD Brakes', ja: 'TRDブレーキ' },
       
      // Takumi's car specifications
      'Toyota Sprinter Trueno GT-APEX': { es: 'Toyota Sprinter Trueno GT-APEX', en: 'Toyota Sprinter Trueno GT-APEX', ja: 'トヨタ スプリンタートレノ GT-APEX' },
      'AE86': { es: 'AE86', en: 'AE86', ja: 'AE86' },
      '4A-GEU': { es: '4A-GEU', en: '4A-GEU', ja: '4A-GEU' },
      '130 CV': { es: '130 CV', en: '130 HP', ja: '130馬力' },
      '1986': { es: '1986', en: '1986', ja: '1986' },
      
      // Common driving styles
      'Agresivo': { es: 'Agresivo', en: 'Aggressive', ja: 'アグレッシブ' },
      'Técnico': { es: 'Técnico', en: 'Technical', ja: 'テクニカル' },
      'Natural e instintivo': { es: 'Natural e instintivo', en: 'Natural and Instinctive', ja: '自然で直感的' },
      'Precavido y analítico': { es: 'Precavido y analítico', en: 'Cautious and Analytical', ja: '慎重で分析的' },
      'Calculador': { es: 'Calculador', en: 'Calculating', ja: '計算高い' },
      'Preciso y técnico': { es: 'Preciso y técnico', en: 'Precise and technical', ja: '精密で技術的' },
      'Preciso y calculador': { es: 'Preciso y calculador', en: 'Precise and calculating', ja: '精密で計算高い' },
      'Preciso y disciplinado': { es: 'Preciso y disciplinado', en: 'Precise and disciplined', ja: '精密で規律正しい' },
      'Técnico y preciso': { es: 'Técnico y preciso', en: 'Technical and precise', ja: '技術的で精密' },
      'Profesional y calculador': { es: 'Profesional y calculador', en: 'Professional and calculating', ja: 'プロフェッショナルで計算高い' },
      'Agresivo y directo': { es: 'Agresivo y directo', en: 'Aggressive and direct', ja: '攻撃的で直接的' },
      'Agresivo y enérgico': { es: 'Agresivo y enérgico', en: 'Aggressive and energetic', ja: '攻撃的でエネルギッシュ' },
      'Agresivo e intimidante': { es: 'Agresivo e intimidante', en: 'Aggressive and intimidating', ja: '攻撃的で威嚇的' },
      'Cauteloso y estratégico': { es: 'Cauteloso y estratégico', en: 'Cautious and strategic', ja: '慎重で戦略的' },
      'Educativo y técnico': { es: 'Educativo y técnico', en: 'Educational and technical', ja: '教育的で技術的' },
      
      // Common specialties
      'Drifting en descenso': { es: 'Drifting en descenso', en: 'Downhill Drifting', ja: 'ダウンヒルドリフト' },
      'Conducción técnica en curvas cerradas': { es: 'Conducción técnica en curvas cerradas', en: 'Technical Driving in Tight Corners', ja: 'タイトコーナーでのテクニカル運転' },
      'Velocidad en rectas': { es: 'Velocidad en rectas', en: 'Straight-line Speed', ja: 'ストレートスピード' },
      'Subidas técnicas': { es: 'Subidas técnicas', en: 'Technical Uphill', ja: 'テクニカルヒルクライム' },
      'Potencia bruta y velocidad': { es: 'Potencia bruta y velocidad', en: 'Raw power and speed', ja: '圧倒的なパワーと速度' },
      'Conducción técnica': { es: 'Conducción técnica', en: 'Technical driving', ja: '技術的運転' },
      'Conducción en curvas': { es: 'Conducción en curvas', en: 'Curve driving', ja: 'カーブでの運転' },
      'Conducción técnica en curvas': { es: 'Conducción técnica en curvas', en: 'Technical corner driving', ja: 'テクニカルコーナー運転' },
      'Conducción con tracción integral': { es: 'Conducción con tracción integral', en: 'All-wheel drive driving', ja: '四輪駆動運転' },
      'Conducción equilibrada': { es: 'Conducción equilibrada', en: 'Balanced driving', ja: 'バランス運転' },
      'Velocidad y potencia en subidas': { es: 'Velocidad y potencia en subidas', en: 'Speed and power on uphills', ja: 'ヒルクライムでのスピードとパワー' },
      'Drift en curvas cerradas y bajadas': { es: 'Drift en curvas cerradas y bajadas', en: 'Tight corner and downhill drifting', ja: 'タイトコーナーと下りドリフト' },
      'Técnicas de mano y control del volante': { es: 'Técnicas de mano y control del volante', en: 'Hand techniques and steering control', ja: '手の技術とステアリング制御' },
      'Técnicas de pie y control del embrague': { es: 'Técnicas de pie y control del embrague', en: 'Foot techniques and clutch control', ja: '足の技術とクラッチ制御' },
      'Técnicas de tracción delantera': { es: 'Técnicas de tracción delantera', en: 'Front-wheel drive techniques', ja: '前輪駆動技術' },
      'Análisis técnico y estrategia': { es: 'Análisis técnico y estrategia', en: 'Technical analysis and strategy', ja: '技術分析と戦略' },
      'Conocimiento local y liderazgo': { es: 'Conocimiento local y liderazgo', en: 'Local knowledge and leadership', ja: '地元の知識とリーダーシップ' },
      'Entusiasmo y determinación': { es: 'Entusiasmo y determinación', en: 'Enthusiasm and determination', ja: '熱意と決意' },
      'Conocimiento mecánico': { es: 'Conocimiento mecánico', en: 'Mechanical knowledge', ja: '機械的知識' },
      'Consistente y confiable': { es: 'Consistente y confiable', en: 'Consistent and reliable', ja: '一貫性があり信頼できる' },
      
      // Engine specs
      '4G63T': { es: '4G63T', en: '4G63T', ja: '4G63T' },
      'RB26DETT': { es: 'RB26DETT', en: 'RB26DETT', ja: 'RB26DETT' },
      'B16A': { es: 'B16A', en: 'B16A', ja: 'B16A' },
      'F20C': { es: 'F20C', en: 'F20C', ja: 'F20C' },
      'B16B': { es: 'B16B', en: 'B16B', ja: 'B16B' },
      'B18C': { es: 'B18C', en: 'B18C', ja: 'B18C' },
      '270 CV': { es: '270 CV', en: '270 HP', ja: '270馬力' },
      '280 CV': { es: '280 CV', en: '280 HP', ja: '280馬力' },
      '170 CV': { es: '170 CV', en: '170 HP', ja: '170馬力' },
      '240 CV': { es: '240 CV', en: '240 HP', ja: '240馬力' },
      '185 CV': { es: '185 CV', en: '185 HP', ja: '185馬力' },
      '200 CV': { es: '200 CV', en: '200 HP', ja: '200馬力' },
      
      // Car models
      'S2000 (AP1)': { es: 'S2000 (AP1)', en: 'S2000 (AP1)', ja: 'S2000 (AP1)' },
      'Civic Type R': { es: 'Civic Type R', en: 'Civic Type R', ja: 'シビックタイプR' },
      'Integra Type R': { es: 'Integra Type R', en: 'Integra Type R', ja: 'インテグラタイプR' },
      
      // Kunimitsu specialties
      'Conducción de precisión milimétrica': { es: 'Conducción de precisión milimétrica', en: 'Millimetric precision driving', ja: 'ミリ単位の精密運転' },
      'Técnicas de grip y adherencia máxima': { es: 'Técnicas de grip y adherencia máxima', en: 'Maximum grip and adhesion techniques', ja: '最大グリップ・粘着技術' },
      'Desarrollo y setup de coches de competición': { es: 'Desarrollo y setup de coches de competición', en: 'Racing car development and setup', ja: 'レーシングカー開発・セットアップ' },
      'Análisis de trazadas y optimización de líneas': { es: 'Análisis de trazadas y optimización de líneas', en: 'Racing line analysis and optimization', ja: 'レーシングライン分析・最適化' },
      'Formación de pilotos y técnicas mentales': { es: 'Formación de pilotos y técnicas mentales', en: 'Driver training and mental techniques', ja: 'ドライバー育成・メンタル技術' },
      'Ingeniería de suspensiones y aerodinámica': { es: 'Ingeniería de suspensiones y aerodinámica', en: 'Suspension and aerodynamic engineering', ja: 'サスペンション・エアロダイナミクス工学' },
      'Estrategia de carrera y gestión de neumáticos': { es: 'Estrategia de carrera y gestión de neumáticos', en: 'Race strategy and tire management', ja: 'レース戦略・タイヤマネジメント' },
      
      // Keiichi specialties
      'Drifting técnico de precisión': { es: 'Drifting técnico de precisión', en: 'Precision technical drifting', ja: '精密テクニカルドリフト' },
      'Conducción en carreteras de montaña (touge)': { es: 'Conducción en carreteras de montaña (touge)', en: 'Mountain road driving (touge)', ja: '峠（山道）運転' },
      'Análisis biomecánico de la conducción': { es: 'Análisis biomecánico de la conducción', en: 'Biomechanical driving analysis', ja: '運転のバイオメカニクス分析' },
      'Desarrollo de técnicas de drift': { es: 'Desarrollo de técnicas de drift', en: 'Drift technique development', ja: 'ドリフト技術開発' },
      'Preparación de coches de competición': { es: 'Preparación de coches de competición', en: 'Racing car preparation', ja: 'レーシングカー準備' },
      'Instrucción avanzada de pilotaje': { es: 'Instrucción avanzada de pilotaje', en: 'Advanced driving instruction', ja: '上級運転指導' }
    };

    // Check if it's a common translation first
    if (typeof fallback === 'string' && commonTranslations[fallback]) {
      return commonTranslations[fallback][currentLanguage] || fallback;
    }

    // Smart translation for common phrases in biographies and descriptions
    if (typeof fallback === 'string') {
      let translatedText = fallback;
      
      // Replace common phrases
      const phraseTranslations: Record<string, Record<Language, string>> = {
        // Basic phrases
        'Estudiante universitario': { es: 'Estudiante universitario', en: 'University student', ja: '大学生' },
        'Trabaja en una gasolinera': { es: 'Trabaja en una gasolinera', en: 'Works at a gas station', ja: 'ガソリンスタンドで働く' },
        'Conocimiento experto': { es: 'Conocimiento experto', en: 'Expert knowledge', ja: 'エキスパート知識' },
        'Liderazgo del equipo': { es: 'Liderazgo del equipo', en: 'Team leadership', ja: 'チームリーダーシップ' },
        'Reparte tofu': { es: 'Reparte tofu', en: 'Delivers tofu', ja: '豆腐配達' },
        'Leyenda del drifting': { es: 'Leyenda del drifting', en: 'Drifting legend', ja: 'ドリフトの伝説' },
        'Campeón invicto': { es: 'Campeón invicto', en: 'Undefeated champion', ja: '無敗チャンピオン' },
        
        // Countries and nationalities
        'Japonés': { es: 'Japonés', en: 'Japanese', ja: '日本人' },
        'Japón': { es: 'Japón', en: 'Japan', ja: '日本' },
        'Tokio': { es: 'Tokio', en: 'Tokyo', ja: '東京' },
        
        // Dates and months
        '29 de enero de 1940': { es: '29 de enero de 1940', en: 'January 29, 1940', ja: '1940年1月29日' },
        '16 de marzo de 2022': { es: '16 de marzo de 2022', en: 'March 16, 2022', ja: '2022年3月16日' },
        '30 de enero de 1956': { es: '30 de enero de 1956', en: 'January 30, 1956', ja: '1956年1月30日' },
        
        // Age formats
        '84 años': { es: '84 años', en: '84 years old', ja: '84歳' },
        
        // Physical measurements
        '1.75m': { es: '1.75m', en: '1.75m', ja: '1.75m' },
        '72kg': { es: '72kg', en: '72kg', ja: '72kg' },
        '1.73m': { es: '1.73m', en: '1.73m', ja: '1.73m' },
        '70kg': { es: '70kg', en: '70kg', ja: '70kg' },
        '68 años': { es: '68 años', en: '68 years old', ja: '68歳' },
        
        // Car names and nicknames
        'Hakosuka del Samurái': { es: 'Hakosuka del Samurái', en: 'Samurai\'s Hakosuka', ja: 'サムライのハコスカ' },
        'Samurái X': { es: 'Samurái X', en: 'Samurai X', ja: 'サムライX' },
        'Rotary Samurái': { es: 'Rotary Samurái', en: 'Rotary Samurai', ja: 'ロータリーサムライ' },
        'Pocket Samurái': { es: 'Pocket Samurái', en: 'Pocket Samurai', ja: 'ポケットサムライ' },
        
        // Keiichi's car nicknames
        'Hachi-Roku Legendario': { es: 'Hachi-Roku Legendario', en: 'Legendary Hachi-Roku', ja: '伝説のハチロク' },
        'Rey del Drift': { es: 'Rey del Drift', en: 'Drift King', ja: 'ドリフトキング' },
        'Silvia Dorada': { es: 'Silvia Dorada', en: 'Golden Silvia', ja: 'ゴールデンシルビア' },
        'Máquina del Tiempo': { es: 'Máquina del Tiempo', en: 'Time Machine', ja: 'タイムマシン' },
        'Silvia del Drift King': { es: 'Silvia del Drift King', en: 'Drift King\'s Silvia', ja: 'ドリフトキングのシルビア' },
        'Rotary Drift Machine': { es: 'Rotary Drift Machine', en: 'Rotary Drift Machine', ja: 'ロータリードリフトマシン' },
        
        // Colors with details
        'Blanco con detalles azules': { es: 'Blanco con detalles azules', en: 'White with blue details', ja: '青いディテール付き白' },
        'Rojo tradicional japonés': { es: 'Rojo tradicional japonés', en: 'Traditional Japanese red', ja: '伝統的な日本の赤' },
        'Naranja y verde Mazda': { es: 'Naranja y verde Mazda', en: 'Mazda orange and green', ja: 'マツダオレンジとグリーン' },
        'Blanco con detalles negros': { es: 'Blanco con detalles negros', en: 'White with black details', ja: '黒いディテール付き白' },
        'Azul metalizado': { es: 'Azul metalizado', en: 'Metallic blue', ja: 'メタリックブルー' },
        'Rojo Racing': { es: 'Rojo Racing', en: 'Racing red', ja: 'レーシングレッド' },
        'Blanco Championship': { es: 'Blanco Championship', en: 'Championship White', ja: 'チャンピオンシップホワイト' },
        
        // Advanced modifications
        'Motor S20 completamente reconstruido': { es: 'Motor S20 completamente reconstruido', en: 'Fully rebuilt S20 engine', ja: 'S20エンジン完全リビルド' },
        'Suspensión ajustable custom Takahashi': { es: 'Suspensión ajustable custom Takahashi', en: 'Custom Takahashi adjustable suspension', ja: 'カスタム高橋アジャスタブルサスペンション' },
        'Frenos de competición Sumitomo': { es: 'Frenos de competición Sumitomo', en: 'Sumitomo racing brakes', ja: '住友レーシングブレーキ' },
        'Neumáticos Bridgestone especiales': { es: 'Neumáticos Bridgestone especiales', en: 'Special Bridgestone tires', ja: 'ブリヂストン特別タイヤ' },
        'Carrocería aligerada con fibra de carbono': { es: 'Carrocería aligerada con fibra de carbono', en: 'Lightened carbon fiber body', ja: 'カーボンファイバー軽量ボディ' },
        'Jaula antivuelco de acero especial': { es: 'Jaula antivuelco de acero especial', en: 'Special steel roll cage', ja: '特殊鋼製ロールケージ' },
        'Sistema de telemetría rudimentario': { es: 'Sistema de telemetría rudimentario', en: 'Rudimentary telemetry system', ja: '基本的なテレメトリーシステム' },
        'Asientos diseñados específicamente': { es: 'Asientos diseñados específicamente', en: 'Specifically designed seats', ja: '専用設計シート' },
        'Instrumentación de precisión': { es: 'Instrumentación de precisión', en: 'Precision instrumentation', ja: '精密計器' },
        
        // More advanced modifications
        'Motor C30A con preparación Mugen': { es: 'Motor C30A con preparación Mugen', en: 'C30A engine with Mugen preparation', ja: '無限仕様C30Aエンジン' },
        'Suspensión Ohlins ajustada personalmente': { es: 'Suspensión Ohlins ajustada personalmente', en: 'Personally tuned Ohlins suspension', ja: '個人調整オーリンズサスペンション' },
        'Frenos Brembo de 6 pistones': { es: 'Frenos Brembo de 6 pistones', en: '6-piston Brembo brakes', ja: 'ブレンボ6ピストンブレーキ' },
        'Diferencial Torsen modificado': { es: 'Diferencial Torsen modificado', en: 'Modified Torsen differential', ja: '改良トルセンデフ' },
        'Neumáticos Yokohama A050': { es: 'Neumáticos Yokohama A050', en: 'Yokohama A050 tires', ja: 'ヨコハマA050タイヤ' },
        'Aerodinámica activa experimental': { es: 'Aerodinámica activa experimental', en: 'Experimental active aerodynamics', ja: '実験的アクティブエアロ' },
        'Sistema de refrigeración dual': { es: 'Sistema de refrigeración dual', en: 'Dual cooling system', ja: 'デュアルクーリングシステム' },
        'ECU programada por el mismo Takahashi': { es: 'ECU programada por el mismo Takahashi', en: 'ECU programmed by Takahashi himself', ja: '高橋自身がプログラムしたECU' },
        
        // Keiichi's specific modifications
        'Suspensión TRD completamente ajustable': { es: 'Suspensión TRD completamente ajustable', en: 'Fully adjustable TRD suspension', ja: 'TRDフルアジャスタブルサスペンション' },
        'Frenos Brembo de 4 pistones': { es: 'Frenos Brembo de 4 pistones', en: 'Brembo 4-piston brakes', ja: 'ブレンボ4ピストンブレーキ' },
        'Diferencial de deslizamiento limitado Cusco': { es: 'Diferencial de deslizamiento limitado Cusco', en: 'Cusco limited slip differential', ja: 'クスコLSD（リミテッドスリップデフ）' },
        'Neumáticos Bridgestone de competición': { es: 'Neumáticos Bridgestone de competición', en: 'Bridgestone racing tires', ja: 'ブリヂストンレーシングタイヤ' },
        'Escape deportivo HKS': { es: 'Escape deportivo HKS', en: 'HKS sports exhaust', ja: 'HKSスポーツエキゾースト' },
        'Sistema de refrigeración Koyo': { es: 'Sistema de refrigeración Koyo', en: 'Koyo cooling system', ja: 'コーヨー冷却システム' },
        'Barra antivuelco completa': { es: 'Barra antivuelco completa', en: 'Full roll cage', ja: 'フルロールケージ' },
        'Asientos Recaro de competición': { es: 'Asientos Recaro de competición', en: 'Recaro racing seats', ja: 'レカロレーシングシート' },
        'Volante MOMO de cuero': { es: 'Volante MOMO de cuero', en: 'MOMO leather steering wheel', ja: 'MOMOレザーステアリング' },
        'Instrumentación adicional Defi': { es: 'Instrumentación adicional Defi', en: 'Additional Defi gauges', ja: 'デフィ追加メーター' },
        'Turbo HKS GT2835': { es: 'Turbo HKS GT2835', en: 'HKS GT2835 turbo', ja: 'HKS GT2835ターボ' },
        'Intercooler frontal grande': { es: 'Intercooler frontal grande', en: 'Large front intercooler', ja: '大型フロントインタークーラー' },
        'Suspensión Tein Super Street': { es: 'Suspensión Tein Super Street', en: 'Tein Super Street suspension', ja: 'テイン スーパーストリート サスペンション' },
        'Frenos de competición Endless': { es: 'Frenos de competición Endless', en: 'Endless racing brakes', ja: 'エンドレスレーシングブレーキ' },
        'Diferencial Nismo 2-way': { es: 'Diferencial Nismo 2-way', en: 'Nismo 2-way differential', ja: 'ニスモ2wayデフ' },
        'Neumáticos Yokohama Advan': { es: 'Neumáticos Yokohama Advan', en: 'Yokohama Advan tires', ja: 'ヨコハマ アドバン タイヤ' },
        'Sistema de escape completo Tomei': { es: 'Sistema de escape completo Tomei', en: 'Complete Tomei exhaust system', ja: 'トーメイ フルエキゾーストシステム' },
        'ECU programable HalTech': { es: 'ECU programable HalTech', en: 'HalTech programmable ECU', ja: 'ハルテック プログラマブルECU' },
        'Barra estabilizadora ajustable': { es: 'Barra estabilizadora ajustable', en: 'Adjustable sway bar', ja: 'アジャスタブル スタビライザーバー' },
        'Kit aerodinámico completo': { es: 'Kit aerodinámico completo', en: 'Complete aerodynamic kit', ja: 'フルエアロダイナミクスキット' },
        'Turbo secuencial mejorado': { es: 'Turbo secuencial mejorado', en: 'Improved sequential turbo', ja: '改良型シーケンシャルターボ' },
        'Suspensión Ohlins Racing': { es: 'Suspensión Ohlins Racing', en: 'Ohlins Racing suspension', ja: 'オーリンス レーシング サスペンション' },
        'Frenos AP Racing de 6 pistones': { es: 'Frenos AP Racing de 6 pistones', en: 'AP Racing 6-piston brakes', ja: 'APレーシング 6ピストンブレーキ' },
        'Diferencial OS Giken': { es: 'Diferencial OS Giken', en: 'OS Giken differential', ja: 'OS技研 デフ' },
        'Neumáticos Toyo R888': { es: 'Neumáticos Toyo R888', en: 'Toyo R888 tires', ja: 'トーヨー R888 タイヤ' },
        'Escape Tanabe Medallion': { es: 'Escape Tanabe Medallion', en: 'Tanabe Medallion exhaust', ja: 'タナベ メダリオン エキゾースト' },
        'Intercooler V-mount': { es: 'Intercooler V-mount', en: 'V-mount intercooler', ja: 'Vマウント インタークーラー' },
        'Alerón trasero ajustable': { es: 'Alerón trasero ajustable', en: 'Adjustable rear spoiler', ja: 'アジャスタブル リアスポイラー' },
        'Interior completamente aligerado': { es: 'Interior completamente aligerado', en: 'Fully lightened interior', ja: '完全軽量化インテリア' },
        'Interior minimalista tradicional': { es: 'Interior minimalista tradicional', en: 'Traditional minimalist interior', ja: '伝統的ミニマリストインテリア' },
        'Sistema de datos avanzado para la época': { es: 'Sistema de datos avanzado para la época', en: 'Advanced data system for its time', ja: 'その時代の先進データシステム' },
        
        // Kunimitsu-specific modifications
        'Motor rotativo R26B optimizado': { es: 'Motor rotativo R26B optimizado', en: 'Optimized R26B rotary engine', ja: 'R26Bロータリーエンジン最適化' },
        'Aerodinámica específica para Le Mans': { es: 'Aerodinámica específica para Le Mans', en: 'Le Mans specific aerodynamics', ja: 'ル・マン専用エアロダイナミクス' },
        'Suspensión adaptativa experimental': { es: 'Suspensión adaptativa experimental', en: 'Experimental adaptive suspension', ja: '実験的適応サスペンション' },
        'Frenos de carbono cerámico': { es: 'Frenos de carbono cerámico', en: 'Carbon ceramic brakes', ja: 'カーボンセラミックブレーキ' },
        'Sistema de combustible de resistencia': { es: 'Sistema de combustible de resistencia', en: 'Endurance fuel system', ja: '耐久レース用燃料システム' },
        'Telemetría avanzada': { es: 'Telemetría avanzada', en: 'Advanced telemetry', ja: '先進テレメトリー' },
        'Carrocería de fibra de carbono': { es: 'Carrocería de fibra de carbono', en: 'Carbon fiber body', ja: 'カーボンファイバーボディ' },
        'Interior de seguridad extrema': { es: 'Interior de seguridad extrema', en: 'Extreme safety interior', ja: '極限安全インテリア' },
        'Sistema de refrigeración triple': { es: 'Sistema de refrigeración triple', en: 'Triple cooling system', ja: 'トリプルクーリングシステム' },
        'Neumáticos Dunlop especiales': { es: 'Neumáticos Dunlop especiales', en: 'Special Dunlop tires', ja: 'ダンロップ特別タイヤ' },
        'Motor B16B balanceado y blueprinted': { es: 'Motor B16B balanceado y blueprinted', en: 'Balanced and blueprinted B16B engine', ja: 'バランス調整・ブループリント済みB16Bエンジン' },
        'Suspensión Spoon Sports ajustada': { es: 'Suspensión Spoon Sports ajustada', en: 'Tuned Spoon Sports suspension', ja: 'スプーンスポーツ調整サスペンション' },
        'Frenos Mugen de competición': { es: 'Frenos Mugen de competición', en: 'Mugen racing brakes', ja: '無限レーシングブレーキ' },
        'Diferencial Cusco 1.5-way': { es: 'Diferencial Cusco 1.5-way', en: 'Cusco 1.5-way differential', ja: 'クスコ1.5wayデフ' },
        'Carrocería reforzada estructuralmente': { es: 'Carrocería reforzada estructuralmente', en: 'Structurally reinforced body', ja: '構造補強ボディ' },
        'Asientos Recaro Pole Position': { es: 'Asientos Recaro Pole Position', en: 'Recaro Pole Position seats', ja: 'レカロポールポジションシート' },
        'Volante Momo modificado': { es: 'Volante Momo modificado', en: 'Modified Momo steering wheel', ja: '改良モモステアリング' },
        'Roll cage completa pero ligera': { es: 'Roll cage completa pero ligera', en: 'Complete but lightweight roll cage', ja: '完全だが軽量なロールケージ' },
        
        // Engine specifications
        'S20 modificado': { es: 'S20 modificado', en: 'Modified S20', ja: 'S20改良' },
        'C30A modificado': { es: 'C30A modificado', en: 'Modified C30A', ja: 'C30A改良' },
        'Secuencial de 5 velocidades': { es: 'Secuencial de 5 velocidades', en: '5-speed Sequential', ja: '5速シーケンシャル' },
        
        // Keiichi's specific engine specs
        '4A-GEU modificado': { es: '4A-GEU modificado', en: 'Modified 4A-GEU', ja: '4A-GEU改良型' },
        'SR20DET': { es: 'SR20DET', en: 'SR20DET', ja: 'SR20DET' },
        '13B-REW': { es: '13B-REW', en: '13B-REW', ja: '13B-REW' },
        '160 CV': { es: '160 CV', en: '160 HP', ja: '160馬力' },
        '250 CV': { es: '250 CV', en: '250 HP', ja: '250馬力' },
        '320 CV': { es: '320 CV', en: '320 HP', ja: '320馬力' },
        'Drifting profesional y demostraciones': { es: 'Drifting profesional y demostraciones', en: 'Professional drifting and demonstrations', ja: 'プロフェッショナルドリフト・デモンストレーション' },
        'Competición profesional y desarrollo': { es: 'Competición profesional y desarrollo', en: 'Professional competition and development', ja: 'プロ競技・開発' },
        'Demostraciones y eventos especiales': { es: 'Demostraciones y eventos especiales', en: 'Demonstrations and special events', ja: 'デモンストレーション・特別イベント' },
        
        // Sidewinder specific specs and modifications
        'VR38DETT': { es: 'VR38DETT', en: 'VR38DETT', ja: 'VR38DETT' },
        '480 CV': { es: '480 CV', en: '480 HP', ja: '480馬力' },
        'Integral (4WD)': { es: 'Integral (4WD)', en: 'All-wheel drive (4WD)', ja: '四輪駆動（4WD）' },
        'Automática de 6 velocidades': { es: 'Automática de 6 velocidades', en: '6-speed automatic', ja: '6速オートマチック' },
        'Sistema de navegación GPS': { es: 'Sistema de navegación GPS', en: 'GPS navigation system', ja: 'GPSナビゲーションシステム' },
        
        // Power specifications with CV
        '220 CV': { es: '220 CV', en: '220 HP', ja: '220馬力' },
        '350 CV': { es: '350 CV', en: '350 HP', ja: '350馬力' },
        '700 CV': { es: '700 CV', en: '700 HP', ja: '700馬力' }
      };

      // Apply phrase translations
      for (const [phrase, translations] of Object.entries(phraseTranslations)) {
        if (translatedText.includes(phrase)) {
          translatedText = translatedText.replace(phrase, translations[currentLanguage] || phrase);
        }
      }

      return translatedText;
    }

    // Handle arrays of common translations
    if (Array.isArray(fallback)) {
      return fallback.map(item => {
        if (typeof item === 'string') {
          // First check exact matches
          if (commonTranslations[item]) {
            return commonTranslations[item][currentLanguage] || item;
          }
          
          // Then apply phrase translations
          let translatedItem = item;
          const phraseTranslations: Record<string, Record<Language, string>> = {
            'Estudiante universitario': { es: 'Estudiante universitario', en: 'University student', ja: '大学生' },
            'Trabaja en una gasolinera': { es: 'Trabaja en una gasolinera', en: 'Works at a gas station', ja: 'ガソリンスタンドで働く' },
            'Conocimiento experto': { es: 'Conocimiento experto', en: 'Expert knowledge', ja: 'エキスパート知識' },
            'Liderazgo del equipo': { es: 'Liderazgo del equipo', en: 'Team leadership', ja: 'チームリーダーシップ' },
            'Reparte tofu': { es: 'Reparte tofu', en: 'Delivers tofu', ja: '豆腐配達' },
            'Leyenda del drifting': { es: 'Leyenda del drifting', en: 'Drifting legend', ja: 'ドリフトの伝説' },
            'Campeón invicto': { es: 'Campeón invicto', en: 'Undefeated champion', ja: '無敗チャンピオン' }
          };
          
          for (const [phrase, translations] of Object.entries(phraseTranslations)) {
            if (translatedItem.includes(phrase)) {
              translatedItem = translatedItem.replace(phrase, translations[currentLanguage] || phrase);
            }
          }
          
          return translatedItem;
        }
        return item;
      });
    }

    return fallback || key;
  };

  // Inicialización del contexto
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

  const value: TranslationContextType = {
    currentLanguage,
    changeLanguage,
    t,
    getTranslations,
    translateCharacterName,
    translateTeamName,
    translateTeamZone,
    translateTeamDescription,
    translateContent,
    languages,
    isLoading
  };

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
}

// Hook para usar el contexto
export function useTranslation() {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation debe usarse dentro de un TranslationProvider');
  }
  return context;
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