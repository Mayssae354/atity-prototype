import type { Atelier, Commande, ControleQualite, Demande, Entreprise, Entretien, Message, Offre } from '../types';

export const entreprises: Entreprise[] = [
  { id: 'e1', nom: 'Fès Métal Services (Exemple)', ville: 'Fès', contactNom: 'Youssef El Amrani', fonction: 'Responsable maintenance', email: 'y.elamrani@fesmetal.exemple.ma', whatsapp: '+212 6 61 00 00 01' },
  { id: 'e2', nom: 'Atlas Agro-Industrie (Exemple)', ville: 'Meknès', contactNom: 'Khadija Berrada', fonction: 'Responsable production', whatsapp: '+212 6 62 00 00 02', email: 'k.berrada@atlasagro.exemple.ma' },
  { id: 'e3', nom: 'Meknès Plast (Exemple)', ville: 'Meknès', contactNom: 'Rachid Tazi', fonction: 'Responsable achats', email: 'r.tazi@meknesplast.exemple.ma', whatsapp: '+212 6 63 00 00 03' },
  { id: 'e4', nom: 'SafiTex Maintenance (Exemple)', ville: 'Fès', contactNom: 'Nadia Fassi', fonction: 'Directrice technique', email: 'n.fassi@safitex.exemple.ma', whatsapp: '+212 6 64 00 00 04' },
  { id: 'e5', nom: 'Olea Pressing (Exemple)', ville: 'Meknès', contactNom: 'Hassan Idrissi', fonction: 'Gérant', email: 'h.idrissi@olea.exemple.ma', whatsapp: '+212 6 65 00 00 05' },
  { id: 'e6', nom: 'Nord Emballage (Exemple)', ville: 'Fès', contactNom: 'Salma Bennani', fonction: 'Responsable production', email: 's.bennani@nordemb.exemple.ma', whatsapp: '+212 6 66 00 00 06' },
];

export const demandes: Demande[] = [
  {
    id: 'd1', reference: 'ATITY-0001', entrepriseId: 'e1',
    designation: 'Arbre de transmission Ø40 (Exemple)', contexte: { machine: 'Tour conventionnel', marque: 'Pinacho', referenceMachine: 'S-90/200', type: 'Pièce de rechange' },
    urgence: "Machine à l'arrêt", matiere: 'Acier C45', procede: 'Tournage CNC', quantite: 2, tolerances: '±0,02 mm', traitementSurface: 'Aucun', controleDemande: 'Cotes fonctionnelles', delaiSouhaite: '48 h', villeLivraison: 'Fès', mesuresCles: 'Ø40 h7, L=320 mm, rainure de clavette 10x8', hasPlan: true, hasPhoto: true, status: 'en fabrication', createdAt: '2026-06-10',
  },
  {
    id: 'd2', reference: 'ATITY-0002', entrepriseId: 'e2',
    designation: 'Bride de serrage inox (Exemple)', contexte: { machine: 'Remplisseuse', marque: 'Krones', referenceMachine: 'KR-120', type: 'Pièce de rechange' },
    urgence: "Machine à l'arrêt", matiere: 'Inox 304', procede: 'Fraisage CNC', quantite: 4, tolerances: '±0,05 mm', traitementSurface: 'Passivation', controleDemande: 'Contrôle dimensionnel complet', delaiSouhaite: '5 jours', villeLivraison: 'Meknès', mesuresCles: '120x80x15 mm, 4 perçages M8', hasPlan: true, hasPhoto: false, status: 'offre envoyée', createdAt: '2026-06-11',
  },
  {
    id: 'd3', reference: 'ATITY-0003', entrepriseId: 'e3',
    designation: 'Bague de guidage bronze (Exemple)', contexte: { machine: 'Presse injection', marque: 'Engel', referenceMachine: 'E-200', type: 'Pièce de rechange' },
    urgence: 'Normal', matiere: 'Bronze CuSn8', procede: 'Tournage CNC', quantite: 10, tolerances: '±0,03 mm', traitementSurface: 'Aucun', controleDemande: 'Cotes fonctionnelles', delaiSouhaite: '10 jours', villeLivraison: 'Meknès', mesuresCles: 'Øext 60, Øint 45, L=35', hasPlan: false, hasPhoto: true, status: 'en chiffrage', createdAt: '2026-06-12',
  },
  {
    id: 'd4', reference: 'ATITY-0004', entrepriseId: 'e4',
    designation: 'Support moteur usiné (Exemple)', contexte: { machine: 'Métier à tisser', marque: 'Picanol', referenceMachine: 'GTX', type: 'Nouvelle pièce' },
    urgence: 'Normal', matiere: 'Aluminium 6082', procede: 'Fraisage CNC 3 axes', quantite: 1, tolerances: '±0,1 mm', traitementSurface: 'Anodisation', controleDemande: 'Visuel + cotes principales', delaiSouhaite: '7 jours', villeLivraison: 'Fès', mesuresCles: '200x150x30 mm, alésages H7', hasPlan: true, hasPhoto: true, status: 'reçue', createdAt: '2026-06-13',
  },
  {
    id: 'd5', reference: 'ATITY-0005', entrepriseId: 'e5',
    designation: 'Vis sans fin (Exemple)', contexte: { machine: 'Presse à huile', marque: 'Local', referenceMachine: 'PH-50', type: 'Pièce de rechange' },
    urgence: 'Normal', matiere: 'Acier 42CrMo4', procede: 'Tournage + fraisage', quantite: 1, tolerances: '±0,05 mm', traitementSurface: 'Trempe', controleDemande: 'Contrôle dimensionnel complet', delaiSouhaite: '15 jours', villeLivraison: 'Meknès', mesuresCles: 'Module 4, L=250 mm', hasPlan: false, hasPhoto: true, status: 'contrôle qualité', createdAt: '2026-06-05',
  },
  {
    id: 'd6', reference: 'ATITY-0006', entrepriseId: 'e6',
    designation: 'Pignon chaîne convoyeur (Exemple)', contexte: { machine: 'Convoyeur', marque: 'Sidel', referenceMachine: 'CV-03', type: 'Pièce de rechange' },
    urgence: 'Urgent', matiere: 'Acier C45', procede: 'Tournage + taillage', quantite: 3, tolerances: '±0,05 mm', traitementSurface: 'Cémentation', controleDemande: 'Cotes fonctionnelles', delaiSouhaite: '7 jours', villeLivraison: 'Fès', mesuresCles: 'Z=18, pas 12.7', hasPlan: true, hasPhoto: false, status: 'livrée', createdAt: '2026-05-28',
  },
];

