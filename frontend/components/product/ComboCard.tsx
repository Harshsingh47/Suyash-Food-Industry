'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  MessageCircle,
  ShoppingBag,
  Check,
  Layers,
  ChevronDown,
  ChevronUp,
  Gift,
  Plus,
} from 'lucide-react';
import { useEnquiry } from '@/context/EnquiryContext';
import { buildWhatsAppUrl } from '@/lib/api';

export interface ComboItem {
  id: string;
  productId: string;
  quantity: number;
  customNote?: string | null;
  product?: {
    id: string;
    name: string;
    slug: string;
    sku: string;
    basePrice?: number;
    salePrice?: number;
    regularPrice?: number;
    category?: { name: string; slug: string } | null;
    images?: Array<{ url: string; altText?: string | null }>;
  };
}

export interface ComboCardProps {
  combo: {
    id: string;
    title: string;
    slug: string;
    description?: string | null;
    badgeText?: string | null;
    imageUrl?: string | null;
    originalPrice: number;
    salePrice: number;
    discountPercentage?: number | null;
    savingsAmount?: number | null;
    isFeatured?: boolean;
    items?: ComboItem[];
  };
  layout?: 'card' | 'horizontal';
  businessWhatsApp?: string;
}

const FALLBACK_IMG = '/images/products/lal-chawal-suyash-food-industries.jpeg';

