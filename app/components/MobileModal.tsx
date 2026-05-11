"use client";

import { useEffect, useState } from "react";
import { Brand } from "../data/brands";
import BrandCard from "./BrandCard";
import Image from "next/image";

interface MobileModalProps {
  brands: Brand[];
  gclid?: string;
}

export default function MobileModal({ brands, gclid }: MobileModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (gclid && brands.length > 0) {
      setIsOpen(true);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [gclid, brands]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col overflow-y-auto animate-fade-in p-4">
      <div className="bg-card-bg border-4 border-brutal shadow-brutal flex flex-col min-h-full">
        <div className="sticky top-0 z-10 bg-background border-b-4 border-brutal p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="relative w-32 h-8">
              <Image src="/leguide-logo.png" alt="Logo" fill className="object-contain" />
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="w-10 h-10 bg-accent border-3 border-brutal shadow-brutal flex items-center justify-center text-brutal hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 flex-1">
          <div className="text-center mb-10">
            <div className="inline-block px-4 py-2 border-3 border-brutal bg-secondary text-brutal text-xs font-black uppercase mb-6 shadow-brutal transform -rotate-2">
              Offre Mobile Exclusive
            </div>
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">Les Meilleures Plateformes</h2>
            <p className="text-white font-bold text-sm bg-brutal/50 p-2 border-2 border-brutal">Sélectionnées pour votre mobile</p>
          </div>

          <div className="grid gap-8 mb-10">
            {brands.map((brand, index) => (
              <BrandCard 
                key={brand.id} 
                brand={brand} 
                rank={index + 1} 
                gclid={gclid} 
              />
            ))}
          </div>

          <div className="bg-accent border-4 border-brutal p-6 shadow-brutal text-center mb-10 transform rotate-1">
            <p className="text-xs font-black text-brutal uppercase leading-tight">
              Jouer comporte des risques. 18+. <br />
              Regulé par l&apos;ANJ.
            </p>
          </div>
        </div>

        <footer className="p-6 border-t-4 border-brutal bg-brutal text-center">
          <p className="text-[10px] text-white font-black uppercase tracking-widest">
            © {new Date().getFullYear()} LEGUIDEDEJEU.COM
          </p>
        </footer>
      </div>
    </div>
  );
}
