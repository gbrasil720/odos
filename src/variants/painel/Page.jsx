import { useEffect, useState } from 'react';
import './page.css';
import Flap from './Flap.jsx';
import { DEMO_VIEWS } from './Demos.jsx';
import { useRotation } from '../../shared/useRotation.js';
import {
  WHATSAPP, NAV, HERO, TOASTS, SYSTEMS, DEMOS, TIMELINE, IA, SISTEMAS_SECTION,
  STEPS, SOB_MEDIDA, FAQ, CLOSE, FOOTER,
} from '../../shared/content.js';

const I = {
  arrow: <path d="M4 10h12m-5-5 5 5-5 5" />,
  out: <path d="M7 13 13 7m-5 0h5v5" />,
  chat: <path d="M4 15.5V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7.5L4 16.5z" />,
  check: <path d="m5 10.5 3.2 3L15 6.5" />,
  chev: <path d="m6 8 4 4 4-4" />,
  tune: <path d="M4 6h7m4 0h1M4 14h1m4 0h7M11 4v4M7 12v4" />,
  plug: <path d="M7 3v4m6-4v4M5 7h10v3a5 5 0 0 1-10 0zm5 8v3" />,
  code: <path d="m7 6-4 4 4 4m6-8 4 4-4 4" />,
};
const Icon = ({ n, size = 20 }) => (
  <svg className="rb-ic" width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[n]}</svg>
);

const byId = Object.fromEntries(SYSTEMS.map((s) => [s.id, s]));
const firstTime = (id) => TIMELINE.events.find((e) => e.s === id)?.t ?? '';

// Board answer for each owner question, read off that system's demo data.
const ANSWERS = {
  artha: { text: DEMOS.artha.dre.lucro, cap: SYSTEMS[0].stat.split(':')[0] },
  squadra: { text: DEMOS.squadra.pend.items[0].value, cap: DEMOS.squadra.pend.items[0].label },
  merks: { text: DEMOS.merks.vendas.total, cap: `${DEMOS.merks.vendas.title} ${DEMOS.merks.vendas.until}` },
  odos: { text: DEMOS.odos.table.rows[3][0], cap: `Resultado ${DEMOS.odos.table.rows[3][3]}` },
  pin: { text: SYSTEMS[4].stat.split(' ').slice(0, 2).join(' '), cap: SYSTEMS[4].stat.split(' ').slice(2).join(' ') },
  promotor: { text: SYSTEMS[5].stat.split(' ').slice(0, 3).join(' '), cap: SYSTEMS[5].stat.split(' ').slice(3).join(' ') },
};
const ANSWER_LEN = Math.max(...Object.values(ANSWERS).map((a) => a.text.length));

function Clock() {
  const fmt = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const [t, setT] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setT(fmt()), 10000); return () => clearInterval(id); }, []);
  return <span className="rb-clock" aria-hidden="true"><Flap text={t} /></span>;
}

function Header() {
  return (
    <header className="rb-head">
      <div className="rb-wrap rb-head-in">
        <a className="rb-brand" href="#topo">LP Gestão</a>
        <nav aria-label="Seções" className="rb-nav">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <Clock />
        <a className="rb-btn rb-btn--y rb-btn--sm" href={WHATSAPP.href} target="_blank" rel="noreferrer">Fale conosco</a>
      </div>
    </header>
  );
}

