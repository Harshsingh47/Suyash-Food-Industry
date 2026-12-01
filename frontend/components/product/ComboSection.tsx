'use client';

import React from 'react';
import Link from 'next/link';
import { Gift, ArrowRight } from 'lucide-react';
import ComboCard from './ComboCard';

interface ComboSectionProps {
  combos: any[];
  title?: string;
  subtitle?: string;
  viewAllLink?: boolean;
  variant?: 'home' | 'shop';
}

export default function ComboSection({
  combos,
  title = 'Himalayan Combo Offers on Sale',
  subtitle = 'Hand-curated multi-product bundles with exclusive combo pricing.',
  viewAllLink = false,
  variant = 'home',
}: ComboSectionProps) {
  if (!combos || combos.length === 0) {
    return null;
  }

  const isSingle = combos.length === 1;
  const gridClass =
    variant === 'shop'
      ? 'grid grid-cols-1 md:grid-cols-2 gap-5'
      : combos.length === 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8'
      : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8';

  const content = (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-beige/90 p-5 sm:p-7 shadow-card space-y-5">
      {/* Crisp Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-beige/70 pb-4">
        <div>
          <div className="text-[11px] font-bold text-gold-dark uppercase tracking-widest mb-1 flex items-center gap-1.5">
            <Gift className="w-3.5 h-3.5 text-forest" />
            <span>Value Bundles</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl text-forest font-bold leading-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-charcoal/70 mt-1 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        </div>

        {viewAllLink && (
          <Link
            href="/shop"
            prefetch={false}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-forest-light transition flex-shrink-0"
          >
            <span>Explore Full Shop</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      {/* Adaptive Combo Cards: Full-width horizontal spotlight for 1 combo, clean grid for 2+ */}
      {isSingle ? (
        <ComboCard combo={combos[0]} layout="horizontal" />
      ) : (
        <div className={gridClass}>
          {combos.map((combo) => (
            <ComboCard key={combo.id} combo={combo} layout="card" />
          ))}
        </div>
      )}
    </div>
  );

  if (variant === 'shop') {
    return <div className="mb-8">{content}</div>;
  }

  return <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{content}</section>;
}
