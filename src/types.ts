export type Role = 'client' | 'atelier' | 'equipe';

export type DemandeStatus =
  | 'reçue'
  | 'en qualification'
  | 'en chiffrage'
  | 'offre envoyée'
  | 'acceptée'
  | 'en fabrication'
  | 'contrôle qualité'
  | 'livrée'
  | 'perdue';

export type Urgence = "Machine à l'arrêt" | 'Urgent' | 'Normal';
export type AtelierBadge = 'à contacter' | 'contacté' | 'visité' | 'audité' | 'partenaire';

export interface Entreprise {
  id: string;
  nom: string;
  ville: string;
  contactNom: string;
  fonction: string;
  email: string;
  whatsapp: string;
}

export interface Demande {
  id: string;
  reference: string; // ATITY-0001
  entrepriseId: string;
  designation: string;
  contexte: {
    machine: string;
    marque: string;
    referenceMachine: string;
    type: 'Pièce de rechange' | 'Nouvelle pièce';
  };
  urgence: Urgence;
  matiere: string;
  procede: string;
  quantite: number;
  tolerances: string;
  traitementSurface: string;
  controleDemande: string;
  delaiSouhaite: string;
  villeLivraison: string;
  mesuresCles: string;
  hasPlan: boolean;
  hasPhoto: boolean;
  status: DemandeStatus;
  raisonPerte?: string;
  createdAt: string;
}

export interface Machine {
  id: string;
  type: string;
  axes: string;
  marque: string;
  course: string;
  nombre: number;
}

export interface Atelier {
  id: string;
  nom: string;
  ville: string;
  zone: string;
  contactNom: string;
  email: string;
  whatsapp: string;
  machines: Machine[];
  matieres: string[];
  tolerances: string;
  traitements: string[];
  certifications: string[];
  moyensControle: string[];
  capaciteHSemaine: number;
  tauxHoraire: number; // confidential
  delaisHabituels: string;
  badge: AtelierBadge;
}

export interface Offre {
  id: string;
  demandeId: string;
  atelierId: string;
  prixPieceHT: number; // DH
  delaiJours: number;
  note: string;
  selected?: boolean;
}

export interface BonCommande {
  type: 'piece' | 'prestation';
  libelle: string;
  montantTotalHT: number;
  acompte50Pct: number;
  soldeValidation: number;
  payeur: string;
  beneficiaire: string;
  acomptePaye: boolean;
  soldePaye: boolean;
}

export interface Commande {
  id: string;
  offreId: string;
  demandeId: string;
  bonCommandePiece: BonCommande;
  bonCommandePrestation: BonCommande;
  urgenceValideeParEcrit: boolean;
  deplacementSurSite: boolean;
}

export interface MesureControle {
  cote: string;
  demandee: string;
  mesuree: string;
  conforme: boolean;
}

export interface ControleQualite {
  id: string;
  commandeId: string;
  demandeId: string;
  date: string;
  mesures: MesureControle[];
  decision: 'Conforme' | 'Reprise immédiate' | 'En attente';
  photos: string[]; // placeholders
  commentaire: string;
}

export interface Entretien {
  id: string;
  date: string;
  entreprise: string;
  type: 'PME' | 'Atelier' | 'Expert';
  problemeRecent: boolean;
  exempleProbleme: string;
  pretExternaliser: boolean;
  accepteRemuneration: boolean;
  prixTeste: number; // DH
  verbatim: string;
}

export interface Message {
  id: string;
  demandeId: string;
  from: 'client' | 'equipe' | 'atelier';
  auteur: string;
  texte: string;
  at: string;
}
