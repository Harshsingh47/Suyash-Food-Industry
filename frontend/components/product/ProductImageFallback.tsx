import React from 'react';
import Image from 'next/image';

interface ProductImageFallbackProps {
  compact?: boolean;
}

export default function ProductImageFallback({ compact = false }: ProductImageFallbackProps) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-cream/90 to-beige/40 text-forest/70 p-4 select-none">
      <div className={compact ? 'relative w-7 h-7 opacity-65' : 'relative w-14 h-14 opacity-70 mb-2'}>
        <Image
          src="/images/logo-emblem.png"
          alt="Suyash Food Industries"
          fill
          className="object-contain"
        />
      </div>
      {!compact && (
        <span className="text-[11px] font-medium tracking-wide text-charcoal/55 text-center">
          Image Coming Soon
        </span>
      )}
    </div>
  );
}
