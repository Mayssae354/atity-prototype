import { useEffect, useState } from 'react';
import { useInView, useReducedMotion } from '../lib/motion';

const SCENES = [
  { court: 'Plan', titre: 'La PME envoie son plan', texte: 'Un plan, une photo ou des mesures suffisent pour ouvrir le dossier.' },
  { court: 'Offre', titre: 'ATITY compare les ateliers', texte: 'Prix et délais côte à côte, et une offre claire sous 48 h maximum.' },
  { court: 'Usinage', titre: "L'atelier fabrique", texte: "Le client sait où en est sa pièce à chaque étape, sans relancer l'atelier." },
  { court: 'Contrôle', titre: 'La pièce est mesurée', texte: 'Les cotes demandées sont vérifiées avant le départ. Sinon, reprise.' },
];

const DUREE = 5200;

// Arbre Ø40 x 320 mm, dessiné à peu près à l'échelle.
const PROFIL = 'M50 82 L56 76 H130 V67 H430 V76 H504 L510 82 V110 L504 116 H430 V125 H130 V116 H56 L50 110 Z';

export function PartDemo() {
  const reduit = useReducedMotion();
  const [ref, visible] = useInView<HTMLDivElement>(0.35, false);
  const [scene, setScene] = useState(0);
  const [lecture, setLecture] = useState(true);
  const joue = lecture && visible && !reduit;

  useEffect(() => {
    if (!joue) return;
    const t = window.setTimeout(() => setScene((s) => (s + 1) % SCENES.length), DUREE);
    return () => window.clearTimeout(t);
  }, [joue, scene]);

  const actuelle = SCENES[scene];

  return (
    <div ref={ref} className="demo" data-scene={scene} data-joue={joue}>
      <div className="flex items-center justify-between gap-3 px-5 pt-4 text-sm text-white/75">
        <span>Dossier ATITY-0001 (exemple)</span>
        {!reduit && (
          <button type="button" onClick={() => setLecture((l) => !l)} className="demo-pause" aria-label={lecture ? "Mettre l'animation en pause" : "Relancer l'animation"}>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
              {lecture ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4 2.5 13 8l-9 5.5z" />}
            </svg>
          </button>
        )}
      </div>

      <div className="demo-scene">
        <svg viewBox="0 0 560 200" role="img" aria-label={`${actuelle.titre} : arbre de transmission, diamètre 40, longueur 320 millimètres`}>
          <defs>
            <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6d7a90" />
              <stop offset=".3" stopColor="#f4f7fb" />
              <stop offset=".55" stopColor="#b4bfce" />
              <stop offset="1" stopColor="#4c586d" />
            </linearGradient>
            <linearGradient id="brut" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3d4657" />
              <stop offset=".35" stopColor="#8b95a6" />
              <stop offset="1" stopColor="#2c3443" />
            </linearGradient>
            <clipPath id="profil"><path d={PROFIL} /></clipPath>
          </defs>

          {/* Pièce finie */}
          <g className="d-metal">
            <path d={PROFIL} fill="url(#metal)" />
            <path d="M130 67V125M430 67V125" stroke="#4c586d" strokeWidth="1.5" />
            <g clipPath="url(#profil)"><rect className="d-reflet" x="40" y="60" width="480" height="7" fill="#fff" opacity=".55" /></g>
            <rect x="235" y="90" width="90" height="12" rx="6" fill="#3d4657" />
          </g>

          {/* Barre brute, enlevée par l'outil */}
          <g className="d-brut">
            <rect x="46" y="60" width="468" height="72" rx="2" fill="url(#brut)" />
            <rect className="d-reflet" x="46" y="60" width="468" height="6" fill="#fff" opacity=".22" />
          </g>

          {/* Plan */}
          <g className="d-plan" fill="none">
            <path className="d-trait" pathLength={1} d={PROFIL} stroke="#fff" strokeWidth="2.5" />
            <path className="d-trait d-trait2" pathLength={1} d="M130 67V125M430 67V125M241 90H319A6 6 0 0 1 319 102H241A6 6 0 0 1 241 90Z" stroke="#fff" strokeWidth="1.8" />
            <path className="d-axe" d="M28 96H532" stroke="#F7941D" strokeWidth="1.5" strokeDasharray="16 5 3 5" />
          </g>
          <g className="d-cotes" fill="none" stroke="#F7941D" strokeWidth="1.6">
            <path d="M50 122V166M510 122V166M50 158H510M59 153l-9 5 9 5M501 153l9 5-9 5" />
            <path d="M370 67V28M364 57l6 10 6-10M364 135l6-10 6 10M370 125v22M370 28H384" />
          </g>
          <g className="d-cotes demo-texte" fill="#fff">
            <text x="280" y="186" textAnchor="middle">320 mm</text>
            <text x="391" y="35">Ø40 h7</text>
          </g>

          {/* Outil et copeaux */}
          <g className="d-outil">
            <path d="M0 132 L-9 146 V196 H17 V146 Z" fill="#E6EAF0" />
            <path d="M0 132 L-9 146 H17 Z" fill="#F7941D" />
            {[0, 1, 2, 3, 4].map((i) => <circle key={i} className="d-copeau" cx="0" cy="130" r={2.6 - i * 0.25} fill="#F7941D" style={{ animationDelay: `${i * 0.13}s`, ['--dx' as string]: `${26 + i * 11}px`, ['--dy' as string]: `${-34 + i * 15}px` }} />)}
          </g>

          {/* Pied à coulisse */}
          <g className="d-mesure" fill="#E6EAF0">
            <path className="d-bec-haut" d="M176 14H214V46L204 66H186V46H176Z" />
            <path className="d-bec-bas" d="M176 178H214V146L204 126H186V146H176Z" />
          </g>
        </svg>

        <ul className="d-offres" aria-hidden={scene !== 1}>
          {[
            { nom: 'Atelier A', prix: '1 500 DH', delai: '2 jours', retenu: true },
            { nom: 'Atelier B', prix: '1 800 DH', delai: '3 jours', retenu: false },
          ].map((o) => (
            <li key={o.nom} className={o.retenu ? 'retenu' : ''}>
              <span className="font-semibold">{o.nom}</span>
              <span>{o.prix}</span>
              <span>{o.delai}</span>
              <span className="d-choix">{o.retenu ? 'Retenu' : ''}</span>
            </li>
          ))}
        </ul>

        <ul className="d-verifs" aria-hidden={scene !== 3}>
          {['Ø 39,99 mm', 'Longueur 320,0 mm', 'Rainure conforme'].map((m) => (
            <li key={m}>
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="#5ee0a0" strokeWidth="2.4" aria-hidden="true"><path pathLength={1} d="M3 8.5 6.5 12 13 4.5" /></svg>
              {m}
            </li>
          ))}
        </ul>
      </div>

      <div className="px-5 pb-5">
        <div className="min-h-[6.5rem] sm:min-h-[5.25rem]" key={scene}>
          <p className="demo-legende text-xl font-semibold text-white">{actuelle.titre}</p>
          <p className="demo-legende mt-1 text-white/80 leading-relaxed" style={{ animationDelay: '.08s' }}>{actuelle.texte}</p>
        </div>
        <div className="grid grid-cols-4 gap-2" role="group" aria-label="Étapes de la démonstration">
          {SCENES.map((s, i) => (
            <button key={s.court} type="button" aria-pressed={i === scene} onClick={() => { setScene(i); setLecture(false); }} className="demo-etape">
              <span className="demo-jauge"><i className={i < scene ? 'plein' : i === scene ? 'cours' : ''} style={{ animationDuration: `${DUREE}ms` }} /></span>
              {s.court}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
