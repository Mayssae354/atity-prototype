import { useState } from 'react';
import { AtelierBadgePill } from '../lib/ui';
import type { Atelier, Machine } from '../types';

export function WorkshopRegistration({ onRegister }: { onRegister: (a: Atelier) => void }) {
  const [form, setForm] = useState({
    nom: '', ville: '', zone: '', contactNom: '', email: '', whatsapp: '',
    matieres: '', tolerances: '', traitements: '', certifications: '', moyensControle: '',
    capaciteHSemaine: '', tauxHoraire: '', delaisHabituels: '', photos: false, contract: false,
  });
  const [machines, setMachines] = useState<Machine[]>([{ id: 'm-new', type: '', axes: '', marque: '', course: '', nombre: 1 }]);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const set = (k: keyof typeof form, v: string | boolean) => setForm((p) => ({ ...p, [k]: v }));
  const setMachine = (i: number, k: keyof Machine, v: string | number) =>
    setMachines((p) => p.map((m, idx) => idx === i ? { ...m, [k]: v } : m));

  const submit = () => {
    const e: string[] = [];
    if (!form.nom) e.push('société');
    if (!form.ville) e.push('ville');
    if (!form.contactNom) e.push('contact');
    if (!machines.some((m) => m.type)) e.push('au moins une machine');
    if (!form.contract) e.push("acceptation de l'apporteur d'affaires");
    setErrors(e);
    if (e.length) return;

    const atelier: Atelier = {
      id: `a-${Date.now()}`, nom: form.nom, ville: form.ville, zone: form.zone,
      contactNom: form.contactNom, email: form.email, whatsapp: form.whatsapp,
      machines: machines.filter((m) => m.type),
      matieres: form.matieres.split(',').map((s) => s.trim()).filter(Boolean),
      tolerances: form.tolerances || 'À préciser',
      traitements: form.traitements.split(',').map((s) => s.trim()).filter(Boolean),
      certifications: form.certifications.split(',').map((s) => s.trim()).filter(Boolean),
      moyensControle: form.moyensControle.split(',').map((s) => s.trim()).filter(Boolean),
      capaciteHSemaine: Number(form.capaciteHSemaine) || 0,
      tauxHoraire: Number(form.tauxHoraire) || 0,
      delaisHabituels: form.delaisHabituels || 'À préciser',
      badge: 'à contacter',
    };
    onRegister(atelier);
    setDone(true);
  };

  if (done) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="card p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-3xl mx-auto">✓</div>
          <h1 className="text-2xl font-extrabold text-navy mt-5">Fiche atelier enregistrée</h1>
          <p className="text-slate-600 mt-3">Statut : <AtelierBadgePill badge="à contacter" /></p>
          <p className="text-slate-600 mt-3 text-sm">L&apos;équipe ATITY contactera l&apos;atelier, puis passera aux étapes « visité » et « audité » avant d&apos;être qualifié. Aperçu prototype.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-orange font-semibold text-sm uppercase tracking-wider">Espace atelier</p>
          <h1 className="text-3xl font-extrabold text-navy mt-1">Inscription atelier</h1>
          <p className="text-slate-600 mt-2">Renseignez vos capacités d&apos;usinage. Votre taux horaire reste confidentiel.</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-1">Statut d&apos;audit</p>
          <AtelierBadgePill badge="à contacter" />
        </div>
      </div>

      {errors.length > 0 && <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">Champs requis : {errors.join(', ')}.</div>}

      <div className="space-y-5">
        <section className="card p-6">
          <h2 className="font-bold text-navy mb-4">Société et contact</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Société *"><input className="input" value={form.nom} onChange={(e) => set('nom', e.target.value)} placeholder="Nom de l'atelier" /></Field>
            <Field label="Ville *"><input className="input" value={form.ville} onChange={(e) => set('ville', e.target.value)} placeholder="Fès / Meknès" /></Field>
            <Field label="Zone industrielle"><input className="input" value={form.zone} onChange={(e) => set('zone', e.target.value)} placeholder="Nom de la zone" /></Field>
            <Field label="Contact *"><input className="input" value={form.contactNom} onChange={(e) => set('contactNom', e.target.value)} placeholder="Nom du responsable" /></Field>
            <Field label="E-mail"><input className="input" value={form.email} onChange={(e) => set('email', e.target.value)} /></Field>
            <Field label="WhatsApp / téléphone"><input className="input" value={form.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} /></Field>
          </div>
        </section>

        <section className="card p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="font-bold text-navy">Machines</h2>
            <button className="btn-ghost text-sm" onClick={() => setMachines((p) => [...p, { id: `m-${Date.now()}`, type: '', axes: '', marque: '', course: '', nombre: 1 }])}>+ Ajouter une machine</button>
          </div>
          <div className="space-y-4">
            {machines.map((m, i) => (
              <div key={m.id} className="rounded-xl bg-atifog-light border border-atifog p-4">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-sm font-semibold text-navy">Machine {i + 1}</p>
                  {machines.length > 1 && <button className="text-xs text-red-600" onClick={() => setMachines((p) => p.filter((_, idx) => idx !== i))}>Supprimer</button>}
                </div>
                <div className="grid sm:grid-cols-5 gap-3">
                  <Field label="Type *"><input className="input" value={m.type} onChange={(e) => setMachine(i, 'type', e.target.value)} placeholder="Tour / Fraiseuse" /></Field>
                  <Field label="Axes"><input className="input" value={m.axes} onChange={(e) => setMachine(i, 'axes', e.target.value)} placeholder="2 axes" /></Field>
                  <Field label="Marque"><input className="input" value={m.marque} onChange={(e) => setMachine(i, 'marque', e.target.value)} /></Field>
                  <Field label="Course"><input className="input" value={m.course} onChange={(e) => setMachine(i, 'course', e.target.value)} placeholder="X300 Z500" /></Field>
                  <Field label="Nombre"><input className="input" type="number" min={1} value={m.nombre} onChange={(e) => setMachine(i, 'nombre', Number(e.target.value))} /></Field>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-6">
          <h2 className="font-bold text-navy mb-4">Capacités et contrôle</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Matières (séparées par virgule)"><input className="input" value={form.matieres} onChange={(e) => set('matieres', e.target.value)} placeholder="Acier, Inox, Aluminium" /></Field>
            <Field label="Tolérances atteignables"><input className="input" value={form.tolerances} onChange={(e) => set('tolerances', e.target.value)} placeholder="±0,01 mm" /></Field>
            <Field label="Traitements"><input className="input" value={form.traitements} onChange={(e) => set('traitements', e.target.value)} placeholder="Trempe, anodisation" /></Field>
            <Field label="Certifications"><input className="input" value={form.certifications} onChange={(e) => set('certifications', e.target.value)} placeholder="ISO 9001" /></Field>
            <Field label="Moyens de contrôle"><input className="input" value={form.moyensControle} onChange={(e) => set('moyensControle', e.target.value)} placeholder="Pied à coulisse, micromètre" /></Field>
            <Field label="Capacité (h/semaine)"><input className="input" type="number" value={form.capaciteHSemaine} onChange={(e) => set('capaciteHSemaine', e.target.value)} /></Field>
            <Field label="Taux horaire (confidential)"><input className="input" type="number" value={form.tauxHoraire} onChange={(e) => set('tauxHoraire', e.target.value)} placeholder="DH / heure" /></Field>
            <Field label="Délais habituels"><input className="input" value={form.delaisHabituels} onChange={(e) => set('delaisHabituels', e.target.value)} placeholder="3-7 jours" /></Field>
            <div className="md:col-span-2">
              <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" checked={form.photos} onChange={(e) => set('photos', e.target.checked)} /> Photos des machines et de l&apos;atelier (emplacement exemple)</label>
            </div>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="font-bold text-navy mb-3">Apporteur d&apos;affaires — clause de non-contournement</h2>
          <div className="bg-atifog-light border border-atifog rounded-xl p-4 text-sm text-slate-700 space-y-2">
            <p>ATITY présente des demandes et pilote le suivi qualité. L&apos;atelier reste libre d&apos;accepter ou non chaque demande. En cas d&apos;acceptation, l&apos;atelier s&apos;engage à ne pas contourner ATITY auprès du demandeur pour les affaires présentées sous référence ATITY.</p>
            <p className="text-xs text-slate-500">Texte d&apos;exemple pour le prototype — sans valeur contractuelle.</p>
          </div>
          <label className="flex items-start gap-3 mt-4 text-sm text-slate-700">
            <input type="checkbox" className="mt-1" checked={form.contract} onChange={(e) => set('contract', e.target.checked)} />
            <span>J&apos;accepte les conditions d&apos;apporteur d&apos;affaires, notamment la clause de non-contournement. *</span>
          </label>
        </section>

        <div className="flex justify-end">
          <button className="btn-primary" onClick={submit}>Enregistrer la fiche atelier</button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="label">{label}</span>{children}</label>;
}
