import { STEPS, STATUS_TO_STEP } from '../lib/ui';

export function JourneyTimeline({ status, compact }: { status: string; compact?: boolean }) {
  const current = STATUS_TO_STEP[status] ?? 0;
  const lost = status === 'perdue';

  if (compact) {
    return (
      <div className="flex gap-1.5" role="list" aria-label="Étapes du dossier">
        {STEPS.map((label, i) => {
          const done = !lost && i < current;
          const active = !lost && i === current;
          return (
            <div
              key={label}
              role="listitem"
              title={`Étape ${i + 1} : ${label}`}
              className={`h-2 flex-1 rounded-full ${done ? 'bg-green-500' : active ? 'bg-orange' : 'bg-atifog'}`}
            />
          );
        })}
      </div>
    );
  }

  return (
    <div role="list" aria-label="Parcours en 7 étapes">
      {/* Desktop horizontal */}
      <div className="hidden md:block relative">
        <div className="absolute top-4 left-[7%] right-[7%] h-0.5 bg-atifog" aria-hidden="true" />
        {!lost && current > 0 && (
          <div className="absolute top-4 left-[7%] h-0.5 bg-green-500" style={{ width: `${(current / 6) * 86}%` }} aria-hidden="true" />
        )}
        <div className="grid grid-cols-7 relative">
          {STEPS.map((label, i) => {
            const done = !lost && i < current;
            const active = !lost && i === current;
            return (
              <div key={label} role="listitem" className="flex flex-col items-center text-center px-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 z-10
                  ${done ? 'bg-green-500 border-green-500 text-white' : active ? 'bg-orange border-orange text-white' : 'bg-white border-gray-300 text-gray-400'}`}>
                  {done ? '✓' : i + 1}
                </div>
                <span className="text-[10px] uppercase tracking-wide text-gray-400 mt-2">Étape {i + 1}</span>
                <span className={`text-xs leading-snug mt-0.5 ${active ? 'text-navy font-semibold' : done ? 'text-green-700' : 'text-gray-500'}`}>{label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile vertical */}
      <ol className="md:hidden space-y-3">
        {STEPS.map((label, i) => {
          const done = !lost && i < current;
          const active = !lost && i === current;
          return (
            <li key={label} className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 shrink-0
                ${done ? 'bg-green-500 border-green-500 text-white' : active ? 'bg-orange border-orange text-white' : 'bg-white border-gray-300 text-gray-400'}`}>
                {done ? '✓' : i + 1}
              </div>
              <div className="pt-1">
                <span className="text-[10px] uppercase tracking-wide text-gray-400 block">Étape {i + 1}</span>
                <span className={`text-sm ${active ? 'text-navy font-semibold' : done ? 'text-green-700' : 'text-gray-500'}`}>{label}</span>
              </div>
            </li>
          );
        })}
      </ol>

      {lost && <p className="mt-3 text-sm text-red-600 font-medium">Dossier marqué comme perdu.</p>}
    </div>
  );
}
