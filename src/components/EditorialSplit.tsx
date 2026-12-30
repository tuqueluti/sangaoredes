import React from 'react';
import { COMPANY_INFO, FOUR_PILLARS, ProductItem } from '../data/sangaoData';
import { PILLAR_ICONS } from './BrandIcons';
import { SangaoInteractiveMesh } from './SangaoInteractiveMesh';
import { AnimatedRule, EquinoxButton, MagneticIcon, WordMaskHeading } from './WaverunInteractive';

interface EditorialSplitProps {
  futsangaoProduct: ProductItem;
  onSelectProduct: (product: ProductItem) => void;
}

/**
 * Equinox Curtain Section strictly aligned to the Sangão Brand Manual (41 pages):
 * 1) Official Manifesto ("A rede que conecta o esporte." / Desde 1996 · Araranguá · Brasil +)
 *    with diagonal net-mesh graphic & subtle pulsing red #FE0008 connection nodes (Pages 1, 4, 8, 21, 38, 40)
 * 2) Fisicamente vs. Simbolicamente Brand Concept split (Page 8 & 37)
 * 3) Asymmetric 2-column feature ("Conectando pessoas ao esporte" — Emotional Signature, Page 18)
 * 4) Monumental Futsangão Spotlight + 4 Factory Pillars with brand icons
 */
