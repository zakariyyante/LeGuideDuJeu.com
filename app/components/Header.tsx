"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b-4 border-brutal">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-48 h-12">
            <Image
              src="/leguide-logo.png"
              alt="Le Guide Du Jeu Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-black uppercase border-2 border-transparent hover:border-brutal hover:bg-primary px-3 py-1 transition-all">Accueil</Link>
          <Link href="/#brands" className="text-sm font-black uppercase border-2 border-transparent hover:border-brutal hover:bg-primary px-3 py-1 transition-all">Marques</Link>
          <Link href="/#guide" className="text-sm font-black uppercase border-2 border-transparent hover:border-brutal hover:bg-primary px-3 py-1 transition-all">Guide</Link>
          <Link href="/#about" className="text-sm font-black uppercase border-2 border-transparent hover:border-brutal hover:bg-primary px-3 py-1 transition-all">À Propos</Link>
          <Link href="/contact" className="text-sm font-black uppercase bg-secondary text-brutal border-2 border-brutal shadow-brutal px-4 py-1 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">Contact</Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-white border-2 border-brutal bg-card-bg shadow-brutal"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-card-bg border-b-4 border-brutal py-4 px-4 flex flex-col gap-4">
          <Link href="/" className="text-lg font-black uppercase border-2 border-brutal p-3 bg-background" onClick={() => setIsMenuOpen(false)}>Accueil</Link>
          <Link href="/#brands" className="text-lg font-black uppercase border-2 border-brutal p-3 bg-background" onClick={() => setIsMenuOpen(false)}>Marques</Link>
          <Link href="/#guide" className="text-lg font-black uppercase border-2 border-brutal p-3 bg-background" onClick={() => setIsMenuOpen(false)}>Guide</Link>
          <Link href="/#about" className="text-lg font-black uppercase border-2 border-brutal p-3 bg-background" onClick={() => setIsMenuOpen(false)}>À Propos</Link>
          <Link href="/contact" className="text-lg font-black uppercase border-2 border-brutal p-3 bg-secondary text-brutal" onClick={() => setIsMenuOpen(false)}>Contact</Link>
        </div>
      )}
    </header>
  );
}
