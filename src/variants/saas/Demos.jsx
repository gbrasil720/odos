import { DEMOS } from '../../shared/content.js';

const Head = ({ title, meta }) => (
  <div className="pn-head"><span className="pn-title">{title}</span>{meta && <span className="pn-meta">{meta}</span>}</div>
);

const Bar = ({ ratio }) => (
  <span className="meter" aria-hidden="true"><span style={{ transform: `scaleX(${ratio})` }} /></span>
);

const Columns = ({ data, label }) => (
  <div className="cols" role="img" aria-label={label}>
    {data.map((d, i) => (
      <div className="col" key={d.k}>
        <span className={i === data.length - 1 ? 'col-bar is-last' : 'col-bar'} style={{ height: `${d.v * 100}%`, '--i': i }} />
        <span className="col-k">{d.k}</span>
      </div>
    ))}
  </div>
);

function Artha() {
  const { dre, bars, extrato } = DEMOS.artha;
  return (
    <>
      <div className="pn-main">
        <Head title={dre.title} meta={dre.basis} />
        <dl className="kpis">
          <div><dt>Receita</dt><dd>{dre.receita}</dd></div>
          <div><dt>Despesas</dt><dd>{dre.despesas}</dd></div>
          <div className="kpi-hi"><dt>Lucro</dt><dd>{dre.lucro}</dd></div>
        </dl>
        <Columns data={bars.map((b) => ({ k: b.m, v: b.v }))} label="Lucro mensal de outubro a março, crescendo" />
      </div>
      <div className="pn-side">
        <Head title={extrato.title} meta={extrato.count} />
        <ul className="rows">
          {extrato.rows.map((r) => (
            <li key={r.label}>
              <span className="r-main">{r.label}<span className={r.ai ? 'tag tag-ai' : 'r-sub'}>{r.tag}</span></span>
              <span className={r.in ? 'num pos' : 'num'}>{r.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function Squadra() {
  const { pend, ponto } = DEMOS.squadra;
  return (
    <>
      <div className="pn-main">
        <Head title={pend.title} meta={pend.count} />
        <ul className="rows rows-loose">
          {pend.items.map((it) => (
            <li key={it.label} className="stack">
              <span className="line"><span className="r-main">{it.label}</span><span className="num">{it.value}</span></span>
              <Bar ratio={it.ratio} />
              {it.note && <span className="r-sub">{it.note}</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="pn-side">
        <Head title={ponto.title} meta={ponto.tag} />
        <ul className="rows">
          {ponto.rows.map((r) => (
            <li key={r.name}>
              <span className="avatar" aria-hidden="true">{r.name[0]}</span>
              <span className="r-main grow">{r.name}<span className={r.warn ? 'r-sub warn' : 'r-sub'}>{r.status}</span></span>
              <span className="num">{r.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function Merks() {
  const { vendas, hours, feed, cams } = DEMOS.merks;
  return (
    <>
      <div className="pn-main">
        <Head title={vendas.title} meta={vendas.until} />
        <dl className="kpis">
          <div className="kpi-hi"><dt>Vendas</dt><dd>{vendas.total}</dd></div>
          <div><dt>Margem do dia</dt><dd>{vendas.margem}</dd></div>
          <div><dt>Na loja</dt><dd>{vendas.naLoja}</dd></div>
        </dl>
        <Columns data={hours.map((h) => ({ k: h.h, v: h.v }))} label="Vendas por hora, das 8h às 15h, pico ao meio-dia" />
      </div>
      <div className="pn-side">
        <Head title={feed.title} />
        <ul className="rows">
          {feed.rows.map((r) => (
            <li key={r.label}>
              <span className="r-main">{r.label}<span className="r-sub">{r.meta}</span></span>
              {r.value && <span className="num">{r.value}</span>}
            </li>
          ))}
          <li>
            <span className="r-main">{cams.title}<span className="r-sub">{cams.meta}</span></span>
            <span className="live"><span className="live-dot" aria-hidden="true" />{cams.status}</span>
          </li>
        </ul>
      </div>
    </>
  );
}

function Odos() {
  const { table, venc } = DEMOS.odos;
  return (
    <>
      <div className="pn-main">
        <Head title={table.title} meta={table.period} />
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr>{table.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {table.rows.map((row, i) => (
                <tr key={row[0]} className={i === table.lossRow ? 'is-loss' : undefined}>
                  {row.map((cell, j) => j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j} className={j === 3 ? (i === table.lossRow ? 'neg' : 'pos') : undefined}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="pn-side">
        <Head title={venc.title} />
        <ul className="rows">
          {venc.rows.map((r) => (
            <li key={r.label}>
              <span className="r-main">{r.label}<span className="r-sub">{r.plate}</span></span>
              <span className={r.urgent ? 'num warn' : 'num'}>{r.due}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

const VEHICLES = [
  { x: 118, y: 86, plate: 'ABC1D23' }, { x: 236, y: 150, plate: 'DEF4G56', warn: true },
  { x: 176, y: 210, plate: 'HIJ7K89' }, { x: 352, y: 62, plate: 'XYZ9K87', alert: true },
];

function Pin() {
  const { map, alerts } = DEMOS.pin;
  return (
    <>
      <div className="pn-main">
        <Head title={map.title} meta={map.meta} />
        <svg className="map" viewBox="0 0 400 250" role="img" aria-label="Mapa com veículos; XYZ9K87 fora da cerca virtual">
          <defs>
            <pattern id="sx-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#1C1C20" strokeWidth="1" /></pattern>
          </defs>
          <rect width="400" height="250" fill="url(#sx-grid)" />
          <path d="M0 96C80 90 120 120 200 118S320 80 400 92" stroke="#2A2A30" strokeWidth="9" fill="none" />
          <path d="M150 0C160 80 140 160 190 250" stroke="#2A2A30" strokeWidth="7" fill="none" />
          <path d="M260 250C270 190 300 150 400 160" stroke="#2A2A30" strokeWidth="5" fill="none" />
          <path d="M60 40H300V230H60Z" fill="rgba(111,184,255,.05)" stroke="#6FB8FF" strokeOpacity=".55" strokeDasharray="5 5" />
          {VEHICLES.map((v) => (
            <g key={v.plate} transform={`translate(${v.x} ${v.y})`}>
              {v.alert && <circle r="7" className="ping" fill="none" stroke="#FF7A6B" strokeWidth="2" />}
              <circle r="5.5" fill={v.alert ? '#FF7A6B' : v.warn ? '#F5C044' : '#6FB8FF'} stroke="#0B0B0D" strokeWidth="2" />
              <text x="10" y="4" className="map-label">{v.plate}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="pn-side">
        <Head title={alerts.title} />
        <ul className="rows">
          {alerts.rows.map((r) => (
            <li key={r.plate}>
              <span className={`dot dot-${r.level}`} aria-hidden="true" />
              <span className="r-main grow">{r.plate}<span className="r-sub">{r.label}</span></span>
              <span className="num">{r.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function Promotor() {
  const { torre, pesquisa } = DEMOS.promotor;
  return (
    <>
      <div className="pn-main">
        <Head title={torre.title} meta={torre.meta} />
        <ul className="rows rows-loose">
          {torre.rows.map((r) => (
            <li key={r.name} className="stack">
              <span className="line"><span className="r-main">{r.name}</span><span className="num">{r.value}</span></span>
              <Bar ratio={r.ratio} />
              <span className={r.warn ? 'r-sub warn' : 'r-sub'}>{r.status}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="pn-side">
        <Head title={pesquisa.title} meta={pesquisa.meta} />
        <ul className="rows">
          {pesquisa.rows.map((r) => (
            <li key={r.label}>
              <span className="r-main grow">{r.label}<span className="r-sub">{r.value}</span></span>
              <span className={r.level === 'alerta' ? 'tag tag-warn' : r.level === 'ok' ? 'tag tag-ok' : 'tag'}>{r.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export const PANELS = { artha: Artha, squadra: Squadra, merks: Merks, odos: Odos, pin: Pin, promotor: Promotor };
