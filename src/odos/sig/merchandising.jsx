// Argos reads the gondola: a scan sweeps a coffee shelf, detection boxes count fronts and read
// price tags, and the findings panel counts up to the diagnosis. Fictitious data.
import { useEffect, useRef, useState } from 'react';
import './merchandising.css';

const FW = 44; const GAP = 12; const X0 = 34;
const SHELVES = [36, 166, 296]; // top y of each shelf's products (height 92, board below)
const PH = 92;
// [brand, fronts, price tag | null, flagged]
const ROWS = [
  [['mm', 4, 'R$ 24,90'], ['ca', 6, 'R$ 17,49'], ['mm', 2, null]],
  [['ca', 6, 'R$ 27,90'], ['mm', 6, 'R$ 21,90', true], ['ot', 1, null]],
  [['mm', 4, 'R$ 18,90'], ['ca', 6, null], ['ot', 2, 'R$ 26,50']],
];
const GROUPS = ROWS.flatMap((row, r) => {
  let x = X0;
  return row.map(([brand, n, tag, flag]) => {
    const g = { brand, n, tag, flag, r, x, w: n * FW };
    x += n * FW + GAP;
    return g;
  });
}).sort((a, b) => a.x - b.x || a.r - b.r); // reveal in the order the sweep passes them

const TOTAL = GROUPS.length + 12; // reveal steps, then a hold with the diagnosis
const TICK = 520;

function useTicker(total, ms) {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [s, setS] = useState(reduce ? total - 1 : 0);
  const ref = useRef(null);
  useEffect(() => {
    if (reduce) return undefined;
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (ref.current) io.observe(ref.current);
    const t = setInterval(() => { if (visible && !document.hidden) setS((x) => (x + 1) % total); }, ms);
    return () => { clearInterval(t); io.disconnect(); };
  }, [reduce, total, ms]);
  return [s, ref];
}

const pct = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export default function Merchandising() {
  const [s, ref] = useTicker(TOTAL, TICK);
  const shown = Math.min(s, GROUPS.length);
  const seen = GROUPS.slice(0, shown);
  const done = shown === GROUPS.length;
  const sum = (b) => seen.filter((g) => !b || g.brand === b).reduce((t, g) => t + g.n, 0);
  const total = sum();
  const share = (b) => (total ? (sum(b) / total) * 100 : 0);
  const tags = seen.filter((g) => g.tag).length;
  const scanX = done ? 760 : (GROUPS[shown]?.x ?? 760);

  return (
    <figure className="sg-merchandising" ref={ref} aria-label="Argos lendo uma gôndola de café: frentes, participação e etiquetas de preço. Dados fictícios.">
      <div className="sg-merchandising-shelf od-win">
        <div className="od-win-bar"><b>Módulo Argos · gôndola de café</b><span>foto 1 de 3 · dados fictícios</span></div>
        <svg viewBox="0 0 760 420" aria-hidden="true" className="sg-merchandising-svg">
          <rect x="18" y="14" width="724" height="400" rx="6" fill="#101012" />
          {SHELVES.map((y) => <rect key={y} x="18" y={y + PH} width="724" height="9" fill="#2A2A30" />)}
          {GROUPS.map((g, i) => {
            const y = SHELVES[g.r];
            const on = i < shown;
            return (
              <g key={i}>
                {Array.from({ length: g.n }, (_, k) => (
                  <g key={k} className={`sg-merchandising-pack is-${g.brand}`}>
                    <path d={`M${g.x + k * FW + 4} ${y + PH} V${y + 14} q0 -8 6 -10 h${FW - 20} q6 2 6 10 V${y + PH} Z`} />
                    <rect x={g.x + k * FW + 9} y={y + 38} width={FW - 18} height="16" rx="2" className="sg-merchandising-band" />
                  </g>
                ))}
                {g.tag && (
                  <g className={`sg-merchandising-tag${on ? ' is-read' : ''}${on && g.flag ? ' is-flag' : ''}`}>
                    <rect x={g.x + 4} y={y + PH + 11} width="74" height="20" rx="3" />
                    <text x={g.x + 41} y={y + PH + 25}>{g.tag}</text>
                  </g>
                )}
                <g className={`sg-merchandising-box${on ? ' is-on' : ''}${g.brand === 'mm' ? ' is-mm' : ''}`}>
                  <rect x={g.x} y={y - 6} width={g.w - 2} height={PH + 4} rx="4" />
                  <rect x={g.x + 4} y={y - 1} width={g.n > 9 ? 44 : 36} height="17" rx="3" className="sg-merchandising-chip" />
                  <text x={g.x + 9} y={y + 11}>{g.n} fr</text>
                </g>
              </g>
            );
          })}
          {GROUPS.filter((g, i) => g.flag && i < shown).map((g) => (
            <g key="flag" className="sg-merchandising-flag">
              <rect x={g.x + 82} y={SHELVES[g.r] + PH + 11} width="96" height="20" rx="3" />
              <text x={g.x + 130} y={SHELVES[g.r] + PH + 25}>fora da faixa</text>
            </g>
          ))}
          {!done && <line x1="0" x2="0" y1="20" y2="408" className="sg-merchandising-scan" style={{ transform: `translateX(${scanX}px)` }} />}
        </svg>
        <ul className="sg-merchandising-crew" aria-label="Torre de controle: promotores em rota (dados fictícios)">
          <li><i className="is-ok" />Rafael · rota Centro · <b>4 de 7</b> · em loja</li>
          <li><i />Bianca · rota Norte · <b>5 de 6</b></li>
          <li><i className="is-warn" />João · rota Sul · <b>alerta 400 m</b></li>
        </ul>
      </div>

      <div className="sg-merchandising-found od-panel" aria-live="off">
        <div className="od-panel-h">O que a IA encontrou <span>{done ? 'leitura concluída' : 'lendo a foto…'}</span></div>
        <div className="sg-merchandising-big"><b className="od-num">{total}</b><span>frentes na gôndola</span></div>
        <div className="sg-merchandising-share" aria-hidden="true">
          <i className="is-mm" style={{ width: `${share('mm')}%` }} />
          <i className="is-ca" style={{ width: `${share('ca')}%` }} />
          <i className="is-ot" style={{ width: `${share('ot')}%` }} />
        </div>
        <ul className="od-list">
          <li><span><i className="sg-merchandising-dot is-mm" />Marca Modelo</span><b>{pct(share('mm'))}%</b></li>
          <li><span><i className="sg-merchandising-dot is-ca" />Concorrente A</span><b>{pct(share('ca'))}%</b></li>
          <li><span><i className="sg-merchandising-dot is-ot" />Outras marcas</span><b>{pct(share('ot'))}%</b></li>
          <li><span>Etiquetas lidas</span><b>{tags}</b></li>
          <li><span>Rupturas</span><b className="is-ok">0</b></li>
        </ul>
        <p className={`sg-merchandising-diag${done ? ' is-on' : ''}`}>
          <b>Diagnóstico Argos</b>Prioridade: recuperar 2 frentes do Tradicional na prateleira do meio.
        </p>
      </div>
    </figure>
  );
}
