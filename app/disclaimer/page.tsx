export default function DisclaimerPage() {
  return (
    <div className="container mx-auto px-4 py-20 max-w-4xl">
      <h1 className="text-4xl font-black mb-8 uppercase tracking-tighter bg-secondary text-brutal inline-block px-4 py-2 border-4 border-brutal shadow-brutal transform -rotate-1">
        Avertissement Légal
      </h1>
      
      <div className="space-y-12 mt-12">
        <section className="bg-card-bg border-4 border-brutal p-8 shadow-brutal transform rotate-1">
          <h2 className="text-2xl font-black mb-4 uppercase text-primary">Divulgation d&apos;Affiliation</h2>
          <p className="text-white/80 font-bold leading-relaxed">
            LeGuideDuJeu.com est un site de comparaison indépendant. Nous recevons des commissions de la part des entreprises que nous présentons sur notre site. Ces commissions nous permettent de maintenir notre service gratuit pour nos utilisateurs. 
            Cependant, cela n&apos;influence pas nos évaluations. Nous nous efforçons de présenter les informations de manière objective et transparente.
          </p>
        </section>

        <section className="bg-accent border-4 border-brutal p-8 shadow-brutal transform -rotate-1">
          <h2 className="text-2xl font-black mb-4 uppercase text-brutal">Exactitude des Informations</h2>
          <p className="text-brutal font-bold leading-relaxed">
            Bien que nous fassions tout notre possible pour que les informations (bonus, offres, conditions) soient à jour, les opérateurs peuvent modifier leurs offres à tout moment sans préavis. 
            Il est de votre responsabilité de vérifier les termes et conditions directement sur le site de l&apos;opérateur avant de vous inscrire ou de déposer des fonds.
          </p>
        </section>

        <section className="bg-card-bg border-4 border-brutal p-8 shadow-brutal transform rotate-1">
          <h2 className="text-2xl font-black mb-4 uppercase text-secondary">Responsabilité de l&apos;Utilisateur</h2>
          <p className="text-white/80 font-bold leading-relaxed">
            L&apos;utilisation de ce site et des services tiers présentés est à vos propres risques. LeGuideDuJeu.com ne peut être tenu responsable des pertes financières ou des dommages résultant de l&apos;utilisation des plateformes recommandées. 
            Assurez-vous de respecter les lois locales en vigueur dans votre juridiction concernant les jeux en ligne.
          </p>
        </section>

        <section className="bg-brutal text-white border-4 border-white/20 p-8 shadow-brutal transform -rotate-1">
          <h2 className="text-2xl font-black mb-4 uppercase text-primary">Jeu Responsable</h2>
          <p className="font-bold leading-relaxed mb-4">
            Le jeu doit rester un plaisir. Si vous sentez que vous perdez le contrôle, nous vous encourageons vivement à demander de l&apos;aide.
          </p>
          <ul className="list-disc pl-6 space-y-2 font-bold text-white/70">
            <li>Joueurs Info Service : 09 74 75 13 13</li>
            <li>Interdiction volontaire de jeux : via le site de l&apos;ANJ</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
