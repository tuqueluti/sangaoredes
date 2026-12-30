import React from 'react';
import {
  BRAND_LOGOS,
  BRAND_VALUES,
  COMPANY_INFO,
  ENGINEERING_SPECS,
  SHARK_CAMPAIGNS,
} from '../data/sangaoData';
import { BRAND_VALUE_ICONS, ENGINEERING_ICONS, SharkFinEmblem } from './BrandIcons';
import { AnimatedRule, EquinoxButton, MagneticIcon, WordMaskHeading } from './WaverunInteractive';

/**
 * Engineering, Brand Essence (Missão, Visão e 5 Valores — Manual Pages 10-11),
 * and Official Mascot SHARK Community Strip (Manual Pages 30-36).
 */
export const EngineeringAndOrigin: React.FC = () => {
  return (
    <section
      id="diferenciais"
      aria-labelledby="titulo-engenharia"
      className="relative z-20 py-16 md:py-24 bg-black text-[#FBFBFB]"
    >
      <div className="eq-container">
        {/* 1. Materials Engineering Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-xs uppercase text-[#FE0008] mb-3">
              Engenharia de Materiais · {COMPANY_INFO.regionLabel}
            </p>
            <WordMaskHeading
              id="titulo-engenharia"
              as="h2"
              lines={['PROTEÇÃO UV.', 'ZERO FERRUGEM.']}
              className="font-display font-black uppercase text-[#FBFBFB] text-[40px] sm:text-[54px] leading-[1.02]"
            />
            <p className="mt-5 text-[15px] md:text-base text-[#B3B3B3] leading-relaxed">
              Cada rede produzida na matriz em Araranguá nasce para aguentar o sol forte e a
              maresia: polietileno virgem com proteção UV no fio, ilhós em latão niquelado
              antimarítimo e estruturas de aço protegidas por pintura eletrostática epóxi.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <EquinoxButton
                href={COMPANY_INFO.whatsappQuoteUrl}
                external
                variant="solid-light"
              >
                Consultar especificação
              </EquinoxButton>
              <EquinoxButton href="#contato" variant="outlined-light">
                Conhecer a fábrica
              </EquinoxButton>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="group editorial-frame rounded-2xl aspect-[4/3] w-full bg-[#121216] border border-white/15">
              <img
                src="/images/produtos/redes-protecao-sob-medida.jpg"
                alt="Detalhe em alta nitidez da malha trançada em polietileno virgem anti-UV, ilhós de latão niquelado e cabo de aço Sangão Redes na arena ao sol"
                loading="lazy"
                decoding="async"
                width={880}
                height={1100}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* 4 Engineering Metrics with Brand Rounded Icons + Waverun Magnetic Pull */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ENGINEERING_SPECS.map((spec, idx) => {
            const Icon = ENGINEERING_ICONS[idx % ENGINEERING_ICONS.length];
            return (
              <div
                key={spec.title}
                className="group rounded-2xl bg-[#0C0C0E] border border-white/10 hover:border-[#FE0008]/60 transition-colors p-7 md:p-8 flex flex-col"
              >
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl border border-white/15 group-hover:border-[#FE0008]/75 bg-black flex items-center justify-center text-[#FBFBFB] transition-colors">
                    <MagneticIcon strength={12} scale={1.25}>
                      <Icon className="w-6 h-6" />
                    </MagneticIcon>
                  </div>
                  <span className="font-display text-xs font-bold text-[#FE0008]">0{idx + 1}</span>
                </div>

                <span className="font-display font-extrabold text-[28px] md:text-[32px] leading-none tracking-[-0.02em] text-[#FBFBFB]">
                  {spec.metric}
                </span>
                <span className="mt-2 font-mono-tech text-[10px] uppercase text-[#B3B3B3]">
                  {spec.metricLabel}
                </span>
                <h3 className="mt-5 font-display text-[17px] font-bold text-[#FBFBFB]">
                  {spec.title}
                </h3>
                <p className="mt-2 text-sm text-[#B3B3B3] leading-relaxed">{spec.detail}</p>
              </div>
            );
          })}
        </div>

        <AnimatedRule className="my-16" />

        {/* 2. Missão, Visão & 5 Valores que não saem de quadra (Manual Pages 10-11) */}
        <div id="marca">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
            <div className="rounded-2xl bg-[#0D0D10] border border-white/10 p-7 md:p-9">
              <span className="font-mono-tech text-[11px] uppercase text-[#FE0008]">Missão</span>
              <p className="mt-3 text-base md:text-lg text-[#FBFBFB] leading-relaxed">
                {COMPANY_INFO.mission}
              </p>
            </div>
            <div className="rounded-2xl bg-[#0D0D10] border border-white/10 p-7 md:p-9">
              <span className="font-mono-tech text-[11px] uppercase text-[#FE0008]">Visão</span>
              <p className="mt-3 text-base md:text-lg text-[#FBFBFB] leading-relaxed">
                {COMPANY_INFO.vision}
              </p>
            </div>
          </div>

          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-mono-tech text-[11px] uppercase text-[#FE0008] mb-2">
                Valores da Marca
              </p>
              <h3 className="font-display font-black uppercase text-2xl sm:text-3xl text-[#FBFBFB]">
                CINCO COISAS QUE NÃO SAEM DE QUADRA
              </h3>
            </div>
            <p className="text-xs font-mono-tech uppercase text-[#B3B3B3]">
              Propósito: {COMPANY_INFO.purpose}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BRAND_VALUES.map((val, idx) => {
              const Icon = BRAND_VALUE_ICONS[idx % BRAND_VALUE_ICONS.length];
              return (
                <div
                  key={val.title}
                  className="group rounded-2xl bg-[#0C0C0E] border border-white/10 hover:border-[#FE0008]/60 transition-colors p-6 flex flex-col"
                >
                  <div className="w-11 h-11 rounded-full bg-[#FE0008] text-[#FBFBFB] flex items-center justify-center mb-5">
                    <MagneticIcon strength={8} scale={1.18}>
                      <Icon className="w-5 h-5" />
                    </MagneticIcon>
                  </div>
                  <h4 className="font-display font-extrabold uppercase text-base tracking-wide text-[#FBFBFB]">
                    {val.title}
                  </h4>
                  <p className="mt-2.5 text-sm text-[#B3B3B3] leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <AnimatedRule className="my-16" />

        {/* 3. Embaixador Oficial SHARK & Territórios da Comunidade (Manual Pages 30-36) */}
        <div className="rounded-2xl bg-black sangao-mesh-bg border border-white/12 p-6 sm:p-10 lg:p-12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10">
            {/* Mascot Real Photograph */}
            <div className="lg:col-span-5">
              <div className="group relative editorial-frame rounded-2xl aspect-[4/5] w-full bg-black border border-[#FE0008]/35 shadow-[0_24px_70px_-25px_rgba(254,0,8,0.35)]">
                <img
                  src="/images/shark-mascote-sangao.jpg"
                  alt="Shark, mascote oficial da Sangão Redes Esportivas, na praia segurando uma bola em frente à rede Sangão"
                  loading="lazy"
                  decoding="async"
                  width={900}
                  height={1125}
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] uppercase text-[#FBFBFB] bg-black/80 border border-white/15 px-3 py-1.5 rounded-full">
                    Mascote Oficial · Shark
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase text-[#FE0008] bg-black/85 border border-[#FE0008]/40 px-3 py-1.5 rounded-full">
                    #TimeDoShark
                  </span>
                </div>
              </div>
            </div>

            {/* Mascot Story & Identity */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-12 h-12 rounded-xl bg-black border border-[#FE0008]/50 flex items-center justify-center shrink-0">
                  <MagneticIcon strength={10} scale={1.18}>
                    <SharkFinEmblem className="w-8 h-8" />
                  </MagneticIcon>
                </div>
                <p className="font-mono-tech text-[11px] uppercase text-[#FE0008]">
                  Embaixador Oficial da Sangão
                </p>
              </div>

              <h3 className="font-display font-black uppercase text-3xl sm:text-4xl lg:text-[42px] leading-[1.02] text-[#FBFBFB]">
                CONHEÇA O SHARK: A ENERGIA DAS QUADRAS
              </h3>

              <p className="mt-5 text-[15px] md:text-base text-[#FBFBFB]/90 leading-relaxed">
                O Shark nasceu para dar rosto a quem entra em quadra para jogar pra valer. Ele
                carrega a força do litoral sul catarinense, a agilidade nas areias e a parceria de
                quem transforma qualquer ponto em diversão com amigos, família e atletas.
              </p>

              <p className="mt-3.5 text-sm md:text-[15px] text-[#B3B3B3] leading-relaxed">
                Sempre presente nos campeonatos, nas arenas de beach tennis, no futevôlei e no
                pickleball, o nosso mascote puxa o ritmo da torcida e lembra o que guia a fábrica
                desde 1996: rede bem tensionada, costura firme e acabamento pensado para aguentar o
                jogo forte de sol a sol.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#FE0008] text-[#FBFBFB] font-mono-tech text-[11px] uppercase px-4 py-2">
                  Bora pra quadra!
                </span>
                <span className="rounded-full bg-white/[0.06] border border-white/15 text-[#FBFBFB]/85 font-mono-tech text-[10px] uppercase px-3.5 py-2">
                  Rede firme · Jogo forte
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SHARK_CAMPAIGNS.map((camp, idx) => (
              <div
                key={camp.title}
                className={`rounded-xl border p-6 flex flex-col justify-between ${
                  idx === 0
                    ? 'bg-[#180507] border-[#FE0008]/40'
                    : 'bg-black/80 border-white/12'
                }`}
              >
                <div>
                  <h4 className="font-display font-extrabold uppercase text-lg text-[#FBFBFB]">
                    {camp.title}
                  </h4>
                  <p className="mt-2 text-sm text-[#B3B3B3] leading-relaxed">{camp.description}</p>
                </div>
                <p className="mt-5 font-mono-tech text-[11px] uppercase text-[#FE0008]">
                  {camp.tag}
                </p>
              </div>
            ))}
          </div>
        </div>

        <AnimatedRule className="mt-16 mb-12" />

        {/* 4. Official Company Brand Logos Showcase */}
        <div>
          <p className="font-mono-tech text-[11px] uppercase text-[#FE0008] mb-2 text-center">
            Ecossistema Sangão · Desde 1996
          </p>
          <h3 className="font-display font-black uppercase text-xl sm:text-2xl text-[#FBFBFB] mb-7 text-center">
            NOSSAS MARCAS E LINHAS OFICIAIS
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BRAND_LOGOS.map((brand) => (
              <div
                key={brand.id}
                className="group rounded-2xl bg-black border border-white/12 hover:border-[#FE0008]/60 transition-colors px-6 py-8 text-center flex flex-col items-center justify-between gap-5"
              >
                <div className="h-14 sm:h-16 w-full flex items-center justify-center">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-[210px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="font-mono-tech text-[10px] uppercase text-[#B3B3B3]">
                  {brand.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