function Board({ r }) {
  const Demo = DEMO_VIEWS[r.pick];
  return (
    <div className="rb-hero-board" onMouseEnter={r.hoverIn} onMouseLeave={r.hoverOut}>
      <div className="rb-board" role="group" aria-label="Perguntas do dono">
        <div className="rb-board-head" aria-hidden="true">
          <span>Hora</span><span>Sistema</span><span>Pergunta</span><span>Resposta</span>
        </div>
        {SYSTEMS.map((s) => {
          const on = s.id === r.pick;
          return (
            <button key={s.id} type="button" className={`rb-row${on ? ' is-on' : ''}`} aria-pressed={on} onClick={() => r.choose(s.id)} style={{ '--line': s.color }}>
              <span className="rb-row-t">{firstTime(s.id)}</span>
              <span className="rb-row-s"><i aria-hidden="true" />{s.name}</span>
              <span className="rb-row-q">{s.question}</span>
              <span className="rb-row-a">
                <Flap text={on ? ANSWERS[s.id].text : ''} len={ANSWER_LEN} />
                <small className="rb-row-cap" aria-hidden={!on}>{on ? ANSWERS[s.id].cap : ' '}</small>
              </span>
              {on && !r.manual && <span className="rb-timer" key={r.pick} aria-hidden="true" />}
            </button>
          );
        })}
        <div className="rb-avisos" aria-live="off">
          <span className="rb-avisos-l">Avisos</span>
          <span className="rb-avisos-track">
            {TOASTS.map((t, i) => (
              <span key={t.title} style={{ '--i': i }}><i style={{ background: byId[t.system].color }} aria-hidden="true" />{t.title}<small>{t.meta}</small></span>
            ))}
          </span>
        </div>
      </div>

      <div className="rb-screen" style={{ '--line': r.system.color }}>
        <div className="rb-screen-bar">
          <span><i aria-hidden="true" />{r.system.name} <small>{r.system.area}</small></span>
          <a href={r.system.href} target="_blank" rel="noreferrer">{SISTEMAS_SECTION.demoCta} <Icon n="out" size={16} /></a>
        </div>
        <div className="rb-screen-body" key={r.pick}>
          <Demo />
        </div>
        <p className="rb-screen-url">{r.system.dom}</p>
      </div>
    </div>
  );
}