export const ateliers: Atelier[] = [
  {
    id: 'a1', nom: 'Usinage Precision Fès (Exemple)', ville: 'Fès', zone: 'Zone industrielle Doukkarat', contactNom: 'Mohamed El Fassi', email: 'contact@upf.exemple.ma', whatsapp: '+212 6 70 00 00 01',
    machines: [
      { id: 'm1', type: 'Tour CNC', axes: '2 axes', marque: 'HAAS', course: 'X300 Z500', nombre: 2 },
      { id: 'm2', type: 'Fraiseuse CNC', axes: '3 axes', marque: 'DMG Mori', course: '800x500x500', nombre: 1 },
    ],
    matieres: ['Acier', 'Inox', 'Aluminium'], tolerances: '±0,01 mm', traitements: ['Sous-traitance trempe'], certifications: ['ISO 9001 (exemple)'], moyensControle: ['Pied à coulisse', 'Micromètre', 'Comparateur'], capaciteHSemaine: 40, tauxHoraire: 180, delaisHabituels: '3-7 jours', badge: 'partenaire',
  },
  {
    id: 'a2', nom: 'Meknès Mécanique (Exemple)', ville: 'Meknès', zone: 'Zone industrielle Agropolis', contactNom: 'Abdelilah Mourad', email: 'contact@mekmeca.exemple.ma', whatsapp: '+212 6 70 00 00 02',
    machines: [
      { id: 'm3', type: 'Tour CNC', axes: '2 axes', marque: 'Doosan', course: 'X250 Z400', nombre: 1 },
      { id: 'm4', type: 'Fraiseuse conventionnelle', axes: '3 axes', marque: 'Huron', course: '700x400x400', nombre: 1 },
    ],
    matieres: ['Acier', 'Bronze', 'Laiton'], tolerances: '±0,02 mm', traitements: ['Aucun'], certifications: [], moyensControle: ['Pied à coulisse', 'Micromètre'], capaciteHSemaine: 24, tauxHoraire: 150, delaisHabituels: '5-10 jours', badge: 'audité',
  },
  {
    id: 'a3', nom: 'Atlas CNC Services (Exemple)', ville: 'Fès', zone: 'Zone industrielle Sidi Brahim', contactNom: 'Imane Chraibi', email: 'contact@atlascnc.exemple.ma', whatsapp: '+212 6 70 00 00 03',
    machines: [
      { id: 'm5', type: 'Fraiseuse CNC', axes: '4 axes', marque: 'Fanuc/Robodrill', course: '500x400x300', nombre: 1 },
      { id: 'm6', type: 'Tour CNC', axes: '2 axes', marque: 'Mazak', course: 'X350 Z600', nombre: 1 },
    ],
    matieres: ['Aluminium', 'Inox', 'Acier', 'Plastiques techniques'], tolerances: '±0,01 mm', traitements: ['Anodisation (sous-traitance)'], certifications: [], moyensControle: ['Pied à coulisse', 'Micromètre', 'MMT (sous-traitance)'], capaciteHSemaine: 32, tauxHoraire: 200, delaisHabituels: '4-8 jours', badge: 'visité',
  },
  {
    id: 'a4', nom: 'Tournage Saïss (Exemple)', ville: 'Meknès', zone: 'Quartier industriel Saïss', contactNom: 'Hamid Benali', email: 'contact@tournagesaiss.exemple.ma', whatsapp: '+212 6 70 00 00 04',
    machines: [
      { id: 'm7', type: 'Tour conventionnel', axes: '2 axes', marque: 'TOS', course: 'X400 Z1000', nombre: 2 },
    ],
    matieres: ['Acier', 'Fonte'], tolerances: '±0,05 mm', traitements: ['Aucun'], certifications: [], moyensControle: ['Pied à coulisse'], capaciteHSemaine: 30, tauxHoraire: 120, delaisHabituels: '3-5 jours', badge: 'contacté',
  },
];

