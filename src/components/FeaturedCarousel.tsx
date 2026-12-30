import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { COMPANY_INFO, ProductItem } from '../data/sangaoData';
import { ProductCardMedia } from './ProductCardMedia';
import { MagneticIcon } from './WaverunInteractive';

interface FeaturedCarouselProps {
  products: ProductItem[];
  onSelectProduct: (product: ProductItem) => void;
}

const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

/**
 * Dark luxury horizontal product rail with Equinox rectangular magnetic arrow buttons.
 */
export const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({
  products,
  onSelectProduct,
}) => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollButtons = () => {
    const el = railRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  const scrollRail = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      aria-labelledby="titulo-destaques-ml"
      className="relative z-20 py-14 md:py-20 bg-black text-white"
    >
      <div className="eq-container">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono-tech text-xs uppercase text-[#FE0008] mb-2">
              Loja Oficial Mercado Livre #{COMPANY_INFO.mlStoreId}
            </p>
            <h2
              id="titulo-destaques-ml"
              className="font-display font-black uppercase text-[34px] md:text-[46px] leading-[0.94] text-white"
            >
              DESTAQUES DE FÁBRICA
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={COMPANY_INFO.mlStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase text-white/80 hover:text-white mr-3 wr-line-link"
            >
              Abrir Loja Oficial
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              disabled={!canPrev}
              aria-label="Voltar destaques"
              className="w-11 h-11 border border-white/25 hover:border-white disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <MagneticIcon strength={7} scale={1.18}>
                <ChevronLeft className="w-5 h-5" />
              </MagneticIcon>
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              disabled={!canNext}
              aria-label="Avançar destaques"
              className="w-11 h-11 border border-white/25 hover:border-white disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <MagneticIcon strength={7} scale={1.18}>
                <ChevronRight className="w-5 h-5" />
              </MagneticIcon>
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          onScroll={updateScrollButtons}
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {products.map((item) => (
            <article
              key={item.id}
              className="group shrink-0 w-[78vw] sm:w-[44vw] md:w-[31vw] lg:w-[26vw] xl:w-[22.5vw] snap-start flex flex-col rounded-xl overflow-hidden bg-[#0B0B0D] border border-white/10 hover:border-white/35 transition-colors"
            >
              <ProductCardMedia
                product={item}
                onOpenModal={() => onSelectProduct(item)}
                priorityLoad
              />

              <button
                type="button"
                onClick={() => onSelectProduct(item)}
                className="p-4 text-left flex flex-col flex-1 cursor-pointer"
              >
                <span className="font-mono-tech text-[10px] uppercase text-[#FE0008] mb-1">
                  {item.category}
                </span>
                <h3 className="text-[15px] font-medium text-white leading-snug line-clamp-2 group-hover:text-white/85">
                  {item.name}
                </h3>

                <div className="mt-auto pt-4">
                  {item.price !== null ? (
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-[17px] font-semibold text-white tabular-nums">
                        {formatBRL(item.price)}
                      </span>
                      {item.originalPrice && (
                        <span className="text-xs text-white/45 line-through tabular-nums">
                          {formatBRL(item.originalPrice)}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-sm font-semibold text-white/90">
                      Orçamento sob medida
                    </span>
                  )}
                  {item.installments && (
                    <p className="text-xs text-white/55 mt-0.5">{item.installments}</p>
                  )}
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
