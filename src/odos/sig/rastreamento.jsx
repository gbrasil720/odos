// The vehicle live on the map: it drives out of the geofence, the alert drops in, the trail stays
// as route history, then the loop resets. Fictitious data.
import { useEffect, useRef, useState } from 'react';
import './rastreamento.css';

const ROUTE = 'M215 335 L215 250 C215 208 245 190 300 190 L560 190 C640 190 680 140 760 140 L945 140';
const FENCE = { x: 300, y: 250, r: 130 };
const DUR = 9000; // drive
const HOLD = 2800; // pause on the final state before resetting

const where = (p) => {
  if (p.x < 232 && p.y > 205) return ['R. Rui Barbosa', 32];
  if (p.y > 168) return ['Av. Brasil', 47];
  return ['R. das Flores', 62];
};

export default function Rastreamento() {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = useRef(null);
  const route = useRef(null);
  const trail = useRef(null);
  const car = useRef(null);
  const [live, setLive] = useState(reduce ? { street: 'R. das Flores', speed: 62, out: true } : { street: 'R. Rui Barbosa', speed: 32, out: false });

  useEffect(() => {
    const path = route.current;
    const L = path.getTotalLength();
    const place = (f) => {
      const len = f * L;
      const p = path.getPointAtLength(len);
      const q = path.getPointAtLength(Math.min(L, len + 1));
      const deg = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
      car.current.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${deg})`);
      trail.current.style.strokeDashoffset = String(L - len);
      return p;
    };
    trail.current.style.strokeDasharray = String(L);
    if (reduce) { place(1); return undefined; }

    let visible = true; let raf = 0; let last = performance.now(); let t = 0; let prev = '';
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(root.current);
    const frame = (now) => {
      const dt = now - last; last = now;
      if (visible && !document.hidden) t = (t + Math.min(dt, 100)) % (DUR + HOLD);
      const f = Math.min(1, t / DUR);
      const eased = f < 0.5 ? 2 * f * f : 1 - ((-2 * f + 2) ** 2) / 2;
      const p = place(eased);
      const [street, speed] = where(p);
      const out = Math.hypot(p.x - FENCE.x, p.y - FENCE.y) > FENCE.r;
      const key = `${street}|${out}`;
      if (key !== prev) { prev = key; setLive({ street, speed, out }); } // a few state updates per loop, not per frame
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [reduce]);

  return (
    <figure className="sg-rastreamento" ref={root} aria-label="Veículo XYZ9K87 ao vivo no mapa, saindo da cerca virtual. Dados fictícios.">
      <div className="sg-rastreamento-map od-win">
        <div className="od-win-bar"><b>Mapa ao vivo</b><span>frota de exemplo · dados fictícios</span></div>
        <div className="sg-rastreamento-stage">
          <svg viewBox="0 0 1000 420" aria-hidden="true">
            <rect width="1000" height="420" fill="#111114" />
            <g className="sg-rastreamento-streets">
              <path d="M215 -10 V430 M470 -10 V430 M700 -10 V430 M880 -10 V430 M-10 60 H1010 M-10 320 H1010 M-10 395 H1010 M760 140 H1010 M560 -10 L760 140" />
            </g>
            <path id="sg-rastreamento-av" d="M-10 190 H1010" className="sg-rastreamento-avenue" />
            <text className="sg-rastreamento-label" x="600" y="214">Av. Brasil</text>
            <text className="sg-rastreamento-label" x="228" y="372">R. Rui Barbosa</text>
            <text className="sg-rastreamento-label" x="790" y="128">R. das Flores</text>
            <circle cx={FENCE.x} cy={FENCE.y} r={FENCE.r} className={`sg-rastreamento-fence${live.out ? ' is-out' : ''}`} />
            <text className="sg-rastreamento-fence-label" x={FENCE.x} y={FENCE.y - FENCE.r - 10}>Cerca virtual · Base</text>
            <path ref={route} d={ROUTE} fill="none" stroke="none" />
            <path ref={trail} d={ROUTE} className="sg-rastreamento-trail" />
            <g ref={car}>
              <path d="M0 0 L42 -18 A46 46 0 0 1 42 18 Z" className="sg-rastreamento-cone" />
              <circle r="11" className="sg-rastreamento-car" />
              <circle r="4" fill="#0B0B0C" />
            </g>
          </svg>
          <div className="sg-rastreamento-card">
            <small>XYZ9K87 · em movimento</small>
            <b className="od-num">{live.speed} km/h</b>
            <span>{live.street} · posição atualizada agora</span>
          </div>
          <div className={`sg-rastreamento-toast${live.out ? ' is-on' : ''}`} aria-hidden="true"><i />XYZ9K87 saiu da cerca virtual · 14:12</div>
          <span className="sg-rastreamento-legend" aria-hidden="true"><i />Histórico de trajetos</span>
        </div>
      </div>
      <div className="sg-rastreamento-alerts od-panel">
        <div className="od-panel-h">Alertas de hoje <span>3 veículos</span></div>
        <ul className="od-list">
          <li className={`sg-rastreamento-new${live.out ? ' is-on' : ''}`} aria-hidden={!live.out}><span>XYZ9K87 saiu da cerca virtual</span><b className="is-bad">14:12</b></li>
          <li><span>DEF4G56 acima de 110 km/h</span><b className="is-warn">11:37</b></li>
          <li><span>ABC1D23 em movimento</span><b className="is-ok">agora</b></li>
        </ul>
        <p className="sg-rastreamento-foot">Cerca virtual, velocidade e uso do celular dirigindo avisam no celular na hora.</p>
      </div>
    </figure>
  );
}