export const offres: Offre[] = [
  { id: 'o1', demandeId: 'd1', atelierId: 'a1', prixPieceHT: 1500, delaiJours: 2, note: 'Matière en stock. (Exemple)', selected: true },
  { id: 'o2', demandeId: 'd1', atelierId: 'a2', prixPieceHT: 1800, delaiJours: 3, note: 'Délai incluant appro matière. (Exemple)', selected: false },
  { id: 'o3', demandeId: 'd2', atelierId: 'a1', prixPieceHT: 3200, delaiJours: 4, note: 'Lot de 4 brides. (Exemple)', selected: true },
  { id: 'o4', demandeId: 'd2', atelierId: 'a3', prixPieceHT: 3500, delaiJours: 3, note: 'Fraisage 4 axes possible. (Exemple)', selected: false },
  { id: 'o5', demandeId: 'd5', atelierId: 'a2', prixPieceHT: 4200, delaiJours: 12, note: 'Trempe sous-traitée. (Exemple)', selected: true },
  { id: 'o6', demandeId: 'd6', atelierId: 'a1', prixPieceHT: 2600, delaiJours: 6, note: 'Cémentation incluse. (Exemple)', selected: true },
];

export const commandes: Commande[] = [
  {
    id: 'c1', offreId: 'o1', demandeId: 'd1', urgenceValideeParEcrit: true, deplacementSurSite: true,
    bonCommandePiece: { type: 'piece', libelle: 'BC Pièce — Arbre de transmission Ø40 (Exemple)', montantTotalHT: 1500, acompte50Pct: 750, soldeValidation: 750, payeur: 'Fès Métal Services (Exemple)', beneficiaire: 'Usinage Precision Fès (Exemple)', acomptePaye: true, soldePaye: false },
    bonCommandePrestation: { type: 'prestation', libelle: 'BC Prestation ATITY — Sourcing, suivi, contrôle qualité (Exemple)', montantTotalHT: 750, acompte50Pct: 375, soldeValidation: 375, payeur: 'Fès Métal Services (Exemple)', beneficiaire: 'ATITY', acomptePaye: true, soldePaye: false },
  },
  {
    id: 'c5', offreId: 'o5', demandeId: 'd5', urgenceValideeParEcrit: false, deplacementSurSite: false,
    bonCommandePiece: { type: 'piece', libelle: 'BC Pièce — Vis sans fin (Exemple)', montantTotalHT: 4200, acompte50Pct: 2100, soldeValidation: 2100, payeur: 'Olea Pressing (Exemple)', beneficiaire: 'Meknès Mécanique (Exemple)', acomptePaye: true, soldePaye: false },
    bonCommandePrestation: { type: 'prestation', libelle: 'BC Prestation ATITY — Sourcing, suivi, contrôle qualité (Exemple)', montantTotalHT: 420, acompte50Pct: 210, soldeValidation: 210, payeur: 'Olea Pressing (Exemple)', beneficiaire: 'ATITY', acomptePaye: true, soldePaye: false },
  },
  {
    id: 'c6', offreId: 'o6', demandeId: 'd6', urgenceValideeParEcrit: false, deplacementSurSite: false,
    bonCommandePiece: { type: 'piece', libelle: 'BC Pièce — Pignon chaîne convoyeur (Exemple)', montantTotalHT: 2600, acompte50Pct: 1300, soldeValidation: 1300, payeur: 'Nord Emballage (Exemple)', beneficiaire: 'Usinage Precision Fès (Exemple)', acomptePaye: true, soldePaye: true },
    bonCommandePrestation: { type: 'prestation', libelle: 'BC Prestation ATITY — Sourcing, suivi, contrôle qualité (Exemple)', montantTotalHT: 300, acompte50Pct: 150, soldeValidation: 150, payeur: 'Nord Emballage (Exemple)', beneficiaire: 'ATITY', acomptePaye: true, soldePaye: true },
  },
];

