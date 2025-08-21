"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import InitialDLogo from "@/assets/initial-d-logo.webp";
import LanguageSelector from "@/components/LanguageSelector";
import { useTranslation } from "@/context/TranslationContext";

export default function TopNav() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { t } = useTranslation();
  const navLogoHeight = 36; // px
  const navLogoWidth = Math.round((InitialDLogo.width / InitialDLogo.height) * navLogoHeight);
  
  const handleNavigation = (section: string) => {
    // Si estamos en la página principal, solo hacemos scroll
    if (window.location.pathname === '/') {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Si estamos en otra página, vamos a la principal y luego hacemos scroll
      router.push(`/#${section}`);
    }
    setOpen(false);
  };
  
  return (
    <header className="sticky top-0 z-50 glass border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group" aria-label="Ir al inicio">
          <Image
            src={InitialDLogo}
            alt="Logo Initial D"
            priority
            height={navLogoHeight}
            width={navLogoWidth}
            className="drop-shadow group-hover:brightness-110 transition-all duration-300"
          />
          <span className="sr-only">Initial D</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="nav-link">
            {t('nav.home')}
          </Link>
          <button 
            onClick={() => handleNavigation('equipos')}
            className="nav-link"
          >
            {t('nav.teams')}
          </button>
          <button 
            onClick={() => handleNavigation('personajes')}
            className="nav-link"
          >
            {t('nav.characters')}
          </button>
          <button 
            onClick={() => handleNavigation('leyendas')}
            className="nav-link"
          >
            {t('nav.legends')}
          </button>
        </nav>
        
        {/* Language Selector and CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <LanguageSelector />
          <button 
            onClick={() => handleNavigation('equipos')}
            className="btn-primary px-6 py-2 text-sm glow-hover hover-lift"
          >
            {t('nav.explore')}
          </button>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 rounded-xl hover:bg-white/10 transition-all duration-300 group"
          onClick={() => setOpen((v) => !v)} 
          aria-label="Abrir menú"
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center gap-1">
            <span className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? 'opacity-0' : ''}`}></span>
            <span className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </div>
        </button>
      </div>
      
      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden glass border-t border-white/10 px-6 py-4 space-y-4">
          <Link 
            href="/" 
            className="block nav-link text-lg py-3"
            onClick={() => setOpen(false)}
          >
            {t('nav.home')}
          </Link>
          <button 
            onClick={() => handleNavigation('equipos')}
            className="block nav-link text-lg py-3 w-full text-left"
          >
            {t('nav.teams')}
          </button>
          <button 
            onClick={() => handleNavigation('personajes')}
            className="block nav-link text-lg py-3 w-full text-left"
          >
            {t('nav.characters')}
          </button>
          <button 
            onClick={() => handleNavigation('leyendas')}
            className="block nav-link text-lg py-3 w-full text-left"
          >
            {t('nav.legends')}
          </button>
          
          {/* Language Selector Mobile */}
          <div className="pt-4 border-t border-white/10">
            <LanguageSelector />
          </div>
          
          <div className="pt-4">
            <button 
              onClick={() => handleNavigation('equipos')}
              className="btn-primary w-full text-center py-3 glow-hover hover-lift block"
            >
              {t('nav.exploreTeams')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}


