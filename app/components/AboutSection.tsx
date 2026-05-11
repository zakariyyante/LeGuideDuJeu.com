export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter inline-block bg-primary px-6 py-2 border-4 border-brutal shadow-brutal transform -rotate-1">
            Comment Nous Notons les <span className="text-secondary">Plateformes</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Why Our Reviews Stand Out */}
          <div className="bg-card-bg border-4 border-brutal p-8 shadow-brutal transform rotate-1">
            <h3 className="text-2xl font-black mb-8 flex items-center gap-3 uppercase tracking-tight border-b-4 border-brutal pb-4">
              <span className="bg-secondary text-brutal px-2 border-2 border-brutal">♦</span> Pourquoi nos revues se démarquent
            </h3>
            <ul className="space-y-6">
              {[
                "Vérification rigoureuse des licences ANJ",
                "Tests réels des délais de retrait",
                "Comparaison objective des bonus de bienvenue",
                "Analyse de l'expérience utilisateur sur mobile",
                "Support client testé en conditions réelles"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-white font-bold">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-500 border-2 border-brutal flex items-center justify-center text-white text-xs font-black">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Responsible Gambling */}
          <div className="bg-accent border-4 border-brutal p-8 shadow-brutal transform -rotate-1">
            <h3 className="text-2xl font-black mb-8 flex items-center gap-3 uppercase tracking-tight border-b-4 border-brutal pb-4 text-brutal">
              <span className="bg-brutal text-white px-2 border-2 border-white">♥</span> Engagement Jeu Responsable
            </h3>
            <p className="text-brutal font-bold mb-8 leading-relaxed bg-white/20 p-4 border-2 border-brutal">
              La sécurité de nos lecteurs est notre priorité absolue. Nous ne listons que des plateformes qui respectent les normes strictes de protection des joueurs et proposent des outils d&apos;auto-exclusion.
            </p>
            <div className="flex flex-col gap-6">
              <div className="p-4 bg-brutal text-white border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
                <p className="text-sm font-black uppercase mb-1 text-secondary">Besoin d&apos;aide ?</p>
                <p className="text-xs font-bold">Contactez Joueurs Info Service au 09 74 75 13 13</p>
              </div>
              <div className="p-4 bg-brutal text-white border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
                <p className="text-sm font-black uppercase mb-1 text-secondary">Autorité de Régulation</p>
                <p className="text-xs font-bold">Toutes les marques sont régulées par l&apos;ANJ</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
