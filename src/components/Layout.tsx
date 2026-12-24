import type { ReactNode } from 'react';
import { CONFIG } from '../config';
import { useRole } from '../lib/ui';
import type { Role } from '../types';

const navByRole: Record<Role, { id: string; label: string }[]> = {
  client: [
    { id: 'landing', label: 'Accueil' },
    { id: 'demande', label: 'Envoyer votre plan' },
    { id: 'suivi', label: 'Mes dossiers' },
    { id: 'offre', label: 'Offre & BC' },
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
  const nav = navByRole[role];

  return (
    <div className="min-h-screen bg-atifog-light text-slate-800">
      {/* Prototype banner */}
      <div className="bg-navy-dark text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-2 justify-center text-center">
          <span className="inline-block w-2 h-2 rounded-full bg-orange shrink-0" />
          <span><strong>Aperçu de la future interface :</strong> données d&apos;exemple. Aucune opération réelle.</span>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-atifog sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
          <button onClick={() => setPage('landing')} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
                <path d="M4 7.5 9.5 4l5.5 3.5-5.5 3.5L4 7.5Z" fill="#F7941D"/>
                <path d="m9.5 11 5.5-3.5V14L9.5 17.5V11Z" fill="#F7941D" opacity=".8"/>
                <path d="M9.5 11 4 7.5V14l5.5 3.5V11Z" fill="#fff" opacity=".9"/>
                <path d="M14.5 10.5 20 7v6.5l-5.5 3.5v-6.5Z" fill="#0B1F44" stroke="#F7941D" strokeWidth=".5"/>
              </svg>
            </div>
            <div className="leading-tight text-left">
              <div className="font-extrabold text-navy text-xl tracking-tight">ATITY</div>
              <div className="text-[10px] text-slate-500 -mt-0.5 hidden sm:block">{CONFIG.tagline}</div>
            </div>
          </button>

          <nav className="flex items-center gap-1 flex-wrap">
            {nav.map((n) => (
              <button
                key={n.id}
                onClick={() => setPage(n.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  page === n.id ? 'bg-navy text-white' : 'text-navy hover:bg-atifog'
                }`}
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-500 font-medium hidden lg:block">Voir en tant que :</label>
            <select
              value={role}
              onChange={(e) => {
                const r = e.target.value as Role;
                setRole(r);
                setPage(r === 'equipe' ? 'dashboard' : r === 'atelier' ? 'atelier-inscription' : 'landing');
              }}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-navy outline-none focus:ring-2 focus:ring-orange/30"
              aria-label="Voir en tant que"
            >
              <option value="client">Client (PME)</option>
              <option value="atelier">Atelier</option>
              <option value="equipe">Équipe ATITY</option>
            </select>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="bg-navy text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
          <div>
            <div className="font-extrabold text-2xl tracking-tight">ATITY</div>
            <p className="text-white/70 mt-2 text-sm">{CONFIG.tagline}</p>
            <p className="text-white/60 mt-3 text-sm">Tiers de confiance pour l&apos;usinage sur mesure au Maroc.</p>
          </div>
          <div>
            <h4 className="font-semibold text-orange mb-3">Contact</h4>
            <p className="text-xs text-white/60 mb-2">Envoyez votre plan sur WhatsApp ou par e-mail.</p>
            <ul className="space-y-2 text-sm text-white/80">
              <li>WhatsApp : <span className="font-mono text-white">{CONFIG.whatsapp}</span></li>
              <li>E-mail : <span className="font-mono text-white">{CONFIG.email}</span></li>
              <li>Zone : {CONFIG.serviceArea}</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-orange mb-3">Engagements</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>Offre claire sous 48 h maximum</li>
              <li>Suivi humain (WhatsApp / téléphone)</li>
              <li>Contrôle qualité avant livraison</li>
              <li>ATITY n&apos;est pas le fabricant</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-4 text-xs text-white/50 flex flex-wrap gap-2 justify-between">
            <span>© 2026 ATITY — Prototype de visualisation. Données d&apos;exemple.</span>
            <span>Fabrication : atelier qualifié. Service : ATITY.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
