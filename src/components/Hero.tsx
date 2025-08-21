"use client";

import Image from "next/image";
import InitialDLogo from "@/assets/initial-d-logo.webp";
import { useTranslation } from "@/context/TranslationContext";

export default function Hero() {
  const { t } = useTranslation();
  
  return (
    <section className="relative overflow-hidden rounded-3xl hero-gradient border border-red-500/30 shadow-2xl">
      {/* Animated background elements */}
      <div className="absolute inset-0 grid-pattern opacity-60"></div>
      
      {/* Floating geometric shapes with enhanced animations */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-gradient-to-br from-red-500/40 to-red-600/40 rounded-full blur-xl float float-delay-1"></div>
      <div className="absolute top-32 right-20 w-20 h-20 bg-gradient-to-br from-red-600/40 to-black/40 rounded-full blur-lg float float-delay-2"></div>
      <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-gradient-to-br from-black/40 to-red-500/40 rounded-full blur-md float float-delay-3"></div>
      
      {/* Additional floating elements */}
      <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-gradient-to-br from-red-500/30 to-white/20 rounded-full blur-sm float" style={{animationDelay: '0.5s'}}></div>
      <div className="absolute top-1/3 right-1/3 w-12 h-12 bg-gradient-to-br from-white/20 to-red-500/30 rounded-full blur-md float" style={{animationDelay: '1.5s'}}></div>
      
      {/* Background image with enhanced overlay */}
      <div className="absolute inset-0 opacity-20">
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/1/18/Toyota_Sprinter_Trueno_%28AE86%29_--_Front.jpg"
          alt="Toyota AE86"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>
      
      {/* Content with enhanced animations */}
      <div className="relative px-8 py-32 md:px-12 md:py-40 text-center">
        {/* Main heading replaced with brand logo */}
        <h1 className="mb-6">
          <span className="sr-only">Initial D</span>
          <Image 
            src={InitialDLogo} 
            alt="Initial D" 
            priority 
            height={96}
            width={Math.round((InitialDLogo.width / InitialDLogo.height) * 96)}
            className="mx-auto drop-shadow" 
          />
        </h1>
        <div className="text-2xl md:text-3xl font-bold text-white/95 mb-4 hover-lift">
          {t('hero.subtitle')}
        </div>
        
        {/* Enhanced subtitle with animations */}
        <p className="text-lg md:text-xl text-white/85 max-w-3xl mx-auto mb-12 leading-relaxed hover-lift">
          {t('hero.description')}
          <span className="block mt-2 text-red-500 font-bold text-xl">{t('hero.modernExperience')}</span>
        </p>
        
        {/* Enhanced action buttons with better animations */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <a 
            href="#equipos" 
            className="btn-primary text-lg px-10 py-5 glow-hover hover-lift group relative overflow-hidden"
          >
            <span className="relative z-10">{t('hero.exploreTeams')}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </a>
          <a 
            href="#leyendas" 
            className="btn-secondary text-lg px-10 py-5 hover-lift group relative overflow-hidden"
          >
            <span className="relative z-10">{t('hero.legendsOfDrift')}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/10 to-red-500/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </a>
        </div>
        
        {/* Enhanced stats section with interactive cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="interactive-card text-center hover-lift group">
            <div className="card-content">
              <div className="text-4xl font-black gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">15+</div>
              <div className="text-white/80 font-semibold text-lg">{t('home.stats.legendaryTeams')}</div>
              <div className="w-16 h-1 bg-gradient-to-r from-red-500 to-red-600 mx-auto mt-4 rounded-full group-hover:w-24 transition-all duration-300"></div>
            </div>
          </div>
          
          <div className="interactive-card text-center hover-lift group">
            <div className="card-content">
              <div className="text-4xl font-black gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">8</div>
              <div className="text-white/80 font-semibold text-lg">{t('home.stats.driftZones')}</div>
              <div className="w-16 h-1 bg-gradient-to-r from-red-500 to-red-600 mx-auto mt-4 rounded-full group-hover:w-24 transition-all duration-300"></div>
            </div>
          </div>
          
          <div className="interactive-card text-center hover-lift group">
            <div className="card-content">
              <div className="text-4xl font-black gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">∞</div>
              <div className="text-white/80 font-semibold text-lg">{t('home.stats.epicStories')}</div>
              <div className="w-16 h-1 bg-gradient-to-r from-red-500 to-red-600 mx-auto mt-4 rounded-full group-hover:w-24 transition-transform duration-300"></div>
            </div>
          </div>
        </div>
        
        {/* Additional interactive elements */}
        <div className="mt-16 flex justify-center">
          <div className="flex items-center gap-4 text-white/60 hover:text-red-500 transition-colors duration-300 cursor-pointer group">
            <div className="w-2 h-2 bg-red-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
            <span className="text-sm font-medium">{t('hero.scrollToExplore')}</span>
            <div className="w-2 h-2 bg-red-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
          </div>
        </div>
      </div>
      
      {/* Enhanced bottom accent line with animation */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-red-500 via-white to-red-500 animate-pulse"></div>
      
      {/* Corner decorative elements */}
      <div className="absolute top-6 left-6 w-3 h-3 bg-red-500 rounded-full opacity-80 animate-ping"></div>
      <div className="absolute top-6 right-6 w-3 h-3 bg-red-500 rounded-full opacity-80 animate-ping" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-6 left-6 w-3 h-3 bg-red-500 rounded-full opacity-80 animate-ping" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-6 right-6 w-3 h-3 bg-red-500 rounded-full opacity-80 animate-ping" style={{animationDelay: '3s'}}></div>
    </section>
  );
}