function Hero({ r }) {
  return (
    <section className="rb-hero" id="topo">
      <div className="rb-wrap">
        <div className="rb-hero-top">
          <h1 className="rb-h1">{HERO.title[0]}<br />{HERO.title[1]}<br />{HERO.title[2]}<span className="rb-dot">.</span></h1>
          <div className="rb-hero-copy">
            <p className="rb-lead">{HERO.lead}</p>
            <div className="rb-actions">
              <a className="rb-btn rb-btn--y" href="#sistemas">{HERO.primary} <Icon n="arrow" /></a>
              <a className="rb-btn rb-btn--line" href={WHATSAPP.href} target="_blank" rel="noreferrer"><Icon n="chat" /> {HERO.secondary}</a>
            </div>
            <p className="rb-note">{HERO.note}</p>
          </div>
        </div>
        <Board r={r} />
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section className="rb-day" aria-labelledby="rb-day-h">
      <div className="rb-wrap">
        <h2 className="rb-h2" id="rb-day-h">{TIMELINE.title}</h2>
        <ol className="rb-dep">
          {TIMELINE.events.map((e, i) => (
            <li key={e.t} style={{ '--line': byId[e.s].color, '--i': i }}>
              <span className="rb-dep-t"><Flap text={e.t} /></span>
              <span className="rb-dep-s"><i aria-hidden="true" />{byId[e.s].name}</span>
              <span className="rb-dep-x">{e.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Paper({ d }) {
  const p = d.paper;
  return (
    <div className={`rb-paper rb-paper--${d.id}`}>
      <span className="rb-scan" aria-hidden="true" />
      {d.id === 'nota' ? (
        <>
          <div className="rb-paper-top"><b>{p.kind}</b><span>{p.number}</span></div>
          <p className="rb-paper-f"><small>{p.issuerLabel}</small><mark>{p.issuer}</mark></p>
          <table className="rb-paper-t">
            <thead><tr>{p.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>{p.lines.map((l) => <tr key={l[1]}>{l.map((c, j) => <td key={j}>{j < 2 ? <mark>{c}</mark> : c}</td>)}</tr>)}</tbody>
          </table>
          <div className="rb-paper-foot">
            <p className="rb-paper-f"><small>VENCIMENTO</small><mark>{p.due}</mark></p>
            <p className="rb-paper-f rb-r"><small>VALOR TOTAL</small><mark className="rb-big">{p.total}</mark></p>
          </div>
        </>
      ) : (
        <>
          <div className="rb-paper-top"><b>{p.kind}</b><span>{p.bank ?? p.sub}</span></div>
          {p.fields.map(([k, v]) => <p className="rb-paper-f" key={k}><small>{k}</small><mark>{v}</mark></p>)}
        </>
      )}
    </div>
  );
}

function Ia({ r }) {
  const d = IA.docs.find((x) => x.id === r.doc);
  return (
    <section className="rb-ia" id="ia" aria-labelledby="rb-ia-h">
      <div className="rb-wrap">
        <div className="rb-split">
          <h2 className="rb-h2" id="rb-ia-h">{IA.title[0]}<br />{IA.title[1]}</h2>
          <p className="rb-lead">{IA.lead}</p>
        </div>
        <div className="rb-ia-box">
          <div className="rb-tabs" role="group" aria-label="Documento de exemplo">
            {IA.docs.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === r.doc} className={x.id === r.doc ? 'is-on' : ''} onClick={() => r.chooseDoc(x.id)}>
                {x.tab}
                {x.id === r.doc && !r.docManual && <span className="rb-timer rb-timer--doc" key={r.doc} aria-hidden="true" />}
              </button>
            ))}
          </div>
          <div className="rb-ia-stage">
            <div className="rb-ia-paper" key={d.id}><Paper d={d} /></div>
            <div className="rb-ia-arrow" aria-hidden="true"><Icon n="arrow" size={28} /></div>
            <div className="rb-result" aria-live="polite">
              <div className="rb-result-h"><b>{d.result.title}</b><span>{d.result.badge}</span></div>
              <ul>
                {d.result.rows.map(([k, v]) => (
                  <li key={d.id + k}><span>{k}</span><Flap text={v} className="rb-flap--sm" /></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <p className="rb-foot">{IA.footnote.pre}{IA.footnote.parts.map((x, i) => (x.b ? <strong key={i}>{x.b}</strong> : <span key={i}>{x.t}</span>))}</p>
      </div>
    </section>
  );
}

function Systems() {
  return (
    <section className="rb-sys" id="sistemas" aria-labelledby="rb-sys-h">
      <div className="rb-wrap">
        <div className="rb-split">
          <h2 className="rb-h2" id="rb-sys-h">{SISTEMAS_SECTION.title[0]}<br />{SISTEMAS_SECTION.title[1]}</h2>
          <p className="rb-lead">{SISTEMAS_SECTION.lead}</p>
        </div>
        <ul className="rb-plat">
          {SYSTEMS.map((s) => (
            <li key={s.id} style={{ '--line': s.color }}>
              <div className="rb-plat-sign">
                <h3>{s.name}</h3>
                <span>{s.area}</span>
              </div>
              <div className="rb-plat-pain">
                <p>{s.pain}</p>
                <p className="rb-plat-stat"><i aria-hidden="true" />{s.stat}</p>
              </div>
              <ul className="rb-checks">
                {s.features.map((f) => <li key={f}><Icon n="check" size={18} />{f}</li>)}
              </ul>
              <div className="rb-plat-cta">
                <a className="rb-link" href={s.href} target="_blank" rel="noreferrer">{SISTEMAS_SECTION.demoCta} <Icon n="out" size={16} /></a>
                {s.app && <a className="rb-link rb-link--quiet" href={s.href} target="_blank" rel="noreferrer">{SISTEMAS_SECTION.appCta}</a>}
              </div>
            </li>
          ))}
        </ul>
        <p className="rb-foot">{SISTEMAS_SECTION.footnote}</p>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className="rb-steps" id="comeco" aria-labelledby="rb-steps-h">
      <div className="rb-wrap">
        <h2 className="rb-h2" id="rb-steps-h">{STEPS.title[0]}<br />{STEPS.title[1]}</h2>
        <ol className="rb-route-list">
          {STEPS.items.map((s, i) => (
            <li key={s.title}>
              <span className="rb-stop" aria-hidden="true" />
              <span className="rb-step-n">Passo {i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function SobMedida() {
  const icons = ['tune', 'plug', 'code'];
  const pos = [[18, 20], [82, 20], [18, 80], [82, 80]];
  return (
    <section className="rb-sob" id="sob-medida" aria-labelledby="rb-sob-h">
      <div className="rb-wrap rb-sob-grid">
        <div>
          <h2 className="rb-h2" id="rb-sob-h">{SOB_MEDIDA.title[0]}<br />{SOB_MEDIDA.title[1]}</h2>
          <p className="rb-lead">{SOB_MEDIDA.lead}</p>
          <ul className="rb-sob-list">
            {SOB_MEDIDA.items.map((it, i) => (
              <li key={it.title}><span className="rb-sob-ic"><Icon n={icons[i]} /></span><span><b>{it.title}</b>{it.text}</span></li>
            ))}
          </ul>
          <div className="rb-actions">
            <a className="rb-btn rb-btn--y" href={WHATSAPP.projectHref} target="_blank" rel="noreferrer">{SOB_MEDIDA.cta} <Icon n="arrow" /></a>
            <span className="rb-note">{SOB_MEDIDA.ctaNote}</span>
          </div>
        </div>
        <figure className="rb-diagram" aria-label={`${SOB_MEDIDA.diagram.center}: ${SOB_MEDIDA.diagram.nodes.join(', ')}`}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {pos.map(([x, y], i) => <line key={i} x1="50" y1="50" x2={x} y2={y} className="rb-wire" style={{ '--i': i }} />)}
          </svg>
          {SOB_MEDIDA.diagram.nodes.map((n, i) => (
            <span key={n} className="rb-node" style={{ left: `${pos[i][0]}%`, top: `${pos[i][1]}%` }}>{n}</span>
          ))}
          <span className="rb-node rb-node--c"><Icon n="code" size={22} />{SOB_MEDIDA.diagram.center}</span>
        </figure>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="rb-faq" id="duvidas" aria-labelledby="rb-faq-h">
      <div className="rb-wrap rb-faq-grid">
        <h2 className="rb-h2" id="rb-faq-h">{FAQ.title[0]}<br />{FAQ.title[1]}</h2>
        <div className="rb-faq-list">
          {FAQ.items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<Icon n="chev" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Close() {
  return (
    <section className="rb-close" aria-labelledby="rb-close-h">
      <div className="rb-wrap rb-close-grid">
        <h2 className="rb-h1 rb-close-h" id="rb-close-h">{CLOSE.title[0]}<br />{CLOSE.title[1]}</h2>
        <div>
          <p className="rb-lead">{CLOSE.lead}</p>
          <div className="rb-actions">
            <a className="rb-btn rb-btn--k" href="#sistemas">{CLOSE.primary} <Icon n="arrow" /></a>
            <a className="rb-btn rb-btn--kline" href={WHATSAPP.href} target="_blank" rel="noreferrer"><Icon n="chat" /> {CLOSE.secondary}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  const r = useRotation();
  return (
    <div className="rb">
      <Header />
      <main>
        <Hero r={r} />
        <Timeline />
        <Ia r={r} />
        <Systems />
        <Steps />
        <SobMedida />
        <Faq />
        <Close />
      </main>
      <footer className="rb-footer">
        <div className="rb-wrap rb-footer-in">
          <div><b>{FOOTER.brand}</b><span>{FOOTER.legal}</span></div>
          <p>{FOOTER.disclaimer}</p>
        </div>
      </footer>
    </div>
  );
}
