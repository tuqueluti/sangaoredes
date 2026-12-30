import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SEO_FAQ_ITEMS } from '../data/sangaoData';
import { AnimatedRule, MagneticIcon, WordMaskHeading } from './WaverunInteractive';

/**
 * High-authority SEO Buying Guide + Accessible FAQ Accordion (1:1 parity with JSON-LD FAQPage)
 * styled in the Equinox dark architectural aesthetic with Waverun magnetic chevrons.
 */
export const SeoFaqAndGuide: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="titulo-guia-seo"
      className="relative z-20 py-16 md:py-24 bg-black text-white border-t border-white/10"
    >
      <div className="eq-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Semantic SEO Buying Guide */}
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-xs uppercase text-[#FE0008] mb-3">
              Guia Técnico de Compra
            </p>
            <WordMaskHeading
              id="titulo-guia-seo"
              as="h2"
              lines={['COMO ESCOLHER SUA', 'REDE DE FÁBRICA']}
              className="font-display font-black uppercase text-white text-[36px] sm:text-[48px] leading-[0.94]"
            />

            <div className="mt-7 space-y-6 text-sm md:text-[15px] text-white/70 leading-relaxed">
              <div>
                <h3 className="font-mono-tech text-xs uppercase text-white mb-1.5">
                  Malha 4x4 vs. 5x5 vs. 10x10 e 12x12
                </h3>
                <p>
                  A escolha correta da malha define o desempenho da quadra. Para arenas de beach
                  tennis e tênis, a malha 4x4 cm bloqueia bolinhas menores com segurança. Para
                  fechamento de futevôlei e futebol society, a malha 5x5 cm em fio 2mm combina
                  firmeza e leveza estrutural. Nas redes de jogo, a malha 10x10 cm atende futevôlei
                  e vôlei, enquanto o futsal exige fio grosso 4mm na malha 12x12 cm.
                </p>
              </div>

              <div>
                <h3 className="font-mono-tech text-xs uppercase text-white mb-1.5">
                  Polietileno virgem com proteção UV direto da fábrica
                </h3>
                <p>
                  Redes feitas com resina reciclada perdem elasticidade e esfarelam após poucos
                  meses de sol forte. Na fábrica da Sangão em Araranguá (SC), trabalhamos com
                  polietileno virgem de alta densidade com proteção UV, faixas impermeáveis de alta
                  gramatura e ilhós em latão niquelado que não enferrujam perto do mar.
                </p>
              </div>

              <div>
                <h3 className="font-mono-tech text-xs uppercase text-white mb-1.5">
                  Envio rápido para todo o Brasil
                </h3>
                <p>
                  Atendemos atletas, condomínios, construtores de quadras, prefeituras e arenas
                  esportivas em Santa Catarina, Rio Grande do Sul, Paraná, São Paulo, Rio de
                  Janeiro, Nordeste e demais regiões, tanto pela Loja Oficial no Mercado Livre
                  quanto em projetos sob medida de fábrica.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: FAQ Accordion */}
          <div className="lg:col-span-7">
            <h3 className="font-mono-tech text-xs uppercase text-white/55 mb-5">
              Perguntas frequentes • Especificações &amp; Envio
            </h3>

            <div className="divide-y divide-white/15 border-y border-white/15">
              {SEO_FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-[15px] md:text-[16px] font-medium text-white group-hover:text-white/85">
                        {item.question}
                      </span>
                      <MagneticIcon strength={7} scale={1.2}>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 text-[#B3B3B3] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#FE0008]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </MagneticIcon>
                    </button>
                    <div
                      id={`faq-panel-${idx}`}
                      className={`overflow-hidden transition-all duration-200 ${
                        isOpen ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="text-sm md:text-[15px] text-white/65 leading-relaxed pr-6">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <AnimatedRule className="mt-16" />
      </div>
    </section>
  );
};
