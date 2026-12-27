'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, ShoppingBag, Eye, Check, Sparkles } from 'lucide-react';
import { useEnquiry } from '@/context/EnquiryContext';
import { buildWhatsAppUrl } from '@/lib/api';
import ProductImageFallback from './ProductImageFallback';

export interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    sku: string;
    regularPrice: number;
    salePrice?: number | null;
    shortDescription?: string | null;
    category?: { name: string; slug: string } | null;
    brand?: { name: string; slug: string } | null;
    images?: Array<{ url: string; altText?: string | null }>;
    variations?: Array<{ id: string; name: string; weight: string; regularPrice: number; salePrice?: number | null }>;
    isInStock?: boolean;
    isFeatured?: boolean;
    isBestSeller?: boolean;
  };
  onQuickView?: (product: any) => void;
  businessWhatsApp?: string;
}

export default function ProductCard({
  product,
  onQuickView,
  businessWhatsApp = '+919805565679',
}: ProductCardProps) {
  const { addItem } = useEnquiry();
  const [addedAnimation, setAddedAnimation] = useState(false);

  const mainImage = product.images?.[0]?.url || '';
  const effectivePrice = product.salePrice && product.salePrice < product.regularPrice ? product.salePrice : product.regularPrice;
  const hasDiscount = product.salePrice && product.salePrice < product.regularPrice;
  const discountPercent = hasDiscount
    ? Math.round(((product.regularPrice - product.salePrice!) / product.regularPrice) * 100)
    : 0;

  const defaultWeight = product.variations?.[0]?.weight || product.variations?.[0]?.name || 'Standard Pack';

  const singleWhatsAppLink = buildWhatsAppUrl(
    businessWhatsApp,
    `Hello Suyash Food Industries,\n\nI am interested in:\nProduct: *${product.name}*\nSKU: *${product.sku}*\nPack Size: *${defaultWeight}*\nPrice: *₹${effectivePrice}*\n\nPlease confirm availability and delivery timeline.`
  );

  const handleAddToEnquiry = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      sku: product.sku,
      image: mainImage,
      weight: defaultWeight,
      variationId: product.variations?.[0]?.id,
      variationName: defaultWeight,
      price: effectivePrice,
    });

    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  return (
    <div className="group bg-white/95 backdrop-blur-sm hover:bg-white rounded-xl sm:rounded-2xl border border-beige/80 overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 flex flex-col h-full">

      {/* Compact Image Container with Badges */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream/40">
        <Link href={`/product/${product.slug}`} prefetch={false} className="block w-full h-full">
          {mainImage ? (
            <Image
              src={mainImage}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <ProductImageFallback />
          )}
        </Link>

        {/* Badges Overlay */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
          {product.isBestSeller && (
            <span className="bg-gold text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" /> Best Seller
            </span>
          )}
          {hasDiscount && (
            <span className="bg-terracotta text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-xs w-fit">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Quick View Button */}
        {onQuickView && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onQuickView(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="absolute bottom-2 right-2 bg-white/90 hover:bg-white text-forest p-1.5 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1.5 group-hover:translate-y-0"
            title="Quick View"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Compact Content Section */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & SKU */}
          <div className="flex items-center justify-between gap-1 text-[10px] text-charcoal/60 mb-1">
            <span className="font-medium text-gold-dark truncate">
              {product.category?.name || 'Himalayan Produce'}
            </span>
            <span className="font-mono text-[9px] bg-cream px-1.5 py-0.5 rounded text-forest font-semibold shrink-0">
              {product.sku}
            </span>
          </div>

          {/* Product Title */}
          <Link href={`/product/${product.slug}`} prefetch={false}>
            <h3 className="font-serif font-bold text-xs sm:text-sm text-forest group-hover:text-forest-light transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Pack Weight / Size & Stock */}
          <div className="flex items-center justify-between text-[11px] text-charcoal/60 mt-0.5">
            <span>
              Pack: <span className="font-medium text-charcoal">{defaultWeight}</span>
            </span>
            <span className="text-[10px] text-forest/75 font-medium">
              {product.isInStock !== false ? 'In Stock' : 'Pre-Order'}
            </span>
          </div>

          {/* Single-line Excerpt */}
          {product.shortDescription && (
            <p className="hidden sm:line-clamp-1 text-[11px] text-charcoal/65 mt-1.5">
              {product.shortDescription}
            </p>
          )}
        </div>

        {/* Price & Action Strip */}
        <div className="pt-2.5 mt-2.5 border-t border-beige/60">
          <div className="flex items-baseline gap-1.5 mb-2">
            <span className="font-serif font-bold text-sm sm:text-base text-forest">₹{effectivePrice}</span>
            {hasDiscount && (
              <span className="text-[11px] text-charcoal/40 line-through">₹{product.regularPrice}</span>
            )}
          </div>

          {/* Dual Compact CTAs */}
          <div className="grid grid-cols-2 gap-1.5">

            {/* Primary: Enquire on WhatsApp */}
            <a
              href={singleWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1 bg-whatsapp hover:bg-green-600 text-white text-[11px] font-semibold py-2 px-1.5 rounded-lg shadow-xs transition duration-200"
              title="Chat on WhatsApp about this product"
            >
              <MessageCircle className="w-3 h-3 fill-white flex-shrink-0" />
              <span className="truncate">WhatsApp</span>
            </a>

            {/* Secondary: Add to Enquiry List */}
            <button
              type="button"
              onClick={handleAddToEnquiry}
              aria-label={`Add ${product.name} to enquiry list`}
              className={`flex items-center justify-center gap-1 text-[11px] font-semibold py-2 px-1.5 rounded-lg border transition duration-200 ${
                addedAnimation
                  ? 'bg-forest text-white border-forest'
                  : 'bg-cream hover:bg-beige text-forest border-beige-dark/40'
              }`}
              title="Add to My Enquiry List"
            >
              {addedAnimation ? (
                <>
                  <Check className="w-3 h-3 flex-shrink-0" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">+ Enquiry</span>
                </>
              )}
            </button>

          </div>
        </div>

      </div>

    </div>
  );
}
