import { useEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';

const REQUETE = '(prefers-reduced-motion: reduce)';

/** Vrai si la personne a demandé moins d'animations sur son appareil. */
export function useReducedMotion(): boolean {
  const [reduit, setReduit] = useState(() => window.matchMedia(REQUETE).matches);
  useEffect(() => {
    const m = window.matchMedia(REQUETE);
    const maj = () => setReduit(m.matches);
    m.addEventListener('change', maj);
    return () => m.removeEventListener('change', maj);
  }, []);
  return reduit;
}

/** Suit la visibilité d'un élément. Avec `once`, reste vrai après la première apparition. */
export function useInView<T extends Element>(threshold = 0.2, once = true): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setVisible(true);
        if (once) obs.disconnect();
      } else if (!once) setVisible(false);
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, once]);
  return [ref, visible];
}

/** Fait apparaître son contenu en douceur quand il arrive à l'écran. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, visible] = useInView<HTMLDivElement>(0.15);
  return (
    <div ref={ref} className={`reveal ${visible ? 'reveal-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
