import React, { useEffect, useMemo, useState } from 'react';
import {
  PRODUCTS,
  ProductCategory,
  ProductItem,
} from './data/sangaoData';
import { Navbar } from './components/Navbar';
import { Hero3DScroll } from './components/Hero3DScroll';
import { EditorialSplit } from './components/EditorialSplit';
import { SportGateways } from './components/SportGateways';
import { CatalogSection } from './components/CatalogSection';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { EngineeringAndOrigin } from './components/EngineeringAndOrigin';
import { SeoFaqAndGuide } from './components/SeoFaqAndGuide';
import { ContactAndFooter } from './components/ContactAndFooter';
import { ProductModal } from './components/ProductModal';
import { QuoteBagDrawer } from './components/QuoteBagDrawer';

export const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [quoteIds, setQuoteIds] = useState<string[]>([]);
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);

  // Support Google SearchAction (?q=...) directly on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) {
      setSearchQuery(q);
    }
  }, []);

  const featuredProducts = useMemo(
    () => PRODUCTS.filter((p) => p.featured),
    []
  );

  const futsangaoProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === 'futsangao-campeao') ?? PRODUCTS[0],
    []
  );

  const quoteSet = useMemo(() => new Set(quoteIds), [quoteIds]);
  const quoteItems = useMemo(
    () => PRODUCTS.filter((p) => quoteSet.has(p.id)),
    [quoteSet]
  );

  const toggleQuote = (product: ProductItem) => {
    setQuoteIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={setActiveCategory}
        quoteCount={quoteIds.length}
        onOpenQuoteBag={() => setQuoteDrawerOpen(true)}
      />

      <main id="conteudo-principal">
        {/* 1. Animated Minimalist Stipple Video Hero (The Last Tango + Equinox Curtain-Over-Parallax) */}
        <Hero3DScroll onSelectCategory={setActiveCategory} />

        {/* 2. Solid #000000 Curtain Manifesto + Asymmetric Arenas Feature + Futsangão Spotlight */}
        <EditorialSplit
          futsangaoProduct={futsangaoProduct}
          onSelectProduct={setSelectedProduct}
        />

        {/* 3. Waverun Media Expanding Flex Modalities Cards */}
        <SportGateways onSelectCategory={setActiveCategory} />

        {/* 4. Full Product Tab with Best Real Google Drive Photos + Official ML Catalog */}
        <CatalogSection
          products={PRODUCTS}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectProduct={setSelectedProduct}
          quoteIds={quoteSet}
          onToggleQuote={toggleQuote}
        />

        {/* 5. Official ML Highlights Rail */}
        <FeaturedCarousel
          products={featuredProducts}
          onSelectProduct={setSelectedProduct}
        />

        {/* 6. Engineering Anti-UV Specs with Waverun Magnetic Icons + Partners */}
        <EngineeringAndOrigin />

        {/* 7. Technical SEO Guide & FAQPage Structured Accordion */}
        <SeoFaqAndGuide />
      </main>

      {/* 8. Equinox 50/50 White/Black LeadFlow Contact Split + Minimalist Black Footer */}
      <ContactAndFooter onSelectCategory={setActiveCategory} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        inQuote={selectedProduct ? quoteSet.has(selectedProduct.id) : false}
        onToggleQuote={toggleQuote}
      />

      <QuoteBagDrawer
        open={quoteDrawerOpen}
        onClose={() => setQuoteDrawerOpen(false)}
        items={quoteItems}
        onRemove={(id) => setQuoteIds((prev) => prev.filter((x) => x !== id))}
        onClear={() => setQuoteIds([])}
      />
    </div>
  );
};

export default App;
