'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ShoppingBag,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';
import { useEnquiry } from '@/context/EnquiryContext';
import { fetchApi } from '@/lib/api';

interface HeaderProps {
  whatsappNumber?: string;
  initialCategories?: any[];
}

const DEFAULT_CATEGORIES = [
  { name: 'Himalayan Organic Staples', slug: 'himalayan-organic-staples', count: 12 },
  { name: 'Apricot Oils', slug: 'apricot-oils', count: 2 },
  { name: 'Saroj’s Heritage', slug: 'sarojs-heritage', count: 2 },
  { name: 'Dimple’s Jar', slug: 'dimples-jar', count: 4 },
  { name: 'Nilansh Gold', slug: 'nilansh-gold', count: 3 },
  { name: 'Dried Gourmet & Flakes', slug: 'dried-gourmet-flakes', count: 2 },
  { name: 'Wellness & Superfood Range', slug: 'wellness-superfood-range', count: 2 },
];

function mapCategories(list: any[]) {
  return list.map((c: any) => ({
    name: c.name,
    slug: c.slug,
    count: typeof c._count?.products === 'number' ? c._count.products : c.count || 0,
  }));
}

export default function Header({ whatsappNumber = '+919805565679', initialCategories }: HeaderProps) {
  const pathname = usePathname();
  const { totalCount, setIsDrawerOpen } = useEnquiry();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdown, setCategoryDropdown] = useState(false);
  const hasServerCats = Array.isArray(initialCategories) && initialCategories.length > 0;
  const [categories, setCategories] = useState(() =>
    hasServerCats ? mapCategories(initialCategories!) : DEFAULT_CATEGORIES
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasServerCats) return;
    let mounted = true;
    fetchApi('/categories')
      .then((res) => {
        if (!mounted || !Array.isArray(res) || res.length === 0) return;
        setCategories(mapCategories(res));
      })
      .catch(() => {
        // Keep fallback categories cleanly
      });
    return () => {
      mounted = false;
    };
  }, [hasServerCats]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCategoryDropdown(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop Catalogue', href: '/shop' },
    { name: 'About Us', href: '/about' },
    { name: 'Blog & Recipes', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  const waLink = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Hello Suyash Food Industries, I would like to enquire about your authentic Himalayan products.'
  )}`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-beige shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-2 group py-1 flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="Suyash Food Industries Logo"
              width={180}
              height={60}
              className="h-10 sm:h-12 xl:h-14 w-auto min-w-[100px] sm:min-w-[130px] object-contain transition-transform duration-300 group-hover:scale-105"
              priority
              unoptimized
            />
          </Link>

          {/* Desktop Navigation (1280px+ prevents 1024px nav wrapping) */}
          <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-forest font-semibold border-b-2 border-forest pb-1'
                      : 'text-charcoal hover:text-forest'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Categories Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setCategoryDropdown(true)}
              onMouseLeave={() => setCategoryDropdown(false)}
            >
              <button
                type="button"
                aria-expanded={categoryDropdown}
                aria-haspopup="true"
                onClick={() => setCategoryDropdown((v) => !v)}
                className="flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-forest py-2 whitespace-nowrap transition-colors"
              >
                <span>Collections</span>
                <ChevronDown
                  className={`w-4 h-4 text-forest/70 transition-transform duration-200 ${
                    categoryDropdown ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {categoryDropdown && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-xl shadow-dropdown border border-beige p-3 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="text-[11px] font-semibold text-gold-dark uppercase tracking-wider px-3 py-1.5 mb-1 border-b border-cream-dark">
                    Himalayan Categories
                  </div>
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/category/${c.slug}`}
                      prefetch={false}
                      className="flex items-center justify-between px-3 py-2 text-xs font-medium text-charcoal rounded-lg hover:bg-cream hover:text-forest transition"
                      onClick={() => setCategoryDropdown(false)}
                    >
                      <span>{c.name}</span>
                      {c.count > 0 && (
                        <span className="text-[10px] text-white bg-forest/80 px-2 py-0.5 rounded-full">
                          {c.count}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3.5 flex-shrink-0">
            {/* My Enquiry Cart-Alternative Trigger */}
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="relative flex items-center gap-2 bg-cream hover:bg-beige text-forest px-3 sm:px-3.5 py-2 rounded-full font-medium text-xs sm:text-sm border border-beige-dark/30 transition shadow-sm whitespace-nowrap"
              title="View Product Enquiry List"
              aria-label={`Open Enquiry List (${totalCount} items)`}
            >
              <ShoppingBag className="w-4 h-4 text-forest flex-shrink-0" />
              <span className="hidden sm:inline">My Enquiry</span>
              {totalCount > 0 && (
                <span className="bg-forest text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Direct WhatsApp CTA */}
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire on WhatsApp"
              className="flex items-center gap-2 bg-whatsapp hover:bg-green-600 text-white px-3 sm:px-4 py-2 rounded-full font-medium text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-300 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-white text-whatsapp flex-shrink-0" />
              <span className="hidden md:inline">WhatsApp</span>
            </a>

            {/* Mobile / Tablet Hamburger Toggle (< 1280px) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-charcoal hover:text-forest transition"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-beige px-5 py-6 space-y-4 shadow-xl animate-in slide-in-from-top duration-300 max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-base font-medium text-charcoal hover:text-forest py-1.5 border-b border-cream"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-2">
              <div className="text-xs font-semibold text-gold-dark uppercase tracking-wider mb-2">
                Himalayan Collections
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-2">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/category/${c.slug}`}
                    prefetch={false}
                    className="text-sm text-charcoal/80 hover:text-forest py-1 flex items-center justify-between pr-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>{c.name}</span>
                    {c.count > 0 && (
                      <span className="text-[10px] text-white bg-forest/70 px-2 py-0.5 rounded-full">
                        {c.count}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-beige flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsDrawerOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 bg-cream text-forest py-2.5 rounded-lg font-medium text-sm border border-beige"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Open Enquiry List ({totalCount})</span>
              </button>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-whatsapp text-white py-2.5 rounded-lg font-medium text-sm shadow"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Chat with Suyash Food on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
