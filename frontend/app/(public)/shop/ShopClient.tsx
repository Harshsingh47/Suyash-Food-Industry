'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import {
  Search,
  X,
  SlidersHorizontal,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import ComboSection from '@/components/product/ComboSection';
import QuickViewModal from '@/components/product/QuickViewModal';
import PageHeader from '@/components/layout/PageHeader';
import { fetchApi } from '@/lib/api';

interface ShopClientProps {
  initialProducts: any[];
  initialCategories: any[];
  initialBrands: any[];
  initialCombos: any[];
}

export default function ShopClient({
  initialProducts,
  initialCategories,
  initialBrands,
  initialCombos,
}: ShopClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [products, setProducts] = useState<any[]>(initialProducts);
  const [categories, setCategories] = useState<any[]>(initialCategories);
  const [brands, setBrands] = useState<any[]>(initialBrands);
  const [combos, setCombos] = useState<any[]>(initialCombos);
  const [isRecovering, setIsRecovering] = useState(false);

  useEffect(() => {
    setProducts(initialProducts);
    setCategories(initialCategories);
    setBrands(initialBrands);
    setCombos(initialCombos);
  }, [initialProducts, initialCategories, initialBrands, initialCombos]);

  // If ISR built/cached empty data during a backend restart, recover automatically on mount
  useEffect(() => {
    if (initialProducts.length > 0) return;
    let active = true;
    setIsRecovering(true);
    Promise.all([
      fetchApi('/products?limit=100').catch(() => null),
      fetchApi('/categories').catch(() => null),
      fetchApi('/brands').catch(() => null),
      fetchApi('/offers/combos').catch(() => null),
    ])
      .then(([prodRes, catRes, brandRes, combosRes]) => {
        if (!active) return;
        if (prodRes?.data?.length) setProducts(prodRes.data);
        if (Array.isArray(catRes) && catRes.length) setCategories(catRes);
        if (Array.isArray(brandRes) && brandRes.length) setBrands(brandRes);
        if (Array.isArray(combosRes) && combosRes.length) setCombos(combosRes);
      })
      .finally(() => {
        if (active) setIsRecovering(false);
      });
    return () => {
      active = false;
    };
  }, [initialProducts.length]);

  const [searchQuery, setSearchQuery] = useState(
    () => searchParams.get('q') || ''
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    () => searchParams.get('cat') || searchParams.get('category') || 'all'
  );
  const [selectedBrand, setSelectedBrand] = useState<string>(
    () => searchParams.get('brand') || 'all'
  );
  const [sortBy, setSortBy] = useState<string>(
    () => searchParams.get('sort') || 'featured'
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);

  // Sync URL query params when filters change
  const syncUrlParams = useCallback(
    (nextCat: string, nextBrand: string, nextQ: string, nextSort: string) => {
      const params = new URLSearchParams();
      if (nextCat && nextCat !== 'all') params.set('cat', nextCat);
      if (nextBrand && nextBrand !== 'all') params.set('brand', nextBrand);
      if (nextQ.trim()) params.set('q', nextQ.trim());
      if (nextSort && nextSort !== 'featured') params.set('sort', nextSort);
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router]
  );

  // Close mobile filters drawer on Escape
  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileFiltersOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileFiltersOpen]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    syncUrlParams(cat, selectedBrand, searchQuery, sortBy);
  };

  const handleBrandChange = (brand: string) => {
    setSelectedBrand(brand);
    syncUrlParams(selectedCategory, brand, searchQuery, sortBy);
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    syncUrlParams(selectedCategory, selectedBrand, q, sortBy);
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
    syncUrlParams(selectedCategory, selectedBrand, searchQuery, sort);
  };

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSearchQuery('');
    setSortBy('featured');
    router.replace(pathname, { scroll: false });
  };

  // Filter & Sort logic with safe null guards
  const filteredProducts = products.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (p.name || '').toLowerCase().includes(q) ||
      (p.sku || '').toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q);

    const matchesCategory =
      selectedCategory === 'all' ||
      p.category?.slug === selectedCategory ||
      p.category?.id === selectedCategory;

    const matchesBrand =
      selectedBrand === 'all' ||
      p.brand?.slug === selectedBrand ||
      p.brand?.id === selectedBrand;

    return matchesSearch && matchesCategory && matchesBrand;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = a.salePrice || a.regularPrice || 0;
    const priceB = b.salePrice || b.regularPrice || 0;

    if (sortBy === 'price_asc') return priceA - priceB;
    if (sortBy === 'price_desc') return priceB - priceA;
    if (sortBy === 'name') return (a.name || '').localeCompare(b.name || '');
    return 0;
  });

  return (
    <div className="bg-cream/20 min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Breadcrumb & Title */}
        <div className="mb-8">
          <PageHeader
            eyebrow="Solan Mountain Sourced"
            title="Shop Authentic Himalayan Produce"
            description="Browse our complete catalogue of unpolished staples, cold-pressed oils, and artisanal mountain treats. Select items to enquire via WhatsApp."
            breadcrumbs={[
              { label: 'Home', href: '/' },
              { label: 'Shop Catalogue' },
            ]}
            statsBadge={`${products.length} Products • ${categories.length} Collections`}
            whatsappText="Hello Suyash Food Industries, I would like to enquire about your Himalayan product catalogue."
          />
        </div>

        {/* Search & Mobile Filter Bar */}
        <div className="bg-white p-4 rounded-2xl border border-beige shadow-card mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">

          {/* Search Input */}
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-charcoal/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Search products"
              placeholder="Search products by name, SKU (e.g. SFI-1), or grains..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-10 pr-8 py-2 text-xs rounded-xl border border-beige bg-cream/30 focus:outline-none focus:border-forest transition"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => handleSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-charcoal"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Right Controls: Sort & Mobile Filter Toggle */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">

            {/* Mobile Filter Button */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-1.5 bg-cream text-forest text-xs font-semibold px-4 py-2 rounded-xl border border-beige"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {/* Sort Select */}
            <div className="flex items-center gap-2 text-xs">
              <label htmlFor="shop-sort-select" className="text-charcoal/60 hidden sm:inline">
                Sort:
              </label>
              <select
                id="shop-sort-select"
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="bg-cream/40 border border-beige text-charcoal text-xs rounded-xl px-3 py-2 font-medium focus:outline-none focus:border-forest cursor-pointer"
              >
                <option value="featured">Featured / Default</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name">Product Name (A-Z)</option>
              </select>
            </div>

          </div>
        </div>

        {/* Main Layout: Filters Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block space-y-6">

            {/* Categories Filter */}
            <div className="bg-white/85 backdrop-blur-md p-5 rounded-2xl border border-beige/80 shadow-card">
              <h3 className="font-serif font-bold text-sm text-forest mb-3 flex items-center justify-between">
                <span>Categories</span>
                {selectedCategory !== 'all' && (
                  <button
                    type="button"
                    onClick={() => handleCategoryChange('all')}
                    className="text-[11px] font-sans text-terracotta hover:underline font-normal"
                  >
                    Reset
                  </button>
                )}
              </h3>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => handleCategoryChange('all')}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg font-medium transition flex items-center justify-between ${
                    selectedCategory === 'all'
                      ? 'bg-forest text-white'
                      : 'text-charcoal/80 hover:bg-cream hover:text-forest'
                  }`}
                >
                  <span>All Categories</span>
                  <span>{products.length}</span>
                </button>

                {categories.map((c: any) => (
                  <button
                    type="button"
                    key={c.slug}
                    onClick={() => handleCategoryChange(c.slug)}
                    className={`w-full text-left text-xs px-3 py-2 rounded-lg font-medium transition flex items-center justify-between ${
                      selectedCategory === c.slug
                        ? 'bg-forest text-white'
                        : 'text-charcoal/80 hover:bg-cream hover:text-forest'
                    }`}
                  >
                    <span className="truncate pr-2">{c.name}</span>
                    <span className="text-[10px] opacity-75">{c._count?.products || ''}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Brand Collections Filter */}
            <div className="bg-white/85 backdrop-blur-md p-5 rounded-2xl border border-beige/80 shadow-card">
              <h3 className="font-serif font-bold text-sm text-forest mb-3 flex items-center justify-between">
                <span>Collections / Brands</span>
                {selectedBrand !== 'all' && (
                  <button
                    type="button"
                    onClick={() => handleBrandChange('all')}
                    className="text-[11px] font-sans text-terracotta hover:underline font-normal"
                  >
                    Reset
                  </button>
                )}
              </h3>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => handleBrandChange('all')}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg font-medium transition ${
                    selectedBrand === 'all'
                      ? 'bg-forest text-white'
                      : 'text-charcoal/80 hover:bg-cream hover:text-forest'
                  }`}
                >
                  All Brands
                </button>
                {brands.map((b: any) => (
                  <button
                    type="button"
                    key={b.slug}
                    onClick={() => handleBrandChange(b.slug)}
                    className={`w-full text-left text-xs px-3 py-2 rounded-lg font-medium transition ${
                      selectedBrand === b.slug
                        ? 'bg-forest text-white'
                        : 'text-charcoal/80 hover:bg-cream hover:text-forest'
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Sourcing Guarantee Box */}
            <div className="bg-forest text-cream p-5 rounded-2xl border border-forest-light">
              <div className="flex items-center gap-2 text-gold font-serif font-bold text-sm mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Purity Assurance</span>
              </div>
              <p className="text-xs text-cream/80 leading-relaxed">
                Every grain, flour, and oil is processed without artificial polishing or synthetic chemical agents. Pure Himalayan heritage from Solan, HP.
              </p>
            </div>

          </aside>

          {/* Product Grid Area */}
          <div className="lg:col-span-3">

            {/* Active Filters Display */}
            <div className="bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-beige/80 shadow-xs flex items-center justify-between mb-6 text-xs text-charcoal/80">
              <div>
                Showing <span className="font-bold text-forest">{sortedProducts.length}</span> of {products.length} products
              </div>
              {(selectedCategory !== 'all' || selectedBrand !== 'all' || searchQuery) && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-terracotta hover:underline font-semibold"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {/* Featured Combo Bundles on Sale */}
            {combos.length > 0 && selectedCategory === 'all' && !searchQuery && (
              <ComboSection combos={combos} variant="shop" />
            )}

            {isRecovering && sortedProducts.length === 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-white/90 rounded-2xl border border-beige/80 h-64 animate-pulse" />
                ))}
              </div>
            ) : sortedProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-beige p-12 text-center space-y-4 shadow-card">
                <ShoppingBag className="w-12 h-12 text-charcoal/30 mx-auto" />
                <h3 className="font-serif font-bold text-lg text-forest">No Products Found</h3>
                <p className="text-xs text-charcoal/60 max-w-sm mx-auto">
                  No products matched your selected filters or search query. Try resetting your filters.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="bg-forest text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5">
                {sortedProducts.map((product: any) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 overflow-hidden lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Products"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-xs bg-white shadow-xl flex flex-col p-6 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-beige mb-4">
                <h3 className="font-serif font-bold text-base text-forest">Filter Products</h3>
                <button
                  type="button"
                  aria-label="Close filters drawer"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1 rounded-full text-charcoal/60 hover:text-charcoal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Category List */}
              <div className="mb-6">
                <h4 className="text-xs font-bold text-gold-dark uppercase tracking-wider mb-2">
                  Category
                </h4>
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      handleCategoryChange('all');
                      setMobileFiltersOpen(false);
                    }}
                    className={`w-full text-left text-xs py-1.5 px-2 rounded ${
                      selectedCategory === 'all' ? 'bg-forest text-white' : 'text-charcoal'
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((c: any) => (
                    <button
                      type="button"
                      key={c.slug}
                      onClick={() => {
                        handleCategoryChange(c.slug);
                        setMobileFiltersOpen(false);
                      }}
                      className={`w-full text-left text-xs py-1.5 px-2 rounded truncate ${
                        selectedCategory === c.slug ? 'bg-forest text-white' : 'text-charcoal'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Brands List */}
              <div>
                <h4 className="text-xs font-bold text-gold-dark uppercase tracking-wider mb-2">
                  Brand / Line
                </h4>
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      handleBrandChange('all');
                      setMobileFiltersOpen(false);
                    }}
                    className={`w-full text-left text-xs py-1.5 px-2 rounded ${
                      selectedBrand === 'all' ? 'bg-forest text-white' : 'text-charcoal'
                    }`}
                  >
                    All Brands
                  </button>
                  {brands.map((b: any) => (
                    <button
                      type="button"
                      key={b.slug}
                      onClick={() => {
                        handleBrandChange(b.slug);
                        setMobileFiltersOpen(false);
                      }}
                      className={`w-full text-left text-xs py-1.5 px-2 rounded ${
                        selectedBrand === b.slug ? 'bg-forest text-white' : 'text-charcoal'
                      }`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
