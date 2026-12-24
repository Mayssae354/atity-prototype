import { createContext, useContext } from 'react';
import type { Role } from '../types';

export const RoleContext = createContext<{ role: Role; setRole: (r: Role) => void }>({ role: 'client', setRole: () => {} });
export const useRole = () => useContext(RoleContext);

export const STEPS = [
  'Besoin déposé',
  'Qualification technique',
  'Ateliers consultés et prix',
  'Offre envoyée',
  'Suivi de production',
  'Contrôle qualité avant livraison',
  'Livraison et facturation',
] as const;

export const STATUS_TO_STEP: Record<string, number> = {
  'reçue': 0,
  'en qualification': 1,
  'en chiffrage': 2,
  'offre envoyée': 3,
  'acceptée': 4,
  'en fabrication': 4,
  'contrôle qualité': 5,
  'livrée': 6,
  'perdue': 0,
};

export const STATUS_COLORS: Record<string, string> = {
  'reçue': 'bg-slate-100 text-slate-700',
  'en qualification': 'bg-blue-100 text-blue-700',
  'en chiffrage': 'bg-amber-100 text-amber-800',
  'offre envoyée': 'bg-indigo-100 text-indigo-700',
  'acceptée': 'bg-cyan-100 text-cyan-800',
  'en fabrication': 'bg-orange-100 text-orange-800',
  'contrôle qualité': 'bg-purple-100 text-purple-700',
  'livrée': 'bg-green-100 text-green-700',
  'perdue': 'bg-red-100 text-red-700',
};

export function StatusBadge({ status }: { status: string }) {
  const cls = STATUS_COLORS[status] || 'bg-gray-100 text-gray-700';
  return <span className={`badge ${cls}`}>{status}</span>;
}

export function AtelierBadgePill({ badge }: { badge: string }) {
  const map: Record<string, string> = {
    'à contacter': 'bg-slate-100 text-slate-700',
    'contacté': 'bg-blue-100 text-blue-700',
    'visité': 'bg-amber-100 text-amber-800',
    'audité': 'bg-purple-100 text-purple-700',
    'partenaire': 'bg-green-100 text-green-700',
  };
  const label = badge === 'partenaire' ? 'qualifié' : badge;
  return <span className={`badge ${map[badge] || 'bg-gray-100 text-gray-700'}`}>{label}</span>;
}
