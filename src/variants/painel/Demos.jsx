import { DEMOS } from '../../shared/content.js';

const Bar = ({ ratio, warn }) => (
  <span className="rb-meter" aria-hidden="true"><span className={warn ? 'is-warn' : ''} style={{ transform: `scaleX(${ratio})` }} /></span>
);

function Artha() {
  const { dre, bars, extrato } = DEMOS.artha;
  return (
    <div className="rb-demo-grid">
      <section>
        <h4 className="rb-dh">{dre.title} <span>{dre.basis}</span></h4>
        <dl className="rb-kv">
          <div><dt>Receita</dt><dd>{dre.receita}</dd></div>
          <div><dt>Despesas</dt><dd>{dre.despesas}</dd></div>
          <div className="is-key"><dt>Lucro</dt><dd>{dre.lucro}</dd></div>
        </dl>
        <div className="rb-cols" aria-hidden="true">
          {bars.map((b, i) => (
            <span key={b.m} className={i === bars.length - 1 ? 'is-now' : ''}><i style={{ height: `${b.v * 100}%`, '--i': i }} />{b.m}</span>
          ))}
        </div>
      </section>
      <section>
        <h4 className="rb-dh">{extrato.title} <span>{extrato.count}</span></h4>
        <ul className="rb-rows">
          {extrato.rows.map((r) => (
            <li key={r.label}>
              <span><b>{r.label}</b><small className={r.ai ? 'is-ai' : ''}>{r.tag}</small></span>
              <span className={r.in ? 'is-in' : ''}>{r.value}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Squadra() {
  const { pend, ponto } = DEMOS.squadra;
  return (
    <div className="rb-demo-grid">
      <section>
        <h4 className="rb-dh">{pend.title} <span>{pend.count}</span></h4>
        <ul className="rb-rows rb-rows--stack">
          {pend.items.map((it) => (
            <li key={it.label}>
              <span><b>{it.label}</b>{it.note && <small>{it.note}</small>}</span>
              <span>{it.value}</span>
              <Bar ratio={it.ratio} />
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h4 className="rb-dh">{ponto.title} <span>{ponto.tag}</span></h4>
        <ul className="rb-rows">
          {ponto.rows.map((r) => (
            <li key={r.name} className={r.warn ? 'is-warn' : ''}>
              <span><b>{r.name}</b><small>{r.status}</small></span>
              <span>{r.time}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Merks() {
  const { vendas, hours, feed, cams } = DEMOS.merks;
  return (
    <div className="rb-demo-grid">
      <section>
        <h4 className="rb-dh">{vendas.title} <span>{vendas.until}</span></h4>
        <dl className="rb-kv">
          <div className="is-key"><dt>Vendas</dt><dd>{vendas.total}</dd></div>
          <div><dt>Margem do dia</dt><dd>{vendas.margem}</dd></div>
          <div><dt>Na loja</dt><dd>{vendas.naLoja}</dd></div>
        </dl>
        <div className="rb-cols" aria-hidden="true">
          {hours.map((b, i) => (
            <span key={b.h} className={i === hours.length - 1 ? 'is-now' : ''}><i style={{ height: `${b.v * 100}%`, '--i': i }} />{b.h}</span>
          ))}
        </div>
      </section>
      <section>
        <h4 className="rb-dh">{feed.title}</h4>
        <ul className="rb-rows">
          {feed.rows.map((r) => (
            <li key={r.label}><span><b>{r.label}</b><small>{r.meta}</small></span><span>{r.value}</span></li>
          ))}
          <li><span><b>{cams.title}</b><small>{cams.meta}</small></span><span className="is-in"><i className="rb-live" aria-hidden="true" />{cams.status}</span></li>
        </ul>
      </section>
    </div>
  );
}

function Odos() {
  const { table, venc } = DEMOS.odos;
  return (
    <div className="rb-demo-grid">
      <section>
        <h4 className="rb-dh">{table.title} <span>{table.period}</span></h4>
        <div className="rb-scroll">
          <table className="rb-table">
            <thead><tr>{table.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {table.rows.map((r, i) => (
                <tr key={r[0]} className={i === table.lossRow ? 'is-loss' : ''}>
                  {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <h4 className="rb-dh">{venc.title}</h4>
        <ul className="rb-rows">
          {venc.rows.map((r) => (
            <li key={r.label} className={r.urgent ? 'is-warn' : ''}><span><b>{r.label}</b><small>{r.plate}</small></span><span>{r.due}</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Pin() {
  const { map, alerts } = DEMOS.pin;
  return (
    <div className="rb-demo-grid">
      <section>
        <h4 className="rb-dh">{map.title} <span>{map.meta}</span></h4>
        <svg className="rb-map" viewBox="0 0 320 180" role="img" aria-label="Mapa com os veículos da frota (exemplo)">
          <g fill="none" stroke="#2A2A2F" strokeWidth="6" strokeLinecap="round">
            <path d="M0 120 C80 110 120 60 200 64 S300 40 320 30" />
            <path d="M40 0 L70 180" />
            <path d="M0 40 L320 150" />
            <path d="M230 0 C220 70 250 120 240 180" />
          </g>
          <path className="rb-route" d="M70 180 L58 110 C110 96 140 64 200 64 S290 44 320 30" fill="none" stroke="#F5B93A" strokeWidth="2" strokeDasharray="4 6" />
          <path d="M250 70 h48 v52 h-48 z" fill="rgba(255,111,97,.08)" stroke="#FF6F61" strokeDasharray="3 4" />
          {[[200, 64, '#F5B93A'], [276, 96, '#FF6F61'], [128, 88, '#F5B93A'], [62, 140, '#A3A199'], [170, 104, '#A3A199'], [236, 132, '#A3A199']].map(([x, y, c], i) => (
            <circle key={i} cx={x} cy={y} r="4.5" fill={c} stroke="#0B0B0C" strokeWidth="2" />
          ))}
        </svg>
      </section>
      <section>
        <h4 className="rb-dh">{alerts.title}</h4>
        <ul className="rb-rows">
          {alerts.rows.map((r) => (
            <li key={r.plate} className={r.level === 'alert' ? 'is-warn' : ''}><span><b>{r.plate}</b><small>{r.label}</small></span><span>{r.time}</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Promotor() {
  const { torre, pesquisa } = DEMOS.promotor;
  return (
    <div className="rb-demo-grid">
      <section>
        <h4 className="rb-dh">{torre.title} <span>{torre.meta}</span></h4>
        <ul className="rb-rows rb-rows--stack">
          {torre.rows.map((r) => (
            <li key={r.name} className={r.warn ? 'is-warn' : ''}>
              <span><b>{r.name}</b><small>{r.status}</small></span>
              <span>{r.value}</span>
              <Bar ratio={r.ratio} warn={r.warn} />
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h4 className="rb-dh">{pesquisa.title} <span>{pesquisa.meta}</span></h4>
        <ul className="rb-rows">
          {pesquisa.rows.map((r) => (
            <li key={r.label} className={r.level === 'alerta' ? 'is-warn' : ''}><span><b>{r.label}</b><small>{r.value}</small></span><span>{r.level}</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export const DEMO_VIEWS = { artha: Artha, squadra: Squadra, merks: Merks, odos: Odos, pin: Pin, promotor: Promotor };
