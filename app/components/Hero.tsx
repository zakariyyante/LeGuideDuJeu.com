import Image from "next/image";

export default function Hero() {
  const currentYear = new Date().getFullYear();

  return (
    <section className="relative overflow-hidden border-b-4 border-brutal bg-background">
      {/* Desktop Background Image */}
      <div className="absolute inset-0 z-0 hidden md:block">
        <Image
          src="/leguide-bg.png"
          alt="Background"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center py-6 md:py-24">
        {/* Mobile-only Badge (Immediate visibility) */}
        <div className="md:hidden inline-flex flex-col items-center justify-center gap-1 px-6 py-4 border-3 border-brutal bg-secondary text-brutal text-lg font-black uppercase shadow-brutal transform -rotate-1 w-full">
          <span>Le Premier Hub de Revues de France</span>
          <span>{currentYear}</span>
        </div>
        
        {/* Desktop-only Hero Content */}
        <div className="hidden md:flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-6 py-2 border-3 border-brutal bg-secondary text-brutal text-sm font-black uppercase mb-8 shadow-brutal transform -rotate-1">
            Le Premier Hub de Revues de France {currentYear}
          </div>

          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-none uppercase tracking-tighter">
            Trouvez les <br />
            <span className="bg-primary px-4 py-2 border-4 border-brutal shadow-brutal inline-block transform rotate-1 mb-4">Meilleures</span> <br />
            <span className="text-accent">Plateformes</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white font-bold max-w-2xl mx-auto mb-12 bg-brutal/70 p-4 border-2 border-brutal backdrop-blur-sm">
            Revues d&apos;experts, bonus exclusifs et retraits rapides. 
            Nous testons et comparons pour vous les sites les plus fiables.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-3 bg-white text-brutal border-3 border-brutal p-4 shadow-brutal transform -rotate-1">
              <div className="w-8 h-8 bg-green-500 border-2 border-brutal flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="font-black uppercase text-sm">Sous Licence</span>
            </div>
            <div className="flex items-center gap-3 bg-white text-brutal border-3 border-brutal p-4 shadow-brutal transform rotate-1">
              <div className="w-8 h-8 bg-blue-500 border-2 border-brutal flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="font-black uppercase text-sm">Approuvé par Experts</span>
            </div>
            <div className="flex items-center gap-3 bg-white text-brutal border-3 border-brutal p-4 shadow-brutal transform -rotate-2">
              <div className="w-8 h-8 bg-orange-500 border-2 border-brutal flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="font-black uppercase text-sm">Retraits Rapides</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
