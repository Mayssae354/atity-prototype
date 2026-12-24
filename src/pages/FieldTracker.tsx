import { useMemo } from 'react';
import type { Entretien } from '../types';
import { formatDate } from '../lib/pricing';

export function FieldTracker({ entretiens }: { entretiens: Entretien[] }) {
  const stats = useMemo(() => {
    const pmes = entretiens.filter((e) => e.type === 'PME');
    const qualifiantes = pmes.filter((e) => e.problemeRecent && e.pretExternaliser && e.accepteRemuneration);
    return { pmesCount: pmes.length, ouiCount: qualifiantes.length, percent: Math.round((qualifiantes.length / Math.max(1, pmes.length)) * 100) };
  }, [entretiens]);

  const go = stats.ouiCount >= 5 && stats.pmesCount >= 10;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <p className="text-orange font-semibold text-sm uppercase tracking-wider">Test terrain</p>
        <h1 className="text-3xl font-extrabold text-navy mt-1">Entretiens terrain</h1>
        <p className="text-slate-600 mt-2">Suivi des entretiens et critère Go / No-Go. Données d&apos;exemple.</p>
      </div>

      {/* Gauge */}
      <div className="card p-6 mb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-bold text-navy text-lg">Indicateur Go / No-Go</h2>
            <p className="text-slate-600 mt-1 text-sm">Au moins <strong>5 PME sur 10</strong> cochent les trois cases : problème récent, prêt à externaliser, accepte la rémunération.</p>
            <p className="text-xs text-slate-500 mt-1">Les experts et intermédiaires ne comptent pas dans ce calcul.</p>
          </div>
          <span className={`badge text-sm px-4 py-2 ${go ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-800'}`}>
            {go ? 'GO' : 'NO-GO (en cours de test)'}
          </span>
        </div>
        <div className="mt-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-semibold text-navy">{stats.ouiCount} PME sur {stats.pmesCount} cochent les trois cases</span>
            <span className="font-bold text-navy">Objectif : 5 / 10</span>
          </div>
          <div className="relative h-6 bg-atifog rounded-full overflow-hidden">
            <div className="h-full bg-orange rounded-full transition-all" style={{ width: `${Math.min(100, (stats.ouiCount / 10) * 100)}%` }} />
            <div className="absolute top-0 bottom-0 left-[50%] w-0.5 bg-navy" title="Seuil : 5 / 10" />
          </div>
          <div className="flex justify-between text-xs text-slate-500 mt-2"><span>0</span><span>Seuil 5/10</span><span>10 PME</span></div>
          <p className="text-sm text-slate-600 mt-3">{stats.ouiCount}/10 · {stats.percent}% de l&apos;objectif atteint. Les experts et intermédiaires sont exclus du décompte.</p>
        </div>
      </div>

      {/* Table */}
      <div className="card p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[1000px]">
            <thead>
              <tr className="text-left text-slate-500 border-b border-atifog">
                <th className="py-2 pr-3">Date</th><th className="py-2 pr-3">Entreprise</th><th className="py-2 pr-3">Type</th>
                <th className="py-2 pr-3">Problème récent</th><th className="py-2 pr-3">Exemple</th>
                <th className="py-2 pr-3">Prêt externaliser</th><th className="py-2 pr-3">Accepte rémunération</th>
                <th className="py-2 pr-3">Prix testé</th><th className="py-2">Verbatim</th>
              </tr>
            </thead>
            <tbody>
              {entretiens.map((e) => {
                const counted = e.type === 'PME' && e.problemeRecent && e.pretExternaliser && e.accepteRemuneration;
                return (
                  <tr key={e.id} className={`border-b border-atifog/70 ${counted ? 'bg-green-50/40' : ''}`}>
                    <td className="py-3 pr-3 text-slate-500 whitespace-nowrap">{formatDate(e.date)}</td>
                    <td className="py-3 pr-3 font-medium text-navy">{e.entreprise}</td>
                    <td className="py-3 pr-3"><span className={`badge ${e.type === 'PME' ? 'bg-blue-100 text-blue-700' : e.type === 'Atelier' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-600'}`}>{e.type}</span></td>
                    <td className="py-3 pr-3">{e.problemeRecent ? <span className="text-green-700 font-semibold">✓ Oui</span> : <span className="text-slate-400">✕ Non</span>}</td>
                    <td className="py-3 pr-3 text-slate-600 max-w-[160px]">{e.exempleProbleme || '—'}</td>
                    <td className="py-3 pr-3">{e.pretExternaliser ? <span className="text-green-700 font-semibold">✓ Oui</span> : <span className="text-slate-400">✕ Non</span>}</td>
                    <td className="py-3 pr-3">{e.accepteRemuneration ? <span className="text-green-700 font-semibold">✓ Oui</span> : <span className="text-slate-400">✕ Non</span>}</td>
                    <td className="py-3 pr-3 whitespace-nowrap">{e.prixTeste > 0 ? `${e.prixTeste} DH` : '—'}</td>
                    <td className="py-3 text-slate-600 italic max-w-[220px]">« {e.verbatim} »</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 mt-3">Lignes surlignées : PME qui cochent les trois cases et entrent dans le calcul Go / No-Go.</p>
      </div>
    </div>
  );
}
