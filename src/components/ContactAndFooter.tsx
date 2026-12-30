import React, { useState } from 'react';
import { ExternalLink, Mail, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, ProductCategory } from '../data/sangaoData';
import { SangaoLogo } from './SangaoLogo';
import { EquinoxButton, MagneticIcon, WordMaskHeading } from './WaverunInteractive';

interface ContactAndFooterProps {
  onSelectCategory: (cat: ProductCategory) => void;
}

/**
 * Equinox 50/50 LeadFlow Split (Left Dark Campaign + Factory Map | Right Pure White #FFFFFF Form)
 * followed by Equinox Solid Black Footer with top monospace status bar and 3 uppercase columns.
 */
export const ContactAndFooter: React.FC<ContactAndFooterProps> = ({ onSelectCategory }) => {
  const [name, setName] = useState('');
  const [sport, setSport] = useState('Futevôlei / Beach Tennis');
  const [dimensions, setDimensions] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'ok' | 'error'>('idle');

  const handleQuickQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `Olá equipe Sangão Redes! Meu nome é ${name.trim() || 'Cliente'}.`,
      `Modalidade / Interesse: ${sport}.`,
      dimensions.trim() ? `Medidas ou detalhes: ${dimensions.trim()}.` : '',
      'Vim pelo site oficial e gostaria de um orçamento direto de fábrica.',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('ok');
    setNewsletterEmail('');
  };

  const jumpToCategory = (cat: ProductCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById('produtos');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Equinox 50/50 LeadFlow Split: Left Dark Contact/Map | Right Crisp White Quote Panel */}
      <section
        id="contato"
        aria-labelledby="titulo-contato"
        className="relative z-20 bg-black text-white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT HALF: Solid Dark Factory Info + Interactive Magnetic Contact Icons + Map */}
          <div className="bg-black px-5 sm:px-10 lg:px-14 xl:px-16 py-16 md:py-24 flex flex-col justify-between gap-10">
            <div>
              <p className="font-mono-tech text-xs uppercase text-[#FE0008] mb-3">
                Atendimento de Fábrica · Desde 1996 em Araranguá/SC
              </p>
              <WordMaskHeading
                id="titulo-contato"
                as="h2"
                lines={['FALE DIRETO', 'COM ARARANGUÁ']}
                className="font-display font-black uppercase text-white text-[42px] sm:text-[56px] leading-[0.92]"
              />
              <p className="mt-4 text-sm sm:text-[15px] text-white/70 max-w-[520px] leading-relaxed">
                {COMPANY_INFO.mlAuthorityNote}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={COMPANY_INFO.whatsappQuoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl bg-[#0F0F12] border border-white/10 hover:border-[#FE0008]/60 p-5 transition-colors flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-black border border-white/15 group-hover:border-[#FE0008]/75 flex items-center justify-center shrink-0 transition-colors">
                    <MagneticIcon strength={8} scale={1.22}>
                      <MessageCircle className="w-4 h-4 text-white" aria-hidden="true" />
                    </MagneticIcon>
                  </div>
                  <div>
                    <span className="block font-mono-tech text-[10px] uppercase text-white/50">
                      WhatsApp Vendas
                    </span>
                    <span className="block mt-1 text-sm font-semibold text-white">
                      {COMPANY_INFO.whatsappNumberDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="group rounded-xl bg-[#0F0F12] border border-white/10 hover:border-[#FE0008]/60 p-5 transition-colors flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-black border border-white/15 group-hover:border-[#FE0008]/75 flex items-center justify-center shrink-0 transition-colors">
                    <MagneticIcon strength={8} scale={1.22}>
                      <Mail className="w-4 h-4 text-white" aria-hidden="true" />
                    </MagneticIcon>
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono-tech text-[10px] uppercase text-white/50">
                      Secretaria / Mkt
                    </span>
                    <span className="block mt-1 text-xs font-semibold text-white break-all">
                      {COMPANY_INFO.email}
                    </span>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.mapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group sm:col-span-2 rounded-xl bg-[#0F0F12] border border-white/10 hover:border-[#FE0008]/60 p-5 transition-colors flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-black border border-white/15 group-hover:border-[#FE0008]/75 flex items-center justify-center shrink-0 transition-colors">
                    <MagneticIcon strength={8} scale={1.22}>
                      <MapPin className="w-4 h-4 text-white" aria-hidden="true" />
                    </MagneticIcon>
                  </div>
                  <div>
                    <span className="block font-mono-tech text-[10px] uppercase text-white/50">
                      Fábrica Matriz
                    </span>
                    <span className="block mt-1 text-xs font-semibold text-white">
                      {COMPANY_INFO.streetAddress}
                    </span>
                    <span className="block mt-0.5 text-[11px] text-white/55">
                      {COMPANY_INFO.district}, {COMPANY_INFO.city}/{COMPANY_INFO.state}
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Lazy-loaded Google Map */}
            <div className="w-full h-[270px] border border-white/15 overflow-hidden bg-[#111114]">
              <iframe
                title="Localização da Fábrica Sangão Redes Esportivas em Araranguá - SC"
                src={COMPANY_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
              />
            </div>
          </div>

          {/* RIGHT HALF: Pure White #FBFBFB High-Contrast LeadFlow Panel (Brand Manual Light Mesh) */}
          <div className="bg-[#FBFBFB] sangao-mesh-bg-light text-black px-5 sm:px-10 lg:px-14 xl:px-16 py-16 md:py-24 flex flex-col justify-between gap-12">
            <div>
              <p className="font-mono-tech text-xs uppercase text-[#FE0008] mb-3">
                {COMPANY_INFO.commercialSignature} · Direto no WhatsApp
              </p>
              <h3 className="font-display font-black uppercase text-black text-[38px] sm:text-[50px] leading-[0.93]">
                MONTE SEU PEDIDO DE FÁBRICA
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-[#555558] max-w-[460px] leading-relaxed">
                Informe a modalidade e as medidas aproximadas da sua quadra ou arena. Nossa equipe
                responde direto de Araranguá com cálculo de malha, cabo de aço e frete.
              </p>

              <form onSubmit={handleQuickQuote} className="mt-8 space-y-5 max-w-[540px]">
                <div>
                  <label
                    htmlFor="orc-nome"
                    className="block font-mono-tech text-[11px] uppercase text-[#555558] mb-2"
                  >
                    01. Seu nome ou arena
                  </label>
                  <input
                    id="orc-nome"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex.: Arena Costa Sul"
                    className="w-full h-12 px-4 bg-[#F5F5F5] text-sm text-black border border-black/15 focus:border-black focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="orc-mod"
                    className="block font-mono-tech text-[11px] uppercase text-[#555558] mb-2"
                  >
                    02. Modalidade ou linha de produto
                  </label>
                  <select
                    id="orc-mod"
                    value={sport}
                    onChange={(e) => setSport(e.target.value)}
                    className="w-full h-12 px-4 bg-[#F5F5F5] text-sm text-black border border-black/15 focus:border-black focus:bg-white focus:outline-none"
                  >
                    <option>Futevôlei / Beach Tennis</option>
                    <option>Redes de Proteção (Malha 4x4 / 5x5)</option>
                    <option>Futsangão Portátil</option>
                    <option>Redes Personalizadas com Logo</option>
                    <option>Postes, Mastros e Manutenção de Areia</option>
                    <option>Pickleball / Pádel / Futsal / Basquete</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="orc-medidas"
                    className="block font-mono-tech text-[11px] uppercase text-[#555558] mb-2"
                  >
                    03. Medidas da quadra ou quantidade
                  </label>
                  <input
                    id="orc-medidas"
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="Ex.: 2 telas laterais 4m x 20m + 1 rede oficial 4 faixas"
                    className="w-full h-12 px-4 bg-[#F5F5F5] text-sm text-black border border-black/15 focus:border-black focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <EquinoxButton type="submit" variant="solid-dark">
                    Enviar no WhatsApp
                  </EquinoxButton>
                  <a
                    href={COMPANY_INFO.mlStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[52px] px-5 border border-black/25 hover:border-black text-xs font-semibold uppercase tracking-[0.08em] text-black transition-colors"
                  >
                    <span>Loja Mercado Livre</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </form>
            </div>

            {/* Corporate Newsletter inside right panel */}
            <div className="pt-8 border-t border-black/15 max-w-[540px]">
              <h4 className="font-mono-tech text-[11px] uppercase text-black mb-1.5">
                Receba novidades e lotes especiais de fábrica
              </h4>
              <p className="text-xs text-[#606064] mb-3.5">
                Avisos para gestores de arenas, clubes, escolinhas e torneios.
              </p>
              <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="newsletter-email" className="sr-only">
                  Seu e-mail corporativo
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                  }}
                  placeholder="Seu e-mail corporativo"
                  className="flex-1 h-12 px-4 bg-[#F5F5F5] border border-black/15 focus:border-black text-sm text-black focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-12 px-6 bg-black hover:bg-[#222225] text-white text-xs font-semibold uppercase tracking-[0.09em] transition-colors cursor-pointer"
                >
                  Cadastrar
                </button>
              </form>
              {newsletterStatus === 'ok' && (
                <p className="mt-2.5 text-xs font-medium text-[#166534]">
                  Cadastro registrado. Para atendimento imediato, fale no WhatsApp{' '}
                  {COMPANY_INFO.whatsappNumberDisplay}.
                </p>
              )}
              {newsletterStatus === 'error' && (
                <p className="mt-2.5 text-xs font-medium text-[#DC2626]">
                  Informe um endereço de e-mail válido.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Equinox Solid Black Footer with Top Monospace Telemetry Bar + 3 Uppercase Columns */}
      <footer className="relative z-20 bg-black text-white border-t border-white/15">
        {/* Monospace status bar (Equinox footer signature) */}
        <div className="border-b border-white/10">
          <div className="eq-container py-4 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[11px] uppercase text-white/60">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-[#FBFBFB]">DESDE 1996 · ARARANGUÁ, SC · BRASIL +</span>
              <span aria-hidden="true">/</span>
              <span>CNPJ {COMPANY_INFO.cnpj}</span>
              <span aria-hidden="true">/</span>
              <span>GARANTIA DIRETA DE FÁBRICA</span>
            </div>
            <span className="text-[#FE0008]">
              LOJA OFICIAL MERCADO LIVRE #{COMPANY_INFO.mlStoreId}
            </span>
          </div>
        </div>

        <div className="eq-container py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Slogan & Brand Mark (Official Brand Manual Institutional Concept) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <SangaoLogo />
              <p className="mt-5 font-display font-black uppercase text-[28px] sm:text-[34px] leading-[0.98] text-[#FBFBFB] max-w-[400px]">
                A REDE QUE CONECTA O ESPORTE.
              </p>
              <p className="mt-2.5 text-sm text-[#B3B3B3] max-w-[380px]">
                Uma rede pode dividir uma quadra. O esporte conecta as pessoas.
              </p>
            </div>
            <p className="text-xs text-white/50 max-w-[380px] leading-relaxed">
              {COMPANY_INFO.legalName} • {COMPANY_INFO.streetAddress}, {COMPANY_INFO.district} •
              CEP {COMPANY_INFO.postalCode} • {COMPANY_INFO.city}/{COMPANY_INFO.state}
            </p>
          </div>

          {/* Right 3 Uppercase Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="font-mono-tech text-[11px] uppercase text-white/45 mb-5">Explorar</h4>
              <ul className="space-y-3 text-xs uppercase tracking-[0.08em] text-white/80">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory('Futevôlei & Vôlei')}
                    className="wr-line-link hover:text-white cursor-pointer"
                  >
                    Futevôlei &amp; Vôlei
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory('Redes de Proteção')}
                    className="wr-line-link hover:text-white cursor-pointer"
                  >
                    Redes de Proteção
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory('Beach Tennis & Quadras')}
                    className="wr-line-link hover:text-white cursor-pointer"
                  >
                    Beach Tennis
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory('Postes & Manutenção')}
                    className="wr-line-link hover:text-white cursor-pointer"
                  >
                    Postes &amp; Areia
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory('Sob Medida')}
                    className="wr-line-link hover:text-white cursor-pointer"
                  >
                    Sob Medida
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono-tech text-[11px] uppercase text-white/45 mb-5">Fábrica</h4>
              <ul className="space-y-3 text-xs uppercase tracking-[0.08em] text-white/80">
                <li>
                  <a href="#inicio" className="wr-line-link hover:text-white">
                    Início
                  </a>
                </li>
                <li>
                  <a href="#arenas" className="wr-line-link hover:text-white">
                    Arenas &amp; Torneios
                  </a>
                </li>
                <li>
                  <a href="#diferenciais" className="wr-line-link hover:text-white">
                    Proteção UV
                  </a>
                </li>
                <li>
                  <a href="#faq" className="wr-line-link hover:text-white">
                    Guia Técnico
                  </a>
                </li>
                <li>
                  <a href="#contato" className="wr-line-link hover:text-white">
                    Contato
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono-tech text-[11px] uppercase text-white/45 mb-5">Canais</h4>
              <ul className="space-y-3 text-xs uppercase tracking-[0.08em] text-white/80">
                <li>
                  <a
                    href={COMPANY_INFO.mlStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wr-line-link hover:text-white"
                  >
                    Mercado Livre
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.whatsappQuoteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wr-line-link hover:text-white"
                  >
                    WhatsApp Vendas
                  </a>
                </li>
                <li>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="wr-line-link hover:text-white">
                    E-mail Comercial
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.mapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wr-line-link hover:text-white"
                  >
                    Google Maps SC
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="eq-container py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-white/45">
            <p>
              © {new Date().getFullYear()} {COMPANY_INFO.legalName} • CNPJ {COMPANY_INFO.cnpj} •
              Todos os direitos reservados.
            </p>
            <p>Envio para todo o Brasil • Araranguá / Santa Catarina</p>
          </div>
        </div>
      </footer>
    </>
  );
};
