import { useState } from 'react';
import type { ReactNode } from 'react';
import { CONFIG } from '../config';
import { useRole } from '../lib/ui';
import type { Role } from '../types';

const navByRole: Record<Role, { id: string; label: string }[]> = {
  client: [
    { id: 'landing', label: 'Accueil' },
    { id: 'demande', label: 'Envoyer un plan' },
    { id: 'suivi', label: 'Mes dossiers' },
    { id: 'offre', label: 'Offre' },
    { id: 'qualite', label: 'Contrôle qualité' },
  ],
  atelier: [
    { id: 'landing', label: 'Accueil' },
    { id: 'atelier-inscription', label: 'Inscription atelier' },
    { id: 'qualite', label: 'Contrôle qualité' },
  ],
  equipe: [
    { id: 'landing', label: 'Accueil' },
    { id: 'dashboard', label: 'Tableau de bord' },
    { id: 'qualite', label: 'Contrôle qualité' },
    { id: 'entretiens', label: 'Entretiens terrain' },
  ],
};

// L'espace « équipe » est un outil interne : il n'est pas proposé aux visiteurs.
const ROLES: { id: Role; label: string; page: string }[] = [
  { id: 'client', label: 'PME', page: 'suivi' },
  { id: 'atelier', label: 'Atelier', page: 'atelier-inscription' },
];

export function Layout({
  page,
  setPage,
  children,
}: {
  page: string;
  setPage: (p: string) => void;
  children: ReactNode;
}) {
  const { role, setRole } = useRole();
  const [ouvert, setOuvert] = useState(false);
  const nav = navByRole[role];

  const aller = (p: string) => {
    setOuvert(false);
    setPage(p);
  };

  const choixRole = (
    <div className="roles" role="group" aria-label="Voir en tant que">
      {ROLES.map((r) => (
        <button key={r.id} type="button" aria-pressed={role === r.id} onClick={() => { setRole(r.id); aller(r.page); }}>{r.label}</button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-atifog-light text-slate-800 flex flex-col">
      <header className="bg-navy text-white sticky top-0 z-40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <button onClick={() => aller('landing')} className="flex items-center gap-3 shrink-0" aria-label="ATITY, retour à l'accueil">
            <img src="/img/atity-icone.svg" alt="" width="42" height="40" className="h-10 w-auto" />
            <img src="/img/atity-mot.svg" alt="" width="92" height="20" className="h-5 w-auto" />
          </button>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Menu principal">
            {nav.map((n) => (
              <button key={n.id} onClick={() => aller(n.id)} aria-current={page === n.id ? 'page' : undefined} className="lien-nav">{n.label}</button>
            ))}
          </nav>

          <div className="hidden lg:block">{choixRole}</div>

          <button type="button" className="lg:hidden bouton-menu" aria-expanded={ouvert} aria-controls="menu-mobile" onClick={() => setOuvert((o) => !o)}>
            {ouvert ? 'Fermer' : 'Menu'}
          </button>
        </div>

        {ouvert && (
          <div id="menu-mobile" className="lg:hidden menu-mobile px-5 pb-5">
            <p className="text-sm text-white/75 mb-2">Voir en tant que</p>
            {choixRole}
            <nav className="mt-4 grid" aria-label="Menu principal">
              {nav.map((n) => (
                <button key={n.id} onClick={() => aller(n.id)} aria-current={page === n.id ? 'page' : undefined} className="lien-mobile">{n.label}</button>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main key={page} className="page flex-1">{children}</main>

      <footer className="bg-navy-dark text-white">
        <div className="max-w-7xl mx-auto px-5 py-10 flex flex-col md:flex-row gap-8 justify-between">
          <div>
            <img src="/img/atity-mot.svg" alt="ATITY" width="110" height="24" className="h-6 w-auto" />
            <p className="text-white/75 mt-3">{CONFIG.tagline}</p>
          </div>
          <ul className="space-y-1.5 text-white/85">
            <li>WhatsApp : {CONFIG.whatsapp.replace(/(\d{2})(?=\d)/g, '$1 ')}</li>
            <li>E-mail : {CONFIG.email}</li>
            <li>{CONFIG.serviceArea}</li>
          </ul>
          <p className="text-sm text-white/75 max-w-xs">
            Prototype de démonstration. Données d&apos;exemple, aucune opération réelle.
          </p>
        </div>
      </footer>
    </div>
  );
}
