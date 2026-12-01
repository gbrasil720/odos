import {
  WHATSAPP, NAV, HERO, TOASTS, SYSTEMS, DEMOS, TIMELINE, IA,
  SISTEMAS_SECTION, STEPS, SOB_MEDIDA, FAQ, CLOSE, FOOTER,
} from '../../shared/content.js';
import { useRotation } from '../../shared/useRotation.js';
import './page.css';

/* ---------- icons: one 1.6 stroke, 24 grid ---------- */
const P = {
  arrowUR: 'M7 17 17 7M9 7h8v8',
  arrowR: 'M5 12h14M13 6l6 6-6 6',
  chat: 'M4 18.5V6.8A2.8 2.8 0 0 1 6.8 4h10.4A2.8 2.8 0 0 1 20 6.8v6.4a2.8 2.8 0 0 1-2.8 2.8H8.5z',
  check: 'M5 12.5 9.5 17 19 7',
  chev: 'm6 9 6 6 6-6',
  tune: 'M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4',
  plug: 'M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5',
  code: 'm9 8-4 4 4 4M15 8l4 4-4 4',
  bank: 'M4 10h16M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18M12 4l8 4H4z',
  sheet: 'M5 4h14v16H5zM5 9h14M5 14h14M10 4v16',
  system: 'M4 5h16v11H4zM9 20h6M12 16v4',
};
function Icon({ d, size = 20 }) {
  return (
    <svg className="vv-ic" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[d]} />
    </svg>
  );
}

/* ---------- the hero answer each question strikes ---------- */
const odosLoss = DEMOS.odos.table.rows[DEMOS.odos.table.lossRow];
const ANSWER = {
  artha: { value: DEMOS.artha.dre.lucro.replace('R$ ', ''), unit: 'R$', cap: SYSTEMS[0].stat },
  squadra: { value: '12', unit: '', cap: DEMOS.squadra.pend.items[0].note },
  merks: { value: DEMOS.merks.vendas.total.replace('R$ ', ''), unit: 'R$', cap: SYSTEMS[2].stat },
  odos: { value: odosLoss[3].replace(' ', ''), unit: 'R$', cap: `${odosLoss[0]} · ${SYSTEMS[3].stat}` },
  pin: { value: '14', unit: '', cap: SYSTEMS[4].stat },
  promotor: { value: '23/41', unit: '', cap: SYSTEMS[5].stat },
};

function Title({ lines, as: Tag = 'h2', className = '' }) {
  return (
    <Tag className={`vv-title ${className}`}>
      {lines.map((l, i) => <span key={i}>{l}</span>)}
    </Tag>
  );
}

/* ---------- small readouts used by the demo screens ---------- */
function Bars({ items, labelKey, active }) {
  return (
    <div className="vv-bars" aria-hidden="true">
      {items.map((b, i) => (
        <div key={b[labelKey]} className={`vv-bar ${i === active ? 'is-on' : ''}`}>
          <span style={{ height: `${Math.round(b.v * 100)}%` }} />
          <small>{b[labelKey]}</small>
        </div>
      ))}
    </div>
  );
}
function Meter({ ratio, warn }) {
  return <span className={`vv-meter ${warn ? 'is-warn' : ''}`} aria-hidden="true"><i style={{ width: `${Math.round(ratio * 100)}%` }} /></span>;
}
function Head({ title, meta }) {
  return <p className="vv-dhead"><b>{title}</b>{meta && <span>{meta}</span>}</p>;
}