export const controlesQualite: ControleQualite[] = [
  {
    id: 'q1', commandeId: 'c5', demandeId: 'd5', date: '2026-06-12',
    mesures: [
      { cote: 'Module', demandee: '4', mesuree: '4.00', conforme: true },
      { cote: 'Longueur totale', demandee: '250 mm ±0,05', mesuree: '249,98 mm', conforme: true },
      { cote: 'Ø portée', demandee: '30 h7', mesuree: '30,03 mm', conforme: false },
      { cote: 'État de surface', demandee: 'Ra 1.6', mesuree: 'Ra 1.4', conforme: true },
    ],
    decision: 'Reprise immédiate',
    photos: ['Photo contrôle 1 (exemple)', 'Photo contrôle 2 (exemple)'],
    commentaire: 'Écart sur Ø portée. Reprise demandée avant livraison. (Exemple)',
  },
  {
    id: 'q2', commandeId: 'c6', demandeId: 'd6', date: '2026-06-03',
    mesures: [
      { cote: 'Nombre de dents', demandee: '18', mesuree: '18', conforme: true },
      { cote: 'Pas', demandee: '12.7 mm', mesuree: '12.70 mm', conforme: true },
      { cote: 'Alésage', demandee: '25 H7', mesuree: '25,02 mm', conforme: true },
    ],
    decision: 'Conforme',
    photos: ['Photo contrôle 1 (exemple)'],
    commentaire: 'Pièce conforme. Livraison autorisée. (Exemple)',
  },
];

