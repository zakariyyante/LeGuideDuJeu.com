import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const regulatoryLogos = [
    { src: "/anj.webp", alt: "ANJ", href: "https://anj.fr/", width: 80 },
    { src: "/age.webp", alt: "18+", href: "#", width: 40 },
    { src: "/joueurs-info-service.png", alt: "Joueurs Info Service", href: "https://www.joueurs-info-service.fr/", width: 120 },
    { src: "/gambleaware.png", alt: "GambleAware", href: "https://www.begambleaware.org/", width: 120 },
    { src: "/gordon.webp", alt: "Gordon Moody", href: "https://gordonmoody.org.uk/", width: 80 },
    { src: "/media.png", alt: "Médiateur des jeux en ligne", href: "https://mediateurdesjeuxenligne.fr/", width: 120 },
  ];

  return (
    <footer className="bg-background border-t-4 border-brutal pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-16">
          <Link href="/" className="inline-flex flex-col items-center gap-2 group mb-8">
            <div className="relative w-64 h-16">
              <Image
                src="/leguide-logo.png"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-card-bg border-3 border-brutal p-6 shadow-brutal transform -rotate-1">
            <h4 className="text-secondary font-black mb-6 uppercase tracking-widest text-sm border-b-2 border-brutal pb-2">Navigation</h4>
            <ul className="space-y-4 text-white font-bold text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">Accueil</Link></li>
              <li><Link href="/#brands" className="hover:text-primary transition-colors">Meilleures Marques</Link></li>
              <li><Link href="/#guide" className="hover:text-primary transition-colors">Guide du Joueur</Link></li>
              <li><Link href="/#about" className="hover:text-primary transition-colors">À Propos de Nous</Link></li>
            </ul>
          </div>
          <div className="bg-card-bg border-3 border-brutal p-6 shadow-brutal transform rotate-1">
            <h4 className="text-secondary font-black mb-6 uppercase tracking-widest text-sm border-b-2 border-brutal pb-2">Légal</h4>
            <ul className="space-y-4 text-white font-bold text-sm">
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Politique de Confidentialité</Link></li>
              <li><Link href="/terms" className="hover:text-primary transition-colors">Conditions d&apos;Utilisation</Link></li>
              <li><Link href="/disclaimer" className="hover:text-primary transition-colors">Avertissement Légal</Link></li>
              <li><Link href="/cookies" className="hover:text-primary transition-colors">Cookies</Link></li>
            </ul>
          </div>
          <div className="bg-card-bg border-3 border-brutal p-6 shadow-brutal transform -rotate-1">
            <h4 className="text-secondary font-black mb-6 uppercase tracking-widest text-sm border-b-2 border-brutal pb-2">Avertissement</h4>
            <p className="text-white/60 text-xs font-bold leading-relaxed">
              LeGuideDuJeu.com est un portail de comparaison indépendant financé par des commissions d&apos;affiliation. 
              Toutes les offres sont soumises aux conditions des opérateurs respectifs. Nous encourageons le jeu responsable. 
              Regulé par l&apos;ANJ (Autorité Nationale des Jeux).
            </p>
          </div>
        </div>

        {/* Regulatory Logos Row */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 mb-12 py-8 border-y-4 border-brutal bg-white/5">
          {regulatoryLogos.map((logo, index) => (
            <Link 
              key={index} 
              href={logo.href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 transform hover:scale-110"
              style={{ width: logo.width, height: 40 }}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                className="object-contain"
              />
            </Link>
          ))}
        </div>

        <p className="text-white/30 text-[10px] font-black uppercase tracking-widest text-center">
          © {currentYear} LEGUIDEDEJEU.COM - TOUS DROITS RÉSERVÉS
        </p>
      </div>
    </footer>
  );
}
