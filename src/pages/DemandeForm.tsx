import { useState } from 'react';
import type { Demande, Entreprise } from '../types';

type FormData = {
  entreprise: string; nom: string; fonction: string; email: string; whatsapp: string; villeLivraison: string;
  designation: string; machine: string; marque: string; referenceMachine: string; typePiece: 'Pièce de rechange' | 'Nouvelle pièce';
  urgence: "Machine à l'arrêt" | 'Urgent' | 'Normal';
  hasPlan: boolean; hasPhoto: boolean; mesuresCles: string; matiere: string; procede: string; quantite: number;
  tolerances: string; traitementSurface: string; controleDemande: string; delaiSouhaite: string; consentement: boolean;
};

const initial: FormData = {
  entreprise: '', nom: '', fonction: '', email: '', whatsapp: '', villeLivraison: '',
  designation: '', machine: '', marque: '', referenceMachine: '', typePiece: 'Pièce de rechange',
  urgence: 'Normal', hasPlan: false, hasPhoto: false, mesuresCles: '', matiere: '', procede: '', quantite: 1,
  tolerances: '', traitementSurface: '', controleDemande: '', delaiSouhaite: '', consentement: false,
};

const EXEMPLE: FormData = {
  entreprise: 'PME Exemple', nom: 'Contact Exemple', fonction: 'Responsable maintenance', email: 'contact@pme.exemple.ma', whatsapp: '+212 6 00 00 00 00', villeLivraison: 'Fès',
  designation: 'Arbre de transmission Ø40 (Exemple)', machine: 'Convoyeur', marque: 'Exemple', referenceMachine: 'EX-01', typePiece: 'Pièce de rechange',
  urgence: 'Normal', hasPlan: true, hasPhoto: false, mesuresCles: 'Ø40 h7, longueur 320 mm', matiere: 'Acier C45', procede: 'Tournage CNC', quantite: 2,
  tolerances: '±0,02 mm', traitementSurface: 'Aucun', controleDemande: 'Cotes fonctionnelles', delaiSouhaite: '5 jours', consentement: false,
};

