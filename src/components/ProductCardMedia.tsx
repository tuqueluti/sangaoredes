import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { ProductItem, ProductMediaSlide } from '../data/sangaoData';

interface ProductCardMediaProps {
  product: ProductItem;
  onOpenModal: () => void;
  showBadge?: boolean;
  priorityLoad?: boolean;
}

/**
 * Interactive card-level media carousel supporting both photos (exact Mercado Livre & real gallery)
 * and playable HTML5 video slides right inside product cards and carousels.
 */
export const ProductCardMedia: React.FC<ProductCardMediaProps> = ({
  product,
  onOpenModal,
  showBadge = true,
  priorityLoad = false,
}) => {
  const slides = useMemo<ProductMediaSlide[]>(() => {
    const base: ProductMediaSlide = {
      type: 'image',
      src: product.image,
      alt: product.name,
      fit: product.imageFit ?? 'cover',
    };
    if (!product.media || product.media.length === 0) return [base];
    // Start with the card's primary cover image, followed by the rest of the product gallery & videos
    const rest = product.media.filter((m) => m.src !== product.image);
    return [base, ...rest];
  }, [product]);

  const [index, setIndex] = useState(0);
  const current = slides[index] ?? slides[0];
  const hasMultiple = slides.length > 1;
  const hasVideo = slides.some((s) => s.type === 'video');
  const isContain = (current.fit ?? product.imageFit) === 'contain';

  const step = (dir: -1 | 1, e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev + dir + slides.length) % slides.length);
  };

  const jumpToVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vidIdx = slides.findIndex((s) => s.type === 'video');
    if (vidIdx >= 0) setIndex(vidIdx);
  };

  return (
    <div
      onClick={onOpenModal}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenModal();
        }
      }}
      aria-label={`Ver detalhes e galeria de ${product.name}`}
      className={`editorial-frame relative aspect-[4/5] w-full flex items-center justify-center cursor-pointer select-none ${
        current.type === 'video'
          ? 'bg-black p-0'
          : isContain
            ? 'bg-[#FBFBFB] p-4'
            : 'bg-[#141418] p-0'
      }`}
    >
      {current.type === 'video' ? (
        <video
          key={current.src}
          src={current.src}
          poster={current.poster}
          autoPlay
          muted
          loop
          playsInline
          controls
          onClick={(e) => e.stopPropagation()}
          className="w-full h-full object-cover bg-black"
        />
      ) : (
        <img
          src={current.src}
          alt={current.alt ?? product.name}
          loading={priorityLoad ? undefined : 'lazy'}
          decoding="async"
          width={480}
          height={600}
          className={
            isContain
              ? 'w-full h-full object-contain'
              : 'w-full h-full object-cover object-center'
          }
        />
      )}

      {showBadge && product.badge && (
        <span className="absolute top-3 left-3 bg-black/85 text-white font-mono-tech text-[10px] uppercase px-2.5 py-1 border border-white/15 pointer-events-none z-10">
          {product.badge}
        </span>
      )}

      {/* Video quick-jump pill */}
      {hasVideo && current.type !== 'video' && (
        <button
          type="button"
          onClick={jumpToVideo}
          aria-label={`Assistir vídeo de ${product.name}`}
          className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/85 hover:bg-[#FE0008] text-white border border-white/20 hover:border-[#FE0008] px-2.5 py-1 font-mono-tech text-[9px] uppercase transition-colors cursor-pointer"
        >
          <Play className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
          <span>Vídeo</span>
        </button>
      )}

      {/* Inline carousel arrows */}
      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={(e) => step(-1, e)}
            aria-label="Mídia anterior"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/75 hover:bg-[#FE0008] border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => step(1, e)}
            aria-label="Próxima mídia"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/75 hover:bg-[#FE0008] border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Compact slide dots */}
          <div
            className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5 bg-black/75 border border-white/15 rounded-full px-2 py-1"
            onClick={(e) => e.stopPropagation()}
          >
            {slides.slice(0, 6).map((s, sIdx) => (
              <button
                key={`${s.src}-${sIdx}`}
                type="button"
                aria-label={`Ver slide ${sIdx + 1}`}
                onClick={() => setIndex(sIdx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  sIdx === index
                    ? 'w-4 bg-[#FE0008]'
                    : s.type === 'video'
                      ? 'w-1.5 bg-white/85'
                      : 'w-1.5 bg-white/40 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
