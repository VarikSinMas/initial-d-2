"use client";

import Image from "next/image";
import { useTranslation } from "@/context/TranslationContext";
import TakumiImg from "@/assets/takumi-fujiwara.webp";
import RyosukeImg from "@/assets/ryosuke-takahashi.webp";
import KeisukeImg from "@/assets/keisuke-takahashi.webp";
import BuntaImg from "@/assets/bunta-fujiwara.webp";
import KeiichiImg from "@/assets/keiichi-tsuchiya.webp";
import KunimitsuImg from "@/assets/kunimitsu-takahashi.webp";
import type { Legend } from "@/data/legends";

const legendAvatarByName: Record<string, any> = {
  "Keiichi Tsuchiya": KeiichiImg,
  "Kunimitsu Takahashi": KunimitsuImg,
  "Ryosuke Takahashi": RyosukeImg,
  "Keisuke Takahashi": KeisukeImg,
  "Takumi Fujiwara": TakumiImg,
  "Bunta Fujiwara": BuntaImg,
};

interface LegendPageClientProps {
  legend: Legend;
}

export default function LegendPageClient({ legend }: LegendPageClientProps) {
  const { t, translateCharacterName, translateContent } = useTranslation();
  
  return (
    <div className="space-y-8">
      {/* Legend Header */}
      <div className="team-header">
        <div className="flex items-center gap-6 mb-6">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-red-500/60 flex-shrink-0 shadow-2xl">
            {legendAvatarByName[legend.nombre] ? (
              <Image src={legendAvatarByName[legend.nombre]} alt={legend.nombre} width={96} height={96} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-red-500 to-red-600"></div>
            )}
          </div>
          <div className="driver-info">
            <h3 className="text-2xl font-bold text-white mb-2">{translateCharacterName(legend.nombre) || legend.nombre}</h3>
            {legend.apodo && (
              <div className="text-red-400 font-semibold text-lg mb-1">"{legend.apodo}"</div>
            )}
            <div className="driver-role">{t('legends.motorsportLegend')}</div>
          </div>
        </div>

        {/* Personal Details */}
        <div className="driver-details">
          {legend.edad && (
            <div className="driver-detail">
              <span className="label">{t('common.age')}</span>
              <span className="value">{legend.edad} {t('common.years')}</span>
            </div>
          )}
          {legend.altura && (
            <div className="driver-detail">
              <span className="label">{t('common.height')}</span>
              <span className="value">{translateContent('', legend.altura)}</span>
            </div>
          )}
          {legend.peso && (
            <div className="driver-detail">
              <span className="label">{t('common.weight')}</span>
              <span className="value">{translateContent('', legend.peso)}</span>
            </div>
          )}
          {legend.nacionalidad && (
            <div className="driver-detail">
              <span className="label">{t('common.nationality')}</span>
              <span className="value">{translateContent('', legend.nacionalidad)}</span>
            </div>
          )}
          {legend.fechaNacimiento && (
            <div className="driver-detail">
              <span className="label">{t('common.birth')}</span>
              <span className="value">{translateContent('', legend.fechaNacimiento)}</span>
            </div>
          )}
          {legend.fechaFallecimiento && (
            <div className="driver-detail">
              <span className="label">{t('common.death')}</span>
              <span className="value">{translateContent('', legend.fechaFallecimiento)}</span>
            </div>
          )}
        </div>

        {/* Cars */}
        {legend.coches?.map((coche, i) => (
          <div key={i} className="car-specs">
            <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                🚗
              </span>
              {coche.marca} {coche.modelo}
              {coche.apodo && (
                <span className="text-red-400 text-lg ml-2">"{translateContent('', coche.apodo)}"</span>
              )}
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {coche.motor && (
                <div className="spec-item">
                  <span className="spec-label">{t('common.motor')}</span>
                  <span className="spec-value">{translateContent('', coche.motor)}</span>
                </div>
              )}
              {coche.potencia && (
                <div className="spec-item">
                  <span className="spec-label">{t('common.power')}</span>
                  <span className="spec-value">{translateContent('', coche.potencia)}</span>
                </div>
              )}
              {coche.traccion && (
                <div className="spec-item">
                  <span className="spec-label">{t('common.traction')}</span>
                  <span className="spec-value">{translateContent('', coche.traccion)}</span>
                </div>
              )}
              {coche.transmision && (
                <div className="spec-item">
                  <span className="spec-label">{t('common.transmission')}</span>
                  <span className="spec-value">{translateContent('', coche.transmision)}</span>
                </div>
              )}
              {coche.color && (
                <div className="spec-item">
                  <span className="spec-label">{t('common.color')}</span>
                  <span className="spec-value">{translateContent('', coche.color)}</span>
                </div>
              )}
              {coche.año && (
                <div className="spec-item">
                  <span className="spec-label">{t('common.year')}</span>
                  <span className="spec-value">{coche.año}</span>
                </div>
              )}
            </div>

            {coche.modificaciones && coche.modificaciones.length > 0 && (
              <div className="mt-4">
                <h5 className="text-lg font-bold text-white mb-3">{t('common.modifications')}</h5>
                <div className="flex flex-wrap gap-2">
                  {coche.modificaciones.map((mod, modIndex) => (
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
        ))}

        {/* Biography */}
        {legend.biografia && (
          <div className="driver-bio">
            <h4 className="text-lg font-bold text-white mb-3">{t('common.biography')}</h4>
            <p>{translateContent(`legends.${legend.slug}.biografia`, legend.biografia)}</p>
          </div>
        )}

        {/* Personality */}
        {legend.personalidad && (
          <div className="px-8 pb-6">
            <h4 className="text-lg font-bold text-white mb-3">{t('common.personality')}</h4>
            <p className="text-white/80 leading-relaxed">{translateContent(`legends.${legend.slug}.personalidad`, legend.personalidad)}</p>
          </div>
        )}

        {/* Philosophy */}
        {legend.filosofia && (
          <div className="px-8 pb-6">
            <h4 className="text-lg font-bold text-white mb-3">{t('common.philosophy')}</h4>
            <p className="text-white/80 leading-relaxed">{translateContent(`legends.${legend.slug}.filosofia`, legend.filosofia)}</p>
          </div>
        )}

        {/* Career Trajectory */}
        {legend.trayectoria && (
          <div className="px-8 pb-6">
            <h4 className="text-lg font-bold text-white mb-3">{t('common.trajectory')}</h4>
            <p className="text-white/80 leading-relaxed">{translateContent(`legends.${legend.slug}.trayectoria`, legend.trayectoria)}</p>
          </div>
        )}

        {/* Influence */}
        {legend.influencia && (
          <div className="px-8 pb-6">
            <h4 className="text-lg font-bold text-white mb-3">{t('common.influence')}</h4>
            <p className="text-white/80 leading-relaxed">{translateContent(`legends.${legend.slug}.influencia`, legend.influencia)}</p>
          </div>
        )}

        {/* Initial D Relationship */}
        {legend.relacionInitialD && (
          <div className="px-8 pb-6">
            <h4 className="text-lg font-bold text-white mb-3">{t('common.initialDRelation')}</h4>
            <p className="text-white/80 leading-relaxed">{translateContent(`legends.${legend.slug}.relacionInitialD`, legend.relacionInitialD)}</p>
          </div>
        )}

        {/* Legacy */}
        {legend.legado && (
          <div className="px-8 pb-6">
            <h4 className="text-lg font-bold text-white mb-3">{t('common.legacy')}</h4>
            <p className="text-white/80 leading-relaxed">{translateContent(`legends.${legend.slug}.legado`, legend.legado)}</p>
          </div>
        )}

        {/* Achievements */}
        {legend.logros && legend.logros.length > 0 && (
          <div className="px-8 pb-6">
            <h4 className="text-lg font-bold text-white mb-3">{t('common.achievements')}</h4>
            <ul className="space-y-2">
              {(translateContent(`legends.${legend.slug}.logros`, legend.logros) as string[]).map((logro, logroIndex) => (
                <li key={logroIndex} className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-white/80">{logro}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Specialties */}
        {legend.especialidades && legend.especialidades.length > 0 && (
          <div className="px-8 pb-6">
            <h4 className="text-lg font-bold text-white mb-3">{t('common.specialties')}</h4>
            <div className="flex flex-wrap gap-2">
              {legend.especialidades.map((especialidad, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm font-medium border border-red-500/30"
                >
                  {translateContent('', especialidad)}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Curiosities */}
        {legend.curiosidades && legend.curiosidades.length > 0 && (
          <div className="px-8 pb-6">
            <h4 className="text-lg font-bold text-white mb-3">{t('common.curiosities')}</h4>
            <ul className="space-y-2">
              {(translateContent(`legends.${legend.slug}.curiosidades`, legend.curiosidades) as string[]).map((curiosidad, curiosidadIndex) => (
                <li key={curiosidadIndex} className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-white/80">{curiosidad}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* References */}
      {legend.referencias && legend.referencias.length > 0 && (
        <div className="mt-12 p-6 bg-black/20 rounded-2xl border border-red-500/20">
          <h3 className="text-xl font-bold text-white mb-4">{t('common.references')}</h3>
          <div className="space-y-2">
            {legend.referencias.map((ref, index) => (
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
