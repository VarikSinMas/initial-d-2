"use client";

import { useState, useRef, useEffect } from 'react';
import { useTranslation, Language } from '@/context/TranslationContext';

export default function LanguageSelector() {
  const { currentLanguage, changeLanguage, languages } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLanguageChange = (lang: Language) => {
    changeLanguage(lang);
    setIsOpen(false);
  };

  const currentLangInfo = languages[currentLanguage];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Botón principal */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-red-500/50"
        aria-label="Seleccionar idioma"
      >
        <span className="text-lg">{currentLangInfo.flag}</span>
        <span className="hidden sm:inline text-sm font-medium text-white">
          {currentLangInfo.code.toUpperCase()}
        </span>
        <svg 
          className={`w-4 h-4 text-white transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-black/90 backdrop-blur-lg border border-red-500/30 rounded-xl shadow-2xl z-50 overflow-hidden">
          <div className="py-2">
            {Object.entries(languages).map(([code, info]) => (
              <button
                key={code}
                onClick={() => handleLanguageChange(code as Language)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-red-500/20 transition-all duration-200 ${
                  currentLanguage === code 
                    ? 'bg-red-500/30 text-white border-l-2 border-red-500' 
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <span className="text-lg">{info.flag}</span>
                <div className="flex-1">
                  <div className="font-medium">{info.name}</div>
                  <div className="text-xs text-white/60">{info.code.toUpperCase()}</div>
                </div>
                {currentLanguage === code && (
                  <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
          
          {/* Información adicional */}
          <div className="border-t border-white/10 px-4 py-2">
            <div className="text-xs text-white/50 text-center">
              Language / Idioma / 言語
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
