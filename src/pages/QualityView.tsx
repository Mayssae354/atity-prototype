import type { ControleQualite, Demande } from '../types';
import { formatDate } from '../lib/pricing';
import { StatusBadge } from '../lib/ui';

export function QualityView({
  controles,
  demandes,
  onDecision,
}: {
  controles: ControleQualite[];
  demandes: Demande[];
  onDecision: (controleId: string, decision: 'Conforme' | 'Reprise immédiate') => void;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <p className="text-orange font-semibold text-sm uppercase tracking-wider">Qualité</p>
        <h1 className="text-3xl font-extrabold text-navy mt-1">Contrôle qualité avant livraison</h1>
        <p className="text-slate-600 mt-2">Chaque pièce est contrôlée avant livraison. La livraison n&apos;est débloquée que si le contrôle est conforme.</p>
      </div>

      <div className="space-y-6">
        {controles.map((c) => {
          const demande = demandes.find((d) => d.id === c.demandeId);
          const allOk = c.mesures.every((m) => m.conforme);
          return (
            <div key={c.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2 className="text-xl font-bold text-navy">{demande?.reference || c.demandeId}</h2>
                    {demande && <StatusBadge status={demande.status} />}
                    <span className={`badge ${c.decision === 'Conforme' ? 'bg-green-100 text-green-700' : c.decision === 'Reprise immédiate' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-800'}`}>
                      {c.decision}
                    </span>
                  </div>
                  <p className="text-slate-700 mt-1">{demande?.designation}</p>
                  <p className="text-sm text-slate-500 mt-1">Contrôle du {formatDate(c.date)} · Données d&apos;exemple</p>
                </div>
                <div className={`px-4 py-3 rounded-xl border ${allOk ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                  <p className={`text-sm font-semibold ${allOk ? 'text-green-800' : 'text-red-800'}`}>
                    {allOk ? 'Livraison débloquée (conforme)' : 'Livraison bloquée — reprise immédiate'}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">La livraison n&apos;est possible que si toutes les cotes sont conformes.</p>
                </div>
              </div>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-500 border-b border-atifog">
                      <th className="py-2 pr-4 font-medium">Cote</th>
                      <th className="py-2 pr-4 font-medium">Demandée</th>
                      <th className="py-2 pr-4 font-medium">Mesurée</th>
                      <th className="py-2 font-medium">Résultat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.mesures.map((m, i) => (
                      <tr key={i} className="border-b border-atifog/70">
                        <td className="py-3 pr-4 font-medium text-navy">{m.cote}</td>
                        <td className="py-3 pr-4 text-slate-700">{m.demandee}</td>
                        <td className="py-3 pr-4 text-slate-700">{m.mesuree}</td>
                        <td className="py-3">
                          {m.conforme ? (
                            <span className="inline-flex items-center gap-1.5 text-green-700 font-medium">
                              <span className="w-5 h-5 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs">✓</span> Conforme
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-red-700 font-medium">
                              <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-xs">✕</span> Non conforme
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-navy mb-2">Photos (emplacements exemple)</h3>
                  <div className="flex gap-3 flex-wrap">
                    {c.photos.map((p, i) => (
                      <div key={i} className="w-28 h-24 rounded-xl bg-atifog border border-atifog flex items-center justify-center text-[11px] text-slate-500 text-center p-2">
                        {p}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-navy mb-2">Commentaire</h3>
                  <p className="text-sm text-slate-700 bg-atifog-light rounded-xl p-3 border border-atifog">{c.commentaire}</p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 flex-wrap">
                <span className="text-sm text-slate-600">Décision :</span>
                <button onClick={() => onDecision(c.id, 'Conforme')} className={`px-4 py-2 rounded-lg text-sm font-semibold border ${c.decision === 'Conforme' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-green-700 border-green-300 hover:bg-green-50'}`}>Conforme</button>
                <button onClick={() => onDecision(c.id, 'Reprise immédiate')} className={`px-4 py-2 rounded-lg text-sm font-semibold border ${c.decision === 'Reprise immédiate' ? 'bg-red-600 text-white border-red-600' : 'bg-white text-red-700 border-red-300 hover:bg-red-50'}`}>Reprise immédiate</button>
                {c.decision === 'Reprise immédiate' && <span className="text-sm text-red-700">Reprise immédiate demandée chez l&apos;atelier. Livraison bloquée.</span>}
                {c.decision === 'Conforme' && <span className="text-sm text-green-700">Contrôle conforme : la livraison peut être déclenchée.</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
