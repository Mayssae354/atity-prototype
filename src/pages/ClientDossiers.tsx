import { useEffect, useMemo, useState } from 'react';
import { calculerFraisService, formatDH, formatDate } from '../lib/pricing';
import type { Demande, Offre, Commande, Message } from '../types';
import { JourneyTimeline } from '../components/JourneyTimeline';
import { StatusBadge } from '../lib/ui';

export function ClientDossiers({
  demandes,
  offres,
  commandes,
  messages,
  onAcceptOffer,
  onSendMessage,
  onSelectDemande,
  selectedId,
  defaultTab,
}: {
  demandes: Demande[];
  offres: Offre[];
  commandes: Commande[];
  messages: Message[];
  onAcceptOffer: (demandeId: string, urgenceValidee: boolean) => void;
  onSendMessage: (demandeId: string, texte: string) => void;
  onSelectDemande: (id: string) => void;
  selectedId: string | null;
  defaultTab?: 'suivi' | 'offre' | 'documents';
}) {
  const selected = demandes.find((d) => d.id === selectedId) || demandes[0];
  const selectedOffres = offres.filter((o) => o.demandeId === selected?.id);
  const selectedOffre = selectedOffres.find((o) => o.selected) || selectedOffres[0];
  const commande = commandes.find((c) => c.demandeId === selected?.id);
  const thread = messages.filter((m) => m.demandeId === selected?.id);
  const [draft, setDraft] = useState('');
  const [tab, setTab] = useState<'suivi' | 'offre' | 'documents'>(defaultTab || 'suivi');

  useEffect(() => {
    if (defaultTab) setTab(defaultTab);
  }, [defaultTab]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <p className="text-orange-ink font-semibold text-sm">Espace client (Exemple)</p>
        <h1 className="text-3xl font-extrabold text-navy mt-1">Mes dossiers</h1>
        <p className="text-slate-600 mt-2">Suivez chaque demande avec sa référence ATITY, son avancement et les échanges.</p>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)] gap-6">
        {/* List */}
        <div className="card p-3 self-start">
          <h2 className="font-semibold text-navy px-2 py-2">Dossiers</h2>
          <div className="flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-2 lg:overflow-visible lg:pb-0">
            {demandes.map((d) => (
              <button
                key={d.id}
                onClick={() => { onSelectDemande(d.id); setTab('suivi'); }}
                className={`w-60 shrink-0 lg:w-full text-left p-3 rounded-xl border transition ${selected?.id === d.id ? 'border-orange bg-orange/5' : 'border-transparent hover:bg-atifog-light'}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-navy text-sm">{d.reference}</span>
                  <StatusBadge status={d.status} />
                </div>
                <p className="text-sm text-slate-700 mt-1 line-clamp-1">{d.designation}</p>
                <p className="text-xs text-slate-500 mt-1">{formatDate(d.createdAt)}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Detail */}
        {selected && (
          <div className="space-y-5">
            <div className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2 className="text-2xl font-extrabold text-navy">{selected.reference}</h2>
                    <StatusBadge status={selected.status} />
                    {selected.urgence !== 'Normal' && (
                      <span className={`badge ${selected.urgence === "Machine à l'arrêt" ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-800'}`}>
                        {selected.urgence}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-700 mt-1">{selected.designation}</p>
                  <p className="text-sm text-slate-500 mt-1">{selected.quantite} pièce(s) · {selected.matiere} · {selected.procede} · Livraison {selected.villeLivraison}</p>
                </div>
                <div className="text-sm text-slate-500 text-right">
                  <p>Déposée le {formatDate(selected.createdAt)}</p>
                  <p>Délai souhaité : {selected.delaiSouhaite}</p>
                </div>
              </div>

              {selected.status === 'perdue' && (
                <div className="mt-4 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-700">
                  Dossier perdu — motif : {selected.raisonPerte || 'Non précisé'}
                </div>
              )}

              <div className="mt-6">
                <JourneyTimeline status={selected.status} />
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
              {[
                { id: 'suivi', label: 'Suivi & messages' },
                { id: 'offre', label: 'Offre / bons de commande' },
                { id: 'documents', label: 'Documents' },
              ].map((t) => (
                <button key={t.id} onClick={() => setTab(t.id as any)} className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === t.id ? 'bg-navy text-white' : 'bg-white border border-atifog text-navy hover:bg-atifog'}`}>
                  {t.label}
                </button>
              ))}
            </div>

            {tab === 'suivi' && (
              <div className="grid md:grid-cols-2 gap-5">
                <div className="card p-5">
                  <h3 className="font-bold text-navy">Résumé du besoin</h3>
                  <dl className="mt-4 space-y-2 text-sm">
                    {[
                      ['Machine', `${selected.contexte.machine} — ${selected.contexte.marque} (${selected.contexte.referenceMachine})`],
                      ['Type', selected.contexte.type],
                      ['Mesures clés', selected.mesuresCles],
                      ['Tolérances', selected.tolerances],
                      ['Traitement de surface', selected.traitementSurface],
                      ['Contrôle demandé', selected.controleDemande],
                      ['Plan / STEP', selected.hasPlan ? 'Fourni (exemple)' : 'Non fourni'],
                      ['Photos', selected.hasPhoto ? 'Fournies (exemple)' : 'Non fournies'],
                    ].map(([k, v]) => (
                      <div key={k} className="flex gap-3 justify-between border-b border-atifog pb-2">
                        <dt className="text-slate-500">{k}</dt>
                        <dd className="font-medium text-slate-800 text-right">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="card p-5 flex flex-col">
                  <h3 className="font-bold text-navy">Messages</h3>
                  <p className="text-xs text-slate-500 mt-1">Les échanges citent toujours la référence dossier.</p>
                  <div className="mt-4 space-y-3 flex-1 max-h-80 overflow-auto pr-1">
                    {thread.length === 0 && <p className="text-sm text-slate-500">Aucun message pour le moment. (Exemple)</p>}
                    {thread.map((m) => {
                      const mine = m.from === 'client';
                      return (
                        <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${mine ? 'bg-navy text-white rounded-br-md' : 'bg-atifog text-slate-800 rounded-bl-md'}`}>
                            <p className={`text-[11px] mb-1 ${mine ? 'text-white/70' : 'text-slate-500'}`}>{m.auteur}</p>
                            <p>{m.texte}</p>
                            <p className={`text-[10px] mt-1 ${mine ? 'text-white/50' : 'text-slate-400'}`}>{new Date(m.at).toLocaleString('fr-FR')}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={`Message pour ${selected.reference}...`}
                      className="input"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && draft.trim()) {
                          onSendMessage(selected.id, draft.trim());
                          setDraft('');
                        }
                      }}
                    />
                    <button
                      className="btn-primary px-4"
                      onClick={() => { if (draft.trim()) { onSendMessage(selected.id, draft.trim()); setDraft(''); } }}
                    >
                      Envoyer
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-2">La référence {selected.reference} sera ajoutée automatiquement.</p>
                </div>
              </div>
            )}

            {tab === 'offre' && (
              <OfferPanel
                demande={selected}
                offre={selectedOffre}
                commande={commande}
                onAccept={(urgenceValidee) => onAcceptOffer(selected.id, urgenceValidee)}
              />
            )}

            {tab === 'documents' && (
              <div className="card p-5">
                <h3 className="font-bold text-navy">Documents du dossier</h3>
                <p className="text-sm text-slate-500 mt-1">Aperçu prototype — documents d&apos;exemple.</p>
                <div className="mt-4 divide-y divide-atifog">
                  {[
                    { name: `Demande ${selected.reference}.pdf`, type: 'Récapitulatif demande', date: selected.createdAt },
                    { name: selected.hasPlan ? `Plan_${selected.reference}.pdf` : 'Plan / STEP — non fourni', type: 'Plan', date: selected.createdAt },
                    { name: selected.hasPhoto ? `Photo_${selected.reference}_1.jpg` : 'Photo — non fournie', type: 'Photo', date: selected.createdAt },
                    { name: selectedOffre ? `Offre_${selected.reference}.pdf` : 'Offre — en attente', type: 'Offre', date: selected.createdAt },
                  ].map((doc) => (
                    <div key={doc.name} className="py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-atifog flex items-center justify-center text-navy font-bold text-xs">DOC</div>
                        <div>
                          <p className="text-sm font-medium text-navy">{doc.name}</p>
                          <p className="text-xs text-slate-500">{doc.type} · {formatDate(doc.date)}</p>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400">Exemple</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function OfferPanel({ demande, offre, commande, onAccept }: {
  demande: Demande;
  offre?: Offre;
  commande?: Commande;
  onAccept: (urgenceValidee: boolean) => void;
}) {
  const [urgenceChecked, setUrgenceChecked] = useState(false);
  const [typed, setTyped] = useState('');
  const isUrgence = demande.urgence === "Machine à l'arrêt";
  const needsWritten = isUrgence;

  // price including urgency option if selected
  const displayPricing = useMemo(() => {
    if (!offre) return null;
    return calculerFraisService({
      prixPieceHT: offre.prixPieceHT,
      deplacementSurSite: commande?.deplacementSurSite || false,
      urgence: isUrgence && urgenceChecked && typed.trim().toUpperCase() === "J'ACCEPTE",
    });
  }, [offre, commande, isUrgence, urgenceChecked, typed]);

  if (!offre || !displayPricing) {
    return (
      <div className="card p-6">
        <h3 className="font-bold text-navy">Offre en cours de préparation</h3>
        <p className="text-slate-600 mt-2 text-sm">ATITY consulte des ateliers qualifiés. Vous recevrez une offre claire sous 48 h maximum.</p>
      </div>
    );
  }

  const canAccept = !needsWritten || (urgenceChecked && typed.trim().toUpperCase() === "J'ACCEPTE");
  const accepted = demande.status === 'acceptée' || demande.status === 'en fabrication' || demande.status === 'contrôle qualité' || demande.status === 'livrée';

  return (
    <div className="space-y-5">
      <div className="card p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="font-bold text-navy text-lg">Offre pour {demande.reference}</h3>
            <p className="text-sm text-slate-600 mt-1">Prix pièce communiqué par l&apos;atelier qualifié + frais de service ATITY. Données d&apos;exemple.</p>
          </div>
          {accepted && <span className="badge bg-green-100 text-green-700">Offre acceptée</span>}
        </div>

        <div className="mt-5 grid sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-atifog-light p-4 border border-atifog">
            <p className="text-xs text-slate-500 uppercase tracking-wide">Prix pièce (atelier)</p>
            <p className="text-2xl font-extrabold text-navy mt-1">{formatDH(displayPricing.prixPieceHT)}</p>
            <p className="text-xs text-slate-500 mt-1">HT — facturé par l&apos;atelier</p>
          </div>
          <div className="rounded-xl bg-orange/5 p-4 border border-orange/20">
            <p className="text-xs text-slate-500 uppercase tracking-wide">Frais service ATITY</p>
            <p className="text-2xl font-extrabold text-navy mt-1">{formatDH(displayPricing.fraisServiceHT)}</p>
            <p className="text-xs text-slate-500 mt-1">
              {displayPricing.deplacementSurSite ? 'min. 500 DH (déplacement)' : 'min. 300 DH'} / 10% · {displayPricing.urgenceAppliquee ? '+50% urgence' : 'hors urgence'}
            </p>
          </div>
          <div className="rounded-xl bg-navy text-white p-4">
            <p className="text-xs text-white/70 uppercase tracking-wide">Total client (HT)</p>
            <p className="text-2xl font-extrabold mt-1">{formatDH(displayPricing.totalClientHT)}</p>
            <p className="text-xs text-white/60 mt-1">Pièce + service ATITY</p>
          </div>
        </div>

        {isUrgence && !accepted && (
          <div className="mt-5 border border-red-200 bg-red-50 rounded-xl p-4">
            <p className="font-semibold text-red-800">Urgence « Machine à l&apos;arrêt »</p>
            <p className="text-sm text-red-700 mt-1">
              La majoration de +50% s&apos;applique <strong>uniquement sur les frais de service ATITY</strong> ({formatDH(calculerFraisService({prixPieceHT: offre.prixPieceHT, deplacementSurSite: commande?.deplacementSurSite}).fraisServiceHT)} → {formatDH(calculerFraisService({prixPieceHT: offre.prixPieceHT, deplacementSurSite: commande?.deplacementSurSite, urgence: true}).fraisServiceHT)}). Le prix de la pièce ne change pas.
              La majoration ne s&apos;applique qu&apos;après validation écrite du client avant lancement.
            </p>
            <label className="flex items-start gap-2 mt-3 text-sm text-slate-800">
              <input type="checkbox" className="mt-1" checked={urgenceChecked} onChange={(e) => setUrgenceChecked(e.target.checked)} />
              <span>Je demande le traitement en urgence et je comprends la majoration sur les frais ATITY uniquement.</span>
            </label>
            <label className="block mt-3 text-sm">
              <span className="font-medium text-slate-800">Validation écrite (tapez <span className="font-mono">J&apos;ACCEPTE</span>)</span>
              <input value={typed} onChange={(e) => setTyped(e.target.value)} className="input mt-1 max-w-xs" placeholder="J'ACCEPTE" />
            </label>
          </div>
        )}

        <p className="text-xs text-slate-500 mt-4">Transport et matière sont hors service. Service limité au Maroc (Fès-Meknès). ATITY n&apos;est pas le fabricant.</p>
      </div>

      {/* Two BCs */}
      <div>
        <h3 className="font-bold text-navy mb-3">Les 2 bons de commande (même échéancier)</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <BCCard
            title="BC 1 — Pièce"
            subtitle="Facturé par l'atelier qualifié"
            beneficiaire="Atelier qualifié (fabricant)"
            payeur="Client"
            total={displayPricing.prixPieceHT}
            accent="navy"
            acomptePaye={!!commande?.bonCommandePiece.acomptePaye}
            soldePaye={!!commande?.bonCommandePiece.soldePaye}
          />
          <BCCard
            title="BC 2 — Service ATITY"
            subtitle="Facturé par ATITY (sourcing, suivi, contrôle)"
            beneficiaire="ATITY"
            payeur="Client"
            total={displayPricing.fraisServiceHT}
            accent="orange"
            acomptePaye={!!commande?.bonCommandePrestation.acomptePaye}
            soldePaye={!!commande?.bonCommandePrestation.soldePaye}
          />
        </div>
      </div>

      {!accepted && (
        <div className="flex items-center gap-4 flex-wrap">
          <button
            className="btn-primary"
            disabled={!canAccept}
            onClick={() => onAccept(isUrgence && urgenceChecked && typed.trim().toUpperCase() === "J'ACCEPTE")}
          >
            Accepter l&apos;offre
          </button>
          {!canAccept && isUrgence && <p className="text-sm text-red-600">Validation écrite requise pour l&apos;urgence.</p>}
        </div>
      )}
    </div>
  );
}

function BCCard({ title, subtitle, beneficiaire, payeur, total, accent, acomptePaye, soldePaye }: { title: string; subtitle: string; beneficiaire: string; payeur: string; total: number; accent: 'navy' | 'orange'; acomptePaye: boolean; soldePaye: boolean; }) {
  const half = total / 2;
  const border = accent === 'orange' ? 'border-orange/40' : 'border-navy/20';
  const bar = accent === 'orange' ? 'bg-orange' : 'bg-navy';
  return (
    <div className={`card p-5 border-2 ${border}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Bon de commande</p>
      <h4 className="font-bold text-navy mt-1">{title}</h4>
      <p className="text-sm text-slate-600">{subtitle}</p>
      <div className="mt-4 text-sm space-y-1">
        <div className="flex justify-between"><span className="text-slate-500">Bénéficiaire</span><span className="font-medium text-navy">{beneficiaire}</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Payeur</span><span className="font-medium">{payeur}</span></div>
        <div className="flex justify-between"><span className="text-slate-500">Total HT</span><span className="font-bold text-navy">{formatDH(total)}</span></div>
      </div>
      <div className="mt-5">
        <p className="text-xs font-medium text-slate-700 mb-2">Échéancier en 2 étapes (50% / 50%)</p>
        <div className="h-3 bg-atifog rounded-full overflow-hidden flex" aria-label="Progression des deux versements">
          <div className={`w-1/2 h-full ${acomptePaye ? 'bg-green-500' : `${bar} opacity-30`}`} />
          <div className={`w-1/2 h-full border-l-2 border-white ${soldePaye ? 'bg-green-500' : 'bg-atifog'}`} />
        </div>
        <div className="grid grid-cols-2 gap-3 mt-2 text-xs">
          <div>
            <span className="font-medium text-slate-700">50% à la commande</span>
            <span className={`block ${acomptePaye ? 'text-green-600' : 'text-slate-500'}`}>{formatDH(half)} · {acomptePaye ? 'Payé' : 'À payer'}</span>
          </div>
          <div className="text-right">
            <span className="font-medium text-slate-700">50% à la validation</span>
            <span className={`block ${soldePaye ? 'text-green-600' : 'text-slate-500'}`}>{formatDH(half)} · {soldePaye ? 'Payé' : 'En attente'}</span>
          </div>
        </div>
      </div>
      <p className="text-[11px] text-slate-500 mt-4">Échéancier identique sur les deux bons de commande.</p>
    </div>
  );
}
