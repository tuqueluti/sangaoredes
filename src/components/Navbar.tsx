import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { COMPANY_INFO, ProductCategory } from '../data/sangaoData';
import { SangaoLogo } from './SangaoLogo';
import { EquinoxButton, MagneticIcon } from './WaverunInteractive';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectCategory: (category: ProductCategory) => void;
  quoteCount: number;
  onOpenQuoteBag: () => void;
}

/**
 * Equinox-inspired solid black sticky top bar (80px desktop / 64px mobile)
 * with the high-legibility Sangão Redes logo centered dead-center on black background,
 * Waverun magnetic icon triggers on right, and Equinox solid white rectangular CTA.
 */
export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  onSelectCategory,
  quoteCount,
  onOpenQuoteBag,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const jumpToCategory = (cat: ProductCategory) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
    const el = document.getElementById('produtos');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('produtos');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setSearchOpen(false);
  };

  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Pular para o conteúdo principal
      </a>

      {/* Solid #000000 Sticky Header with Brand Manual breathing room (Page 25) */}
      <header className="sticky top-0 z-50 w-full bg-black text-[#FBFBFB] border-b border-white/[0.08]">
        <div className="eq-container relative h-[76px] lg:h-[92px] flex items-center justify-between gap-4">
          {/* Left: Clean Sentence Case Navigation (Equinox cadence) */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={mobileMenuOpen}
              className="xl:hidden w-11 h-11 flex items-center justify-center text-white hover:text-white/75 transition-colors cursor-pointer"
            >
              <MagneticIcon strength={7} scale={1.18}>
                <Menu className="w-5 h-5" />
              </MagneticIcon>
            </button>

            <nav
              aria-label="Navegação principal"
              className="hidden xl:flex items-center gap-7 text-[14px] font-medium text-white/90"
            >
              <button
                type="button"
                onClick={() => jumpToCategory('Todos')}
                className="wr-line-link hover:text-white transition-colors cursor-pointer"
              >
                Produtos
              </button>
              <button
                type="button"
                onClick={() => jumpToCategory('Futevôlei & Vôlei')}
                className="wr-line-link hover:text-white transition-colors cursor-pointer"
              >
                Futevôlei
              </button>
              <button
                type="button"
                onClick={() => jumpToCategory('Redes de Proteção')}
                className="wr-line-link hover:text-white transition-colors cursor-pointer"
              >
                Proteção
              </button>
              <a href="#diferenciais" className="wr-line-link hover:text-white transition-colors">
                Engenharia
              </a>
              <a href="#arenas" className="wr-line-link hover:text-white transition-colors">
                Arenas
              </a>
            </nav>
          </div>

          {/* Dead-Center Official High-Legibility Logo on Solid Black Bar (min width >= 120px per Manual) */}
          <a
            href="#inicio"
            aria-label="Sangão Redes Esportivas — Início"
            className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center py-2"
          >
            <SangaoLogo priority className="w-[150px] sm:w-[190px] lg:w-[208px]" />
          </a>

          {/* Right: Waverun Magnetic Action Icons + Equinox Rectangular CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Buscar produtos"
              aria-expanded={searchOpen}
              className="w-11 h-11 flex items-center justify-center text-white/90 hover:text-white transition-colors cursor-pointer"
            >
              <MagneticIcon strength={8} scale={1.22}>
                <Search className="w-[18px] h-[18px]" />
              </MagneticIcon>
            </button>

            <button
              type="button"
              onClick={onOpenQuoteBag}
              aria-label={`Lista de orçamento (${quoteCount} itens)`}
              className="relative w-11 h-11 flex items-center justify-center text-white/90 hover:text-white transition-colors cursor-pointer"
              title="Lista de orçamento para WhatsApp"
            >
              <MagneticIcon strength={8} scale={1.22}>
                <ShoppingBag className="w-[18px] h-[18px]" />
              </MagneticIcon>
              {quoteCount > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-sm bg-[#FE0008] text-white text-[10px] font-bold flex items-center justify-center">
                  {quoteCount}
                </span>
              )}
            </button>

            <a
              href={COMPANY_INFO.mlStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visitar Loja Oficial Sangão Redes no Mercado Livre"
              className="hidden lg:inline-flex items-center gap-2.5 min-h-[46px] px-4 rounded-md bg-white/[0.06] hover:bg-white/[0.13] border border-white/15 hover:border-[#FFE600]/75 text-xs font-mono-tech uppercase text-[#FBFBFB] transition-colors ml-1"
            >
              <MagneticIcon strength={6} scale={1.15}>
                <img
                  src="/images/logo-mercado-livre.png"
                  alt="Mercado Livre"
                  width={26}
                  height={18}
                  className="w-[26px] h-auto block shrink-0"
                />
              </MagneticIcon>
              <span>Loja Oficial</span>
            </a>

            <div className="hidden md:block ml-1">
              <EquinoxButton
                href={COMPANY_INFO.whatsappQuoteUrl}
                external
                variant="solid-light"
                withWaverunArrow={false}
                className="!min-h-[46px] !px-6 !text-[12px]"
              >
                Orçamento
              </EquinoxButton>
            </div>
          </div>
        </div>

        {/* Expandable Black Search Strip */}
        {searchOpen && (
          <div className="border-t border-white/10 bg-[#0A0A0C]">
            <div className="eq-container py-3.5">
              <form onSubmit={handleSearchSubmit} role="search" className="flex items-center gap-3">
                <Search className="w-4 h-4 text-white/60 shrink-0" aria-hidden="true" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Buscar Futsangão, malha 4x4, rede 4 faixas, fita 16x8, rastelo..."
                  aria-label="Buscar produtos Sangão Redes"
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-white/45 border-0 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="text-xs font-mono-tech uppercase text-white/60 hover:text-white cursor-pointer"
                  >
                    Limpar
                  </button>
                )}
                <button
                  type="submit"
                  className="px-4 h-9 rounded-md bg-white text-black text-xs font-mono-tech font-bold uppercase cursor-pointer"
                >
                  Buscar
                </button>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Full-Height Dark Editorial Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-xs flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu principal"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full max-w-[340px] bg-black border-r border-white/15 h-full p-6 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/15">
                <SangaoLogo className="w-[144px]" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="w-11 h-11 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-1 py-6 font-display uppercase text-2xl font-bold tracking-wide text-white">
                {(
                  [
                    ['Todos', 'Catálogo Completo'],
                    ['Futevôlei & Vôlei', 'Futevôlei & Vôlei'],
                    ['Redes de Proteção', 'Redes de Proteção'],
                    ['Beach Tennis & Quadras', 'Beach Tennis & Quadras'],
                    ['Futebol & Basquete', 'Futebol & Basquete'],
                    ['Postes & Manutenção', 'Postes & Manutenção'],
                    ['Sob Medida', 'Sob Medida & Arenas'],
                  ] as const
                ).map(([cat, label]) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => jumpToCategory(cat)}
                    className="text-left py-2.5 border-b border-white/10 hover:text-[#FE0008] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-2 text-sm text-white/70">
                <a href="#diferenciais" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                  Engenharia Anti-UV
                </a>
                <a href="#arenas" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                  Projetos para Arenas
                </a>
                <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                  Guia Técnico & FAQ
                </a>
                <a href="#contato" onClick={() => setMobileMenuOpen(false)} className="hover:text-white">
                  Fábrica em Araranguá/SC
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-col gap-3">
              <EquinoxButton
                href={COMPANY_INFO.whatsappQuoteUrl}
                external
                variant="solid-light"
                className="w-full"
              >
                Orçamento WhatsApp
              </EquinoxButton>
              <a
                href={COMPANY_INFO.mlStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[52px] px-5 rounded-md border border-white/30 hover:border-[#FFE600] bg-white/[0.05] text-xs font-mono-tech uppercase text-[#FBFBFB] flex items-center justify-center gap-2.5 transition-colors"
              >
                <img
                  src="/images/logo-mercado-livre.png"
                  alt="Mercado Livre"
                  width={26}
                  height={18}
                  className="w-[26px] h-auto block shrink-0"
                />
                <span>Loja Mercado Livre</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
