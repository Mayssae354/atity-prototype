import { CONFIG } from '../config';
import { JourneyTimeline } from '../components/JourneyTimeline';

export function Landing({ onCta }: { onCta: () => void }) {
  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-orange font-semibold text-sm mb-4 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <span className="w-2 h-2 rounded-full bg-orange" />
              Service pour PME industrielles — {CONFIG.serviceArea}
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Un point d&apos;entrée unique au Maroc pour vos <span className="text-orange">pièces usinées</span>.
            </h1>
            <p className="mt-5 text-white/80 text-lg max-w-xl">
              ATITY vous aide à trouver un atelier qualifié, piloter le dossier et contrôler la qualité avant livraison. Pièces sur mesure, petites séries, pièces de rechange.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={onCta} className="btn-primary text-base px-7 py-3.5">
                Envoyer votre plan
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </button>
              <a href="#comment-ca-marche" className="btn-secondary bg-transparent text-white border-white/25 hover:bg-white/10 hover:text-white hover:border-white/40">
                Voir comment ça marche
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
              <span className="flex items-center gap-2"><span className="text-orange">✓</span> Offre sous 48 h maximum</span>
              <span className="flex items-center gap-2"><span className="text-orange">✓</span> Suivi humain WhatsApp / téléphone</span>
              <span className="flex items-center gap-2"><span className="text-orange">✓</span> Contrôle qualité avant livraison</span>
            </div>
          </div>
          <div className="relative">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-white/60 text-xs uppercase tracking-wider">Dossier exemple</p>
                  <p className="font-bold text-lg">ATITY-0001</p>
                </div>
                <span className="badge bg-orange/20 text-orange">En fabrication</span>
              </div>
              <div className="space-y-3">
                {[
                  ['Pièce', 'Arbre de transmission Ø40'],
                  ['Matière', 'Acier C45'],
                  ['Quantité', '2 pièces'],
                  ['Chiffrage', 'Sous 48 h'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-sm border-b border-white/10 pb-2">
                    <span className="text-white/60">{k}</span>
                    <span className="font-medium">{v}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-white/5 rounded-xl p-4">
                <p className="text-xs text-white/60 mb-2">Avancement</p>
                <div className="flex gap-1.5">
                  {[1,2,3,4,5,6,7].map((i) => (
                    <div key={i} className={`h-2 flex-1 rounded-full ${i <= 5 ? 'bg-orange' : 'bg-white/15'}`} />
                  ))}
                </div>
                <p className="text-xs text-white/70 mt-2">Étape 5/7 — Suivi de production</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-orange text-navy font-bold px-4 py-3 rounded-2xl shadow-lg text-sm">
              2 bons de commande<br /><span className="font-medium text-navy/80">Pièce + Service ATITY</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 cards */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="max-w-2xl">
          <p className="text-orange font-semibold text-sm uppercase tracking-wider">Ce que fait ATITY</p>
          <h2 className="text-3xl font-extrabold text-navy mt-2">Un service clair, du besoin à la livraison.</h2>
          <p className="text-slate-600 mt-3">ATITY n&apos;est pas le fabricant. L&apos;atelier qualifié fabrique et facture la pièce. ATITY facture son service : sourcing, suivi et contrôle qualité.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {[
            { n: '01', title: 'Trouver les ateliers', desc: "Vous envoyez votre besoin. ATITY consulte des ateliers qualifiés dans la zone Fès-Meknès et compare les prix et délais.", icon: '🔎' },
            { n: '02', title: 'Piloter le dossier', desc: "Un interlocuteur suit le dossier, relance les ateliers et vous informe à chaque étape. Référence ATITY sur tous les échanges.", icon: '📋' },
            { n: '03', title: 'Contrôler la qualité', desc: "Avant livraison, les cotes clés sont contrôlées. Une pièce non conforme déclenche une reprise immédiate chez l'atelier.", icon: '✅' },
          ].map((c) => (
            <div key={c.n} className="card p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center text-2xl">{c.icon}</div>
                <span className="text-3xl font-extrabold text-atifog">{c.n}</span>
              </div>
              <h3 className="text-xl font-bold text-navy mt-5">{c.title}</h3>
              <p className="text-slate-600 mt-2 text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Journey */}
      <section id="comment-ca-marche" className="bg-white border-y border-atifog">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="max-w-2xl mb-10">
            <p className="text-orange font-semibold text-sm uppercase tracking-wider">Le parcours</p>
            <h2 className="text-3xl font-extrabold text-navy mt-2">7 étapes, du besoin à la livraison.</h2>
            <p className="text-slate-600 mt-3">Vous êtes informé à chaque étape. La livraison n&apos;est déclenchée qu&apos;après contrôle qualité conforme.</p>
          </div>
          <JourneyTimeline status="en fabrication" />
        </div>
      </section>

      {/* 2 BC explainer */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-orange font-semibold text-sm uppercase tracking-wider">Transparence</p>
            <h2 className="text-3xl font-extrabold text-navy mt-2">2 bons de commande, 2 factures.</h2>
            <p className="text-slate-600 mt-3">
              Pour une clarté totale : la pièce et le service ATITY sont séparés. L&apos;atelier fabrique et facture la pièce. ATITY facture le service de sourcing, suivi et contrôle qualité.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex gap-3"><span className="text-orange font-bold">•</span><span><strong>BC 1 — Pièce :</strong> payé à l&apos;atelier qualifié qui fabrique.</span></li>
              <li className="flex gap-3"><span className="text-orange font-bold">•</span><span><strong>BC 2 — Service ATITY :</strong> payé à ATITY (sourcing, suivi, contrôle).</span></li>
              <li className="flex gap-3"><span className="text-orange font-bold">•</span><span><strong>Même échéancier :</strong> 50 % à la commande, 50 % à la validation.</span></li>
              <li className="flex gap-3"><span className="text-orange font-bold">•</span><span>Transport et matière sont hors service. Activité limitée au Maroc (Fès-Meknès).</span></li>
            </ul>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: 'BC 1 — Pièce', to: 'Atelier qualifié', color: 'border-navy/20' },
              { title: 'BC 2 — Service ATITY', to: 'ATITY', color: 'border-orange/40' },
            ].map((bc) => (
              <div key={bc.title} className={`card p-5 border-2 ${bc.color}`}>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Bon de commande</p>
                <h3 className="font-bold text-navy mt-1">{bc.title}</h3>
                <p className="text-sm text-slate-600 mt-1">Bénéficiaire : {bc.to}</p>
                <div className="mt-5 space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1"><span className="font-medium text-slate-700">50% à la commande</span><span className="text-green-600">Acompte</span></div>
                    <div className="h-2.5 bg-atifog rounded-full overflow-hidden"><div className="h-full bg-green-500 w-1/2 rounded-full" /></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1"><span className="font-medium text-slate-700">50% à la validation</span><span className="text-slate-400">Solde</span></div>
                    <div className="h-2.5 bg-atifog rounded-full overflow-hidden"><div className="h-full bg-slate-300 w-0 rounded-full" /></div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 mt-4">Même échéancier pour les deux BC.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-atifog-light border-t border-atifog">
        <div className="max-w-7xl mx-auto px-4 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-navy">Une pièce à fabriquer ou remplacer ?</h2>
            <p className="text-slate-600 mt-2">Envoyez votre plan, une photo ou vos mesures. Réponse sous 48 h maximum.</p>
          </div>
          <button onClick={onCta} className="btn-primary text-base px-7 py-3.5 shrink-0">Envoyer votre plan</button>
        </div>
      </section>
    </div>
  );
}
