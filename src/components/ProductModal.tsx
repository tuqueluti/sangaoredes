import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Film, Play, Plus, ShieldCheck, Truck, X } from 'lucide-react';
import { COMPANY_INFO, ProductItem, ProductMediaSlide } from '../data/sangaoData';
import { EquinoxButton, MagneticIcon } from './WaverunInteractive';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  inQuote: boolean;
  onToggleQuote: (product: ProductItem) => void;
}

const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  inQuote,
  onToggleQuote,
}) => {
  const slides = useMemo<ProductMediaSlide[]>(() => {
    if (!product) return [];
    if (product.media && product.media.length > 0) return product.media;
    return [
      {
        type: 'image',
        src: product.image,
        alt: product.name,
        fit: product.imageFit ?? 'cover',
        label: product.channel === 'mercadolivre' ? 'Foto Mercado Livre' : 'Foto Real',
      },
    ];
  }, [product]);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (slides.length > 1 && e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }
      if (slides.length > 1 && e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose, slides.length]);

  if (!product) return null;

  const activeSlide = slides[activeIndex] ?? slides[0];
  const isContain = (activeSlide.fit ?? product.imageFit) === 'contain';
  const waDirectUrl = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(product.whatsappText)}`;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-produto-titulo"
      onClick={onClose}
    >
      <div
        className="relative bg-[#0B0B0D] text-white border border-white/20 rounded-2xl w-full max-w-[1020px] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do produto"
          className="absolute top-3 right-3 z-30 w-10 h-10 rounded-lg bg-black/85 border border-white/20 hover:border-white text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <MagneticIcon strength={7} scale={1.18}>
            <X className="w-5 h-5" />
          </MagneticIcon>
        </button>

        {/* Left Interactive Photo + Video Carousel Stage */}
        <div className="md:col-span-7 flex flex-col bg-black border-b md:border-b-0 md:border-r border-white/12">
          <div
            className={`relative flex items-center justify-center aspect-[4/4] sm:aspect-[5/4] md:aspect-auto md:flex-1 min-h-[300px] md:min-h-[460px] overflow-hidden ${
              activeSlide.type === 'video'
                ? 'bg-black p-0'
                : isContain
                  ? 'bg-[#FBFBFB] p-6'
                  : 'bg-black p-0'
            }`}
          >
            {activeSlide.type === 'video' ? (
              <video
                key={activeSlide.src}
                src={activeSlide.src}
                poster={activeSlide.poster}
                controls
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full max-h-[540px] object-contain bg-black"
              />
            ) : (
              <img
                key={activeSlide.src}
                src={activeSlide.src}
                alt={activeSlide.alt ?? product.name}
                className={
                  isContain
                    ? 'w-full h-full max-h-[480px] object-contain'
                    : 'w-full h-full object-cover object-center'
                }
              />
            )}

            {/* Top-left media source tag & slide counter */}
            <div className="absolute top-3 left-3 z-20 flex items-center gap-2 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/85 border border-white/15 px-3 py-1 font-mono-tech text-[10px] uppercase text-white">
                {activeSlide.type === 'video' && (
                  <Film className="w-3 h-3 text-[#FE0008]" aria-hidden="true" />
                )}
                <span>
                  {activeSlide.label ??
                    (activeSlide.type === 'video' ? 'Vídeo do Produto' : 'Galeria Oficial')}
                </span>
              </span>
              {slides.length > 1 && (
                <span className="rounded-full bg-black/80 border border-white/15 px-2.5 py-1 font-mono-tech text-[10px] text-white/85 tabular-nums">
                  {activeIndex + 1} / {slides.length}
                </span>
              )}
            </div>

            {/* Prev / Next Carousel Buttons */}
            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Mídia anterior"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/80 hover:bg-[#FE0008] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Próxima mídia"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/80 hover:bg-[#FE0008] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Interactive Thumbnail Strip (Photos + Videos) */}
          {slides.length > 1 && (
            <div className="bg-black border-t border-white/10 p-3 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
              {slides.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                const thumbSrc = slide.type === 'video' ? slide.poster ?? product.image : slide.src;
                return (
                  <button
                    key={`${slide.src}-${idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={
                      slide.type === 'video'
                        ? `Reproduzir vídeo ${idx + 1}`
                        : `Ver foto ${idx + 1}`
                    }
                    className={`relative shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#FE0008] opacity-100 scale-[1.03]'
                        : 'border-white/15 opacity-60 hover:opacity-100'
                    } ${slide.fit === 'contain' && slide.type === 'image' ? 'bg-[#FBFBFB] p-1' : 'bg-[#121216]'}`}
                  >
                    <img
                      src={thumbSrc}
                      alt={slide.label ?? `Miniatura ${idx + 1}`}
                      className={`w-full h-full ${
                        slide.fit === 'contain' && slide.type === 'image'
                          ? 'object-contain'
                          : 'object-cover'
                      }`}
                    />
                    {slide.type === 'video' && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-black/45 flex items-center justify-center"
                      >
                        <span className="w-7 h-7 rounded-full bg-[#FE0008] text-white flex items-center justify-center shadow-md">
                          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Specs & Purchase Actions */}
        <div className="md:col-span-5 p-5 md:p-6 flex flex-col justify-between max-h-[88vh] overflow-y-auto bg-[#0B0B0D]">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[10px] uppercase pr-8">
              <span className="text-[#FE0008]">{product.category}</span>
              <span className="text-white/30">•</span>
              <span className="text-white/55">SKU {product.sku}</span>
            </div>

            <h3
              id="modal-produto-titulo"
              className="mt-1.5 font-display font-black uppercase text-2xl sm:text-[26px] text-white leading-[1.04]"
            >
              {product.name}
            </h3>

            <div className="mt-3">
              {product.price !== null ? (
                <div>
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="text-2xl font-bold text-white tabular-nums">
                      {formatBRL(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-base text-white/45 line-through tabular-nums">
                        {formatBRL(product.originalPrice)}
                      </span>
                    )}
                    {product.discountLabel && (
                      <span className="font-mono-tech text-[10px] uppercase text-[#FBFBFB] bg-[#FE0008] px-2 py-0.5 rounded-sm">
                        {product.discountLabel}
                      </span>
                    )}
                  </div>
                  {product.installments && (
                    <p className="text-xs text-white/60 mt-0.5">{product.installments}</p>
                  )}
                </div>
              ) : (
                <p className="text-sm font-semibold text-[#FBFBFB]">
                  Preço sob consulta conforme dimensões ou personalização
                </p>
              )}
            </div>

            <p className="mt-3 text-[13.5px] text-white/75 leading-relaxed">{product.description}</p>

            <ul className="mt-4 space-y-1.5 border-t border-white/15 pt-3.5">
              {product.specs.map((spec) => (
                <li key={spec} className="flex items-start gap-2 text-[13px] text-white/90">
                  <Check className="w-4 h-4 text-[#FE0008] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-3 font-mono-tech text-[10px] uppercase text-[#B3B3B3] border-t border-white/15 pt-3.5">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#FE0008]" aria-hidden="true" />
                Garantia de fábrica 3 a 6 meses
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#FE0008]" aria-hidden="true" />
                Envio para todo o Brasil
              </span>
            </div>
          </div>

          <div className="mt-5 pt-3.5 border-t border-white/15 flex flex-col gap-2">
            {product.channel === 'mercadolivre' && (
              <EquinoxButton href={product.url} external variant="solid-light" className="w-full">
                Comprar no Mercado Livre
              </EquinoxButton>
            )}

            <EquinoxButton
              href={waDirectUrl}
              external
              variant={product.channel === 'whatsapp' ? 'solid-light' : 'outlined-light'}
              className="w-full"
            >
              Orçamento no WhatsApp
            </EquinoxButton>

            <button
              type="button"
              onClick={() => onToggleQuote(product)}
              className="h-11 w-full rounded-md border border-white/25 hover:border-white text-xs font-mono-tech uppercase text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {inQuote ? (
                <>
                  <Check className="w-4 h-4 text-[#FE0008]" aria-hidden="true" />
                  <span>Na sua lista de orçamento</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Adicionar à lista de orçamento</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