export const entretiens: Entretien[] = [
  { id: 't1', date: '2026-06-01', entreprise: 'Fès Métal Services (Exemple)', type: 'PME', problemeRecent: true, exempleProbleme: 'Arbre cassé, atelier habituel indisponible.', pretExternaliser: true, accepteRemuneration: true, prixTeste: 300, verbatim: "Si quelqu'un s'occupe de trouver l'atelier et contrôle la pièce, je paie. (Exemple)" },
  { id: 't2', date: '2026-06-02', entreprise: 'Atlas Agro-Industrie (Exemple)', type: 'PME', problemeRecent: true, exempleProbleme: 'Bride cassée sur remplisseuse en pleine saison.', pretExternaliser: true, accepteRemuneration: true, prixTeste: 500, verbatim: "Le plus dur c'est de trouver vite un atelier fiable. (Exemple)" },
  { id: 't3', date: '2026-06-02', entreprise: 'Olea Pressing (Exemple)', type: 'PME', problemeRecent: true, exempleProbleme: 'Vis sans fin usée, pas de plan.', pretExternaliser: true, accepteRemuneration: true, prixTeste: 400, verbatim: "Je suis prêt à payer pour éviter l'arrêt machine. (Exemple)" },
  { id: 't4', date: '2026-06-03', entreprise: 'Meknès Plast (Exemple)', type: 'PME', problemeRecent: true, exempleProbleme: 'Bague bronze introuvable chez fournisseur.', pretExternaliser: true, accepteRemuneration: false, prixTeste: 200, verbatim: "Le service est utile mais le prix doit rester bas. (Exemple)" },
  { id: 't5', date: '2026-06-03', entreprise: 'Nord Emballage (Exemple)', type: 'PME', problemeRecent: false, exempleProbleme: '', pretExternaliser: true, accepteRemuneration: true, prixTeste: 300, verbatim: "Ça peut m'aider quand on a une urgence. (Exemple)" },
  { id: 't6', date: '2026-06-04', entreprise: 'Usinage Precision Fès (Exemple)', type: 'Atelier', problemeRecent: true, exempleProbleme: 'Demandes floues sans plan.', pretExternaliser: true, accepteRemuneration: true, prixTeste: 0, verbatim: "Si le dossier est clair, ça m'intéresse. (Exemple)" },
  { id: 't7', date: '2026-06-04', entreprise: 'Meknès Mécanique (Exemple)', type: 'Atelier', problemeRecent: false, exempleProbleme: '', pretExternaliser: true, accepteRemuneration: true, prixTeste: 0, verbatim: "On veut des dossiers sérieux, pas du chiffrage perdu. (Exemple)" },
  { id: 't8', date: '2026-06-05', entreprise: "Bureau d'études local (Exemple)", type: 'Expert', problemeRecent: true, exempleProbleme: 'Manque de traçabilité sur les pièces usinées.', pretExternaliser: true, accepteRemuneration: true, prixTeste: 500, verbatim: "Le contrôle qualité est le vrai point de valeur. (Exemple)" },
  { id: 't9', date: '2026-06-05', entreprise: 'SafiTex Maintenance (Exemple)', type: 'PME', problemeRecent: true, exempleProbleme: 'Pièce textile spécifique, délai long.', pretExternaliser: false, accepteRemuneration: false, prixTeste: 150, verbatim: "On préfère gérer directement nos ateliers. (Exemple)" },
  { id: 't10', date: '2026-06-06', entreprise: 'Intermédiaire achats (Exemple)', type: 'Expert', problemeRecent: false, exempleProbleme: '', pretExternaliser: true, accepteRemuneration: false, prixTeste: 200, verbatim: "Le modèle peut marcher si la confiance est là. (Exemple)" },
];

export const messages: Message[] = [
  { id: 'msg1', demandeId: 'd1', from: 'client', auteur: 'Youssef (Fès Métal Services)', texte: '[ATITY-0001] Bonjour, machine à l\'arrêt, on a besoin de 2 arbres au plus vite.', at: '2026-06-10T09:10:00' },
  { id: 'msg2', demandeId: 'd1', from: 'equipe', auteur: 'Minko (Équipe ATITY)', texte: '[ATITY-0001] Bonjour Youssef, dossier reçu. Je confirme les cotes avec vous puis je consulte 2 ateliers qualifiés à Fès.', at: '2026-06-10T09:25:00' },
  { id: 'msg3', demandeId: 'd1', from: 'equipe', auteur: 'Mayssae (Équipe ATITY)', texte: '[ATITY-0001] Offre envoyée. Délais confirmés 48h. Merci de valider l\'urgence par écrit avant lancement.', at: '2026-06-10T14:00:00' },
  { id: 'msg4', demandeId: 'd1', from: 'client', auteur: 'Youssef (Fès Métal Services)', texte: '[ATITY-0001] Validé. Merci de lancer la fabrication.', at: '2026-06-10T14:20:00' },
  { id: 'msg5', demandeId: 'd2', from: 'equipe', auteur: 'Mayssae (Équipe ATITY)', texte: '[ATITY-0002] Votre demande est reçue. Offre claire sous 48 h maximum.', at: '2026-06-11T10:05:00' },
  { id: 'msg6', demandeId: 'd2', from: 'equipe', auteur: 'Minko (Équipe ATITY)', texte: '[ATITY-0002] Deux ateliers qualifiés consultés à Fès/Meknès. Retour prix en cours.', at: '2026-06-11T15:30:00' },
];
