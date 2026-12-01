// Small ports of Magic UI components (magicui.design), rewritten without Tailwind/motion
// so they live in plain React + CSS: AnimatedBeam, WordRotate, BlurFade.
import { useLayoutEffect, useState } from 'react';

/**
 * AnimatedBeam: measures `from` and `to` elements inside `container` and draws a
 * curved path between them. `fire` (a changing number) restarts one light pulse along it.
 * Unlike Magic UI's quadratic curve, this uses a horizontal-tangent cubic so beams
 * leave rows flat and arrive at the hub flat.
 */
export function useBeamPaths(container, links) {
  const [state, setState] = useState({ w: 0, h: 0, paths: [] });
  useLayoutEffect(() => {
    const measure = () => {
      const c = container.current;
      if (!c) return;
      const C = c.getBoundingClientRect();
      const paths = links().map(({ id, from, to, side, slot }) => {
        if (!from || !to) return null;
        const F = from.getBoundingClientRect();
        const T = to.getBoundingClientRect();
        const left = side === 'l';
        const x0 = (left ? F.right : F.left) - C.left;
        const y0 = F.top + F.height / 2 - C.top;
        const x1 = (left ? T.left : T.right) - C.left;
        const y1 = T.top - C.top + T.height * slot;
        const mx = (x0 + x1) / 2;
        return { id, side, d: `M${x0} ${y0} C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`, a: [x0, y0], b: [x1, y1] };
      }).filter(Boolean);
      setState({ w: C.width, h: C.height, paths });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (container.current) ro.observe(container.current);
    document.fonts?.ready.then(measure);
    // entrance animations move the rows; measure again once they settle
    const t = setTimeout(measure, 1400);
    return () => { ro.disconnect(); clearTimeout(t); };
  }, []);
  return state;
}

export function AnimatedBeams({ beams, firing, fireKey, hovered }) {
  return (
    <svg className="mg-beams" width={beams.w} height={beams.h} aria-hidden="true">
      {beams.paths.map((p, i) => (
        <g key={p.id} className={`mg-beam${hovered === p.id ? ' is-hover' : ''}`} style={{ '--i': i }}>
          <path className="mg-beam-base" d={p.d} pathLength="1" />
          <circle className="mg-beam-node" cx={p.a[0]} cy={p.a[1]} r="3" />
          <circle className="mg-beam-node" cx={p.b[0]} cy={p.b[1]} r="2.5" />
        </g>
      ))}
      {beams.paths.filter((p) => p.id === firing).map((p) => (
        <g key={`${p.id}-${fireKey}`} className="mg-pulse">
          <path className="mg-pulse-glow" d={p.d} pathLength="1" />
          <path className="mg-pulse-core" d={p.d} pathLength="1" />
        </g>
      ))}
    </svg>
  );
}

/** WordRotate: the current word blurs/slides in; the previous one leaves upward. */
export function WordRotate({ words, index, className = '' }) {
  return (
    <span className={`mg-rotate ${className}`} aria-hidden="true">
      {/* invisible sizer keeps the line from jumping between word widths */}
      <span className="mg-rotate-sizer">{words[index]}</span>
      <span key={index} className="mg-rotate-word">{words[index]}</span>
    </span>
  );
}

/** BlurFade: content fades in from a small blur and offset, staggered by `delay` (ms). */
export function BlurFade({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  return (
    <Tag className={`mg-blurfade ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}
