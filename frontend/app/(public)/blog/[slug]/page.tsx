import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, User, Sparkles } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import { defaultArticles } from '@/lib/blog-data';
import { SITE_URL, buildArticleSchema, buildBreadcrumbSchema } from '@/lib/seo';

export function generateStaticParams() {
  return defaultArticles.map((art) => ({ slug: art.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = defaultArticles.find((a) => a.slug === slug);
  if (!article) {
    return { title: 'Article Not Found | Suyash Food Industries' };
  }

  return {
    title: `${article.title} | Suyash Food Industries`,
    description: article.excerpt,
    alternates: {
      canonical: `${SITE_URL}/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `${SITE_URL}/blog/${article.slug}`,
      type: 'article',
      siteName: 'Suyash Food Industries',
      images: [{ url: `${SITE_URL}${article.image}` }],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = defaultArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const articleSchema = buildArticleSchema(article);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog & Recipes', path: '/blog' },
    { name: article.title, path: `/blog/${article.slug}` },
  ]);

  return (
    <div className="bg-cream/20 min-h-screen py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <PageHeader
          eyebrow={article.category}
          title={article.title}
          description={article.excerpt}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Blog & Recipes', href: '/blog' },
            { label: article.category },
          ]}
        />

        <article className="bg-white/95 backdrop-blur-md rounded-3xl border border-beige/80 shadow-card overflow-hidden">
          <div className="aspect-video relative bg-cream">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-center gap-4 text-xs text-charcoal/65 pb-6 border-b border-beige">
              <span className="inline-flex items-center gap-1.5 font-medium text-forest">
                <User className="w-3.5 h-3.5 text-gold-dark" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-gold-dark" />
                {article.date} • {article.readTime}
              </span>
            </div>

            <div className="space-y-7">
              {article.sections.map((section, idx) => (
                <section key={idx} className="space-y-3">
                  <h2 className="font-serif font-bold text-xl sm:text-2xl text-forest">
                    {section.heading}
                  </h2>
                  {section.body.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-base text-charcoal/80 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            {article.relatedProductSlug && (
              <div className="bg-cream/60 border border-beige rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-gold-dark flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Featured in This Guide</span>
                  </div>
                  <h3 className="font-serif font-bold text-base text-forest mt-1">
                    {article.relatedProductName}
                  </h3>
                </div>
                <Link
                  href={`/product/${article.relatedProductSlug}`}
                  className="inline-flex items-center gap-2 bg-forest hover:bg-forest-light text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-xs transition shrink-0"
                >
                  <span>View Product</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            <div className="pt-4 border-t border-beige flex items-center justify-between">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-xs font-semibold text-forest hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to All Articles</span>
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark hover:underline"
              >
                <span>Explore Full Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
