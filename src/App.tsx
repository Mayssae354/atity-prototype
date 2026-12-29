import { useCallback, useEffect, useMemo, useState } from 'react';
import { Layout } from './components/Layout';
import { RoleContext } from './lib/ui';
import { calculerFraisService } from './lib/pricing';
import { Landing } from './pages/Landing';
import { DemandeForm } from './pages/DemandeForm';
import { ClientDossiers } from './pages/ClientDossiers';
import { QualityView } from './pages/QualityView';
import { WorkshopRegistration } from './pages/WorkshopRegistration';
import { TeamDashboard } from './pages/TeamDashboard';
import { FieldTracker } from './pages/FieldTracker';
import {
  ateliers as seedAteliers,
  commandes as seedCommandes,
  controlesQualite as seedControles,
  demandes as seedDemandes,
  entreprises as seedEntreprises,
  entretiens as seedEntretiens,
  messages as seedMessages,
  offres as seedOffres,
} from './data/seed';
import type { Atelier, Commande, ControleQualite, Demande, Entreprise, Message, Offre, Role } from './types';

export default function App() {
  const [role, setRole] = useState<Role>('client');
  const [page, setPageState] = useState('landing');
  const [exemple, setExemple] = useState(false);

  // Chaque page entre dans l'historique : le bouton « retour » du téléphone reste dans le site.
  const setPage = useCallback((p: string) => {
    setExemple(false);
    setPageState(p);
    window.history.pushState({ page: p }, '');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const retour = (e: PopStateEvent) => setPageState(e.state?.page ?? 'landing');
    window.addEventListener('popstate', retour);
    return () => window.removeEventListener('popstate', retour);
  }, []);

  const [selectedDemandeId, setSelectedDemandeId] = useState<string | null>('d1');

  const [demandes, setDemandes] = useState<Demande[]>(seedDemandes);
  const [entreprises] = useState<Entreprise[]>(seedEntreprises);
  const [ateliers, setAteliers] = useState<Atelier[]>(seedAteliers);
  const [offres, setOffres] = useState<Offre[]>(seedOffres);
  const [commandes, setCommandes] = useState<Commande[]>(seedCommandes);
  const [controles, setControles] = useState<ControleQualite[]>(seedControles);
  const [messages, setMessages] = useState<Message[]>(seedMessages);
  const [entretiens] = useState(seedEntretiens);

  const nextReference = useMemo(() => {
    const max = demandes.reduce((acc, d) => {
      const n = Number(d.reference.replace('ATITY-', ''));
      return Number.isFinite(n) ? Math.max(acc, n) : acc;
    }, 0);
    return `ATITY-${String(max + 1).padStart(4, '0')}`;
  }, [demandes]);

  const handleNewDemande = (d: Demande, e: Omit<Entreprise, 'id'>) => {
    setDemandes((p) => [d, ...p]);
    void e; // mock only: entreprise list is seeded
    setSelectedDemandeId(d.id);
  };

  const handleSendMessage = (demandeId: string, texte: string) => {
    const ref = demandes.find((d) => d.id === demandeId)?.reference || '';
    const withRef = texte.includes(ref) ? texte : `[${ref}] ${texte}`;
    setMessages((p) => [...p, {
      id: `msg-${Date.now()}`,
      demandeId,
      from: 'client',
      auteur: 'Client (Exemple)',
      texte: withRef,
      at: new Date().toISOString(),
    }]);
  };

  const handleAcceptOffer = (demandeId: string, urgenceValidee: boolean) => {
    const d = demandes.find((x) => x.id === demandeId);
    const o = offres.find((x) => x.demandeId === demandeId && x.selected) || offres.find((x) => x.demandeId === demandeId);
    if (!d || !o) return;
    const entreprise = entreprises.find((e) => e.id === d.entrepriseId);
    const atelier = ateliers.find((a) => a.id === o.atelierId);
    const payer = entreprise?.nom || 'Client (Exemple)';
    const beneficiairePiece = atelier?.nom || 'Atelier qualifié (Exemple)';
    const pricing = calculerFraisService({
      prixPieceHT: o.prixPieceHT,
      deplacementSurSite: false,
      urgence: urgenceValidee,
    });

    const newCommande: Commande = {
      id: `c-${Date.now()}`,
      offreId: o.id,
      demandeId,
      urgenceValideeParEcrit: urgenceValidee,
      deplacementSurSite: false,
      bonCommandePiece: {
        type: 'piece',
        libelle: `BC Pièce — ${d.designation}`,
        montantTotalHT: pricing.prixPieceHT,
        acompte50Pct: pricing.prixPieceHT / 2,
        soldeValidation: pricing.prixPieceHT / 2,
        payeur: payer,
        beneficiaire: beneficiairePiece,
        acomptePaye: false,
        soldePaye: false,
      },
      bonCommandePrestation: {
        type: 'prestation',
        libelle: 'BC Prestation ATITY — Sourcing, suivi, contrôle qualité',
        montantTotalHT: pricing.fraisServiceHT,
        acompte50Pct: pricing.fraisServiceHT / 2,
        soldeValidation: pricing.fraisServiceHT / 2,
        payeur: payer,
        beneficiaire: 'ATITY',
        acomptePaye: false,
        soldePaye: false,
      },
    };
    setCommandes((p) => [...p.filter((c) => c.demandeId !== demandeId), newCommande]);
    setDemandes((p) => p.map((x) => x.id === demandeId ? { ...x, status: 'acceptée' } : x));
    setMessages((p) => [...p, {
      id: `msg-${Date.now()}`,
      demandeId,
      from: 'client',
      auteur: 'Client (Exemple)',
      texte: `[${d.reference}] Offre acceptée. Les 2 bons de commande sont émis (50% à la commande, 50% à la validation).${urgenceValidee ? " Urgence validée par écrit avant lancement." : ''}`,
      at: new Date().toISOString(),
    }]);
  };

  const handleDecision = (controleId: string, decision: 'Conforme' | 'Reprise immédiate') => {
    const c = controles.find((x) => x.id === controleId);
    if (!c) return;
    setControles((p) => p.map((x) => x.id === controleId ? { ...x, decision } : x));
    setDemandes((p) => p.map((d) =>
      d.id === c.demandeId
        ? { ...d, status: decision === 'Conforme' ? 'livrée' : 'contrôle qualité' }
        : d
    ));
  };

  const handleUpdateStatus = (demandeId: string, status: Demande['status']) => {
    let raisonPerte: string | undefined;
    if (status === 'perdue') {
      raisonPerte = window.prompt('Motif de la perte du dossier (exemple) :') || 'Non précisé';
    }
    setDemandes((p) => p.map((d) => d.id === demandeId ? { ...d, status, raisonPerte } : d));
  };

  const handleCreateOffres = (created: Offre[]) => {
    setOffres((p) => [...p.filter((o) => o.demandeId !== created[0]?.demandeId || !created.some((c) => c.atelierId === o.atelierId)), ...created]);
  };

  const handleRegisterAtelier = (a: Atelier) => setAteliers((p) => [...p, a]);

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      <Layout page={page} setPage={setPage}>
        {page === 'landing' && (
          <Landing
            onEssayer={() => { setRole('client'); setPage('demande'); setExemple(true); }}
            onEspace={(r, p) => { setRole(r); setPage(p); }}
          />
        )}
        {page === 'demande' && <DemandeForm key={String(exemple)} exemple={exemple} onSubmit={handleNewDemande} onVoirDossier={() => setPage('suivi')} nextReference={nextReference} />}
        {(page === 'suivi' || page === 'offre') && (
          <ClientDossiers
            demandes={demandes}
            offres={offres}
            commandes={commandes}
            messages={messages}
            onAcceptOffer={handleAcceptOffer}
            onSendMessage={handleSendMessage}
            onSelectDemande={setSelectedDemandeId}
            selectedId={selectedDemandeId}
            defaultTab={page === 'offre' ? 'offre' : 'suivi'}
          />
        )}
        {page === 'qualite' && <QualityView controles={controles} demandes={demandes} onDecision={handleDecision} />}
        {page === 'atelier-inscription' && <WorkshopRegistration onRegister={handleRegisterAtelier} />}
        {page === 'dashboard' && (
          <TeamDashboard
            demandes={demandes}
            ateliers={ateliers}
            offres={offres}
            onCreateOffre={handleCreateOffres}
            onUpdateStatus={handleUpdateStatus}
          />
        )}
        {page === 'entretiens' && <FieldTracker entretiens={entretiens} />}
      </Layout>
    </RoleContext.Provider>
  );
}
