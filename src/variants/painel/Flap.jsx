import { useEffect, useState } from 'react';

const CYCLE = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$.,:+-/';
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Split-flap readout: every tile cycles through characters before landing,
// left to right, like a station board. Reduced motion snaps straight to the text.
export default function Flap({ text = '', len, className = '' }) {
  const size = Math.max(len ?? 0, text.length);
  const target = text.toUpperCase().padEnd(size, ' ');
  const [shown, setShown] = useState(() => (reduced() ? target : ' '.repeat(size)));

  useEffect(() => {
    if (reduced()) { setShown(target); return undefined; }
    let tick = 0;
    const id = setInterval(() => {
      tick += 1;
      let done = true;
      const next = [...target].map((c, i) => {
        if (tick >= 3 + i * 2) return c;
        done = false;
        return CYCLE[(tick * 7 + i * 5) % CYCLE.length];
      }).join('');
      setShown(next);
      if (done) clearInterval(id);
    }, 48);
    return () => clearInterval(id);
  }, [target]);

  return (
    <span className={`rb-flap ${className}`}>
      <span className="rb-sr">{text}</span>
      <span className="rb-tiles" aria-hidden="true">
        {[...shown].map((ch, i) => (
          <span className="rb-tile" key={i}>
            <span className="rb-ch" key={ch}>{ch === ' ' ? ' ' : ch}</span>
          </span>
        ))}
      </span>
    </span>
  );
}
