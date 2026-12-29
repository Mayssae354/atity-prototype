import { CONFIG } from '../config';
import { JourneyTimeline } from '../components/JourneyTimeline';
import { PartDemo } from '../components/PartDemo';
import { Reveal } from '../lib/motion';
import type { Role } from '../types';

const SOLUTION = [
  { img: '/img/plan.webp', alt: 'Pièces usinées posées sur un plan technique', titre: 'Un devis rapide', texte: 'Le client envoie son plan et reçoit une offre claire. Notre cible : le devis instantané.' },
  { img: '/img/usinage.webp', alt: "Fraiseuse CNC en cours d'usinage", titre: 'Un suivi par étapes', texte: 'Un seul interlocuteur. Le client sait où en est sa pièce, du lancement à la livraison.' },
  { img: '/img/controle.webp', alt: "Mesure d'une pièce au pied à coulisse", titre: 'Un contrôle avant départ', texte: 'Les cotes demandées sont mesurées. Une pièce non conforme repart en reprise.' },
];

const PROBLEME = [
  { chiffre: '3 à 4 semaines', texte: "d'attente pour une pièce" },
  { chiffre: '48 h minimum', texte: 'pour recevoir un simple devis' },
  { chiffre: 'Invisibles', texte: 'des ateliers existent, mais on ne les trouve pas' },
];

const ESPACES: { role: Role; page: string; titre: string; texte: string; action: string }[] = [
  { role: 'client', page: 'suivi', titre: 'PME industrielle', texte: 'Déposer un besoin, comparer, suivre la fabrication et consulter le contrôle.', action: "Ouvrir l'espace client" },
  { role: 'atelier', page: 'atelier-inscription', titre: 'Atelier CNC', texte: 'Présenter ses machines et recevoir des demandes adaptées à ses capacités.', action: "Ouvrir l'espace atelier" },
  { role: 'equipe', page: 'dashboard', titre: 'Équipe ATITY', texte: 'Qualifier les demandes, consulter les ateliers et piloter chaque dossier.', action: "Ouvrir l'espace équipe" },
];

export function Landing({ onEssayer, onEspace }: { onEssayer: () => void; onEspace: (role: Role, page: string) => void }) {
  return (
    <div className="bg-white">
      <section className="hero text-white">
        <div className="max-w-7xl mx-auto px-5 pt-10 pb-14 md:py-20 grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-center">
          <div>
            <h1 className="monte text-[2.6rem] leading-[1.08] md:text-6xl font-bold tracking-tight text-balance">
              Du plan à la pièce <span className="text-orange">contrôlée</span>
            </h1>
            <p className="monte mt-5 text-lg text-white/85 max-w-xl leading-relaxed" style={{ animationDelay: '.12s' }}>
              ATITY relie les PME industrielles aux ateliers CNC de <span className="whitespace-nowrap">Fès-Meknès</span>. Un seul interlocuteur, un suivi à chaque étape, une pièce mesurée avant le départ.
            </p>
            <div className="monte mt-7 flex flex-wrap gap-3" style={{ animationDelay: '.24s' }}>
              <button onClick={onEssayer} className="btn-primary">Essayer avec un exemple</button>
              <button onClick={() => onEspace('client', 'suivi')} className="btn-clair">Voir un dossier suivi</button>
            </div>
          </div>
          <div className="monte min-w-0" style={{ animationDelay: '.3s' }}><PartDemo /></div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-16 md:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <Reveal><img src="/img/tourneur.webp" width="900" height="760" loading="lazy" alt="Tourneur au travail dans un petit atelier" className="rounded-2xl w-full aspect-[4/3] object-cover" /></Reveal>
        <div>
          <Reveal><h2 className="titre">Les machines existent. Les trouver prend trop de temps.</h2></Reveal>
          <dl className="mt-8 space-y-6">
            {PROBLEME.map((p, i) => (
              <Reveal key={p.chiffre} delay={i * 110}>
                <dt className="text-3xl md:text-4xl font-bold text-navy tracking-tight">{p.chiffre}</dt>
                <dd className="text-lg text-slate-600 mt-1">{p.texte}</dd>
              </Reveal>
            ))}
          </dl>
          <p className="mt-7 text-sm text-slate-500">D&apos;après nos échanges avec des acheteurs industriels et un spécialiste du sourcing.</p>
        </div>
      </section>

      <section className="bg-atifog-light">
        <div className="max-w-7xl mx-auto px-5 py-16 md:py-24">
          <Reveal><h2 className="titre max-w-2xl">Un service simple, du besoin à la livraison</h2></Reveal>
          <div className="grid md:grid-cols-3 gap-8 mt-10">
            {SOLUTION.map((s, i) => (
              <Reveal key={s.titre} delay={i * 120}>
                <div className="vignette"><img src={s.img} width="760" height="560" loading="lazy" alt={s.alt} /></div>
                <h3 className="text-xl font-bold text-navy mt-5">{s.titre}</h3>
                <p className="text-slate-600 mt-2 leading-relaxed">{s.texte}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <p className="text-lg text-navy max-w-3xl leading-relaxed">
              <strong>L&apos;atelier fabrique et facture la pièce. ATITY facture son service.</strong> Deux bons de commande séparés, pour que chacun sache ce qu&apos;il paie.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="comment-ca-marche" className="max-w-7xl mx-auto px-5 py-16 md:py-24">
        <Reveal>
          <h2 className="titre">Sept étapes, visibles par le client</h2>
          <p className="text-lg text-slate-600 mt-3 mb-10">Ici, un dossier d&apos;exemple en cours de fabrication.</p>
        </Reveal>
        <JourneyTimeline status="en fabrication" />
      </section>

      <section className="bg-navy text-white">
        <div className="max-w-7xl mx-auto px-5 py-16 md:py-24">
          <Reveal>
            <h2 className="titre !text-white">Entrez dans le prototype</h2>
            <p className="text-lg text-white/80 mt-3">Trois espaces à explorer, avec des données d&apos;exemple.</p>
          </Reveal>
          <div className="mt-10 border-t border-white/20">
            {ESPACES.map((e, i) => (
              <Reveal key={e.role} delay={i * 100}>
                <button onClick={() => onEspace(e.role, e.page)} className="espace">
                  <span className="text-2xl font-bold">{e.titre}</span>
                  <span className="text-white/80 leading-relaxed">{e.texte}</span>
                  <span className="espace-action">
                    {e.action}
                    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" /></svg>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="final text-white">
        <div className="max-w-7xl mx-auto px-5 py-20 md:py-32">
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight max-w-4xl text-balance">
              L&apos;industrie marocaine qui travaille pour l&apos;industrie marocaine
            </h2>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={`https://wa.me/212${CONFIG.whatsapp.slice(1)}`} target="_blank" rel="noreferrer" className="btn-primary">Nous écrire sur WhatsApp</a>
              <a href={`mailto:${CONFIG.email}`} className="btn-clair">Envoyer un e-mail</a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