export function DemandeForm({ exemple = false, onSubmit, onVoirDossier, nextReference }: { exemple?: boolean; onSubmit: (d: Demande, e: Omit<Entreprise, 'id'>) => void; onVoirDossier: () => void; nextReference: string }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(exemple ? EXEMPLE : initial);
  const [submitted, setSubmitted] = useState<Demande | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  const set = <K extends keyof FormData>(k: K, v: FormData[K]) => setData((p) => ({ ...p, [k]: v }));

  const steps = ['Contact', 'Besoin pièce', 'Spécifications', 'Validation'];

  const validate = () => {
    const e: string[] = [];
    if (step === 0) {
      if (!data.entreprise) e.push('Entreprise');
      if (!data.nom) e.push('Nom et fonction');
      if (!data.email) e.push('E-mail');
      if (!data.whatsapp) e.push('WhatsApp');
      if (!data.villeLivraison) e.push('Ville de livraison');
    }
    if (step === 1) {
      if (!data.designation) e.push('Désignation de la pièce');
      if (!data.machine) e.push('Machine');
      if (!data.hasPlan && !data.hasPhoto) e.push('Photo obligatoire si pas de plan/STEP');
    }
    if (step === 2) {
      if (!data.matiere) e.push('Matière');
      if (!data.procede) e.push('Procédé');
      if (!data.quantite || data.quantite < 1) e.push('Quantité');
    }
    if (step === 3) {
      if (!data.consentement) e.push('Consentement');
    }
    setErrors(e);
    return e.length === 0;
  };

  const goNext = () => { if (validate()) setStep((s) => Math.min(3, s + 1)); };
  const goBack = () => setStep((s) => Math.max(0, s - 1));

  const submit = () => {
    if (!validate()) return;
    const demande: Demande = {
      id: `d-${Date.now()}`,
      reference: nextReference,
      entrepriseId: `e-${Date.now()}`,
      designation: data.designation || 'Pièce (Exemple)',
      contexte: { machine: data.machine, marque: data.marque, referenceMachine: data.referenceMachine, type: data.typePiece },
      urgence: data.urgence,
      matiere: data.matiere,
      procede: data.procede,
      quantite: data.quantite,
      tolerances: data.tolerances || 'À préciser',
      traitementSurface: data.traitementSurface || 'Aucun',
      controleDemande: data.controleDemande || 'Cotes fonctionnelles',
      delaiSouhaite: data.delaiSouhaite || 'À préciser',
      villeLivraison: data.villeLivraison,
      mesuresCles: data.mesuresCles || 'À préciser',
      hasPlan: data.hasPlan,
      hasPhoto: data.hasPhoto,
      status: 'reçue',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    onSubmit(demande, { nom: data.entreprise, ville: data.villeLivraison, contactNom: data.nom, fonction: data.fonction, email: data.email, whatsapp: data.whatsapp });
    setSubmitted(demande);
  };

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="card p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-3xl mx-auto coche">✓</div>
          <p className="text-orange-ink font-semibold text-sm mt-5">Demande reçue</p>
          <h1 className="text-3xl font-extrabold text-navy mt-2">Référence {submitted.reference}</h1>
          <p className="text-slate-600 mt-4 max-w-xl mx-auto">
            Votre demande a bien été enregistrée. L&apos;équipe ATITY revient vers vous avec une <strong>offre claire sous 48 h maximum</strong>.
            Cette référence sera citée sur tous les échanges.
          </p>
          <div className="mt-6 bg-atifog-light rounded-xl p-4 text-left max-w-md mx-auto text-sm">
            <div className="flex justify-between py-1"><span className="text-slate-500">Référence</span><span className="font-semibold text-navy">{submitted.reference}</span></div>
            <div className="flex justify-between py-1"><span className="text-slate-500">Pièce</span><span className="font-medium">{submitted.designation}</span></div>
            <div className="flex justify-between py-1"><span className="text-slate-500">Urgence</span><span className="font-medium">{submitted.urgence}</span></div>
            <div className="flex justify-between py-1"><span className="text-slate-500">Ville</span><span className="font-medium">{submitted.villeLivraison}</span></div>
          </div>
          <button type="button" onClick={onVoirDossier} className="btn-primary mt-6">Voir le suivi du dossier</button>
          <p className="text-xs text-slate-500 mt-6">Aperçu prototype — aucune demande réelle n&apos;est envoyée.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <p className="text-orange-ink font-semibold text-sm">Nouvelle demande</p>
        <h1 className="text-3xl font-extrabold text-navy mt-1">Envoyer votre plan</h1>
        <p className="text-slate-600 mt-2">Décrivez votre besoin. ATITY vous répond avec une offre claire sous 48 h maximum.</p>
      </div>

      <div className="mb-6 rounded-xl bg-white border border-atifog p-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-slate-700">{data === EXEMPLE ? "Un exemple est déjà rempli : cliquez sur Continuer jusqu'à l'envoi." : 'Pas de pièce sous la main ?'}</p>
        {data !== EXEMPLE && <button type="button" onClick={() => { setData(EXEMPLE); setErrors([]); }} className="btn-secondary !py-2">Remplir avec un exemple</button>}
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i === step ? 'bg-orange text-white' : i < step ? 'bg-green-500 text-white' : 'bg-atifog text-slate-500'}`}>{i < step ? '✓' : i + 1}</div>
            <span className={`text-sm ${i === step ? 'text-navy font-semibold' : 'text-slate-500'}`}>{s}</span>
            {i < steps.length - 1 && <div className="w-6 h-px bg-gray-300 mx-1 hidden sm:block" />}
          </div>
        ))}
      </div>

      <div className="card p-6">
        {errors.length > 0 && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
            Veuillez renseigner : {errors.join(', ')}.
          </div>
        )}

        {step === 0 && (
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Entreprise *"><input className="input" value={data.entreprise} onChange={(e) => set('entreprise', e.target.value)} placeholder="Nom de l'entreprise" /></Field>
            <Field label="Nom et fonction *"><input className="input" value={data.nom} onChange={(e) => set('nom', e.target.value)} placeholder="Prénom Nom — Fonction" /></Field>
            <Field label="Fonction"><input className="input" value={data.fonction} onChange={(e) => set('fonction', e.target.value)} placeholder="Responsable maintenance / production / achats" /></Field>
            <Field label="Ville de livraison *"><input className="input" value={data.villeLivraison} onChange={(e) => set('villeLivraison', e.target.value)} placeholder="Fès, Meknès..." /></Field>
            <Field label="E-mail *"><input className="input" type="email" value={data.email} onChange={(e) => set('email', e.target.value)} placeholder="nom@entreprise.ma" /></Field>
            <Field label="WhatsApp *"><input className="input" value={data.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} placeholder="+212 6..." /></Field>
          </div>
        )}

        {step === 1 && (
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2"><Field label="Désignation de la pièce *"><input className="input" value={data.designation} onChange={(e) => set('designation', e.target.value)} placeholder="Ex. Arbre de transmission Ø40" /></Field></div>
            <Field label="Machine *"><input className="input" value={data.machine} onChange={(e) => set('machine', e.target.value)} placeholder="Type de machine" /></Field>
            <Field label="Marque"><input className="input" value={data.marque} onChange={(e) => set('marque', e.target.value)} placeholder="Marque" /></Field>
            <Field label="Référence machine"><input className="input" value={data.referenceMachine} onChange={(e) => set('referenceMachine', e.target.value)} placeholder="Référence" /></Field>
            <Field label="Contexte">
              <select className="input" value={data.typePiece} onChange={(e) => set('typePiece', e.target.value as any)}>
                <option>Pièce de rechange</option>
                <option>Nouvelle pièce</option>
              </select>
            </Field>
            <Field label="Urgence">
              <select className="input" value={data.urgence} onChange={(e) => set('urgence', e.target.value as any)}>
                <option value="Normal">Normal</option>
                <option value="Urgent">Urgent</option>
                <option value="Machine à l'arrêt">Machine à l&apos;arrêt</option>
              </select>
            </Field>
            <Field label="Délai souhaité"><input className="input" value={data.delaiSouhaite} onChange={(e) => set('delaiSouhaite', e.target.value)} placeholder="Ex. 48 h, 5 jours" /></Field>
            <div className="md:col-span-2 rounded-xl bg-atifog-light p-4 border border-atifog">
              <p className="text-sm font-medium text-navy">Documents (prototype — aucun fichier n&apos;est envoyé)</p>
              <div className="mt-3 flex flex-wrap gap-5 text-sm">
                <label className="flex items-center gap-2"><input type="checkbox" checked={data.hasPlan} onChange={(e) => set('hasPlan', e.target.checked)} /> Plan PDF ou STEP (optionnel)</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={data.hasPhoto} onChange={(e) => set('hasPhoto', e.target.checked)} /> Photos {(!data.hasPlan) && <span className="text-red-600 font-medium">(obligatoire sans plan)</span>}</label>
              </div>
              <p className="text-xs text-slate-500 mt-2">Si vous n&apos;avez pas de plan/STEP, les photos sont obligatoires.</p>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Mesures clés"><input className="input" value={data.mesuresCles} onChange={(e) => set('mesuresCles', e.target.value)} placeholder="Ø, longueurs, perçages..." /></Field>
            <Field label="Matière *"><input className="input" value={data.matiere} onChange={(e) => set('matiere', e.target.value)} placeholder="Acier C45, Inox 304..." /></Field>
            <Field label="Procédé *"><input className="input" value={data.procede} onChange={(e) => set('procede', e.target.value)} placeholder="Tournage CNC, fraisage..." /></Field>
            <Field label="Quantité *"><input className="input" type="number" min={1} value={data.quantite} onChange={(e) => set('quantite', Number(e.target.value))} /></Field>
            <Field label="Tolérances"><input className="input" value={data.tolerances} onChange={(e) => set('tolerances', e.target.value)} placeholder="±0,02 mm" /></Field>
            <Field label="Traitement de surface"><input className="input" value={data.traitementSurface} onChange={(e) => set('traitementSurface', e.target.value)} placeholder="Anodisation, trempe, aucun..." /></Field>
            <Field label="Contrôle demandé"><input className="input" value={data.controleDemande} onChange={(e) => set('controleDemande', e.target.value)} placeholder="Cotes fonctionnelles, contrôle complet..." /></Field>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="bg-atifog-light rounded-xl p-5 border border-atifog">
              <h3 className="font-bold text-navy">Récapitulatif</h3>
              <div className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                <div><span className="text-slate-500">Entreprise :</span> <span className="font-medium">{data.entreprise || '—'}</span></div>
                <div><span className="text-slate-500">Contact :</span> <span className="font-medium">{data.nom || '—'}</span></div>
                <div><span className="text-slate-500">Pièce :</span> <span className="font-medium">{data.designation || '—'}</span></div>
                <div><span className="text-slate-500">Urgence :</span> <span className="font-medium">{data.urgence}</span></div>
                <div><span className="text-slate-500">Matière / procédé :</span> <span className="font-medium">{data.matiere || '—'} / {data.procede || '—'}</span></div>
                <div><span className="text-slate-500">Quantité :</span> <span className="font-medium">{data.quantite}</span></div>
              </div>
              <p className="mt-4 text-sm text-slate-600">Référence attribuée à l&apos;envoi : <span className="font-bold text-navy">{nextReference}</span> (citée sur tous les échanges).</p>
            </div>
            <label className="flex items-start gap-3 text-sm text-slate-700">
              <input type="checkbox" className="mt-1" checked={data.consentement} onChange={(e) => set('consentement', e.target.checked)} />
              <span>J&apos;accepte d&apos;être contacté par ATITY au sujet de cette demande (WhatsApp / téléphone / e-mail). Les informations transmises servent uniquement au traitement du dossier. *</span>
            </label>
            <p className="text-xs text-slate-500">Aperçu prototype : aucune donnée n&apos;est réellement envoyée.</p>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <button onClick={goBack} className="btn-ghost" disabled={step === 0}>Retour</button>
          {step < 3 ? (
            <button onClick={goNext} className="btn-primary">Continuer</button>
          ) : (
            <button onClick={submit} className="btn-primary">Envoyer la demande</button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="label">{label}</span>{children}</label>;
}
