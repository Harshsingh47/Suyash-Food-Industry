import React, { cache } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Mountain } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import PageHeader from '@/components/layout/PageHeader';
import { ApiError, fetchApi } from '@/lib/api';
import { SITE_URL, buildBreadcrumbSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Redesigned Himalayan Editorial Category Header */}
        <PageHeader
          eyebrow="Himalayan Collection"
          title={category.name}
          description={
            category.description ||
            'Pristine mountain produce sourced directly from Solan, Himachal Pradesh.'
          }
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Shop', href: '/shop' },
            { label: category.name },
          ]}
          imageUrl={category.imageUrl}
          imageAlt={category.name}
          statsBadge={`${products.length} ${products.length === 1 ? 'Product' : 'Products'} Available`}
          whatsappText={`Hello Suyash Food Industries, I would like to enquire about your ${category.name} collection.`}
        />

        {/* Product Listing */}
        <div className="bg-white/85 backdrop-blur-md rounded-3xl border border-beige/90 p-5 sm:p-7 shadow-card space-y-6">
          <div className="flex items-center justify-between text-xs text-charcoal/70 border-b border-beige/70 pb-3">
            <div>
              Showing <span className="font-bold text-forest">{products.length}</span> authentic products
            </div>
            <Link href="/shop" prefetch={false} className="text-xs font-semibold text-forest hover:underline">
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
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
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
