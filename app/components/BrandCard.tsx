"use client";

import Image from "next/image";
import { Brand } from "../data/brands";
import { track } from "@vercel/analytics";

interface BrandCardProps {
  brand: Brand;
  rank?: number;
  gclid?: string;
}

export default function BrandCard({ brand, rank, gclid }: BrandCardProps) {
  const buildUrl = (url: string, gclidValue?: string) => {
    if (!gclidValue) return url;
    return `${url}${gclidValue}`;
  };

  const handleCardClick = () => {
    track("Brand Click", { brand: brand.name });
    if (typeof window !== "undefined" && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion();
    }
    window.open(buildUrl(brand.url, gclid), "_blank");
  };

  const getBadge = (rank?: number) => {
    if (rank === 1) return { label: "OR", color: "bg-yellow-400" };
    if (rank === 2) return { label: "ARGENT", color: "bg-gray-300" };
    if (rank === 3) return { label: "BRONZE", color: "bg-orange-400" };
    return null;
  };

  const badge = getBadge(rank);

  return (
    <div 
      className="neo-brutal-card p-6 relative group cursor-pointer"
      onClick={handleCardClick}
    >
      {badge && (
        <div className={`absolute -top-3 -left-3 ${badge.color} text-brutal text-xs font-black px-3 py-1 border-3 border-brutal shadow-brutal z-10 transform -rotate-12`}>
          #{rank} {badge.label}
        </div>
      )}

      <div className="flex flex-col gap-6">
        {/* Top Section: Logo + Rating */}
        <div className="flex justify-between items-start">
          <div className="relative w-40 h-20">
            <Image
              src={brand.logo}
              alt={brand.name}
              fill
              className="object-contain"
            />
          </div>
          <div className="flex flex-col items-end">
            <div className="bg-secondary text-brutal border-3 border-brutal px-3 py-1 font-black text-2xl shadow-brutal transform rotate-3">
              {brand.rating.toFixed(1)}
            </div>
            <div className="text-[10px] text-white/60 mt-4 font-black uppercase tracking-widest">
              {brand.votes.toLocaleString()} VOTES
            </div>
          </div>
        </div>

        {/* Middle Section: Info */}
        <div className="space-y-2">
          <div className="bg-accent/20 border-2 border-brutal p-3 transform -rotate-1">
            <p className="text-accent font-black text-lg leading-tight uppercase">{brand.bonus}</p>
          </div>
        </div>
        
        {/* Bottom Section: CTA */}
        <button 
          className="neo-brutal-button-accent w-full"
          onClick={(e) => {
            e.stopPropagation();
            handleCardClick();
          }}
        >
          Visiter Maintenant
        </button>
      </div>
    </div>
  );
}
