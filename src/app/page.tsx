"use client";

import Hero from "@/components/Hero";
import Image from "next/image";
import { legends } from "@/data/legends";
import TakumiImg from "@/assets/takumi-fujiwara.webp";
import RyosukeImg from "@/assets/ryosuke-takahashi.webp";
import KeisukeImg from "@/assets/keisuke-takahashi.webp";
import BuntaImg from "@/assets/bunta-fujiwara.webp";
import KeiichiImg from "@/assets/keiichi-tsuchiya.webp";
import KunimitsuImg from "@/assets/kunimitsu-takahashi.webp";
import { useTranslation } from "@/context/TranslationContext";

export default function Home() {
  const { t, translateCharacterName } = useTranslation();
  const keiichi = legends.find((l) => l.slug === "keiichi-tsuchiya");
  const kunimitsu = legends.find((l) => l.slug === "kunimitsu-takahashi");
  return (
    <div className="space-y-20 max-w-7xl mx-auto">
      <Hero />
      
      {/* Equipos Section */}
      <section id="equipos" className="space-y-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6 brightness-110">
            {t('home.exploreTeams')}
          </h2>
          <p className="text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed font-medium">
            {t('home.exploreTeamsDesc')}
          </p>
        </div>
        
        {/* Enhanced feature cards with spectacular design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="interactive-card group hover-lift">
            <div className="card-content text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mb-8 mx-auto border-4 border-red-500/60 shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                <Image src={TakumiImg} alt="Takumi Fujiwara" width={96} height={96} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-red-400 transition-colors duration-300">{t('home.legendaryTeams')}</h3>
              <p className="text-white/80 leading-relaxed text-lg mb-6">
                {t('home.legendaryTeamsDesc')}
              </p>
              <div className="w-full h-1 bg-gradient-to-r from-red-500/30 to-red-600/30 rounded-full group-hover:from-red-500 group-hover:to-red-600 transition-all duration-500"></div>
            </div>
          </div>
          
          <div className="interactive-card group hover-lift">
            <div className="card-content text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mb-8 mx-auto border-4 border-red-600/60 shadow-2xl group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
                <Image src={KeisukeImg} alt="Keisuke Takahashi" width={96} height={96} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-red-400 transition-colors duration-300">{t('home.driftZones')}</h3>
              <p className="text-white/80 leading-relaxed text-lg mb-6">
                {t('home.driftZonesDesc')}
              </p>
              <div className="w-full h-1 bg-gradient-to-r from-red-500/30 to-red-600/30 rounded-full group-hover:from-red-500 group-hover:to-red-600 transition-all duration-500"></div>
            </div>
          </div>
          
          <div className="interactive-card group hover-lift">
            <div className="card-content text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mb-8 mx-auto border-4 border-red-500/60 shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                <Image src={RyosukeImg} alt="Ryosuke Takahashi" width={96} height={96} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-red-400 transition-colors duration-300">{t('home.featuredMembers')}</h3>
              <p className="text-white/80 leading-relaxed text-lg mb-6">
                {t('home.featuredMembersDesc')}
              </p>
              <div className="w-full h-1 bg-gradient-to-r from-red-500/30 to-red-600/30 rounded-full group-hover:from-red-500 group-hover:to-red-600 transition-all duration-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Personajes Principales Section */}
      <section id="personajes" className="space-y-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6 brightness-110">
            {t('home.mainCharacters')}
          </h2>
          <p className="text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed font-medium">
            {t('home.mainCharactersDesc')}
          </p>
        </div>
        
        {/* Spectacular main characters grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="interactive-card group hover-lift">
            <div className="card-content">
              <div className="flex items-start gap-8">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-red-500/60 shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <Image src={TakumiImg} alt="Takumi Fujiwara" width={96} height={96} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-3 text-white group-hover:text-red-400 transition-colors duration-300">{t('characters.takumi.name')}</h3>
                  <p className="text-white/80 leading-relaxed text-lg mb-6">
                    {t('characters.takumi.description')}
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      {t('characters.takumi.tags.0')}
                    </span>
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      {t('characters.takumi.tags.1')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="interactive-card group hover-lift">
            <div className="card-content">
              <div className="flex items-start gap-8">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-red-600/60 shadow-2xl group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
                  <Image src={KeisukeImg} alt="Keisuke Takahashi" width={96} height={96} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-3 text-white group-hover:text-red-400 transition-colors duration-300">{t('characters.keisuke.name')}</h3>
                  <p className="text-white/80 leading-relaxed text-lg mb-6">
                    {t('characters.keisuke.description')}
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      {t('characters.keisuke.tags.0')}
                    </span>
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      {t('characters.keisuke.tags.1')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="interactive-card group hover-lift">
            <div className="card-content">
              <div className="flex items-start gap-8">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-red-500/60 shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <Image src={RyosukeImg} alt="Ryosuke Takahashi" width={96} height={96} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-3 text-white group-hover:text-red-400 transition-colors duration-300">{t('characters.ryosuke.name')}</h3>
                  <p className="text-white/80 leading-relaxed text-lg mb-6">
                    {t('characters.ryosuke.description')}
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      {t('characters.ryosuke.tags.0')}
                    </span>
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      {t('characters.ryosuke.tags.1')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="interactive-card group hover-lift">
            <div className="card-content">
              <div className="flex items-start gap-8">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-red-500/60 shadow-2xl group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
                  <Image src={BuntaImg} alt="Bunta Fujiwara" width={96} height={96} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-3 text-white group-hover:text-red-400 transition-colors duration-300">{t('characters.bunta.name')}</h3>
                  <p className="text-white/80 leading-relaxed text-lg mb-6">
                    {t('characters.bunta.description')}
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      {t('characters.bunta.tags.0')}
                    </span>
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      {t('characters.bunta.tags.1')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leyendas Section */}
      <section id="leyendas" className="space-y-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6 brightness-110">
            {t('home.legendsOfDrifting')}
          </h2>
          <p className="text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed font-medium">
            {t('home.legendsOfDriftingDesc')}
          </p>
        </div>
        
        {/* Enhanced legend cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="interactive-card group hover-lift">
            <div className="card-content">
              <div className="flex items-start gap-8">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-red-500/60 shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <Image src={KeiichiImg} alt="Keiichi Tsuchiya" width={96} height={96} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-3 text-white group-hover:text-red-400 transition-colors duration-300">{t('legends.keiichi.name')}</h3>
                  <p className="text-white/80 leading-relaxed text-lg mb-6">
                    {t('legends.keiichi.description')}
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      {t('legends.keiichi.tags.0')}
                    </span>
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      {t('legends.keiichi.tags.1')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="interactive-card group hover-lift">
            <div className="card-content">
              <div className="flex items-start gap-8">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-red-600/60 shadow-2xl group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500">
                  <Image src={KunimitsuImg} alt="Kunimitsu Takahashi" width={96} height={96} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-black mb-3 text-white group-hover:text-red-400 transition-colors duration-300">{t('legends.kunimitsu.name')}</h3>
                  <p className="text-white/80 leading-relaxed text-lg mb-6">
                    {t('legends.kunimitsu.description')}
                  </p>
                  <div className="flex gap-3 flex-wrap">
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      {t('legends.kunimitsu.tags.0')}
                    </span>
                    <span className="px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-bold border border-red-500/30 group-hover:bg-red-500 group-hover:text-white transition-all duration-300">
                      {t('legends.kunimitsu.tags.1')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
