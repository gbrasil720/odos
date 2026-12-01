import './page.css';
import Icon from './Icon.jsx';
import { PANELS } from './Demos.jsx';
import { useRotation } from '../../shared/useRotation.js';
import {
  WHATSAPP, NAV, HERO, TOASTS, SYSTEMS, TIMELINE, IA, SISTEMAS_SECTION,
  STEPS, SOB_MEDIDA, FAQ, CLOSE, FOOTER,
} from '../../shared/content.js';

const SYS = Object.fromEntries(SYSTEMS.map((s) => [s.id, s]));
const Lines = ({ parts }) => parts.map((p, i) => <span className="ln" key={i}>{p}</span>);

function Header() {
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <a href="#topo" className="brand"><span className="brand-mark" aria-hidden="true" />LP Gestão</a>
        <nav aria-label="Principal" className="nav">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <a className="btn btn-pri btn-sm" href={WHATSAPP.href} target="_blank" rel="noopener noreferrer">Fale conosco</a>
      </div>
    </header>
  );
}

function Hero({ r }) {
  const sys = r.system;
  return (
    <section className="hero" id="topo" style={{ '--sys': sys.color }}>
      <div className="wrap hero-copy">
        <h1 className="h-display"><Lines parts={HERO.title} /><span className="dot-y">.</span></h1>
        <p className="lead">{HERO.lead}</p>
        <div className="ctas">
          <a className="btn btn-pri" href="#sistemas">{HERO.primary}<Icon name="arrow" size={18} /></a>
          <a className="btn btn-sec" href={WHATSAPP.href} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} />{HERO.secondary}</a>
        </div>
        <p className="note">{HERO.note}</p>
      </div>

      <div className="wrap stage">
        <div className="halo" aria-hidden="true" />
        <div className="win" onMouseEnter={r.hoverIn} onMouseLeave={r.hoverOut}>
          <div className="q-list" role="group" aria-label="Perguntas que o sistema responde">
            {SYSTEMS.map((s) => {
              const on = s.id === r.pick;
              return (
                <button key={s.id} type="button" className={on ? 'q is-on' : 'q'} aria-pressed={on} onClick={() => r.choose(s.id)} style={{ '--c': s.color }}>
                  <span className="q-ic"><Icon name={s.id} size={18} /></span>
                  <span className="q-txt">
                    <span className="q-q">{s.question}</span>
                    <span className="q-by">{s.name} responde</span>
                  </span>
                  {on && !r.manual && <span key={r.pick} className="q-timer" aria-hidden="true" onAnimationEnd={r.next} />}
                </button>
              );
            })}
          </div>
          <div className="pane">
            <div className="pane-bar">
              <span className="url"><span className="url-dot" aria-hidden="true" />{sys.dom}</span>
              <a className="link-y" href={sys.href} target="_blank" rel="noopener noreferrer">Abrir demonstração<Icon name="out" size={16} /></a>
            </div>
            <div className="panels" aria-live="polite">
              {SYSTEMS.map((s) => {
                const P = PANELS[s.id];
                const on = s.id === r.pick;
                const was = s.id === r.prev && !on;
                return (
                  <div key={s.id} className={`panel${on ? ' is-on' : was ? ' was-on' : ''}`} aria-hidden={!on} inert={on ? undefined : ''} style={{ '--c': s.color }}>
                    <P />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        {TOASTS.map((t, i) => (
          <div key={t.title} className={`toast toast-${i}`} style={{ '--c': SYS[t.system].color }}>
            <span className="toast-ic"><Icon name={t.system} size={16} /></span>
            <span><strong>{t.title}</strong><span>{t.meta}</span></span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Timeline() {
  const ev = TIMELINE.events;
  return (
    <section className="tl" aria-label={TIMELINE.title}>
      <div className="tl-label"><span className="live-dot" aria-hidden="true" />{TIMELINE.title}</div>
      <div className="tl-viewport">
        <ol className="tl-track">
          {[...ev, ...ev].map((e, i) => (
            <li key={i} aria-hidden={i >= ev.length || undefined} style={{ '--c': SYS[e.s].color }}>
              <span className="num">{e.t}</span><strong>{SYS[e.s].name}</strong><span>{e.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Paper({ d }) {
  const p = d.paper;
  if (d.id === 'nota') {
    return (
      <div className="paper">
        <div className="pp-top"><strong>{p.kind}</strong><span className="num">{p.number}</span></div>
        <div className="pp-f"><span>{p.issuerLabel}</span><mark>{p.issuer}</mark></div>
        <table className="pp-tbl">
          <thead><tr>{p.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{p.lines.map((l, i) => <tr key={l[1]} style={{ '--i': i }}>{l.map((c, j) => <td key={j}>{j < 2 ? <mark>{c}</mark> : c}</td>)}</tr>)}</tbody>
        </table>
        <div className="pp-foot">
          <div className="pp-f"><span>VENCIMENTO</span><mark>{p.due}</mark></div>
          <div className="pp-f pp-r"><span>VALOR TOTAL</span><mark className="pp-big">{p.total}</mark></div>
        </div>
      </div>
    );
  }
  return (
    <div className={`paper paper-${d.id}`}>
      <div className="pp-top"><strong>{p.kind}</strong><span>{p.bank || p.sub}</span></div>
      {p.fields.map(([k, v]) => <div className="pp-f" key={k}><span>{k}</span><mark>{v}</mark></div>)}
      {d.id === 'boleto' && <div className="pp-barcode" aria-hidden="true" />}
    </div>
  );
}

function IASection({ r }) {
  const d = IA.docs.find((x) => x.id === r.doc);
  return (
    <section className="sec" id="ia">
      <div className="wrap">
        <div className="sec-head split">
          <h2 className="h2"><Lines parts={IA.title} /></h2>
          <p className="lead">{IA.lead}</p>
        </div>
        <div className="ia">
          <div className="tabs" role="group" aria-label="Tipo de documento">
            {IA.docs.map((x) => (
              <button key={x.id} type="button" className={x.id === r.doc ? 'tab is-on' : 'tab'} aria-pressed={x.id === r.doc} onClick={() => r.chooseDoc(x.id)}>{x.tab}</button>
            ))}
          </div>
          <div className="ia-body" key={d.id}>
            <div className="ia-doc">
              <Paper d={d} />
              <span className="scan" aria-hidden="true" />
            </div>
            <div className="ia-arrow" aria-hidden="true"><Icon name="sparkle" size={18} /></div>
            <div className="ia-res">
              <div className="pn-head"><span className="pn-title">{d.result.title}</span><span className="tag tag-ai">{d.result.badge}</span></div>
              <ul className="rows">
                {d.result.rows.map(([k, v], i) => (
                  <li key={k} style={{ '--i': i }}><span className="r-main">{k}</span><span className={v.startsWith('+') ? 'num pos' : 'num'}>{v}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <p className="foot">
          {IA.footnote.pre}{IA.footnote.parts.map((p, i) => (p.b ? <strong key={i}>{p.b}</strong> : <span key={i}>{p.t}</span>))}
        </p>
      </div>
    </section>
  );
}

function Sistemas() {
  return (
    <section className="sec sec-alt" id="sistemas">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="h2"><Lines parts={SISTEMAS_SECTION.title} /></h2>
          <p className="lead narrow">{SISTEMAS_SECTION.lead}</p>
        </div>
        <ul className="sys">
          {SYSTEMS.map((s) => (
            <li key={s.id} className="sys-row" style={{ '--c': s.color }}>
              <div className="sys-id">
                <span className="sys-ic"><Icon name={s.id} size={22} /></span>
                <div>
                  <h3 className="sys-name">{s.name}<span>{s.area}</span></h3>
                  <p className="sys-pain">{s.pain}</p>
                  <span className="chip"><span className="chip-dot" aria-hidden="true" />{s.stat}</span>
                </div>
              </div>
              <ul className="sys-feat">
                {s.features.map((f) => <li key={f}><Icon name="check" size={16} />{f}</li>)}
              </ul>
              <div className="sys-cta">
                <a className="btn btn-sec btn-sm" href={s.href} target="_blank" rel="noopener noreferrer">{SISTEMAS_SECTION.demoCta}<Icon name="out" size={16} /></a>
                {s.app && <a className="link-quiet" href={s.href} target="_blank" rel="noopener noreferrer">{SISTEMAS_SECTION.appCta}</a>}
              </div>
            </li>
          ))}
        </ul>
        <p className="foot">{SISTEMAS_SECTION.footnote}</p>
      </div>
    </section>
  );
}

const STEP_ICONS = ['play', 'users', 'download', 'check'];

function Steps() {
  return (
    <section className="sec" id="comeco">
      <div className="wrap">
        <div className="sec-head"><h2 className="h2"><Lines parts={STEPS.title} /></h2></div>
        <ol className="steps">
          {STEPS.items.map((s, i) => (
            <li key={s.title}>
              <span className="step-ic"><Icon name={STEP_ICONS[i]} size={18} /></span>
              <span className="step-n">Passo {i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const SM_ICONS = ['sliders', 'link', 'code'];
const NODE_ICONS = ['db', 'sheet', 'bank', 'chat'];

function SobMedida() {
  return (
    <section className="sec sec-alt" id="sob-medida">
      <div className="wrap sm">
        <div>
          <h2 className="h2"><Lines parts={SOB_MEDIDA.title} /></h2>
          <p className="lead">{SOB_MEDIDA.lead}</p>
          <ul className="sm-list">
            {SOB_MEDIDA.items.map((it, i) => (
              <li key={it.title}><span className="sm-ic"><Icon name={SM_ICONS[i]} size={18} /></span><span><strong>{it.title}</strong>{it.text}</span></li>
            ))}
          </ul>
          <div className="ctas">
            <a className="btn btn-pri" href={WHATSAPP.projectHref} target="_blank" rel="noopener noreferrer">{SOB_MEDIDA.cta}<Icon name="arrow" size={18} /></a>
            <span className="note">{SOB_MEDIDA.ctaNote}</span>
          </div>
        </div>
        <div className="dia" role="img" aria-label={`${SOB_MEDIDA.diagram.center} ligado a: ${SOB_MEDIDA.diagram.nodes.join(', ')}`}>
          <svg className="dia-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {[[18, 20], [82, 20], [18, 80], [82, 80]].map(([x, y]) => <line key={x + '-' + y} x1="50" y1="50" x2={x} y2={y} className="dia-l" />)}
          </svg>
          {SOB_MEDIDA.diagram.nodes.map((n, i) => (
            <div key={n} className={`dia-n dia-n${i}`}><span className="dia-ic"><Icon name={NODE_ICONS[i]} size={18} /></span>{n}</div>
          ))}
          <div className="dia-c"><span className="dia-core"><Icon name="code" size={24} /></span>{SOB_MEDIDA.diagram.center}</div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="sec" id="duvidas">
      <div className="wrap faq">
        <h2 className="h2"><Lines parts={FAQ.title} /></h2>
        <div className="faq-list">
          {FAQ.items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}<Icon name="chevron" size={18} className="chev" /></summary>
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
    <section className="close">
      <div className="wrap close-in">
        <h2 className="h-close"><Lines parts={CLOSE.title} /></h2>
        <div>
          <p>{CLOSE.lead}</p>
          <div className="ctas">
            <a className="btn btn-ink" href="#sistemas">{CLOSE.primary}<Icon name="arrow" size={18} /></a>
            <a className="btn btn-ink-o" href={WHATSAPP.href} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} />{CLOSE.secondary}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  const r = useRotation();
  return (
    <div className="sx">
      <Header />
      <main>
        <Hero r={r} />
        <Timeline />
        <IASection r={r} />
        <Sistemas />
        <Steps />
        <SobMedida />
        <Faq />
        <Close />
      </main>
      <footer className="ftr">
        <div className="wrap ftr-in">
          <div><strong>{FOOTER.brand}</strong><span>{FOOTER.legal}</span></div>
          <p>{FOOTER.disclaimer}</p>
        </div>
      </footer>
    </div>
  );
}
