import React, { cache } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Mountain } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { ApiError, fetchApi } from '@/lib/api';
import { SITE_URL, buildBreadcrumbSchema } from '@/lib/seo';

export const revalidate = 120;

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

const getCategory = cache(async (slug: string) => {
  try {
    const category = await fetchApi(`/categories/${slug}`);
    return { category, isNotFound: false };
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return { category: null, isNotFound: true };
    }
    return { category: null, isNotFound: false };
  }
});

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { category, isNotFound } = await getCategory(slug);

  if (isNotFound) {
    return {
      title: 'Category Not Found | Suyash Food Industries',
      description: 'The requested product collection could not be located.',
      robots: { index: false, follow: true },
    };
  }

  if (!category) {
    return {
      title: 'Himalayan Collection | Suyash Food Industries',
      description:
        'Explore authentic Himalayan produce from Suyash Food Industries, Solan, Himachal Pradesh.',
    };
  }

  const title = category.seoTitle || `${category.name} — Authentic Himalayan Produce`;
  const description =
    category.seoDescription ||
    category.description ||
    `Explore authentic ${category.name} from Suyash Food Industries, Solan, Himachal Pradesh. 100% natural, farm-direct Himalayan staples and specialty items.`;

  const canonicalUrl = `${SITE_URL}/category/${category.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${category.name} | Suyash Food Industries`,
      description,
      url: canonicalUrl,
      type: 'website',
      siteName: 'Suyash Food Industries',
      images: [
        {
          url: category.imageUrl?.startsWith('http')
            ? category.imageUrl
            : `${SITE_URL}${category.imageUrl?.startsWith('/') ? category.imageUrl : `/${category.imageUrl || 'images/wholesale-showcase-b2b.webp'}`}`,
          alt: category.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${category.name} | Suyash Food Industries`,
      description,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const { category, isNotFound } = await getCategory(slug);

  if (isNotFound) {
    notFound();
  }

  if (!category) {
    throw new Error(`Temporarily unable to load category "${slug}". Please retry.`);
  }

  const products = category.products || [];
  const categoryUrl = `${SITE_URL}/category/${category.slug}`;

  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: category.name, path: `/category/${category.slug}` },
  ];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${categoryUrl}#collection`,
    name: category.name,
    description: category.description || `Himalayan collection of ${category.name}`,
    url: categoryUrl,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: products.map((p: any, idx: number) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_URL}/product/${p.slug}`,
        name: p.name,
      })),
    },
  };

  return (
    <div className="bg-cream/20 min-h-screen py-10 sm:py-14">
      {/* Schema Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-charcoal/60 mb-6">
          <Link href="/" className="hover:text-forest transition">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop" className="hover:text-forest transition">Shop</Link>
          <span aria-hidden="true">/</span>
          <span className="text-forest font-semibold" aria-current="page">{category.name}</span>
        </nav>

        {/* Category Hero Banner */}
        <div className="bg-gradient-to-r from-forest to-deep-green text-white rounded-3xl p-8 sm:p-12 mb-12 shadow-xl relative overflow-hidden">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-gold/20 text-gold-light px-3 py-1 rounded-full text-xs font-semibold">
              <Mountain className="w-3.5 h-3.5" />
              <span>Himalayan Collection</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold">
              {category.name}
            </h1>
            <p className="text-xs sm:text-sm text-cream/80 leading-relaxed">
              {category.description || 'Pristine mountain produce sourced directly from Solan, Himachal Pradesh.'}
            </p>
          </div>
        </div>

        {/* Product Listing */}
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs text-charcoal/70">
            <div>
              Showing <span className="font-bold text-forest">{products.length}</span> authentic products
            </div>
            <Link href="/shop" className="text-xs font-semibold text-forest hover:underline">
              View All Categories →
            </Link>
          </div>

          {products.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-beige shadow-card">
              <p className="text-sm text-charcoal/70">No products currently available in this category.</p>
              <Link
                href="/shop"
                className="mt-4 inline-block bg-forest text-white text-xs font-semibold px-5 py-2.5 rounded-full"
              >
                Browse Shop Catalogue
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {products.map((p: any) => (
                <ProductCard key={p.id} product={{ ...p, category }} />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