export const EditorialSplit: React.FC<EditorialSplitProps> = ({
  futsangaoProduct,
  onSelectProduct,
}) => {
  return (
    <div className="relative z-20 bg-black text-[#FBFBFB]">
      {/* 1. Official Brand Manifesto Curtain with Diagonal Net Mesh & Pulsing Connection Nodes */}
      <section
        aria-labelledby="titulo-manifesto"
        className="relative overflow-hidden pt-20 md:pt-28 pb-16 md:pb-24 bg-black sangao-mesh-bg"
      >
        {/* Subtle top-right red ambient glow & official network nodes graphic (Manual Pages 5, 21, 40) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FE0008 0%, rgba(0,0,0,0) 70%)' }}
        />

        <div className="eq-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-[2px] w-8 bg-[#FE0008]" aria-hidden="true" />
                <p className="font-mono-tech text-[11px] sm:text-xs uppercase text-[#FE0008]">
                  Desde 1996 · Araranguá · Santa Catarina · Brasil +
                </p>
              </div>

              <WordMaskHeading
                id="titulo-manifesto"
                as="h1"
                indentFirstLine
                lines={['A REDE QUE CONECTA', 'O ESPORTE.']}
                className="font-display font-black uppercase text-[#FBFBFB] text-[38px] sm:text-[56px] lg:text-[78px] leading-[0.95] tracking-[-0.03em] max-w-[1100px]"
              />

              <p className="mt-7 md:ml-[12%] text-lg md:text-xl font-medium text-[#FBFBFB] max-w-[660px] leading-snug">
                {COMPANY_INFO.conceptDivider}
              </p>

              <p className="mt-4 md:ml-[12%] text-base text-[#B3B3B3] max-w-[660px] leading-relaxed">
                {COMPANY_INFO.originStory}
              </p>

              <div className="mt-8 md:ml-[12%] flex flex-wrap items-center gap-3.5">
                <EquinoxButton href="#produtos" variant="solid-red">
                  Explorar Produtos
                </EquinoxButton>
                <EquinoxButton
                  href={COMPANY_INFO.whatsappQuoteUrl}
                  external
                  variant="outlined-light"
                >
                  Falar com a Fábrica
                </EquinoxButton>
              </div>
            </div>

            {/* Right Column: Interactive Mouse-Reactive Sangão Logo Net Weave + 3 Heritage Facts */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              <div className="rounded-2xl bg-black border border-white/12 p-3 sm:p-4 overflow-hidden">
                <SangaoInteractiveMesh className="rounded-xl" />
                <p className="mt-2.5 font-mono-tech text-[10px] uppercase text-[#B3B3B3] text-center">
                  Tramas da Rede · Passe o mouse para interagir
                </p>
              </div>

              <div className="grid grid-cols-3 lg:grid-cols-1 gap-3">
                <div className="rounded-xl bg-black border border-white/12 p-4 flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-1">
                  <span className="font-display font-black text-2xl sm:text-3xl text-[#FE0008]">
                    1996
                  </span>
                  <span className="text-xs text-[#B3B3B3]">Ano de fundação</span>
                </div>
                <div className="rounded-xl bg-black border border-white/12 p-4 flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-1">
                  <span className="font-display font-black text-lg sm:text-xl text-[#FBFBFB]">
                    ARARANGUÁ
                  </span>
                  <span className="text-xs text-[#B3B3B3]">Santa Catarina · Brasil</span>
                </div>
                <div className="rounded-xl bg-black border border-white/12 p-4 flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-1">
                  <span className="font-display font-black text-xl sm:text-2xl text-[#FE0008]">
                    BRASIL +
                  </span>
                  <span className="text-xs text-[#B3B3B3]">Presença dentro e fora do país</span>
                </div>
              </div>
            </div>
          </div>

          {/* Fisicamente vs Simbolicamente (Manual Page 8) */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#0E0E11] border border-white/10 p-7 sm:p-8">
              <span className="font-mono-tech text-[10px] uppercase text-[#B3B3B3]">
                Fisicamente
              </span>
              <p className="mt-3 font-display font-extrabold text-2xl sm:text-3xl text-[#B3B3B3] leading-tight">
                Uma rede divide uma quadra.
              </p>
              <p className="mt-2 text-sm text-[#B3B3B3]/80">
                Duas metades. Dois lados. Uma linha no meio.
              </p>
            </div>

            <div className="rounded-2xl bg-[#180507] border border-[#FE0008]/35 p-7 sm:p-8">
              <span className="font-mono-tech text-[10px] uppercase text-[#FE0008]">
                Simbolicamente
              </span>
              <p className="mt-3 font-display font-extrabold text-2xl sm:text-3xl text-[#FBFBFB] leading-tight">
                Ela conecta.
              </p>
              <p className="mt-2 text-sm text-[#FBFBFB]/80">
                Conecta pessoas · Conecta histórias · Conecta gerações · Conecta emoção e movimento.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="eq-container">
        <AnimatedRule />
      </div>

      {/* 2. Asymmetric 2-Column Editorial Feature (Emotional Signature: Conectando pessoas ao esporte) */}
      <section id="arenas" aria-labelledby="titulo-arenas" className="py-16 md:py-24 bg-black">
        <div className="eq-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="font-mono-tech text-xs uppercase text-[#FE0008] mb-3">
                {COMPANY_INFO.emotionalSignature}
              </p>
              <WordMaskHeading
                id="titulo-arenas"
                as="h2"
                lines={['NASCEMOS DO ESPORTE.', 'E NUNCA SAÍMOS DELE.']}
                className="font-display font-black uppercase text-[#FBFBFB] text-[34px] sm:text-[46px] leading-[0.95]"
              />
              <p className="mt-5 text-[15px] md:text-base text-[#B3B3B3] leading-relaxed">
                {COMPANY_INFO.arenasPitch}
              </p>
              <p className="mt-4 text-sm text-[#FBFBFB]/90 leading-relaxed border-l-2 border-[#FE0008] pl-4">
                {COMPANY_INFO.positioning}
              </p>
            </div>

            {/* Secondary crisp editorial thumbnail */}
            <div className="group max-w-[380px]">
              <div className="editorial-frame rounded-xl aspect-[4/3] w-full bg-[#121216] border border-white/10">
                <img
                  src="/images/produtos/rede-personalizada-real.jpg"
                  alt="Rede esportiva personalizada Sangão entregue para arena com logomarca na faixa lateral"
                  loading="lazy"
                  decoding="async"
                  width={880}
                  height={1100}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <p className="mt-3 font-mono-tech text-[11px] uppercase text-[#B3B3B3]">
                Redes personalizadas com logomarca · Costura industrial
              </p>
            </div>
          </div>

          {/* Right Column: Tall Vertical Heroic Arena Photograph */}
          <div className="lg:col-span-7">
            <div className="group relative editorial-frame rounded-2xl aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/4.6] w-full bg-[#121216] border border-white/10">
              <img
                src="/images/campaign-arenas.jpg"
                alt="Arena de futevôlei e beach tennis equipada com redes profissionais Sangão ao pôr do sol no litoral catarinense"
                loading="lazy"
                decoding="async"
                width={1080}
                height={1200}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1/2 hero-scrim-bottom pointer-events-none"
              />
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-[11px] uppercase text-[#FE0008]">
                    Contenção Lateral, Fundo &amp; Cobertura Aérea
                  </span>
                  <p className="mt-1 font-display font-extrabold uppercase text-2xl sm:text-3xl text-[#FBFBFB]">
                    Polietileno virgem malhas 4x4 e 5x5 sob medida
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="eq-container">
        <AnimatedRule />
      </div>

      {/* 3. Monumental Spotlight: FUTSANGÃO + 4 Factory Pillars */}
      <section aria-labelledby="titulo-spotlight-futsangao" className="py-16 md:py-24 bg-black sangao-mesh-bg">
        <div className="eq-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="mb-6">
                <img
                  src="/images/logos/futsangao-branca-vermelha.png"
                  alt="Logo oficial Futsangão"
                  width={989}
                  height={194}
                  loading="lazy"
                  decoding="async"
                  className="h-11 sm:h-14 md:h-[64px] w-auto object-contain"
                />
              </div>

              <p className="font-mono-tech text-xs uppercase text-[#FE0008] mb-4">
                Campeão de vendas · 6 variações de cor · R$ 520 (10x sem juros)
              </p>
              <WordMaskHeading
                id="titulo-spotlight-futsangao"
                as="h2"
                lines={['FUTSANGÃO', 'PORTÁTIL']}
                className="font-display font-black uppercase text-[#FBFBFB] text-[48px] sm:text-[74px] lg:text-[92px] leading-[1.04]"
              />
              <p className="mt-5 text-base md:text-lg text-[#B3B3B3] max-w-[560px] leading-relaxed">
                Leve o esporte para qualquer lugar. Monte sua quadra de futevôlei ou vôlei em
                minutos na praia, no gramado ou no quintal e comece o jogo com estrutura firme e
                envio direto pela Loja Oficial.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <EquinoxButton href={futsangaoProduct.url} external variant="solid-light">
                  Comprar no Mercado Livre
                </EquinoxButton>
                <EquinoxButton
                  onClick={() => onSelectProduct(futsangaoProduct)}
                  variant="outlined-light"
                >
                  Especificações
                </EquinoxButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="group editorial-frame rounded-2xl aspect-[4/5] w-full bg-black border border-white/12">
                <img
                  src="/images/produtos/futsangao-real.jpg"
                  alt="Redinha Futsangão armada no gramado ao sol com fita vermelha de demarcação e bola Mikasa FT-5"
                  loading="lazy"
                  decoding="async"
                  width={880}
                  height={1100}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4 Modern Brand-Matched Factory Pillars Strip */}
          <div id="pilares" className="mt-16 pt-12 border-t border-white/15">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FOUR_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.code}
                    className="group relative rounded-2xl bg-black border border-white/12 hover:border-[#FE0008]/60 transition-colors p-6 flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-12 h-12 rounded-xl bg-black border border-white/15 group-hover:border-[#FE0008]/75 flex items-center justify-center text-[#FBFBFB] transition-colors">
                        <MagneticIcon strength={10} scale={1.22}>
                          <Icon className="w-6 h-6" />
                        </MagneticIcon>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 font-display text-[11px] font-bold tracking-[0.04em] text-[#FBFBFB]">
                        <span className="text-[#FE0008]">{pillar.code}</span>
                        <span className="text-white/30">/</span>
                        <span>{pillar.tag}</span>
                      </span>
                    </div>

                    <h3 className="mt-5 font-display font-bold text-[21px] tracking-[-0.015em] text-[#FBFBFB]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#B3B3B3] leading-relaxed">{pillar.summary}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
