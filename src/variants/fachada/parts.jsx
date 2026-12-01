import { DEMOS } from '../../shared/content.js';

// One stroke family for every icon on the page.
const P = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  out: <path d="M7 17 17 7M8 7h9v9" />,
  chat: <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.6L4 20z" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  chevron: <path d="M6 9l6 6 6-6" />,
  artha: <path d="M4 19h16M6 15l4-4 3 3 5-6M15 8h3v3" />,
  squadra: <><circle cx="12" cy="9" r="3.2" /><path d="M6 19.5a6 6 0 0 1 12 0" /></>,
  merks: <path d="M4 9l1.5-4h13L20 9M5 9v10h14V9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M10 19v-5h4v5" />,
  odos: <><path d="M3 6.5h11v9.5H3zM14 10h4l3 3v3h-7" /><circle cx="7.5" cy="17.5" r="1.6" /><circle cx="17.5" cy="17.5" r="1.6" /></>,
  pin: <><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z" /><circle cx="12" cy="10" r="2.2" /></>,
  promotor: <path d="M8.5 3.5h7v3h-7zM6.5 5H5v16h14V5h-1.5M9 13.5l2 2 4-4" />,
  play: <><circle cx="12" cy="12" r="8.5" /><path d="M10.5 9l4.5 3-4.5 3z" /></>,
  message: <path d="M4 5h16v11H9.5L4 20zM8 10.5h8" />,
  import: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
  done: <><circle cx="12" cy="12" r="8.5" /><path d="M8.5 12.3l2.4 2.4 4.6-4.9" /></>,
  sliders: <><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></>,
  plug: <path d="M9 3v5M15 3v5M7 8h10v3.5a5 5 0 0 1-10 0zM12 16.5V21" />,
  code: <path d="M9 8l-4 4 4 4M15 8l4 4-4 4M13 5.5l-2 13" />,
  camera: <><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.4" /></>,
  spark: <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
  bank: <path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18" />,
  sheet: <path d="M5 4h14v16H5zM5 9h14M5 14h14M10 4v16" />,
  screen: <path d="M4 5h16v11H4zM9 20h6M12 16v4" />,
  sun: <><circle cx="12" cy="12" r="3.5" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></>,
};

export function Icon({ name, size = 20, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[name]}</svg>
  );
}

const Meter = ({ ratio, color }) => (
  <span className="fa-meter" aria-hidden="true"><span style={{ transform: `scaleX(${ratio})`, background: color }} /></span>
);

