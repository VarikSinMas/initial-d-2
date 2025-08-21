"use client";

import Image from "next/image";
import { useTranslation } from "@/context/TranslationContext";
import TakumiImg from "@/assets/takumi-fujiwara.webp";
import RyosukeImg from "@/assets/ryosuke-takahashi.webp";
import KeisukeImg from "@/assets/keisuke-takahashi.webp";
import BuntaImg from "@/assets/bunta-fujiwara.webp";
import KeiichiImg from "@/assets/keiichi-tsuchiya.webp";
import KunimitsuImg from "@/assets/kunimitsu-takahashi.webp";
import type { Team } from "@/data/teams";

const memberAvatarByName: Record<string, any> = {
  "Takumi Fujiwara": TakumiImg,
  "Ryosuke Takahashi": RyosukeImg,
  "Keisuke Takahashi": KeisukeImg,
  "Bunta Fujiwara": BuntaImg,
  "Keiichi Tsuchiya": KeiichiImg,
  "Kunimitsu Takahashi": KunimitsuImg,
};

interface TeamPageClientProps {
  team: Team;
}

export default function TeamPageClient({ team }: TeamPageClientProps) {
  const { t, translateTeamName, translateTeamZone, translateTeamDescription, translateCharacterName, translateContent } = useTranslation();
  
  return (
    <div className="space-y-8">
      {/* Team Header */}
      <div className="team-header">
        <h1 className="team-name">{translateTeamName(team.slug) || team.nombre}</h1>
        <div className="team-zone">{translateTeamZone(team.slug) || team.zona}</div>
        <p className="team-description">{translateTeamDescription(team.slug) || team.descripcion}</p>
        {team.historia && (
          <div className="mt-6">
            <h3 className="text-2xl font-bold text-white mb-3">{t('common.history')}</h3>
            <p className="text-white/80 leading-relaxed">{translateContent(`teams.${team.slug}.historia`, team.historia)}</p>
          </div>
        )}
        {team.filosofia && (
          <div className="mt-6">
            <h3 className="text-2xl font-bold text-white mb-3">{t('common.philosophy')}</h3>
            <p className="text-white/80 leading-relaxed">{translateContent(`teams.${team.slug}.filosofia`, team.filosofia)}</p>
          </div>
        )}
      </div>

      {/* Team Members */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-white text-center mb-8">
          {t('common.teamMembers')}
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {team.miembros.map((member, index) => (
            <div key={index} className="driver-card">
              {/* Driver Header */}
              <div className="driver-header">
                <div className="driver-avatar">
                  {memberAvatarByName[member.nombre] ? (
                    <Image src={memberAvatarByName[member.nombre]} alt={member.nombre} width={80} height={80} className="w-full h-full object-cover rounded-full" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center text-2xl text-white font-black">
                      {member.nombre.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="driver-info">
                  <h3 className="driver-name">{translateCharacterName(member.nombre) || member.nombre}</h3>
                  {member.apodo && (
                    <div className="text-red-400 font-semibold text-lg mb-1">"{member.apodo}"</div>
                  )}
                  {member.rol && (
                    <div className="driver-role">{translateContent('', member.rol)}</div>
                  )}
                </div>
              </div>

              {/* Driver Details Grid */}
              <div className="driver-details">
                {member.edad && (
                  <div className="driver-detail">
                    <span className="label">{t('common.age')}</span>
                    <span className="value">{member.edad} {t('common.years')}</span>
                  </div>
                )}
                {member.altura && (
                  <div className="driver-detail">
                    <span className="label">{t('common.height')}</span>
                    <span className="value">{member.altura}</span>
                  </div>
                )}
                {member.peso && (
                  <div className="driver-detail">
                    <span className="label">{t('common.weight')}</span>
                    <span className="value">{member.peso}</span>
                  </div>
                )}
                {member.especialidad && (
                  <div className="driver-detail">
                    <span className="label">{t('common.specialties')}</span>
                    <span className="value">{translateContent(`teams.${team.slug}.members.${index}.especialidad`, member.especialidad)}</span>
                  </div>
                )}
                {member.estilo && (
                  <div className="driver-detail">
                    <span className="label">{t('common.style')}</span>
                    <span className="value">{translateContent(`teams.${team.slug}.members.${index}.estilo`, member.estilo)}</span>
                  </div>
                )}
              </div>

              {/* Car Specifications */}
              {member.coche && (
                <div className="car-specs">
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                    <span className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      🚗
                    </span>
                    {member.coche.marca} {member.coche.modelo}
                    {member.coche.apodo && (
                      <span className="text-red-400 text-lg ml-2">"{member.coche.apodo}"</span>
                    )}
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {member.coche.motor && (
                      <div className="spec-item">
                        <span className="spec-label">{t('common.motor')}</span>
                        <span className="spec-value">{member.coche.motor}</span>
                      </div>
                    )}
                    {member.coche.potencia && (
                      <div className="spec-item">
                        <span className="spec-label">{t('common.power')}</span>
                        <span className="spec-value">{member.coche.potencia}</span>
                      </div>
                    )}
                    {member.coche.traccion && (
                      <div className="spec-item">
                        <span className="spec-label">{t('common.traction')}</span>
                        <span className="spec-value">{translateContent('', member.coche.traccion)}</span>
                      </div>
                    )}
                    {member.coche.transmision && (
                      <div className="spec-item">
                        <span className="spec-label">{t('common.transmission')}</span>
                        <span className="spec-value">{translateContent('', member.coche.transmision)}</span>
                      </div>
                    )}
                    {member.coche.color && (
                      <div className="spec-item">
                        <span className="spec-label">{t('common.color')}</span>
                        <span className="spec-value">{translateContent('', member.coche.color)}</span>
                      </div>
                    )}
                    {member.coche.año && (
                      <div className="spec-item">
                        <span className="spec-label">{t('common.year')}</span>
                        <span className="spec-value">{member.coche.año}</span>
                      </div>
                    )}
                  </div>

                  {member.coche.modificaciones && member.coche.modificaciones.length > 0 && (
                    <div className="mt-4">
                      <h5 className="text-lg font-bold text-white mb-3">{t('common.modifications')}</h5>
                      <div className="flex flex-wrap gap-2">
                        {member.coche.modificaciones.map((mod, modIndex) => (
                          <span 
                            key={modIndex}
                            className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm font-medium border border-red-500/30"
                          >
                            {translateContent('', mod)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Biography */}
              {member.biografia && (
                <div className="driver-bio">
                  <h4 className="text-lg font-bold text-white mb-3">{t('common.biography')}</h4>
                  <p>{translateContent(`teams.${team.slug}.members.${index}.biografia`, member.biografia)}</p>
                </div>
              )}

              {/* Achievements */}
              {member.logros && member.logros.length > 0 && (
                <div className="driver-achievements">
                  <h4 className="text-lg font-bold text-white mb-3">{t('common.achievements')}</h4>
                  <ul className="space-y-2">
                    {(translateContent(`teams.${team.slug}.members.${index}.logros`, member.logros as any) as string[]).map((logro, logroIndex) => (
                      <li key={logroIndex} className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-white/80">{logro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Curiosities */}
              {member.curiosidades && member.curiosidades.length > 0 && (
                <div className="driver-curiosities">
                  <h4 className="text-lg font-bold text-white mb-3">{t('common.curiosities')}</h4>
                  <ul className="space-y-2">
                    {(translateContent(`teams.${team.slug}.members.${index}.curiosidades`, member.curiosidades as any) as string[]).map((curiosidad, curiosidadIndex) => (
                      <li key={curiosidadIndex} className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-white/80">{curiosidad}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* References */}
      {team.referencias && team.referencias.length > 0 && (
        <div className="mt-12 p-6 bg-black/20 rounded-2xl border border-red-500/20">
          <h3 className="text-xl font-bold text-white mb-4">{t('common.references')}</h3>
          <div className="space-y-2">
            {team.referencias.map((ref, index) => (
              <a
                key={index}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-red-400 hover:text-red-300 transition-colors duration-300"
              >
                {ref.titulo} →
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
