import { STEPS, STATUS_TO_STEP } from '../lib/ui';

import { useInView } from '../lib/motion';

export function JourneyTimeline({ status, compact }: { status: string; compact?: boolean }) {
  const current = STATUS_TO_STEP[status] ?? 0;
  const lost = status === 'perdue';
  const [ref, visible] = useInView<HTMLDivElement>(0.25);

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
    <div ref={ref} className={`frise ${visible ? 'frise-in' : ''}`} role="list" aria-label="Parcours en 7 étapes">
      {/* Desktop horizontal */}
      <div className="hidden md:block relative">
        <div className="absolute top-4 left-[7%] right-[7%] h-0.5 bg-atifog" aria-hidden="true" />
        {!lost && current > 0 && (
          <div className="absolute top-4 left-[7%] h-0.5 bg-green-700 frise-ligne" style={{ width: `${(current / 6) * 86}%` }} aria-hidden="true" />
        )}
        <div className="grid grid-cols-7 relative">
          {STEPS.map((label, i) => {
            const done = !lost && i < current;
            const active = !lost && i === current;
            return (
              <div key={label} role="listitem" className="frise-etape flex flex-col items-center text-center px-1" style={{ transitionDelay: `${i * 130}ms` }}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 z-10
                  ${done ? 'bg-green-700 border-green-700 text-white' : active ? 'bg-orange border-orange text-navy frise-active' : 'bg-white border-gray-300 text-slate-600'}`}>
                  {done ? '✓' : i + 1}
                </div>
                                <span className={`text-sm leading-snug mt-3 ${active ? 'text-navy font-semibold' : done ? 'text-green-700' : 'text-slate-600'}`}>{label}</span>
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
            <li key={label} className="frise-etape flex items-start gap-3" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 shrink-0
                ${done ? 'bg-green-700 border-green-700 text-white' : active ? 'bg-orange border-orange text-navy frise-active' : 'bg-white border-gray-300 text-slate-600'}`}>
                {done ? '✓' : i + 1}
              </div>
              <div className="pt-1">
                                <span className={`text-base ${active ? 'text-navy font-semibold' : done ? 'text-green-700' : 'text-slate-600'}`}>{label}</span>
              </div>
            </li>
          );
        })}
      </ol>

      {lost && <p className="mt-3 text-sm text-red-600 font-medium">Dossier marqué comme perdu.</p>}
    </div>
  );
}
