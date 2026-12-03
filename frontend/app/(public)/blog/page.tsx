import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Mountain, Clock, User, ArrowRight, Sparkles } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import { fetchApi } from '@/lib/api';
import { SITE_URL, buildBreadcrumbSchema, buildArticleSchema } from '@/lib/seo';
import { defaultArticles } from '@/lib/blog-data';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Mountain Recipes & Himalayan Wellness Blog | Suyash Food Industries',
  description:
    'Discover Himalayan recipes, wild apricot oil beauty and joint-relief benefits, Vedic bilona cow ghee traditions, and authentic nutrition wisdom from Solan, HP.',
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: 'Himalayan Wellness & Recipe Blog | Suyash Food Industries',
    description:
      'Guides on cold-pressed Chulli oil, unpolished red rice, and mountain herbs from Solan, HP.',
    url: `${SITE_URL}/blog`,
    type: 'website',
    siteName: 'Suyash Food Industries',
  },
};

export default async function BlogPage() {
  let articles = defaultArticles;
  try {
    const apiBlogs = await fetchApi('/blogs');
    if (apiBlogs && apiBlogs.length > 0) {
      articles = apiBlogs;
    }
  } catch (e) {
    // Fallback to verified default articles
  }

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog & Recipes', path: '/blog' },
  ]);

  return (
    <div className="bg-cream/20 min-h-screen py-12 sm:py-16">
      {/* Blog & Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {articles.map((art) => (
        <script
          key={art.id || art.slug}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildArticleSchema(art)) }}
        />
      ))}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <PageHeader
          eyebrow="Himalayan Living & Wellness"
          title="Mountain Recipes & Herbal Wisdom"
          description="Read guides, culinary traditions, and nutrition facts written by our Himalayan sourcing team and food specialists."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Blog & Recipes' },
          ]}
          align="center"
        />

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((art) => (
            <Link
              key={art.slug}
              href={`/blog/${art.slug}`}
              className="group bg-white rounded-3xl border border-beige overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 flex flex-col justify-between"
            >
              <div className="aspect-video relative bg-cream overflow-hidden">
                <Image
                  src={art.image || '/images/products/lal-chawal-suyash-food-industries.jpeg'}
                  alt={art.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-gold-dark uppercase tracking-wider">
                    {art.category || 'Mountain Articles'}
                  </span>
                  <h2 className="font-serif font-bold text-base sm:text-lg text-forest group-hover:text-forest-light transition-colors line-clamp-2">
                    {art.title}
                  </h2>
                  <p className="text-xs text-charcoal/70 leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-beige flex items-center justify-between text-[11px] text-charcoal/60">
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-gold-dark" />
                    <span>{art.author}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-semibold text-forest">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
