import { useMemo, useState } from 'react';
import type { Atelier, Demande, Offre } from '../types';
import { calculerFraisService, formatDH, formatDate } from '../lib/pricing';
import { AtelierBadgePill, StatusBadge } from '../lib/ui';

const KANBAN = [
  'reçue', 'en qualification', 'en chiffrage', 'offre envoyée', 'acceptée',
  'en fabrication', 'contrôle qualité', 'livrée', 'perdue',
];

export function TeamDashboard({
  demandes,
  ateliers,
  offres,
  onCreateOffre,
  onUpdateStatus,
}: {
  demandes: Demande[];
  ateliers: Atelier[];
  offres: Offre[];
  onCreateOffre: (offres: Offre[]) => void;
  onUpdateStatus: (demandeId: string, status: Demande['status']) => void;
}) {
  const [tab, setTab] = useState<'kanban' | 'demandes' | 'ateliers' | 'offre'>('kanban');
  const [filter, setFilter] = useState('tous');
  const [search, setSearch] = useState('');

  const filtered = demandes.filter((d) =>
    (filter === 'tous' || d.status === filter) &&
    (search.trim() === '' || `${d.reference} ${d.designation} ${d.urgence}`.toLowerCase().includes(search.toLowerCase()))
  );

  const alerts = useMemo(() => ({
    h12: demandes.filter((d) => (d.status === 'en chiffrage' || d.status === 'en qualification') && d.urgence !== 'Normal'),
    h18: demandes.filter((d) => d.status === 'en chiffrage' && d.urgence === "Machine à l'arrêt"),
  }), [demandes]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-orange font-semibold text-sm uppercase tracking-wider">Équipe ATITY — Minko (terrain, ateliers, QC) · Mayssae (tech, suivi)</p>
          <h1 className="text-3xl font-extrabold text-navy mt-1">Tableau de bord</h1>
          <p className="text-slate-600 mt-2">Pilotage des dossiers, ateliers qualifiés et offres. Données d&apos;exemple.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <span className="badge bg-amber-100 text-amber-800">⚠ Sans réponse atelier &gt;12 h : {alerts.h12.length}</span>
          <span className="badge bg-red-100 text-red-700">⚠ Sans réponse atelier &gt;18 h : {alerts.h18.length}</span>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap mb-6">
        {[
          { id: 'kanban', label: 'Kanban' },
          { id: 'demandes', label: 'Demandes' },
          { id: 'ateliers', label: 'Ateliers qualifiés' },
          { id: 'offre', label: 'Constructeur d\'offre' },
        ].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id as any)} className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === t.id ? 'bg-navy text-white' : 'bg-white border border-atifog text-navy hover:bg-atifog'}`}>{t.label}</button>
        ))}
      </div>

      {tab === 'kanban' && (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {KANBAN.map((s) => (
            <div key={s} className="w-64 shrink-0 bg-atifog/60 rounded-2xl p-3 border border-atifog">
              <div className="flex items-center justify-between mb-3">
                <StatusBadge status={s} />
                <span className="text-xs font-semibold text-slate-500">{demandes.filter((d) => d.status === s).length}</span>
              </div>
              <div className="space-y-2">
                {demandes.filter((d) => d.status === s).map((d) => (
                  <div key={d.id} className="card p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-navy">{d.reference}</span>
                      {d.urgence === "Machine à l'arrêt" && <span className="text-[10px] text-red-600 font-semibold">ARRÊT</span>}
                    </div>
                    <p className="text-sm text-slate-700 mt-1 line-clamp-2">{d.designation}</p>
                    <p className="text-[11px] text-slate-500 mt-2">{formatDate(d.createdAt)}</p>
                    <label className="block mt-2">
                      <span className="sr-only">Changer statut de {d.reference}</span>
                      <select
                        value={d.status}
                        onChange={(e) => onUpdateStatus(d.id, e.target.value as Demande['status'])}
                        className="w-full text-[11px] rounded border border-gray-300 px-2 py-1 bg-white"
                      >
                        {KANBAN.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    </label>
                  </div>
                ))}
                {demandes.filter((d) => d.status === s).length === 0 && <p className="text-xs text-slate-400 text-center py-4">Vide</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'demandes' && (
        <div className="card p-5">
          <div className="flex flex-wrap gap-3 mb-4">
            <input className="input max-w-xs" placeholder="Rechercher référence / pièce" value={search} onChange={(e) => setSearch(e.target.value)} />
            <select className="input max-w-xs" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="tous">Tous les statuts</option>
              {KANBAN.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-atifog">
                  <th className="py-2 pr-4">Référence</th><th className="py-2 pr-4">Pièce</th><th className="py-2 pr-4">Urgence</th>
                  <th className="py-2 pr-4">Statut</th><th className="py-2 pr-4">Alerte</th><th className="py-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d) => {
                  const a12 = alerts.h12.some((x) => x.id === d.id);
                  const a18 = alerts.h18.some((x) => x.id === d.id);
                  return (
                    <tr key={d.id} className="border-b border-atifog/70">
                      <td className="py-3 pr-4 font-semibold text-navy">{d.reference}</td>
                      <td className="py-3 pr-4">{d.designation}</td>
                      <td className="py-3 pr-4">{d.urgence}</td>
                      <td className="py-3 pr-4"><StatusBadge status={d.status} /></td>
                      <td className="py-3 pr-4">{a18 ? <span className="badge bg-red-100 text-red-700">&gt;18 h</span> : a12 ? <span className="badge bg-amber-100 text-amber-800">&gt;12 h</span> : <span className="text-slate-400">—</span>}</td>
                      <td className="py-3 text-slate-500">{formatDate(d.createdAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-3">Alertes « sans réponse atelier après 12 h / 18 h » : indicateur visuel uniquement.</p>
        </div>
      )}

      {tab === 'ateliers' && (
        <div className="card p-5">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-500 border-b border-atifog">
                  <th className="py-2 pr-4">Atelier</th><th className="py-2 pr-4">Ville / zone</th><th className="py-2 pr-4">Machines</th>
                  <th className="py-2 pr-4">Capacité</th><th className="py-2 pr-4">Taux horaire (confidentiel)</th><th className="py-2">Audit</th>
                </tr>
              </thead>
              <tbody>
                {ateliers.map((a) => (
                  <tr key={a.id} className="border-b border-atifog/70">
                    <td className="py-3 pr-4 font-semibold text-navy">{a.nom}</td>
                    <td className="py-3 pr-4">{a.ville} · {a.zone}</td>
                    <td className="py-3 pr-4">{a.machines.length}</td>
                    <td className="py-3 pr-4">{a.capaciteHSemaine} h/sem.</td>
                    <td className="py-3 pr-4">{formatDH(a.tauxHoraire)}/h</td>
                    <td className="py-3"><AtelierBadgePill badge={a.badge} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'offre' && (
        <OfferBuilder demandes={demandes} ateliers={ateliers} offres={offres} onCreateOffre={onCreateOffre} />
      )}
    </div>
  );
}

function OfferBuilder({ demandes, ateliers, offres, onCreateOffre }: {
  demandes: Demande[]; ateliers: Atelier[]; offres: Offre[];
  onCreateOffre: (offres: Offre[]) => void;
}) {
  const [demandeId, setDemandeId] = useState(demandes[1]?.id || demandes[0]?.id || '');
  const [selectedAteliers, setSelectedAteliers] = useState<string[]>([]);
  const [prices, setPrices] = useState<Record<string, number>>({});
  const [delais, setDelais] = useState<Record<string, number>>({});
  const [deplacement, setDeplacement] = useState(false);
  const [urgence, setUrgence] = useState(false);
  const [generated, setGenerated] = useState(false);

  const demande = demandes.find((d) => d.id === demandeId);
  const toggle = (id: string) => setSelectedAteliers((p) => p.includes(id) ? p.filter((x) => x !== id) : p.length < 3 ? [...p, id] : p);
  const firstPrice = prices[selectedAteliers[0]] || 0;
  const calc = calculerFraisService({ prixPieceHT: firstPrice, deplacementSurSite: deplacement, urgence });
  const baseFee = calculerFraisService({ prixPieceHT: firstPrice, deplacementSurSite: deplacement, urgence: false });

  const generate = () => {
    const created = selectedAteliers.map((aid, i) => ({
      id: `o-new-${Date.now()}-${i}`,
      demandeId,
      atelierId: aid,
      prixPieceHT: prices[aid] || 0,
      delaiJours: delais[aid] || 0,
      note: 'Offre générée (exemple)',
      selected: i === 0,
    }));
    onCreateOffre(created.filter((o) => o.prixPieceHT > 0));
    setGenerated(true);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <div className="card p-5 space-y-4">
        <h2 className="font-bold text-navy">Constructeur d&apos;offre</h2>
        <Field label="Dossier">
          <select className="input" value={demandeId} onChange={(e) => { setDemandeId(e.target.value); setGenerated(false); }}>
            {demandes.map((d) => <option key={d.id} value={d.id}>{d.reference} — {d.designation}</option>)}
          </select>
        </Field>
        <div>
          <p className="label">Choisir 2 à 3 ateliers qualifiés</p>
          <div className="space-y-2">
            {ateliers.map((a) => (
              <label key={a.id} className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-sm cursor-pointer ${selectedAteliers.includes(a.id) ? 'border-orange bg-orange/5' : 'border-atifog'}`}>
                <span className="flex items-center gap-2"><input type="checkbox" checked={selectedAteliers.includes(a.id)} onChange={() => toggle(a.id)} /> <span className="font-medium text-navy">{a.nom}</span></span>
                <AtelierBadgePill badge={a.badge} />
              </label>
            ))}
          </div>
        </div>
        {selectedAteliers.map((aid) => (
          <div key={aid} className="rounded-xl bg-atifog-light border border-atifog p-3 grid grid-cols-2 gap-3">
            <p className="col-span-2 text-sm font-semibold text-navy">{ateliers.find((a) => a.id === aid)?.nom}</p>
            <Field label="Prix pièce HT (DH)"><input className="input" type="number" min={0} value={prices[aid] || ''} onChange={(e) => setPrices((p) => ({ ...p, [aid]: Number(e.target.value) }))} /></Field>
            <Field label="Délai (jours)"><input className="input" type="number" min={0} value={delais[aid] || ''} onChange={(e) => setDelais((p) => ({ ...p, [aid]: Number(e.target.value) }))} /></Field>
          </div>
        ))}
        <div className="flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2"><input type="checkbox" checked={deplacement} onChange={(e) => setDeplacement(e.target.checked)} /> Déplacement sur site (&gt; 500 DH min.)</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={urgence} onChange={(e) => setUrgence(e.target.checked)} /> Urgence machine à l&apos;arrêt (+50% service)</label>
        </div>
        <button className="btn-primary" disabled={selectedAteliers.length < 1} onClick={generate}>Générer l&apos;offre</button>
        {generated && <p className="text-sm text-green-700 font-medium">Offre générée avec {selectedAteliers.length} atelier(s) consulté(s). Disponible dans l&apos;espace client.</p>}
      </div>

      <div className="card p-5">
        <h2 className="font-bold text-navy">Calcul automatique des frais</h2>
        <p className="text-sm text-slate-500 mt-1">Sur la base du premier atelier sélectionné. {demande?.reference}</p>
        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between border-b border-atifog pb-2"><dt className="text-slate-600">Prix pièce (atelier)</dt><dd className="font-semibold text-navy">{formatDH(calc.prixPieceHT)}</dd></div>
          <div className="flex justify-between border-b border-atifog pb-2"><dt className="text-slate-600">Base service (min. {calc.minimumApplique} DH / 10%)</dt><dd className="font-semibold text-navy">{formatDH(baseFee.fraisServiceHT)}</dd></div>
          {urgence && <div className="flex justify-between border-b border-atifog pb-2 text-red-700"><dt>Majoration urgence (+50% service)</dt><dd className="font-semibold">+{formatDH(calc.majorationUrgence)}</dd></div>}
          <div className="flex justify-between border-b border-atifog pb-2"><dt className="text-slate-600">Frais service ATITY</dt><dd className="font-bold text-navy">{formatDH(calc.fraisServiceHT)}</dd></div>
          <div className="flex justify-between text-base"><dt className="font-semibold text-navy">Total HT</dt><dd className="font-extrabold text-navy">{formatDH(calc.totalClientHT)}</dd></div>
        </dl>
        <div className="mt-6 rounded-xl bg-atifog-light border border-atifog p-4 text-xs text-slate-600 space-y-1">
          <p><strong>BC 1</strong> (pièce) : {formatDH(calc.prixPieceHT)} → 50% {formatDH(calc.prixPieceHT / 2)} / 50% {formatDH(calc.prixPieceHT / 2)}</p>
          <p><strong>BC 2</strong> (service ATITY) : {formatDH(calc.fraisServiceHT)} → 50% {formatDH(calc.fraisServiceHT / 2)} / 50% {formatDH(calc.fraisServiceHT / 2)}</p>
          <p className="text-slate-500 mt-2">Urgence à valider par écrit par le client avant lancement.</p>
          <p className="text-slate-500">Déjà {offres.filter((o) => o.demandeId === demandeId).length} offre(s) sur ce dossier.</p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="label">{label}</span>{children}</label>;
}
