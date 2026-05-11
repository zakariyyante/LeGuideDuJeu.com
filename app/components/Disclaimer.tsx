import Link from "next/link";
import Image from "next/image";

export default function Disclaimer() {
  return (
    <div className="bg-accent border-y-4 border-brutal py-6">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
        <div className="flex items-center gap-4 bg-white text-brutal border-3 border-brutal p-3 shadow-brutal transform -rotate-1">
          <div className="relative w-10 h-10">
            <Image src="/age.webp" alt="18+" fill className="object-contain" />
          </div>
          <Link href="https://www.joueurs-info-service.fr/" target="_blank" rel="noopener noreferrer" className="relative w-24 h-10 hover:scale-105 transition-transform">
            <Image src="/joueurs-info-service.png" alt="Joueurs Info Service" fill className="object-contain" />
          </Link>
          <p className="text-sm font-black uppercase tracking-tighter">
            Réservé aux adultes de 18 ans et plus uniquement.
          </p>
        </div>
        <div className="bg-brutal text-white p-4 border-2 border-white/20 max-w-2xl transform rotate-1 shadow-brutal">
          <p className="text-xs font-bold leading-relaxed">
            Jouer comporte des risques : endettement, isolement, dépendance. Pour être aidé, appelez le 09 74 75 13 13 (appel non surtaxé) ou visitez 
            <Link href="https://www.joueurs-info-service.fr/" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline ml-1 font-black">
              joueurs-info-service.fr
            </Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
