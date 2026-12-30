import React, { useEffect, useRef } from 'react';
import { ProductCategory } from '../data/sangaoData';

interface Hero3DScrollProps {
  onSelectCategory?: (cat: ProductCategory) => void;
}

/**
 * Clean Awwwards-grade Full-Stage Editorial Hero featuring:
 * 1) High-impact architectural studio/arena photography of the flagship Sangão products
 *    (official black 4-band net with red/white logo, powder-coated steel posts,
 *    Mikasa FT-5 ball, Sangão beach tennis racket & balls, red #FE0008 court tape,
 *    and perimeter containment net in deep obsidian studio depth).
 * 2) Zero text overlay, zero white ribbon — pure visual flagship showcase.
 * 3) Exact Equinox Curtain-Over-Parallax scroll mechanics:
 *    Inner stage shifts smoothly downward at 65% of scroll speed while the solid #000000
 *    Manifesto section glides over it like a curtain.
 */
export const Hero3DScroll: React.FC<Hero3DScrollProps> = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const outerParallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      if (!sectionRef.current || !outerParallaxRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const h = Math.max(1, sectionRef.current.offsetHeight);
      const scrolledPast = Math.max(0, Math.min(h, 92 - rect.top));
      const shiftPx = scrolledPast * 0.65;
      const scale = 1 + (scrolledPast / h) * 0.045;
      outerParallaxRef.current.style.transform = `translate3d(0, ${shiftPx.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label="Principais produtos Sangão Redes Esportivas"
      className="relative z-10 w-full h-[520px] sm:h-[640px] md:h-[calc(100svh-92px)] md:min-h-[580px] md:max-h-[920px] bg-black overflow-hidden"
    >
      <div className="relative w-full h-full border-x-[8px] border-b-[8px] sm:border-x-[16px] sm:border-b-[16px] border-black bg-black overflow-hidden">
        <div
          ref={outerParallaxRef}
          className="relative w-full h-full will-change-transform origin-center"
        >
          <img
            src="/images/hero-awwwards-sangao.jpg"
            alt="Rede oficial 4 faixas preta Sangão Redes Esportivas em proporção real tensionada entre postes de aço preto sobre areia nivelada com fita vermelha de demarcação e bola de futevôlei"
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Subtle bottom-edge blend into the solid #000000 manifesto curtain below */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0) 100%)',
          }}
        />
      </div>
    </section>
  );
};
