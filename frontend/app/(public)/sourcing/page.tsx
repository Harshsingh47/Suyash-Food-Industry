import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Mountain, Sprout, ShieldCheck, ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import { SITE_URL, buildBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Himalayan Terroir & Direct Farm Clusters | Suyash Food Industries',
  description:
    'Explore how Suyash Food Industries sources directly from small family farms across Solan, Kinnaur, and Sirmaur in Himachal Pradesh with cold-pressed and stone-ground processing.',
  alternates: {
    canonical: `${SITE_URL}/sourcing`,
  },
};

const sourcingClusters = [
  {
    region: 'Kinnaur & Shimla Orchards',
    elevation: '2,200m – 3,000m Altitude',
    crops: 'Wild Chuli Apricots, Kinnaur Apples, Raw Multifloral Honey',
    detail:
      'High-altitude orchards fed by glacial meltwater yield slow-ripened fruits and aromatic seeds naturally free from urban industrial pollutants.',
  },
  {
    region: 'Sirmaur & Pabbar Valleys',
    elevation: '1,200m – 2,000m Altitude',
    crops: 'Unpolished Lal Chawal, Pahadi Rajma, Heirloom Pulses',
    detail:
      'Terrace paddy fields and rain-fed slopes produce heirloom red rice and mountain legumes harvested once a year and stored without chemical polish.',
  },
  {
    region: 'Solan Stone-Mill & Pressing Hub',
    elevation: 'Chambaghat, Solan (HP)',
    crops: 'Wood Cold-Pressed Oils, Vedic Bilona Ghee, Chakki Flours',
    detail:
      'Freshly harvested village crops arrive at our FSSAI-licensed unit in Solan for low-temperature cold pressing, slow stone milling, and hygienic packing.',
  },
];

export default function SourcingPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Farm Sourcing', path: '/sourcing' },
  ]);

  return (
    <div className="bg-cream/20 min-h-screen py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <PageHeader
          eyebrow="Origin & Traceability • Himachal Pradesh"
          title="Himalayan Terroir & Direct Farm Clusters"
          description="Every batch traces back to partnering village growers across Kinnaur, Sirmaur, and Solan before small-batch processing at our facility."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Farm Sourcing' },
          ]}
          statsBadge="Direct Farm Procurement • Zero Middlemen"
          whatsappText="Hello Suyash Food Industries, I would like to know more about your Himalayan farm sourcing and bulk supply."
        />

        {/* Visual Showcase */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white/90 backdrop-blur-md rounded-3xl border border-beige/80 shadow-card p-6 sm:p-10">
          <div className="aspect-video lg:aspect-[4/3] relative rounded-2xl overflow-hidden bg-cream">
            <Image
              src="/images/himalayan-forest-trail-theme.webp"
              alt="Himalayan forest orchards and farm terraces in Himachal Pradesh"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">
              Traceable From Seed to Jar
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-forest">
              Why Mountain Altitude &amp; Slow Craft Matter
            </h2>
            <p className="text-sm text-charcoal/80 leading-relaxed">
              Mountain crops mature over longer seasonal cycles in cool air and mineral-rich virgin soils. By procuring directly at harvest from smallholders and processing in Solan without solvent heat or synthetic glazing, we preserve natural oils, aroma, and micronutrient density.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-cream/60 border border-beige">
                <Sprout className="w-5 h-5 text-forest mb-2" />
                <div className="font-serif font-bold text-sm text-forest">Unpolished Grains</div>
                <p className="text-xs text-charcoal/70 mt-1">
                  Full bran and germ preserved without chalk or talc polishing.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-cream/60 border border-beige">
                <ShieldCheck className="w-5 h-5 text-forest mb-2" />
                <div className="font-serif font-bold text-sm text-forest">FSSAI Hygiene Standards</div>
                <p className="text-xs text-charcoal/70 mt-1">
                  Licensed quality checks on every pressed oil and ghee lot.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Regional Farm Clusters */}
        <section className="space-y-6">
          <div className="bg-white/90 backdrop-blur-md px-6 py-6 rounded-2xl border border-beige/80 shadow-card text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">
              Growing Belt Breakdown
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-forest mt-1">
              Our Three Himachal Sourcing Clusters
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sourcingClusters.map((cluster, idx) => (
              <div
                key={idx}
                className="bg-white/90 backdrop-blur-md p-6 sm:p-7 rounded-2xl border border-beige/80 shadow-card space-y-3"
              >
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-gold-dark uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{cluster.elevation}</span>
                </div>
                <h3 className="font-serif font-bold text-lg text-forest">
                  {cluster.region}
                </h3>
                <div className="text-xs font-semibold text-forest/90 bg-cream/70 px-3 py-1.5 rounded-lg border border-beige">
                  {cluster.crops}
                </div>
                <p className="text-xs text-charcoal/75 leading-relaxed">
                  {cluster.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-deep-green text-cream rounded-3xl p-8 sm:p-10 shadow-soft flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold">
              <Mountain className="w-4 h-4" />
              <span>Retail &amp; Wholesale Procurement</span>
            </div>
            <h2 className="font-serif font-bold text-2xl text-white">
              Looking for Bulk Mountain Harvest Lots?
            </h2>
            <p className="text-xs sm:text-sm text-cream/80">
              Partner with Suyash Food Industries for pan-India retail jars or bulk distributor pricing direct from Solan, HP.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-white text-forest hover:bg-cream font-bold text-xs px-6 py-3 rounded-full transition"
            >
              <span>Browse Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/919805565679?text=Hello%20Suyash%20Food%20Industries%2C%20I%20would%20like%20to%20enquire%20about%20farm-sourced%20wholesale%20supply."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-whatsapp hover:bg-green-600 text-white font-bold text-xs px-6 py-3 rounded-full transition"
            >
              <MessageCircle className="w-4 h-4 fill-white text-whatsapp" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
