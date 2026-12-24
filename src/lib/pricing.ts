export interface PricingInput {
  prixPieceHT: number; // DH
  deplacementSurSite?: boolean;
  urgence?: boolean;
}

export interface PricingResult {
  prixPieceHT: number;
  fraisServiceHT: number;
  tauxBase: number; // 0.10
  minimumApplique: number; // 300 or 500
  deplacementSurSite: boolean;
  urgenceAppliquee: boolean;
  majorationUrgence: number; // amount added
  totalClientHT: number; // piece + service
}

/**
 * Calcule les frais de service ATITY.
 * Règles:
 * - Frais = max(300, 10% du prix pièce HT)
 * - Déplacement sur site: minimum 500 au lieu de 300 -> max(500, 10%)
 * - Urgence "machine à l'arrêt": +50% sur les frais ATITY UNIQUEMENT (jamais sur la pièce),
 *   et seulement après validation écrite du client avant lancement.
 */
export function calculerFraisService(input: PricingInput): PricingResult {
  const prixPieceHT = Math.max(0, input.prixPieceHT || 0);
  const tauxBase = 0.1;
  const minimumApplique = input.deplacementSurSite ? 500 : 300;
  const base = Math.max(minimumApplique, prixPieceHT * tauxBase);
  const urgenceAppliquee = !!input.urgence;
  const majorationUrgence = urgenceAppliquee ? base * 0.5 : 0;
  const fraisServiceHT = base + majorationUrgence;

  return {
    prixPieceHT,
    fraisServiceHT,
    tauxBase,
    minimumApplique,
    deplacementSurSite: !!input.deplacementSurSite,
    urgenceAppliquee,
    majorationUrgence,
    totalClientHT: prixPieceHT + fraisServiceHT,
  };
}

export function formatDH(value: number): string {
  return new Intl.NumberFormat('fr-MA', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(value) + ' DH';
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
}
