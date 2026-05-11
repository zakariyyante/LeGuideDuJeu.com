import Hero from "./components/Hero";
import BrandCard from "./components/BrandCard";
import Disclaimer from "./components/Disclaimer";
import AboutSection from "./components/AboutSection";
import MobileModal from "./components/MobileModal";
import { brands } from "./data/brands";

interface PageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function Home({ searchParams }: PageProps) {
  const gclid = typeof searchParams.gclid === 'string' ? searchParams.gclid : undefined;
  
  // Filter brands for mobile modal if gclid is present
  const mobileBrands = brands.filter(b => b.isMobile);

  return (
    <>
      <Hero />
      
      <section id="brands" className="pt-4 pb-20 md:pt-10 md:pb-20">
        <div className="container mx-auto px-4">
          <div className="hidden md:block text-center mb-10 md:mb-20">
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter inline-block bg-secondary text-brutal px-8 py-4 border-4 border-brutal shadow-brutal transform rotate-1 mb-6">
              Notre Sélection <span className="text-primary">Premium</span>
            </h2>
            <p className="text-white font-bold uppercase tracking-widest text-sm mb-4">Comparatif mis à jour quotidiennement par nos experts</p>
            <div className="max-w-2xl mx-auto px-4 py-2 bg-brutal/30 border border-white/10 text-[10px] text-white/40 uppercase font-bold tracking-widest">
              Divulgation d&apos;affiliation : Nous pouvons recevoir une commission si vous cliquez sur nos liens. Cela n&apos;affecte pas nos revues.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {brands.map((brand, index) => (
              <div key={brand.id} className="w-full max-w-md lg:max-w-none">
                <BrandCard 
                  brand={brand} 
                  rank={index + 1} 
                  gclid={gclid}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Disclaimer />
      
      <AboutSection />

      {/* Mobile Modal Logic */}
      {gclid && mobileBrands.length > 0 && (
        <MobileModal brands={mobileBrands} gclid={gclid} />
      )}
    </>
  );
}
