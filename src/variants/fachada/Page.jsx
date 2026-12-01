import { Fragment, useEffect, useRef, useState } from 'react';
import {
  WHATSAPP, NAV, HERO, TOASTS, SYSTEMS, TIMELINE, IA, SISTEMAS_SECTION, STEPS, SOB_MEDIDA, FAQ, CLOSE, FOOTER,
} from '../../shared/content.js';
import { useRotation } from '../../shared/useRotation.js';
import { Icon, SCREENS } from './parts.jsx';
import './page.css';

const SYS = Object.fromEntries(SYSTEMS.map((s) => [s.id, s]));
const DAY_START = 7 * 60 + 58; // 07:58, first event of the day
const DAY_END = 17 * 60 + 45; // 17:45, last event
const toMin = (t) => +t.slice(0, 2) * 60 + +t.slice(3);
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.round(m) % 60).padStart(2, '0')}`;

const Lines = ({ lines }) => lines.map((l, i) => <Fragment key={i}>{i > 0 && <br />}{l}</Fragment>);

function useShutter() {
  const root = useRef(null);
  const shop = useRef(null);
  const clock = useRef(null);
  const clockEvt = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 960px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)');
    const sync = () => setLive(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    let raf = 0;
    const events = TIMELINE.events.map((e) => ({ ...e, m: toMin(e.t) }));
    const frame = () => {
      raf = 0;
      const vh = window.innerHeight;
      if (shop.current) {
        const r = shop.current.getBoundingClientRect();
        const travel = Math.max(1, r.height - vh);
        const p = Math.min(1, Math.max(0, -r.top / (travel * 0.78))); // fully open a little before the stage releases
        shop.current.style.setProperty('--p', p.toFixed(4));
      }
      // The page's scroll is one working day: 07:58 at the top, 17:45 at the footer.
      const doc = document.documentElement;
      const q = Math.min(1, Math.max(0, window.scrollY / Math.max(1, doc.scrollHeight - vh)));
      const m = DAY_START + q * (DAY_END - DAY_START);
      if (clock.current) clock.current.textContent = hhmm(m);
      if (clockEvt.current) {
        const e = [...events].reverse().find((x) => x.m <= m + 0.5) || events[0];
        const txt = `${SYS[e.s].name}: ${e.text}`;
        if (clockEvt.current.textContent !== txt) clockEvt.current.textContent = txt;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };
    frame();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [live]);

  return { root, shop, clock, clockEvt, live };
}

function useTicker(n, ms) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(t);
  }, [n, ms]);
  return i;
}

function Header({ clock, clockEvt }) {
  return (
    <header className="fa-fascia">
      <div className="fa-wrap fa-fascia-in">
        <a className="fa-brand" href="#topo" aria-label="LP Gestão, início">LP Gestão</a>
        <p className="fa-clock" aria-hidden="true">
          <Icon name="sun" size={16} />
          <span ref={clock} className="fa-num">07:58</span>
          <span ref={clockEvt} className="fa-clock-evt" />
        </p>
        <nav className="fa-nav" aria-label="Seções">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <a className="fa-btn fa-btn-paint fa-btn-sm" href={WHATSAPP.href} target="_blank" rel="noopener noreferrer">Fale conosco</a>
        </nav>
      </div>
    </header>
  );
}

function Shutter() {
  return (
    <div className="fa-shutter">
      <div className="fa-wrap fa-shutter-in">
        <h1 className="fa-sign">
          <span>{HERO.title[0]}</span>
          <span>{HERO.title[1]}</span>
          <span>{HERO.title[2]}<i>.</i></span>
        </h1>
        <div className="fa-shutter-copy">
          <p className="fa-lead">{HERO.lead}</p>
          <div className="fa-actions">
            <a className="fa-btn fa-btn-paint" href="#sistemas">{HERO.primary}<Icon name="arrow" size={18} /></a>
            <a className="fa-btn fa-btn-ghost" href={WHATSAPP.href} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} />{HERO.secondary}</a>
          </div>
          <p className="fa-note">{HERO.note}</p>
        </div>
      </div>
      <ul className="fa-services" aria-label="O que a LP Gestão cobre">
        {SYSTEMS.map((s) => <li key={s.id}>{s.area}</li>)}
      </ul>
      <div className="fa-lockbar" aria-hidden="true">
        <span className="fa-handle" /><span className="fa-lock" /><span className="fa-handle" />
      </div>
    </div>
  );
}

function Interior({ rot }) {
  const day = useTicker(TIMELINE.events.length, 3200);
  const s = rot.system;
  return (
    <div className="fa-interior" id="ver">
      <div className="fa-wrap fa-interior-in">
        <div className="fa-picker" onMouseEnter={rot.hoverIn} onMouseLeave={rot.hoverOut} data-manual={rot.manual ? '1' : '0'}>
          {SYSTEMS.map((x) => {
            const on = x.id === rot.pick;
            return (
              <button key={x.id} type="button" className="fa-q" aria-pressed={on} onClick={() => rot.choose(x.id)} style={{ '--c': x.color }}>
                <span className="fa-q-ic"><Icon name={x.id} size={20} /></span>
                <span className="fa-q-tx"><b>{x.question}</b><small>{x.name} responde</small></span>
                {on && !rot.manual && <span key={rot.pick} className="fa-q-timer" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
        <div className="fa-screen-wrap">
          <div className="fa-screen" style={{ '--c': s.color }} aria-live="polite">
            <div className="fa-screen-bar">
              <span className="fa-dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="fa-dom">{s.dom}</span>
              <a className="fa-link" href={s.href} target="_blank" rel="noopener noreferrer">{SISTEMAS_SECTION.demoCta}<Icon name="out" size={16} /></a>
            </div>
            <div className="fa-screen-stack">
              {SYSTEMS.map((x) => {
                const Scr = SCREENS[x.id];
                const on = x.id === rot.pick;
                return (
                  <div key={x.id} className="fa-scr" data-on={on ? '1' : '0'} data-was={x.id === rot.prev && !on ? '1' : '0'} aria-hidden={!on}>
                    <Scr c={x.color} />
                  </div>
                );
              })}
            </div>
          </div>
          {TOASTS.map((t, i) => (
            <div key={t.title} className={`fa-toast fa-toast-${i}`} style={{ '--c': SYS[t.system].color }} aria-hidden="true">
              <span className="fa-toast-ic"><Icon name={t.system} size={16} /></span>
              <span><b>{t.title}</b><small>{t.meta}</small></span>
            </div>
          ))}
        </div>
      </div>
      <div className="fa-daystrip">
        <div className="fa-wrap fa-daystrip-in">
          <span className="fa-daystrip-l">{TIMELINE.title}</span>
          <ol className="fa-daylist" style={{ '--d': day }}>
            {TIMELINE.events.map((e, i) => (
              <li key={i} aria-hidden={i !== day} style={{ '--c': SYS[e.s].color }}>
                <span className="fa-num">{e.t}</span><b>{SYS[e.s].name}</b><span>{e.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function Paper({ doc }) {
  const p = doc.paper;
  if (doc.id === 'nota') {
    return (
      <div className="fa-paper">
        <div className="fa-paper-h"><b>{p.kind}</b><span>{p.number}</span></div>
        <small>{p.issuerLabel}</small>
        <p className="fa-paper-hl">{p.issuer}</p>
        <table>
          <thead><tr>{p.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{p.lines.map((l) => <tr key={l[1]}>{l.map((x, j) => <td key={j}><span className={j < 2 ? 'fa-paper-hl' : undefined}>{x}</span></td>)}</tr>)}</tbody>
        </table>
        <div className="fa-paper-foot">
          <span><small>VENCIMENTO</small><b className="fa-paper-hl">{p.due}</b></span>
          <span><small>VALOR TOTAL</small><b className="fa-paper-hl fa-paper-total">{p.total}</b></span>
        </div>
      </div>
    );
  }
  return (
    <div className={`fa-paper fa-paper-${doc.id}`}>
      <div className="fa-paper-h"><b>{p.kind}</b><span>{p.bank || p.sub}</span></div>
      <dl>{p.fields.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><span className="fa-paper-hl">{v}</span></dd></div>)}</dl>
    </div>
  );
}

function IASection({ rot }) {
  const doc = IA.docs.find((d) => d.id === rot.doc);
  return (
    <section className="fa-sec fa-ia" id="ia" aria-labelledby="fa-ia-t">
      <div className="fa-wrap">
        <div className="fa-split">
          <h2 id="fa-ia-t" className="fa-h2"><Lines lines={IA.title} /></h2>
          <p className="fa-lead">{IA.lead}</p>
        </div>
        <div className="fa-bench">
          <div className="fa-tabs" role="group" aria-label="Documento de exemplo">
            {IA.docs.map((d) => (
              <button key={d.id} type="button" className="fa-tab" aria-pressed={d.id === rot.doc} onClick={() => rot.chooseDoc(d.id)}>
                <Icon name="camera" size={18} />{d.tab}
                {d.id === rot.doc && !rot.docManual && <span key={d.id} className="fa-tab-timer" aria-hidden="true" />}
              </button>
            ))}
          </div>
          <div className="fa-bench-row" key={doc.id}>
            <div className="fa-paper-wrap"><Paper doc={doc} /><span className="fa-scan" aria-hidden="true" /></div>
            <div className="fa-flow" aria-hidden="true"><Icon name="spark" size={22} /><span /></div>
            <div className="fa-result">
              <div className="fa-result-h"><span className="fa-result-ic"><Icon name="spark" size={16} /></span><b>{doc.result.title}</b><span className="fa-tag">{doc.result.badge}</span></div>
              <ul>{doc.result.rows.map(([k, v], i) => <li key={k} style={{ '--i': i }}><span>{k}</span><b className="fa-num">{v}</b></li>)}</ul>
            </div>
          </div>
        </div>
        <p className="fa-foot">{IA.footnote.pre}{IA.footnote.parts.map((x, i) => (x.b ? <strong key={i}>{x.b}</strong> : <Fragment key={i}>{x.t}</Fragment>))}</p>
      </div>
    </section>
  );
}

function Systems() {
  return (
    <section className="fa-sec fa-systems" id="sistemas" aria-labelledby="fa-sys-t">
      <div className="fa-wrap">
        <div className="fa-split">
          <h2 id="fa-sys-t" className="fa-h2"><Lines lines={SISTEMAS_SECTION.title} /></h2>
          <p className="fa-lead">{SISTEMAS_SECTION.lead}</p>
        </div>
        <div className="fa-signs">
          {SYSTEMS.map((s) => (
            <article key={s.id} className="fa-board" style={{ '--c': s.color }}>
              <div className="fa-board-id">
                <span className="fa-board-ic"><Icon name={s.id} size={24} /></span>
                <h3><span className="fa-board-name">{s.name}</span><span className="fa-board-area">{s.area}</span></h3>
                <p>{s.pain}</p>
                <span className="fa-chip"><i />{s.stat}</span>
              </div>
              <ul className="fa-checks">
                {s.features.map((f) => <li key={f}><Icon name="check" size={18} />{f}</li>)}
              </ul>
              <div className="fa-board-cta">
                <a className="fa-btn fa-btn-paint fa-btn-sm" href={s.href} target="_blank" rel="noopener noreferrer">{SISTEMAS_SECTION.demoCta}<Icon name="out" size={16} /></a>
                {s.app && <a className="fa-link" href={s.href} target="_blank" rel="noopener noreferrer">{SISTEMAS_SECTION.appCta}</a>}
              </div>
            </article>
          ))}
        </div>
        <p className="fa-foot">{SISTEMAS_SECTION.footnote}</p>
      </div>
    </section>
  );
}

const STEP_ICONS = ['play', 'message', 'import', 'done'];

function Steps() {
  return (
    <section className="fa-sec fa-steps" id="comeco" aria-labelledby="fa-steps-t">
      <div className="fa-wrap">
        <h2 id="fa-steps-t" className="fa-h2"><Lines lines={STEPS.title} /></h2>
        <ol className="fa-steplist">
          {STEPS.items.map((s, i) => (
            <li key={s.title}>
              <span className="fa-step-n" aria-hidden="true">{i + 1}</span>
              <span className="fa-step-ic"><Icon name={STEP_ICONS[i]} size={20} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const SOB_ICONS = ['sliders', 'plug', 'code'];
const NODE_ICONS = ['screen', 'sheet', 'bank', 'chat'];

function SobMedida() {
  const d = SOB_MEDIDA.diagram;
  return (
    <section className="fa-sec fa-sob" id="sob-medida" aria-labelledby="fa-sob-t">
      <div className="fa-wrap fa-sob-in">
        <div>
          <h2 id="fa-sob-t" className="fa-h2"><Lines lines={SOB_MEDIDA.title} /></h2>
          <p className="fa-lead">{SOB_MEDIDA.lead}</p>
          <ul className="fa-sob-list">
            {SOB_MEDIDA.items.map((x, i) => (
              <li key={x.title}><span className="fa-step-ic"><Icon name={SOB_ICONS[i]} size={20} /></span><span><b>{x.title}</b>{x.text}</span></li>
            ))}
          </ul>
          <div className="fa-actions">
            <a className="fa-btn fa-btn-paint" href={WHATSAPP.projectHref} target="_blank" rel="noopener noreferrer">{SOB_MEDIDA.cta}<Icon name="arrow" size={18} /></a>
            <span className="fa-note">{SOB_MEDIDA.ctaNote}</span>
          </div>
        </div>
        <figure className="fa-diagram" aria-label={`${d.center}: ligado a ${d.nodes.join(', ')}`}>
          <svg className="fa-diagram-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M18 18 L50 50 M82 18 L50 50 M18 82 L50 50 M82 82 L50 50" />
          </svg>
          {d.nodes.map((n, i) => (
            <span key={n} className={`fa-node fa-node-${i}`}><span className="fa-node-ic"><Icon name={NODE_ICONS[i]} size={20} /></span>{n}</span>
          ))}
          <span className="fa-node-center"><Icon name="code" size={26} />{d.center}</span>
        </figure>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="fa-sec fa-faq" id="duvidas" aria-labelledby="fa-faq-t">
      <div className="fa-wrap fa-faq-in">
        <h2 id="fa-faq-t" className="fa-h2"><Lines lines={FAQ.title} /></h2>
        <div className="fa-faq-list">
          {FAQ.items.map((x) => (
            <details key={x.q}>
              <summary><span>{x.q}</span><Icon name="chevron" size={20} className="fa-chev" /></summary>
              <p>{x.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  const rot = useRotation();
  const { root, shop, clock, clockEvt, live } = useShutter();

  useEffect(() => { document.title = 'LP Gestão: pare de tocar a empresa no escuro'; }, []);

  return (
    <div className="fa" ref={root} id="topo">
      <a className="fa-skip" href="#ver">Pular para a demonstração</a>
      <Header clock={clock} clockEvt={clockEvt} />
      <main>
        <div className="fa-shop" ref={shop} data-live={live ? '1' : '0'}>
          <div className="fa-stage">
            <Interior rot={rot} />
            <Shutter />
          </div>
        </div>
        <IASection rot={rot} />
        <Systems />
        <Steps />
        <SobMedida />
        <Faq />
        <section className="fa-close" aria-labelledby="fa-close-t">
          <div className="fa-wrap fa-close-in">
            <h2 id="fa-close-t" className="fa-close-t"><Lines lines={CLOSE.title} /></h2>
            <div>
              <p>{CLOSE.lead}</p>
              <div className="fa-actions">
                <a className="fa-btn fa-btn-ink" href="#sistemas">{CLOSE.primary}<Icon name="arrow" size={18} /></a>
                <a className="fa-btn fa-btn-inkline" href={WHATSAPP.href} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} />{CLOSE.secondary}</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="fa-footer">
        <div className="fa-wrap fa-footer-in">
          <div><b className="fa-brand">{FOOTER.brand}</b><small>{FOOTER.legal}</small></div>
          <p>{FOOTER.disclaimer}</p>
        </div>
      </footer>
    </div>
  );
}
