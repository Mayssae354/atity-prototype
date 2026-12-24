import { describe, it, expect } from 'vitest';
import { calculerFraisService } from './pricing';

describe('calculerFraisService', () => {
  it('pièce 1 500 DH -> frais 300 (minimum)', () => {
    const r = calculerFraisService({ prixPieceHT: 1500 });
    expect(r.fraisServiceHT).toBe(300);
  });

  it('pièce 8 000 DH -> frais 800 (10%)', () => {
    const r = calculerFraisService({ prixPieceHT: 8000 });
    expect(r.fraisServiceHT).toBe(800);
  });

  it('pièce 1 500 DH avec déplacement -> frais 500 (minimum déplacement)', () => {
    const r = calculerFraisService({ prixPieceHT: 1500, deplacementSurSite: true });
    expect(r.fraisServiceHT).toBe(500);
  });

  it('pièce 8 000 DH urgent -> frais 1 200 (+50% sur service uniquement)', () => {
    const r = calculerFraisService({ prixPieceHT: 8000, urgence: true });
    expect(r.fraisServiceHT).toBe(1200);
    // la pièce ne change jamais
    expect(r.prixPieceHT).toBe(8000);
    expect(r.totalClientHT).toBe(9200);
  });

  it("l'urgence ne s'applique pas sur la pièce", () => {
    const sans = calculerFraisService({ prixPieceHT: 1500, urgence: false });
    const avec = calculerFraisService({ prixPieceHT: 1500, urgence: true });
    expect(avec.prixPieceHT).toBe(sans.prixPieceHT);
    expect(avec.fraisServiceHT).toBe(450); // 300 + 50%
  });
});
