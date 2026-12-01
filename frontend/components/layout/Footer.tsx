import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mountain, Phone, Mail, MapPin, MessageCircle, Heart, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest-dark text-cream border-t border-forest pt-16 pb-12 relative overflow-hidden">
      {/* Decorative Himalayan Mountain Ridge Silhouette along top */}
      <div className="absolute top-0 inset-x-0 pointer-events-none opacity-[0.04] flex items-start overflow-hidden">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-16 sm:h-20 text-cream"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 L0,45 L80,20 L180,60 L290,10 L410,55 L530,15 L660,50 L780,5 L890,45 L1010,15 L1130,50 L1250,20 L1360,40 L1440,25 L1440,0 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Brand & Value Proposition Banner */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-forest-light/40">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-forest flex items-center justify-center text-gold flex-shrink-0">
              <Mountain className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-medium text-sm">Himalayan Sourced</h4>
              <p className="text-xs text-cream/70 mt-1">Direct from mountain terraced farms and high-altitude orchards in Solan, HP.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-forest flex items-center justify-center text-gold flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-medium text-sm">100% Pure & Unpolished</h4>
              <p className="text-xs text-cream/70 mt-1">Free from chemical polish, dyes, lead chromate, and artificial preservatives.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-forest flex items-center justify-center text-gold flex-shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-medium text-sm">Direct WhatsApp Enquiry</h4>
              <p className="text-xs text-cream/70 mt-1">Instant availability confirmation, personalized bulk rates, and prompt answers.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-forest flex items-center justify-center text-gold flex-shrink-0">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-medium text-sm">Supporting Hill Farmers</h4>
              <p className="text-xs text-cream/70 mt-1">Empowering local agricultural families and preserving indigenous seeds.</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block bg-white/95 hover:bg-white px-3.5 py-2 rounded-2xl shadow-sm transition-all duration-300 group">
              <Image
                src="/images/logo.png"
                alt="Suyash Food Industries"
                width={170}
                height={58}
                className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <p className="text-xs text-cream/80 leading-relaxed max-w-sm">
              Nestled in the serene foothills of Solan, Himachal Pradesh, Suyash Food Industries crafts unadulterated cold-pressed wild apricot oils, heritage unpolished grains, pure Bilona cow ghee, and natural sun-dried orchard specialties.
            </p>
            
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <a
                href="https://wa.me/919805565679?text=Hello%20Suyash%20Food%20Industries"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-whatsapp hover:bg-green-600 text-white text-xs font-semibold px-4 py-2 rounded-full transition shadow"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Enquire via WhatsApp (+91 98055 65679)</span>
              </a>

              <a
                href="https://www.instagram.com/suyashfoodindustries?avpt=dWM2MGxkbDMwdTM4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Suyash Food Industries on Instagram"
                className="inline-flex items-center gap-1.5 bg-forest hover:bg-forest-light text-cream hover:text-gold text-xs font-semibold px-3.5 py-2 rounded-full border border-gold/30 transition shadow-sm"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>

              <a
                href="https://www.facebook.com/share/1FV1psvW8n/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Suyash Food Industries on Facebook"
                className="inline-flex items-center gap-1.5 bg-forest hover:bg-forest-light text-cream hover:text-gold text-xs font-semibold px-3.5 py-2 rounded-full border border-gold/30 transition shadow-sm"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-gold mb-4">Our Collections</h5>
            <ul className="space-y-2 text-xs text-cream/80">
              <li><Link href="/category/himalayan-organic-staples" prefetch={false} className="hover:text-gold transition">Himalayan Staples</Link></li>
              <li><Link href="/category/apricot-oils" prefetch={false} className="hover:text-gold transition">Apricot Oils (Chuli)</Link></li>
              <li><Link href="/category/sarojs-heritage" prefetch={false} className="hover:text-gold transition">Saroj’s Heritage</Link></li>
              <li><Link href="/category/dimples-jar" prefetch={false} className="hover:text-gold transition">Dimple’s Jar Ghee & Jam</Link></li>
              <li><Link href="/category/nilansh-gold" prefetch={false} className="hover:text-gold transition">Nilansh Gold Mix</Link></li>
              <li><Link href="/category/dried-gourmet-flakes" prefetch={false} className="hover:text-gold transition">Dried Gourmet & Apples</Link></li>
              <li><Link href="/category/wellness-superfood-range" prefetch={false} className="hover:text-gold transition">Wellness & Sattu</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-gold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-xs text-cream/80">
              <li><Link href="/shop" prefetch={false} className="hover:text-gold transition">Shop Catalogue</Link></li>
              <li><Link href="/about" prefetch={false} className="hover:text-gold transition">About Our Sourcing (परंपरा)</Link></li>
              <li><Link href="/enquiry" prefetch={false} className="hover:text-gold transition">My Enquiry List</Link></li>
              <li><Link href="/blog" prefetch={false} className="hover:text-gold transition">Himalayan Recipes & Blog</Link></li>
              <li><Link href="/contact" prefetch={false} className="hover:text-gold transition">Contact & Wholesale</Link></li>
              <li><Link href="/privacy-policy" prefetch={false} className="hover:text-gold transition">Privacy Policy</Link></li>
              <li><Link href="/return-policy" prefetch={false} className="hover:text-gold transition">Return & Refund Policy</Link></li>
              <li><Link href="/admin/login" prefetch={false} className="hover:text-gold transition text-cream/50">Staff / Admin Login</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-gold mb-4">Headquarters</h5>
            <div className="space-y-3 text-xs text-cream/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>Aakanksha Building, Shop-1, Near Regional Hospital, Opposite HP Gas Office, Solan, Himachal Pradesh – 173212</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="tel:+919805565679" className="hover:text-gold transition">+91 98055-65679</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href="mailto:suyashfoodindustries@gmail.com" className="hover:text-gold transition">suyashfoodindustries@gmail.com</a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 mt-4 border-t border-forest-light/40 flex flex-col sm:flex-row items-center justify-between text-xs text-cream/60 gap-4">
          <div>
            © {currentYear} Suyash Food Industries (Suyash Organics). All Rights Reserved. Solan, HP.
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link href="/about" className="hover:text-cream transition">Our Sourcing</Link>
            <Link href="/privacy-policy" className="hover:text-cream transition">Privacy Policy</Link>
            <Link href="/return-policy" className="hover:text-cream transition">Return & Refund Policy</Link>
            <Link href="/shop" className="hover:text-cream transition">All Products</Link>
            <Link href="/contact" className="hover:text-cream transition">Contact</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
