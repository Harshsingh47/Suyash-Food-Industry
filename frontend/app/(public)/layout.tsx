import React from 'react';
import Image from 'next/image';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { MessageCircle } from 'lucide-react';
import { fetchApi } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialCategories = await fetchApi('/categories').catch(() => []);

  return (
    <div className="flex flex-col min-h-screen relative bg-[#F7F5EE] overflow-x-clip selection:bg-forest selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-forest focus:text-white focus:px-4 focus:py-2 focus:rounded-full focus:text-xs focus:font-bold focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Full Website Authentic Himalayan Mountain Origin Background Theme */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <Image
          src="/images/himalayan-valley-origin-theme.webp"
          alt="Authentic Himalayan Mountain Origin Solan Himachal Pradesh"
          fill
          sizes="100vw"
          className="object-cover object-[center_35%] scale-[1.02] opacity-[0.75] filter saturate-125 contrast-110"
          priority
        />
        {/* Subtle daylight mist gradient overlay so the mountain theme is vividly visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-[#F7F5EE]/30" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <AnnouncementBar />
        <Header initialCategories={initialCategories} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>

      {/* Floating WhatsApp Quick Action Button */}
      <a
        href="https://wa.me/919805565679?text=Hello%20Suyash%20Food%20Industries%2C%20I%20would%20like%20to%20enquire%20about%20your%20products."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 bg-whatsapp hover:bg-green-600 text-white p-3 sm:p-3.5 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
        aria-label="Enquire directly on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-whatsapp" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-semibold px-0 group-hover:px-2">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}
