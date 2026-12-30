import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SPORT_GATEWAYS, ProductCategory } from '../data/sangaoData';
import { AnimatedRule, MagneticIcon, WordMaskHeading } from './WaverunInteractive';

interface SportGatewaysProps {
  onSelectCategory: (cat: ProductCategory) => void;
}

/**
 * Waverun Media expanding horizontal flex cards (.wr-expand-track):
 * - On desktop hover, hovered card expands (flex-grow: 2.15) smoothly compressing siblings
 * - Corner icon scales from 0 -> 1 with 150ms delay + magnetic pointer tracking (MagneticIcon)
 * - Real curated Google Drive photography of Sangão products in action
 */
export const SportGateways: React.FC<SportGatewaysProps> = ({ onSelectCategory }) => {
  const handleSelect = (cat: ProductCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById('produtos');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      aria-labelledby="titulo-modalidades"
      className="relative z-20 py-16 md:py-24 bg-black text-white"
    >
      <div className="eq-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono-tech text-xs uppercase text-white/55 mb-2">
              Escolha sua modalidade
            </p>
            <WordMaskHeading
              id="titulo-modalidades"
              as="h2"
              lines={['EQUIPAMENTOS POR MODALIDADE']}
              className="font-display font-black uppercase text-white text-[38px] sm:text-[52px] leading-[0.94]"
            />
          </div>
          <button
            type="button"
            onClick={() => handleSelect('Todos')}
            className="wr-line-link font-mono-tech text-xs uppercase text-white/80 hover:text-white self-start md:self-auto cursor-pointer"
          >
            Ver todo o catálogo
          </button>
        </div>

        {/* Waverun Expanding Flex Row on Desktop, 2-col Grid on Mobile */}
        <div className="wr-expand-track grid grid-cols-1 sm:grid-cols-2 lg:flex gap-3.5 lg:h-[520px]">
          {SPORT_GATEWAYS.map((sport) => (
            <button
              key={sport.id}
              type="button"
              onClick={() => handleSelect(sport.categoryFilter)}
              className="wr-expand-card group relative editorial-frame rounded-2xl h-[360px] lg:h-full w-full text-left border border-white/10 cursor-pointer focus-visible:outline-2"
            >
              <img
                src={sport.image}
                alt={`Equipamentos reais Sangão Redes para ${sport.name}`}
                loading="lazy"
                decoding="async"
                width={640}
                height={800}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Dark gradient scrim keeping typography sharp */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15 group-hover:from-black/85 transition-colors duration-300"
              />

              {/* Top-left numeric index */}
              <span className="absolute top-5 left-5 font-mono-tech text-[11px] text-white/70">
                {sport.code}
              </span>

              {/* Bottom content shifts gently on hover (Waverun .slider__title feel) */}
              <div className="absolute bottom-6 left-6 right-16 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5">
                <h3 className="font-display font-black uppercase text-[32px] lg:text-[38px] leading-[0.95] text-white">
                  {sport.name}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-white/75 line-clamp-2 max-w-[340px]">
                  {sport.subtitle}
                </p>
              </div>

              {/* Waverun Corner Icon: scales 0 -> 1 with 150ms delay + magnetic mouse pull */}
              <span
                className="wr-corner-icon absolute bottom-5 right-5 w-11 h-11 rounded-xl bg-white text-black flex items-center justify-center"
                aria-hidden="true"
              >
                <MagneticIcon strength={10} scale={1.2}>
                  <ArrowUpRight className="w-5 h-5" />
                </MagneticIcon>
              </span>
            </button>
          ))}
        </div>

        <AnimatedRule className="mt-16 md:mt-20" />
      </div>
    </section>
  );
};