export default function ComboCard({
  combo,
  layout = 'card',
  businessWhatsApp = '+919805565679',
}: ComboCardProps) {
  const { addItem } = useEnquiry();
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [showAllItems, setShowAllItems] = useState(false);

  const items = combo.items || [];
  const itemCount = items.length;
  const firstProdImg = items[0]?.product?.images?.[0]?.url;
  const mainImage = combo.imageUrl || firstProdImg || FALLBACK_IMG;

  const savings =
    combo.savingsAmount && combo.savingsAmount > 0
      ? combo.savingsAmount
      : Math.max(0, combo.originalPrice - combo.salePrice);

  const discountPercent =
    combo.discountPercentage && combo.discountPercentage > 0
      ? combo.discountPercentage
      : combo.originalPrice > 0
      ? Math.round(((combo.originalPrice - combo.salePrice) / combo.originalPrice) * 100)
      : 0;

  const itemsSummary = items
    .map(
      (it) =>
        `• ${it.quantity > 1 ? `${it.quantity}x ` : ''}${it.product?.name || 'Product'} (${
          it.product?.category?.name || 'Himalayan'
        })`
    )
    .join('\n');

  const comboWhatsAppLink = buildWhatsAppUrl(
    businessWhatsApp,
    `Hello Suyash Food Industries,\n\nI want to order this Combo Offer on Sale:\n🎁 *${combo.title}*\n💰 *Combo Sale Price: ₹${combo.salePrice.toLocaleString(
      'en-IN'
    )}* (Regular ₹${combo.originalPrice.toLocaleString('en-IN')})\n${
      savings > 0
        ? `🔥 Discount: ${discountPercent}% OFF (Save ₹${savings.toLocaleString('en-IN')})\n`
        : ''
    }\n📦 *Included Products:*\n${itemsSummary}\n\nPlease confirm availability and share payment and delivery details.`
  );

  const handleAddToEnquiry = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({
      productId: `combo-${combo.id}`,
      name: `[COMBO] ${combo.title}`,
      slug: combo.slug || `combo-${combo.id}`,
      sku: `COMBO-${combo.badgeText || 'SALE'}`,
      image: mainImage,
      weight: `${itemCount} Items Combo Bundle`,
      price: combo.salePrice,
    });

    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1600);
  };

  const renderTopBadges = () => (
    <div className="flex flex-wrap items-center gap-1.5">
      {combo.badgeText && (
        <span className="bg-forest-dark text-cream text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm inline-flex items-center gap-1">
          <Gift className="w-3 h-3 text-gold-light" />
          {combo.badgeText}
        </span>
      )}
      {discountPercent > 0 && (
        <span className="bg-terracotta text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
          {discountPercent}% OFF
        </span>
      )}
    </div>
  );

  const renderBundleThumbsStrip = () => {
    if (items.length === 0) return null;
    return (
      <div className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-2.5 py-1.5 rounded-2xl border border-beige shadow-md">
        {items.slice(0, 4).map((it, idx) => {
          const pImg = it.product?.images?.[0]?.url || FALLBACK_IMG;
          return (
            <React.Fragment key={it.id || idx}>
              {idx > 0 && <Plus className="w-3 h-3 text-gold-dark flex-shrink-0" />}
              <div
                className="w-8 h-8 relative rounded-lg overflow-hidden bg-cream border border-beige/80 flex-shrink-0"
                title={it.product?.name || 'Bundled product'}
              >
                <Image src={pImg} alt={it.product?.name || 'Item'} fill className="object-cover" />
              </div>
            </React.Fragment>
          );
        })}
        {items.length > 4 && (
          <span className="text-[10px] font-bold text-forest px-1">+{items.length - 4}</span>
        )}
      </div>
    );
  };

  const renderActionButtons = (compact = false) => (
    <div className={`grid grid-cols-2 gap-2 ${compact ? 'w-full sm:w-auto sm:min-w-[260px]' : 'w-full'}`}>
      <button
        type="button"
        onClick={handleAddToEnquiry}
        className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all border ${
          addedAnimation
            ? 'bg-forest text-white border-forest'
            : 'bg-white hover:bg-cream text-forest border-forest/25'
        }`}
      >
        {addedAnimation ? (
          <>
            <Check className="w-3.5 h-3.5" />
            <span>Added!</span>
          </>
        ) : (
          <>
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>+ Enquiry</span>
          </>
        )}
      </button>

      <a
        href={comboWhatsAppLink}
        target="_blank"
        rel="noopener noreferrer"
        className="py-2.5 px-3 rounded-xl text-xs font-semibold bg-whatsapp hover:bg-green-600 text-white flex items-center justify-center gap-1.5 transition shadow-sm"
      >
        <MessageCircle className="w-3.5 h-3.5 fill-white flex-shrink-0" />
        <span className="truncate">WhatsApp</span>
      </a>
    </div>
  );

  // =========================================================
  // HORIZONTAL SPOTLIGHT LAYOUT (when 1 combo is featured)
  // =========================================================
  if (layout === 'horizontal') {
    return (
      <div className="group bg-white rounded-2xl border border-beige/90 overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Showcase */}
        <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[280px] bg-gradient-to-br from-cream-light via-cream to-beige/50 overflow-hidden flex items-center justify-center p-4">
          <Image
            src={mainImage}
            alt={combo.title}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15 pointer-events-none" />

          {/* Clean Top Badges (No title overlapping product) */}
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 z-10">
            {renderTopBadges()}
            <span className="bg-white/95 backdrop-blur-sm text-forest text-[10px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1 shadow-sm border border-beige/70">
              <Layers className="w-3 h-3 text-gold-dark" />
              {itemCount} Products
            </span>
          </div>

          {/* Floating Bundle Thumbnails Strip */}
          <div className="absolute bottom-3 left-3 z-10">{renderBundleThumbsStrip()}</div>
        </div>

        {/* Right Editorial Details */}
        <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold-dark block mb-1">
                Multi-Product Value Bundle
              </span>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-forest leading-snug">
                {combo.title}
              </h3>
              {combo.description && (
                <p className="text-xs sm:text-sm text-charcoal/70 mt-1.5 line-clamp-2 leading-relaxed">
                  {combo.description}
                </p>
              )}
            </div>

            {/* Included Items Grid */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-charcoal/60 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-forest" />
                <span>Included in This Combo ({itemCount} items)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {items.map((it, idx) => {
                  const prod = it.product;
                  const pImg = prod?.images?.[0]?.url || FALLBACK_IMG;
                  const row = (
                    <div className="flex items-center gap-2.5 p-2 rounded-xl bg-cream/55 hover:bg-cream border border-beige/70 transition min-w-0">
                      <div className="w-9 h-9 relative rounded-lg bg-white overflow-hidden flex-shrink-0 border border-beige/80">
                        <Image src={pImg} alt={prod?.name || 'Item'} fill className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-forest truncate">
                          {it.quantity > 1 ? `${it.quantity}× ` : ''}
                          {prod?.name || 'Produce'}
                        </p>
                        <div className="flex items-center gap-1.5 text-[10px] text-charcoal/60 truncate">
                          <span>{prod?.category?.name || 'Organic'}</span>
                          {it.customNote && <span>• {it.customNote}</span>}
                        </div>
                      </div>
                    </div>
                  );

                  return prod?.slug ? (
                    <Link key={it.id || idx} href={`/product/${prod.slug}`} prefetch={false}>
                      {row}
                    </Link>
                  ) : (
                    <div key={it.id || idx}>{row}</div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Pricing + Action Strip */}
          <div className="bg-cream/65 rounded-2xl p-3.5 sm:p-4 border border-beige/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] text-charcoal/60 uppercase font-bold tracking-wider block">
                Special Combo Price
              </span>
              <div className="flex items-center flex-wrap gap-2 mt-0.5">
                <span className="text-2xl font-bold font-serif text-forest">
                  ₹{combo.salePrice.toLocaleString('en-IN')}
                </span>
                {combo.originalPrice > combo.salePrice && (
                  <span className="text-xs text-charcoal/45 line-through">
                    ₹{combo.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {savings > 0 && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-forest-dark bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    Save ₹{savings.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            </div>

            {renderActionButtons(true)}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // COMPACT CARD LAYOUT (when 2+ combos are displayed)
  // =========================================================
  const visibleItems = showAllItems ? items : items.slice(0, 3);

  return (
    <div className="group bg-white rounded-2xl border border-beige/90 overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 flex flex-col justify-between h-full">
      <div>
        {/* Clean Image Frame (No Title Overlay Blocking Product Label) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream/40">
          <Image
            src={mainImage}
            alt={combo.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 pointer-events-none" />

          <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 z-10">
            {renderTopBadges()}
            <span className="bg-white/95 backdrop-blur-sm text-forest text-[10px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1 shadow-sm border border-beige/70">
              <Layers className="w-3 h-3 text-gold-dark" />
              {itemCount} Items
            </span>
          </div>

          <div className="absolute bottom-2.5 left-3 z-10">{renderBundleThumbsStrip()}</div>
        </div>

        {/* Clean Title + Included Items */}
        <div className="p-4 sm:p-5 space-y-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gold-dark block mb-0.5">
              Value Bundle • {itemCount} Products
            </span>
            <h3 className="font-serif font-bold text-lg text-forest leading-snug line-clamp-1">
              {combo.title}
            </h3>
            {combo.description && (
              <p className="text-xs text-charcoal/70 mt-1 line-clamp-2 leading-relaxed">
                {combo.description}
              </p>
            )}
          </div>

          {/* Compact Included Items */}
          <div className="bg-cream/55 rounded-xl p-2.5 border border-beige/70 space-y-1.5">
            {visibleItems.map((it, idx) => {
              const prod = it.product;
              const pImg = prod?.images?.[0]?.url || FALLBACK_IMG;
              return (
                <div
                  key={it.id || idx}
                  className="flex items-center justify-between gap-2 text-[11px]"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 relative rounded-md bg-white overflow-hidden flex-shrink-0 border border-beige/80">
                      <Image src={pImg} alt={prod?.name || 'Item'} fill className="object-cover" />
                    </div>
                    <span className="font-medium text-charcoal truncate">
                      {it.quantity > 1 ? `${it.quantity}× ` : ''}
                      {prod?.name || 'Produce'}
                    </span>
                  </div>
                  <span className="text-[9px] font-semibold text-forest bg-white px-2 py-0.5 rounded-full border border-beige/70 flex-shrink-0">
                    {prod?.category?.name || 'Organic'}
                  </span>
                </div>
              );
            })}

            {items.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllItems(!showAllItems)}
                className="w-full pt-1 text-[10px] font-bold text-forest hover:text-forest-light flex items-center justify-center gap-1"
              >
                {showAllItems ? (
                  <>
                    <span>Show less</span>
                    <ChevronUp className="w-3 h-3" />
                  </>
                ) : (
                  <>
                    <span>+{items.length - 3} more included</span>
                    <ChevronDown className="w-3 h-3" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Footer Price + Buttons */}
      <div className="p-4 sm:p-5 pt-0 space-y-3">
        <div className="flex items-center justify-between bg-cream/65 rounded-xl px-3.5 py-2.5 border border-beige/80">
          <div>
            <span className="text-[9px] text-charcoal/55 uppercase font-bold tracking-wider block">
              Combo Sale Price
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold font-serif text-forest">
                ₹{combo.salePrice.toLocaleString('en-IN')}
              </span>
              {combo.originalPrice > combo.salePrice && (
                <span className="text-xs text-charcoal/45 line-through">
                  ₹{combo.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>

          {savings > 0 && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-forest-dark bg-emerald-100 px-2.5 py-1 rounded-full">
              Save ₹{savings.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {renderActionButtons(false)}
      </div>
    </div>
  );
}