function DemoArtha() {
  const d = DEMOS.artha;
  return (
    <div className="vv-demo">
      <section>
        <Head title={d.dre.title} meta={d.dre.basis} />
        <dl className="vv-kv">
          <div><dt>Receita</dt><dd>{d.dre.receita}</dd></div>
          <div><dt>Despesas</dt><dd>{d.dre.despesas}</dd></div>
          <div className="is-lit"><dt>Lucro</dt><dd>{d.dre.lucro}</dd></div>
        </dl>
        <Bars items={d.bars} labelKey="m" active={d.bars.length - 1} />
      </section>
      <section>
        <Head title={d.extrato.title} meta={d.extrato.count} />
        <ul className="vv-rows">
          {d.extrato.rows.map((r) => (
            <li key={r.label}>
              <span>{r.label}<small className={r.ai ? 'is-ai' : ''}>{r.tag}</small></span>
              <b className={r.in ? 'is-in' : ''}>{r.value}</b>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
function DemoSquadra() {
  const d = DEMOS.squadra;
  return (
    <div className="vv-demo">
      <section>
        <Head title={d.pend.title} meta={d.pend.count} />
        <ul className="vv-rows vv-rows--stack">
          {d.pend.items.map((r, i) => (
            <li key={r.label}>
              <span>{r.label}<b>{r.value}</b></span>
              <Meter ratio={r.ratio} warn={i === 0} />
              {r.note && <small>{r.note}</small>}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <Head title={d.ponto.title} meta={d.ponto.tag} />
        <ul className="vv-rows">
          {d.ponto.rows.map((r) => (
            <li key={r.name} className={r.warn ? 'is-warn' : ''}>
              <span>{r.name}<small>{r.status}</small></span><b>{r.time}</b>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
function DemoMerks() {
  const d = DEMOS.merks;
  return (
    <div className="vv-demo">
      <section>
        <Head title={d.vendas.title} meta={d.vendas.until} />
        <dl className="vv-kv">
          <div className="is-lit"><dt>Vendas</dt><dd>{d.vendas.total}</dd></div>
          <div><dt>Margem do dia</dt><dd>{d.vendas.margem}</dd></div>
          <div><dt>Na loja</dt><dd>{d.vendas.naLoja}</dd></div>
        </dl>
        <Bars items={d.hours} labelKey="h" active={d.hours.length - 1} />
      </section>
      <section>
        <Head title={d.feed.title} />
        <ul className="vv-rows">
          {d.feed.rows.map((r) => (
            <li key={r.label}><span>{r.label}<small>{r.meta}</small></span><b>{r.value}</b></li>
          ))}
          <li><span>{d.cams.title}<small>{d.cams.meta}</small></span><b className="vv-live"><i />{d.cams.status}</b></li>
        </ul>
      </section>
    </div>
  );
}
function DemoOdos() {
  const d = DEMOS.odos;
  return (
    <div className="vv-demo">
      <section>
        <Head title={d.table.title} meta={d.table.period} />
        <div className="vv-tablewrap">
          <table className="vv-table">
            <thead><tr>{d.table.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {d.table.rows.map((r, i) => (
                <tr key={r[0]} className={i === d.table.lossRow ? 'is-loss' : ''}>
                  {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <Head title={d.venc.title} />
        <ul className="vv-rows">
          {d.venc.rows.map((r) => (
            <li key={r.label} className={r.urgent ? 'is-warn' : ''}><span>{r.label}<small>{r.plate}</small></span><b>{r.due}</b></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
const PIN_DOTS = [[18, 30], [34, 62], [52, 24], [66, 70], [80, 40], [26, 82], [44, 46], [72, 18], [88, 76], [12, 56], [58, 88], [40, 14], [84, 58]];
function DemoPin() {
  const d = DEMOS.pin;
  return (
    <div className="vv-demo">
      <section>
        <Head title={d.map.title} meta={d.map.meta} />
        <div className="vv-map" role="img" aria-label="Mapa de exemplo com 14 veículos">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 35 Q30 28 50 40 T100 30M20 0 Q26 50 18 100M0 72 Q50 64 100 80M62 0 Q70 50 60 100" fill="none" stroke="currentColor" strokeWidth=".5" />
            <rect x="62" y="8" width="30" height="26" fill="none" stroke="#F5B93A" strokeWidth=".5" strokeDasharray="2 1.5" />
          </svg>
          {PIN_DOTS.map(([x, y]) => <i key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%` }} />)}
          <i className="is-out" style={{ left: '95%', top: '20%' }} />
        </div>
      </section>
      <section>
        <Head title={d.alerts.title} />
        <ul className="vv-rows">
          {d.alerts.rows.map((r) => (
            <li key={r.plate} className={r.level === 'alert' ? 'is-warn' : ''}><span>{r.plate}<small>{r.label}</small></span><b>{r.time}</b></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
function DemoPromotor() {
  const d = DEMOS.promotor;
  return (
    <div className="vv-demo">
      <section>
        <Head title={d.torre.title} meta={d.torre.meta} />
        <ul className="vv-rows vv-rows--stack">
          {d.torre.rows.map((r) => (
            <li key={r.name} className={r.warn ? 'is-warn' : ''}>
              <span>{r.name}<b>{r.value}</b></span>
              <Meter ratio={r.ratio} warn={r.warn} />
              <small>{r.status}</small>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <Head title={d.pesquisa.title} meta={d.pesquisa.meta} />
        <ul className="vv-rows">
          {d.pesquisa.rows.map((r) => (
            <li key={r.label} className={r.level === 'alerta' ? 'is-warn' : ''}><span>{r.label}<small>{r.value}</small></span><b>{r.level}</b></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
const DEMO = { artha: DemoArtha, squadra: DemoSquadra, merks: DemoMerks, odos: DemoOdos, pin: DemoPin, promotor: DemoPromotor };

/* ---------- hero ---------- */
function Hero({ r }) {
  const Demo = DEMO[r.pick];
  const a = ANSWER[r.pick];
  return (
    <section className="vv-hero" id="topo">
      <div className="vv-wrap vv-hero-grid">
        <div className="vv-hero-copy">
          <h1 className="vv-title vv-title--hero">
            {HERO.title.map((l, i) => <span key={i}>{l}{i === HERO.title.length - 1 && <em>.</em>}</span>)}
          </h1>
          <p className="vv-lead">{HERO.lead}</p>
          <div className="vv-actions">
            <a className="vv-btn" href="#sistemas">{HERO.primary}<Icon d="arrowR" /></a>
            <a className="vv-btn vv-btn--ghost" href={WHATSAPP.href} target="_blank" rel="noreferrer"><Icon d="chat" />{HERO.secondary}</a>
          </div>
          <p className="vv-note">{HERO.note}</p>
        </div>

        <div className="vv-tube" onMouseEnter={r.hoverIn} onMouseLeave={r.hoverOut}>
          <div className="vv-stack" aria-live="polite">
            {SYSTEMS.map((s, i) => {
              const v = ANSWER[s.id];
              const cls = s.id === r.pick ? 'is-on' : s.id === r.prev ? 'is-was' : '';
              return (
                <span key={s.id} className={`vv-num ${cls}`} style={{ '--d': i }} aria-hidden={s.id !== r.pick}>
                  {v.unit && <small>{v.unit}</small>}{v.value}
                </span>
              );
            })}
            <span className="vv-gauze" aria-hidden="true" />
          </div>
          <p className="vv-cap">{a.cap}</p>

          <ul className="vv-qs" aria-label="Perguntas que os sistemas respondem">
            {SYSTEMS.map((s) => {
              const on = s.id === r.pick;
              return (
                <li key={s.id}>
                  <button type="button" className={`vv-q ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => r.choose(s.id)}>
                    <span className="vv-q-t">{s.question}</span>
                    <span className="vv-q-s">{s.name} responde</span>
                    {on && !r.manual && <span key={r.pick} className="vv-timer" style={{ animationDuration: `${r.period}ms` }} aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="vv-wrap">
        <div className="vv-screen">
          <div className="vv-screen-bar">
            <span>{r.system.dom}</span>
            <a className="vv-link" href={r.system.href} target="_blank" rel="noreferrer">{SISTEMAS_SECTION.demoCta}<Icon d="arrowUR" size={16} /></a>
          </div>
          <div key={r.pick} className="vv-screen-body"><Demo /></div>
          <ul className="vv-toasts" aria-hidden="true">
            {TOASTS.map((t, i) => (
              <li key={t.title} style={{ '--i': i }}><i /><span><b>{t.title}</b><small>{t.meta}</small></span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- day timeline ---------- */
function Timeline() {
  const name = (id) => SYSTEMS.find((s) => s.id === id).name;
  const row = TIMELINE.events.map((e) => (
    <li key={e.t}><time>{e.t}</time><b>{name(e.s)}</b><span>{e.text}</span></li>
  ));
  return (
    <section className="vv-day" aria-label={TIMELINE.title}>
      <p className="vv-day-t">{TIMELINE.title}</p>
      <div className="vv-day-track">
        <ul className="vv-day-row">{row}</ul>
        <ul className="vv-day-row" aria-hidden="true">{row}</ul>
      </div>
    </section>
  );
}

/* ---------- IA ---------- */
function Paper({ doc }) {
  const p = doc.paper;
  if (doc.id === 'nota') {
    return (
      <div className="vv-paper">
        <p className="vv-paper-h"><b>{p.kind}</b><span>{p.number}</span></p>
        <p className="vv-paper-f"><small>{p.issuerLabel}</small><mark>{p.issuer}</mark></p>
        <table>
          <thead><tr>{p.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{p.lines.map((l) => <tr key={l[1]}>{l.map((c, i) => <td key={i}>{i < 2 ? <mark>{c}</mark> : c}</td>)}</tr>)}</tbody>
        </table>
        <p className="vv-paper-foot">
          <span><small>VENCIMENTO</small><mark>{p.due}</mark></span>
          <span><small>VALOR TOTAL</small><mark>{p.total}</mark></span>
        </p>
        <span className="vv-scan" aria-hidden="true" />
      </div>
    );
  }
  return (
    <div className={`vv-paper ${doc.id === 'cupom' ? 'vv-paper--cupom' : ''}`}>
      <p className="vv-paper-h"><b>{p.kind}</b><span>{p.bank || p.sub}</span></p>
      {p.fields.map(([k, v]) => <p key={k} className="vv-paper-f"><small>{k}</small><mark>{v}</mark></p>)}
      <span className="vv-scan" aria-hidden="true" />
    </div>
  );
}
function IASection({ r }) {
  const doc = IA.docs.find((d) => d.id === r.doc);
  return (
    <section className="vv-sec vv-ia" id="ia">
      <div className="vv-wrap">
        <div className="vv-split">
          <Title lines={IA.title} />
          <p className="vv-lead">{IA.lead}</p>
        </div>
        <div className="vv-tabs" role="group" aria-label="Documento de exemplo">
          {IA.docs.map((d) => (
            <button key={d.id} type="button" className={`vv-tab ${d.id === r.doc ? 'is-on' : ''}`} aria-pressed={d.id === r.doc} onClick={() => r.chooseDoc(d.id)}>
              {d.tab}
              {d.id === r.doc && !r.docManual && <span key={r.doc} className="vv-timer" style={{ animationDuration: `${r.docPeriod}ms` }} aria-hidden="true" />}
            </button>
          ))}
        </div>
        <div key={doc.id} className="vv-ia-stage">
          <Paper doc={doc} />
          <div className="vv-result" aria-live="polite">
            <p className="vv-dhead"><b>{doc.result.title}</b><span>{doc.result.badge}</span></p>
            <ul className="vv-rows">
              {doc.result.rows.map(([k, v], i) => (
                <li key={k} style={{ '--i': i }}><span>{k}</span><b>{v}</b></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="vv-foot">
          {IA.footnote.pre}
          {IA.footnote.parts.map((p, i) => (p.b ? <strong key={i}>{p.b}</strong> : <span key={i}>{p.t}</span>))}
        </p>
      </div>
    </section>
  );
}

/* ---------- systems ---------- */
function Sistemas() {
  return (
    <section className="vv-sec" id="sistemas">
      <div className="vv-wrap">
        <div className="vv-split">
          <Title lines={SISTEMAS_SECTION.title} />
          <p className="vv-lead">{SISTEMAS_SECTION.lead}</p>
        </div>
        <ul className="vv-sys">
          {SYSTEMS.map((s) => (
            <li key={s.id} className="vv-sys-i">
              <div className="vv-sys-name">
                <h3>{s.name}</h3>
                <span className="vv-sys-area">{s.area}</span>
              </div>
              <div className="vv-sys-body">
                <p className="vv-sys-pain">{s.pain}</p>
                <p className="vv-sys-stat"><i aria-hidden="true" />{s.stat}</p>
                <ul className="vv-checks">
                  {s.features.map((f) => <li key={f}><Icon d="check" size={18} />{f}</li>)}
                </ul>
              </div>
              <div className="vv-sys-cta">
                <a className="vv-link" href={s.href} target="_blank" rel="noreferrer">{SISTEMAS_SECTION.demoCta}<Icon d="arrowUR" size={16} /></a>
                {s.app && <a className="vv-link vv-link--quiet" href={s.href} target="_blank" rel="noreferrer">{SISTEMAS_SECTION.appCta}</a>}
              </div>
            </li>
          ))}
        </ul>
        <p className="vv-foot">{SISTEMAS_SECTION.footnote}</p>
      </div>
    </section>
  );
}

/* ---------- steps ---------- */
function Steps() {
  return (
    <section className="vv-sec vv-steps-sec" id="comeco">
      <div className="vv-wrap">
        <Title lines={STEPS.title} />
        <ol className="vv-steps">
          {STEPS.items.map((s, i) => (
            <li key={s.title}>
              <span className="vv-step-n" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- sob medida ---------- */
const SM_ICONS = ['tune', 'plug', 'code'];
const NODE_ICONS = ['system', 'sheet', 'bank', 'chat'];
function SobMedida() {
  return (
    <section className="vv-sec" id="sob-medida">
      <div className="vv-wrap vv-sm">
        <div>
          <Title lines={SOB_MEDIDA.title} />
          <p className="vv-lead">{SOB_MEDIDA.lead}</p>
          <ul className="vv-sm-list">
            {SOB_MEDIDA.items.map((it, i) => (
              <li key={it.title}><Icon d={SM_ICONS[i]} size={22} /><span><b>{it.title}</b>{it.text}</span></li>
            ))}
          </ul>
          <div className="vv-actions">
            <a className="vv-btn" href={WHATSAPP.projectHref} target="_blank" rel="noreferrer">{SOB_MEDIDA.cta}<Icon d="arrowR" /></a>
            <span className="vv-note">{SOB_MEDIDA.ctaNote}</span>
          </div>
        </div>
        <div className="vv-diagram" role="img" aria-label={`${SOB_MEDIDA.diagram.center} ligado a: ${SOB_MEDIDA.diagram.nodes.join(', ')}`}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {[[18, 20], [82, 20], [18, 80], [82, 80]].map(([x, y]) => (
              <line key={`${x}${y}`} x1="50" y1="50" x2={x} y2={y} stroke="currentColor" strokeWidth=".4" strokeDasharray="1 1.6" />
            ))}
          </svg>
          {SOB_MEDIDA.diagram.nodes.map((n, i) => (
            <span key={n} className={`vv-node vv-node--${i}`} aria-hidden="true"><Icon d={NODE_ICONS[i]} size={22} />{n}</span>
          ))}
          <span className="vv-node vv-node--c" aria-hidden="true"><Icon d="code" size={28} />{SOB_MEDIDA.diagram.center}</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function Faq() {
  return (
    <section className="vv-sec" id="duvidas">
      <div className="vv-wrap vv-faq">
        <Title lines={FAQ.title} />
        <div className="vv-faq-list">
          {FAQ.items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<Icon d="chev" size={20} /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  const r = useRotation();
  return (
    <div className="vv">
      <header className="vv-head">
        <div className="vv-wrap vv-head-in">
          <a className="vv-brand" href="#topo">LP Gestão</a>
          <nav aria-label="Seções">
            {NAV.map((n) => <a key={n.href} className="vv-nav" href={n.href}>{n.label}</a>)}
          </nav>
          <a className="vv-btn vv-btn--sm" href={WHATSAPP.href} target="_blank" rel="noreferrer">Fale conosco</a>
        </div>
      </header>
      <main>
        <Hero r={r} />
        <Timeline />
        <IASection r={r} />
        <Sistemas />
        <Steps />
        <SobMedida />
        <Faq />
        <section className="vv-close">
          <div className="vv-wrap vv-close-in">
            <Title lines={CLOSE.title} />
            <div>
              <p>{CLOSE.lead}</p>
              <div className="vv-actions">
                <a className="vv-btn vv-btn--ink" href="#sistemas">{CLOSE.primary}<Icon d="arrowR" /></a>
                <a className="vv-btn vv-btn--inkline" href={WHATSAPP.href} target="_blank" rel="noreferrer"><Icon d="chat" />{CLOSE.secondary}</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="vv-footer">
        <div className="vv-wrap vv-footer-in">
          <p><b>{FOOTER.brand}</b><span>{FOOTER.legal}</span></p>
          <p>{FOOTER.disclaimer}</p>
        </div>
      </footer>
    </div>
  );
}
