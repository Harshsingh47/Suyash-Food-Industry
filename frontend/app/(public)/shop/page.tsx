import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { fetchApi } from '@/lib/api';
import { SITE_URL } from '@/lib/seo';
import ShopClient from './ShopClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Shop Authentic Himalayan Produce | Suyash Food Industries',
  description:
    'Browse our complete Himalayan catalogue of unpolished mountain grains, stone-ground flours, cold-pressed oils, wild forest honey, and bilona desi ghee from Solan, HP.',
  alternates: { canonical: `${SITE_URL}/shop` },
};

async function getShopData() {
  try {
    const [prodRes, catRes, brandRes, combosRes] = await Promise.all([
      fetchApi('/products?limit=100').catch(() => ({ data: [] })),
      fetchApi('/categories').catch(() => []),
      fetchApi('/brands').catch(() => []),
      fetchApi('/offers/combos').catch(() => []),
    ]);
    return {
      products: prodRes?.data || [],
      categories: Array.isArray(catRes) ? catRes : [],
      brands: Array.isArray(brandRes) ? brandRes : [],
      combos: Array.isArray(combosRes) ? combosRes : [],
    };
  } catch {
    return { products: [], categories: [], brands: [], combos: [] };
  }
}

export default async function ShopPage() {
  const { products, categories, brands, combos } = await getShopData();

  return (
    <Suspense
      fallback={
        <div className="bg-cream/20 min-h-screen py-14 flex items-center justify-center text-xs text-charcoal/60">
          Loading Himalayan catalogue...
        </div>
      }
    >
      <ShopClient
        initialProducts={products}
        initialCategories={categories}
        initialBrands={brands}
        initialCombos={combos}
      />
    </Suspense>
  );
}
