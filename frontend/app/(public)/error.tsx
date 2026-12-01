'use client';

import React from 'react';
import Link from 'next/link';
import { RefreshCw, ArrowLeft } from 'lucide-react';

export default function PublicError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl border border-beige/90 p-8 sm:p-10 max-w-md w-full text-center shadow-card space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-cream text-forest flex items-center justify-center mx-auto border border-beige">
          <RefreshCw className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h1 className="font-serif text-2xl font-bold text-forest">
            Unable to Load Page Right Now
          </h1>
          <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed">
            Our server took a moment longer to respond. Click below to retry or return to the shop catalogue.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-light text-white text-xs font-semibold px-6 py-2.5 rounded-full transition shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>
          <Link
            href="/shop"
            prefetch={false}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-cream hover:bg-beige text-forest text-xs font-semibold px-5 py-2.5 rounded-full border border-beige transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Browse Shop</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