function Artha({ c }) {
  const d = DEMOS.artha;
  return (
    <div className="fa-scr-grid">
      <section className="fa-scr-col">
        <div className="fa-scr-h"><strong>{d.dre.title}</strong><span>{d.dre.basis}</span></div>
        <dl className="fa-kv2">
          <div><dt>Receita</dt><dd>{d.dre.receita}</dd></div>
          <div><dt>Despesas</dt><dd>{d.dre.despesas}</dd></div>
          <div className="fa-kv-wide"><dt>Lucro</dt><dd className="fa-big" style={{ color: c }}>{d.dre.lucro}</dd></div>
        </dl>
        <div className="fa-bars" aria-hidden="true">
          {d.bars.map((b, i) => (
            <span key={b.m} style={{ '--h': b.v, '--i': i }}><i style={i === d.bars.length - 1 ? { background: c } : undefined} /><em>{b.m}</em></span>
          ))}
        </div>
      </section>
      <section className="fa-scr-col">
        <div className="fa-scr-h"><strong>{d.extrato.title}</strong><span>{d.extrato.count}</span></div>
        <ul className="fa-rows">
          {d.extrato.rows.map((r) => (
            <li key={r.label}>
              <span><b>{r.label}</b><small className={r.ai ? 'fa-ai' : undefined}>{r.tag}</small></span>
              <span className="fa-num" style={r.in ? { color: c } : undefined}>{r.value}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Squadra({ c }) {
  const d = DEMOS.squadra;
  return (
    <div className="fa-scr-grid">
      <section className="fa-scr-col">
        <div className="fa-scr-h"><strong>{d.pend.title}</strong><span>{d.pend.count}</span></div>
        <ul className="fa-rows fa-rows-tall">
          {d.pend.items.map((r) => (
            <li key={r.label} className="fa-stack">
              <span className="fa-line"><b>{r.label}</b><span className="fa-num">{r.value}</span></span>
              <Meter ratio={r.ratio} color={c} />
              {r.note && <small>{r.note}</small>}
            </li>
          ))}
        </ul>
      </section>
      <section className="fa-scr-col">
        <div className="fa-scr-h"><strong>{d.ponto.title}</strong><span>{d.ponto.tag}</span></div>
        <ul className="fa-rows">
          {d.ponto.rows.map((r) => (
            <li key={r.name}>
              <span><b>{r.name}</b><small className={r.warn ? 'fa-warn' : undefined}>{r.status}</small></span>
              <span className="fa-num">{r.time}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Merks({ c }) {
  const d = DEMOS.merks;
  return (
    <div className="fa-scr-grid">
      <section className="fa-scr-col">
        <div className="fa-scr-h"><strong>{d.vendas.title}</strong><span>{d.vendas.until}</span></div>
        <dl className="fa-kv3">
          <div><dt>Vendas</dt><dd className="fa-big" style={{ color: c }}>{d.vendas.total}</dd></div>
          <div><dt>Margem do dia</dt><dd>{d.vendas.margem}</dd></div>
          <div><dt>Na loja</dt><dd>{d.vendas.naLoja}</dd></div>
        </dl>
        <div className="fa-bars fa-bars-8" aria-hidden="true">
          {d.hours.map((b, i) => (
            <span key={b.h} style={{ '--h': b.v, '--i': i }}><i style={{ background: c, opacity: 0.35 + b.v * 0.65 }} /><em>{b.h}</em></span>
          ))}
        </div>
      </section>
      <section className="fa-scr-col">
        <div className="fa-scr-h"><strong>{d.feed.title}</strong></div>
        <ul className="fa-rows">
          {d.feed.rows.map((r) => (
            <li key={r.label}><span><b>{r.label}</b><small>{r.meta}</small></span><span className="fa-num">{r.value}</span></li>
          ))}
          <li><span><b>{d.cams.title}</b><small>{d.cams.meta}</small></span><span className="fa-live"><i />{d.cams.status}</span></li>
        </ul>
      </section>
    </div>
  );
}

function Odos({ c }) {
  const d = DEMOS.odos;
  return (
    <div className="fa-scr-grid fa-scr-grid-wide">
      <section className="fa-scr-col">
        <div className="fa-scr-h"><strong>{d.table.title}</strong><span>{d.table.period}</span></div>
        <div className="fa-table-box">
          <table className="fa-table">
            <thead><tr>{d.table.cols.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {d.table.rows.map((r, i) => (
                <tr key={r[0]} className={i === d.table.lossRow ? 'fa-loss' : undefined}>
                  {r.map((x, j) => <td key={j} className={j ? 'fa-num' : undefined} style={j === 3 && i !== d.table.lossRow ? { color: c } : undefined}>{x}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="fa-scr-col">
        <div className="fa-scr-h"><strong>{d.venc.title}</strong></div>
        <ul className="fa-rows">
          {d.venc.rows.map((r) => (
            <li key={r.label}><span><b>{r.label}</b><small>{r.plate}</small></span><span className={'fa-num' + (r.urgent ? ' fa-warn' : '')}>{r.due}</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Pin({ c }) {
  const d = DEMOS.pin;
  return (
    <div className="fa-scr-grid">
      <section className="fa-scr-col">
        <div className="fa-scr-h"><strong>{d.map.title}</strong><span>{d.map.meta}</span></div>
        <svg className="fa-map" viewBox="0 0 320 200" role="img" aria-label="Mapa com os veículos da frota">
          <rect width="320" height="200" rx="8" fill="#101113" />
          <g stroke="#26272B" strokeWidth="7" strokeLinecap="round" fill="none">
            <path d="M-10 150 C 80 120, 140 170, 330 110" /><path d="M60 -10 L 110 210" /><path d="M200 -10 C 190 80, 250 140, 240 210" />
          </g>
          <path d="M190 30 h90 v70 h-90 z" fill="none" stroke={c} strokeWidth="1.2" strokeDasharray="4 4" opacity=".7" />
          <path id="fa-route" d="M30 162 C 90 132, 140 176, 230 140 S 300 118, 320 112" fill="none" stroke={c} strokeWidth="1.6" opacity=".45" />
          {[[96, 60], [150, 155], [250, 70], [70, 120], [210, 175]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.5" fill="#F2EFE6" opacity=".8" />)}
          <circle cx="286" cy="58" r="5" fill="#FF7A59" /><circle className="fa-ping" cx="286" cy="58" r="5" fill="none" stroke="#FF7A59" />
          <circle r="5.5" fill={c}><animateMotion dur="9s" repeatCount="indefinite" path="M30 162 C 90 132, 140 176, 230 140 S 300 118, 320 112" /></circle>
        </svg>
      </section>
      <section className="fa-scr-col">
        <div className="fa-scr-h"><strong>{d.alerts.title}</strong></div>
        <ul className="fa-rows">
          {d.alerts.rows.map((r) => (
            <li key={r.plate}><span><b>{r.plate}</b><small className={r.level === 'alert' || r.level === 'warn' ? 'fa-warn' : undefined}>{r.label}</small></span><span className="fa-num">{r.time}</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Promotor({ c }) {
  const d = DEMOS.promotor;
  return (
    <div className="fa-scr-grid">
      <section className="fa-scr-col">
        <div className="fa-scr-h"><strong>{d.torre.title}</strong><span>{d.torre.meta}</span></div>
        <ul className="fa-rows fa-rows-tall">
          {d.torre.rows.map((r) => (
            <li key={r.name} className="fa-stack">
              <span className="fa-line"><b>{r.name}</b><span className="fa-num">{r.value}</span></span>
              <Meter ratio={r.ratio} color={r.warn ? '#FF7A59' : c} />
              <small className={r.warn ? 'fa-warn' : undefined}>{r.status}</small>
            </li>
          ))}
        </ul>
      </section>
      <section className="fa-scr-col">
        <div className="fa-scr-h"><strong>{d.pesquisa.title}</strong><span>{d.pesquisa.meta}</span></div>
        <ul className="fa-rows">
          {d.pesquisa.rows.map((r) => (
            <li key={r.label}><span><b>{r.label}</b><small>{r.value}</small></span>
              <span className={'fa-tag' + (r.level === 'alerta' ? ' fa-tag-warn' : '')}>{r.level}</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export const SCREENS = { artha: Artha, squadra: Squadra, merks: Merks, odos: Odos, pin: Pin, promotor: Promotor };
