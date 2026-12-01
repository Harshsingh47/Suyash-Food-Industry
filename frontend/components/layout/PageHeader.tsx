import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mountain, ShieldCheck, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  imageUrl?: string | null;
  imageAlt?: string;
  statsBadge?: string;
  align?: 'left' | 'center';
  whatsappText?: string;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  imageUrl,
  imageAlt,
  statsBadge,
  align = 'left',
  whatsappText,
}: PageHeaderProps) {
  const hasImage = Boolean(imageUrl);
  const isCentered = align === 'center' && !hasImage;

  const waHref = whatsappText
    ? `https://wa.me/919805565679?text=${encodeURIComponent(whatsappText)}`
    : null;

  return (
    <div className="space-y-4">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 text-xs text-charcoal/70 bg-white/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-beige/80 shadow-xs"
        >
          {breadcrumbs.map((bc, idx) => (
            <React.Fragment key={bc.label}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-charcoal/35">
                  /
                </span>
              )}
              {bc.href ? (
                <Link href={bc.href} prefetch={false} className="hover:text-forest transition font-medium">
                  {bc.label}
                </Link>
              ) : (
                <span className="text-forest font-semibold" aria-current="page">
                  {bc.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>
      )}

      <div className="relative rounded-3xl overflow-hidden border border-beige/90 shadow-card bg-white/90 backdrop-blur-md">
        {/* Subtle Mountain Valley Tint + Contour Ridge Watermark */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-cream-light/95 via-white/90 to-cream/85" />
          <svg
            className="absolute bottom-0 inset-x-0 w-full h-16 text-forest/[0.045]"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            fill="currentColor"
          >
            <path d="M0,120 L0,75 L80,50 L160,82 L260,28 L370,85 L460,40 L580,78 L690,15 L780,60 L870,35 L980,70 L1080,20 L1150,55 L1200,45 L1200,120 Z" />
          </svg>
        </div>

        <div
          className={`relative z-10 p-6 sm:p-9 lg:p-10 ${
            hasImage ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center' : ''
          }`}
        >
          <div
            className={`${hasImage ? 'lg:col-span-8' : ''} ${
              isCentered ? 'text-center max-w-3xl mx-auto' : ''
            } space-y-3`}
          >
            {/* Eyebrow Pill */}
            <div
              className={`inline-flex items-center gap-1.5 bg-forest text-cream px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase shadow-xs ${
                isCentered ? 'mx-auto' : ''
              }`}
            >
              <Mountain className="w-3.5 h-3.5 text-gold-light" />
              <span>{eyebrow}</span>
            </div>

            {/* High-Contrast Serif Title */}
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest font-bold tracking-tight leading-tight">
              {title}
            </h1>

            {description && (
              <p
                className={`text-xs sm:text-sm text-charcoal/75 leading-relaxed ${
                  isCentered ? 'max-w-2xl mx-auto' : 'max-w-2xl'
                }`}
              >
                {description}
              </p>
            )}

            {/* Meta Trust Chips / Optional CTA */}
            {(statsBadge || waHref) && (
              <div
                className={`flex flex-wrap items-center gap-2.5 pt-2 ${
                  isCentered ? 'justify-center' : ''
                }`}
              >
                {statsBadge && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-forest bg-cream px-3 py-1.5 rounded-full border border-beige">
                    <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
                    {statsBadge}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-charcoal/75 bg-cream/70 px-3 py-1.5 rounded-full border border-beige/70">
                  <ShieldCheck className="w-3.5 h-3.5 text-forest" />
                  100% Pure &amp; Unpolished • Solan, HP
                </span>
                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-whatsapp hover:bg-green-600 text-white px-3.5 py-1.5 rounded-full shadow-xs transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white" />
                    <span>Bulk / Retail Enquiry</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Optional Right-Side Visual Card (Category Showcase) */}
          {hasImage && imageUrl && (
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full max-w-sm mx-auto rounded-2xl overflow-hidden border-2 border-beige shadow-soft bg-cream">
                <Image
                  src={imageUrl}
                  alt={imageAlt || title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
