import React, { useMemo, useState } from 'react';
import { Check, ExternalLink, MessageCircle, Plus, SlidersHorizontal, X } from 'lucide-react';
import {
  CATEGORIES,
  COMPANY_INFO,
  ProductCategory,
  ProductItem,
} from '../data/sangaoData';
import { EquinoxButton, MagneticIcon, WordMaskHeading } from './WaverunInteractive';
import { ProductCardMedia } from './ProductCardMedia';

interface CatalogSectionProps {
  products: ProductItem[];
  activeCategory: ProductCategory;
  onCategoryChange: (cat: ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  quoteIds: Set<string>;
  onToggleQuote: (product: ProductItem) => void;
}

type SortMode = 'featured' | 'price-asc' | 'price-desc';

const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

/**
 * Full Sangão Product Catalog (27 real products combining curated Google Drive photos
 * + official Mercado Livre listings + custom factory items) in Equinox luxury dark UI
 * with Waverun magnetic action icons.
 */
export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onSelectProduct,
  quoteIds,
  onToggleQuote,
}) => {
  const [sortMode, setSortMode] = useState<SortMode>('featured');

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { Todos: products.length };
    for (const p of products) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    const list = products.filter((p) => {
      if (activeCategory !== 'Todos' && p.category !== activeCategory) {
        return false;
      }
      if (!normalizedQuery) return true;

      const haystack = `${p.name} ${p.shortSubtitle} ${p.category} ${p.description} ${p.sportTags.join(' ')}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return haystack.includes(normalizedQuery);
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, b) => (a.price ?? 999999) - (b.price ?? 999999));
    }
    if (sortMode === 'price-desc') {
      return [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    }
    return list;
  }, [products, activeCategory, searchQuery, sortMode]);

  return (
    <section
      id="produtos"
      aria-labelledby="titulo-catalogo"
      className="relative z-20 py-16 md:py-24 bg-black text-white border-t border-white/10"
    >
      <div className="eq-container">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="font-mono-tech text-xs uppercase text-[#FE0008] mb-2">
              {COMPANY_INFO.commercialSignature} · Loja Oficial Mercado Livre
            </p>
            <WordMaskHeading
              id="titulo-catalogo"
              as="h2"
              lines={[`ABA DE PRODUTOS (${filteredProducts.length})`]}
              className="font-display font-black uppercase text-white text-[40px] md:text-[56px] leading-[0.94]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {searchQuery.trim() !== '' && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase px-4 h-11 bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <span>Busca: &ldquo;{searchQuery}&rdquo;</span>
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}

            <label className="inline-flex items-center gap-2.5 text-xs font-mono-tech uppercase text-white/85 bg-[#121216] border border-white/15 px-4 h-11">
              <SlidersHorizontal className="w-3.5 h-3.5 text-white/60" aria-hidden="true" />
              <span className="sr-only">Ordenar produtos</span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="bg-[#121216] text-xs font-mono-tech uppercase text-white border-0 focus:outline-none cursor-pointer pr-1"
              >
                <option value="featured">Destaques</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
              </select>
            </label>
          </div>
        </div>

        {/* Equinox Underline Category Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar produtos por categoria"
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar border-b border-white/15 mb-10"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`shrink-0 px-4 py-3.5 text-xs font-mono-tech uppercase border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-white text-white font-semibold'
                    : 'border-transparent text-white/50 hover:text-white/85'
                }`}
              >
                {category}
                <span className="ml-1.5 text-[10px] opacity-65">
                  [{categoryCounts[category] ?? 0}]
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-[#0F0F12] border border-white/10">
            <p className="text-lg font-medium text-white">
              Nenhum produto encontrado com esses filtros.
            </p>
            <p className="mt-1 text-sm text-white/60">
              Limpe a busca ou solicite um orçamento sob medida direto com nossa fábrica.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <EquinoxButton
                onClick={() => {
                  onCategoryChange('Todos');
                  onSearchChange('');
                }}
                variant="solid-light"
              >
                Mostrar todos os produtos
              </EquinoxButton>
              <EquinoxButton
                href={COMPANY_INFO.whatsappQuoteUrl}
                external
                variant="outlined-light"
              >
                Pedir sob medida
              </EquinoxButton>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product) => {
              const inQuote = quoteIds.has(product.id);

              return (
                <article
                  key={product.id}
                  id={`produto-${product.id}`}
                  className="group flex flex-col rounded-xl overflow-hidden bg-[#0B0B0D] border border-white/10 hover:border-white/30 transition-colors"
                >
                  <div className="relative">
                    <ProductCardMedia
                      product={product}
                      onOpenModal={() => onSelectProduct(product)}
                    />

                    {/* Waverun Magnetic Quote Toggle Icon */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleQuote(product);
                      }}
                      aria-label={
                        inQuote
                          ? `Remover ${product.name} da lista de orçamento`
                          : `Adicionar ${product.name} à lista de orçamento`
                      }
                      title={inQuote ? 'Na lista de orçamento' : 'Adicionar ao orçamento'}
                      className={`absolute top-3 right-3 z-20 w-10 h-10 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${
                        inQuote
                          ? 'bg-[#FE0008] border-[#FE0008] text-white'
                          : 'bg-black/80 border-white/20 hover:bg-white hover:text-black text-white'
                      }`}
                    >
                      <MagneticIcon strength={8} scale={1.2}>
                        {inQuote ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </MagneticIcon>
                    </button>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] uppercase">
                      <span className="text-[#FE0008]">{product.category}</span>
                      {product.freeShipping && (
                        <span className="text-[#FBFBFB]/85">Frete grátis</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="mt-2 text-left cursor-pointer"
                    >
                      <h3 className="text-[15px] md:text-[16px] font-medium text-white leading-snug group-hover:text-white/85">
                        {product.name}
                      </h3>
                    </button>

                    <p className="mt-1.5 text-xs text-white/55 leading-relaxed line-clamp-2">
                      {product.shortSubtitle}
                    </p>

                    <div className="mt-auto pt-4 border-t border-white/10">
                      {product.price !== null ? (
                        <>
                          <div className="flex items-baseline gap-2">
                            <span className="text-[18px] font-semibold text-white tabular-nums">
                              {formatBRL(product.price)}
                            </span>
                            {product.originalPrice && (
                              <span className="text-xs text-white/45 line-through tabular-nums">
                                {formatBRL(product.originalPrice)}
                              </span>
                            )}
                          </div>
                          {product.installments && (
                            <p className="text-xs text-white/55 mt-0.5">{product.installments}</p>
                          )}
                        </>
                      ) : (
                        <p className="text-sm font-semibold text-white/90">
                          Fabricação / consulta de fábrica
                        </p>
                      )}

                      <div className="mt-4 flex items-center gap-2">
                        <a
                          href={product.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex-1 rounded-md inline-flex items-center justify-center gap-1.5 h-10 px-3 text-[11px] font-mono-tech uppercase font-bold transition-colors ${
                            product.channel === 'mercadolivre'
                              ? 'bg-white text-black hover:bg-[#E5E5E5]'
                              : 'bg-white/10 text-white hover:bg-white hover:text-black border border-white/20'
                          }`}
                        >
                          {product.channel === 'mercadolivre' ? (
                            <>
                              <span>Mercado Livre</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </>
                          ) : (
                            <>
                              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Orçamento</span>
                            </>
                          )}
                        </a>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="h-10 px-3.5 rounded-md border border-white/25 hover:border-white text-[11px] font-mono-tech uppercase text-white transition-colors cursor-pointer"
                        >
                          Detalhes
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Custom Quote Card */}
            <article className="bg-[#121216] border border-white/20 p-7 flex flex-col justify-between min-h-[380px]">
              <div>
                <span className="font-mono-tech text-[11px] uppercase text-[#FE0008]">
                  Projeto sob medida · Fábrica SC
                </span>
                <h3 className="mt-3 font-display font-black uppercase text-[34px] leading-[0.94] text-white">
                  NÃO ENCONTROU A MEDIDA DA SUA QUADRA?
                </h3>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">
                  Cortamos e costuramos telas de proteção e redes oficiais sob medida para society,
                  futevôlei, beach tennis, tênis, pádel, pickleball e ginásios.
                </p>
              </div>
              <div className="pt-6">
                <EquinoxButton
                  href={`${COMPANY_INFO.whatsappUrl}?text=Ol%C3%A1%2C%20preciso%20de%20uma%20rede%20sob%20medida%20para%20minha%20quadra.`}
                  external
                  variant="solid-light"
                  className="w-full"
                >
                  Solicitar medida
                </EquinoxButton>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
};
