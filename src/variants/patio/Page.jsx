import {
  WHATSAPP, SYSTEMS, IA, STEPS, SOB_MEDIDA, FAQ, CLOSE, FOOTER, LOGOS, BRAND, SYSTEM_FACTS,
} from '../../shared/content.js';
import { useRotation } from '../../shared/useRotation.js';
import './page.css';

const pad = (n) => String(n).padStart(2, '0');

/* ---------- pictograms: one 2px stroke, 24 grid ---------- */
const P = {
  artha: <><path d="M4 19h16" /><path d="M6 16l4-5 3 3 5-7" /><path d="M15 7h3v3" /></>,
  squadra: <><circle cx="9" cy="7.5" r="3" /><path d="M3.5 19c.6-3.4 2.8-5.5 5.5-5.5s4.9 2.1 5.5 5.5" /><circle cx="17" cy="9" r="2.2" /><path d="M16 13.6c2.5.1 4 1.9 4.5 5.4" /></>,
  merks: <><path d="M3 5h2.5l2 10h10l2-7H6.6" /><circle cx="9" cy="19" r="1.4" /><circle cx="16.5" cy="19" r="1.4" /></>,
  odos: <><path d="M2.5 7h11v9h-11z" /><path d="M13.5 10h4l3 3v3h-7" /><circle cx="6.5" cy="17.5" r="1.8" /><circle cx="16.5" cy="17.5" r="1.8" /></>,
  pin: <><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></>,
  promotor: <><circle cx="10" cy="7" r="3" /><path d="M4 19.5c.6-3.6 3-5.8 6-5.8 1.2 0 2.3.3 3.2 1" /><path d="M14.5 18l2 2 4-4.5" /></>,
};
function Picto({ id, size = 28 }) {
  return (
    <svg className="pt-picto" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[id]}</svg>
  );
}
const Arrow = ({ dir = 'right' }) => (
  <svg className={`pt-arrow pt-arrow-${dir}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>
);
const Out = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
);
const Wa = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-3.9-1L4 20z" /><path d="M9 9.5c.3 2 1.8 3.8 4 4.6l1.2-1.1 1.8.9c-.3 1.2-1.2 1.6-2.2 1.4-3-.6-5.4-3-5.9-5.9-.2-1 .3-1.9 1.4-2.2l.9 1.8z" /></svg>
);
const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
/* Painted floor arrow (filled chevron shape, like road paint) */
const FloorArrow = () => (
  <svg className="pt-floorarrow" viewBox="0 0 40 64" aria-hidden="true"><path d="M14 0h12v38h12L20 64 2 38h12z" /></svg>
);

/* ---------- hero yard: six docks converging on "Seu negócio" ---------- */
// Coordinates in a 1200×520 floor; boxes are positioned in % of the same frame.
const YARD = [
  { x: 40, y: 0 }, { x: 460, y: 0 }, { x: 880, y: 0 },
  { x: 40, y: 380 }, { x: 460, y: 380 }, { x: 880, y: 380 },
];
const LANES = [
  'M200 140 V260 H470', 'M600 140 V200', 'M1000 140 V260 H730',
  'M200 380 V260', 'M600 380 V320', 'M1000 380 V260',
];

function Yard() {
  return (
    <div className="pt-yard">
      <svg className="pt-yard-lanes" viewBox="0 0 1200 520" aria-hidden="true">
        {LANES.map((d, i) => (
          <g key={i} style={{ '--i': i }}>
            <path className="pt-lane-bed" d={d} />
            <path className="pt-lane-paint" d={d} pathLength="1" />
          </g>
        ))}
        <path className="pt-yard-hatch" d="M470 200h260v120H470z" />
      </svg>
      {SYSTEMS.map((s, i) => (
        <a key={s.id} className="pt-dock" href={`#doca-${s.id}`} style={{ left: `${(YARD[i].x / 1200) * 100}%`, top: `${(YARD[i].y / 520) * 100}%` }}>
          <span className="pt-dock-no">Doca {pad(i + 1)}</span>
          <img src={LOGOS[s.id]} alt={s.name} width="180" height="50" loading="eager" />
          <span className="pt-dock-area">{s.area}</span>
        </a>
      ))}
      <div className="pt-hub">
        <span className="pt-hub-t">{BRAND.hub.title}</span>
        <span className="pt-hub-s">{BRAND.hub.sub}</span>
      </div>
    </div>
  );
}

/* ---------- receiving dock: doc arrives → conferido → lançado ---------- */
function paperChecks(doc) {
  const p = doc.paper;
  if (doc.id === 'nota') return [['Fornecedor', p.issuer], ['Itens', `${p.lines.length} linhas lidas`], ['Valor', p.total], ['Vencimento', p.due]];
  return p.fields.map(([k, v]) => [k.charAt(0) + k.slice(1).toLowerCase(), v]);
}

function Paper({ doc }) {
  const p = doc.paper;
  if (doc.id === 'nota') {
    return (
      <div className="pt-paper">
        <div className="pt-paper-top"><b>{p.kind}</b><span>{p.number}</span></div>
        <div className="pt-paper-k">{p.issuerLabel}</div>
        <div className="pt-paper-v pt-mark">{p.issuer}</div>
        <table>
          <thead><tr>{p.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{p.lines.map((l) => <tr key={l[1]}>{l.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
        </table>
        <div className="pt-paper-foot">
          <div><div className="pt-paper-k">VENCIMENTO</div><div className="pt-mark">{p.due}</div></div>
          <div className="pt-r"><div className="pt-paper-k">VALOR TOTAL</div><div className="pt-mark pt-big">{p.total}</div></div>
        </div>
      </div>
    );
  }
  return (
    <div className={`pt-paper pt-paper-${doc.id}`}>
      <div className="pt-paper-top"><b>{p.kind}</b><span>{p.bank || p.sub}</span></div>
      {p.fields.map(([k, v]) => (
        <div key={k} className="pt-paper-row"><span className="pt-paper-k">{k}</span><span className="pt-mark">{v}</span></div>
      ))}
      {doc.id === 'boleto' && <div className="pt-barcode" aria-hidden="true" />}
    </div>
  );
}

function Receiving() {
  const r = useRotation();
  const doc = IA.docs.find((d) => d.id === r.doc);
  return (
    <section className="pt-sec" id="ia" aria-labelledby="ia-h">
      <Fork />
      <div className="pt-head">
        <h2 id="ia-h">{IA.title[0]} <em>{IA.title[1]}</em></h2>
        <p className="pt-lead">{IA.lead}</p>
      </div>

      <div className="pt-tabs" role="group" aria-label="Documento de exemplo">
        {IA.docs.map((d) => (
          <button key={d.id} type="button" className="pt-tab" aria-pressed={d.id === r.doc} onClick={() => r.chooseDoc(d.id)}>
            {d.tab}
          </button>
        ))}
      </div>

      <div className="pt-dockline" key={doc.id}>
        <div className="pt-stage">
          <div className="pt-stage-label"><span>1</span> Chegou</div>
          <Paper doc={doc} />
        </div>
        <div className="pt-belt" aria-hidden="true"><FloorArrow /></div>
        <div className="pt-stage">
          <div className="pt-stage-label"><span>2</span> Conferido pela IA</div>
          <ul className="pt-checks">
            {paperChecks(doc).map(([k, v], i) => (
              <li key={k} style={{ '--i': i }}><Check /><span className="pt-checks-k">{k}</span><span className="pt-checks-v">{v}</span></li>
            ))}
          </ul>
        </div>
        <div className="pt-belt" aria-hidden="true"><FloorArrow /></div>
        <div className="pt-stage">
          <div className="pt-stage-label"><span>3</span> {doc.result.title}</div>
          <dl className="pt-result">
            {doc.result.rows.map(([k, v], i) => (
              <div key={k} style={{ '--i': i + 4 }}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <span className="pt-tag">{doc.result.badge}</span>
        </div>
      </div>

      <p className="pt-foot">
        {IA.footnote.pre}
        {IA.footnote.parts.map((x, i) => (x.b ? <b key={i}>{x.b}</b> : <span key={i}>{x.t}</span>))}
      </p>
    </section>
  );
}

/* stub arrow from the guide lane into a section */
const Fork = () => <span className="pt-fork" aria-hidden="true"><Arrow /></span>;

export default function Page() {
  return (
    <div className="pt">
      <a className="pt-skip" href="#solucoes">Pular para as soluções</a>
      <header className="pt-top">
        <div className="pt-top-in">
          <a href="#topo" className="pt-brand"><img src={LOGOS.lp} alt="LP Gestão, Tecnologia e Negócios" width="150" height="35" /></a>
          <nav aria-label="Principal" className="pt-nav">
            <a href="#solucoes">Soluções</a>
            <a href="#ia">IA</a>
            <a href="#implantacao">Implantação</a>
            <a href="#projetos">Projetos</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <a className="pt-btn pt-btn-y pt-btn-sm" href={WHATSAPP.href} target="_blank" rel="noopener noreferrer">Fale conosco</a>
        </div>
      </header>

      <main className="pt-floor" id="topo">
        <div className="pt-guide" aria-hidden="true"><span className="pt-guide-paint" /></div>

        {/* HERO */}
        <section className="pt-hero" aria-labelledby="hero-h">
          <div className="pt-hero-copy">
            <h1 id="hero-h">Soluções que colocam a operação do seu negócio <em>em ordem.</em></h1>
            <div className="pt-hero-side">
              <p className="pt-lead">Seis sistemas, cada um com a sua doca: financeiro, pessoas, loja, frota, rastreamento e equipe de rua. Use um, use todos. Tudo chega no mesmo lugar: o seu negócio.</p>
              <div className="pt-ctas">
                <a className="pt-btn pt-btn-y" href="#solucoes">Conhecer as soluções <Arrow /></a>
                <a className="pt-btn pt-btn-o" href={WHATSAPP.href} target="_blank" rel="noopener noreferrer"><Wa /> WhatsApp {WHATSAPP.label}</a>
              </div>
            </div>
          </div>
          <Yard />
        </section>

        {/* DOCKS */}
        <section className="pt-sec" id="solucoes" aria-labelledby="sol-h">
          <Fork />
          <div className="pt-head">
            <h2 id="sol-h">Cada parte da operação <em>tem a sua doca.</em></h2>
            <p className="pt-lead">Cada sistema funciona sozinho e tem o próprio site, com demonstração aberta: sem cadastro e sem vendedor te ligando. Comece pelo que mais dói.</p>
          </div>

          <div className="pt-docks">
            {SYSTEMS.map((s, i) => {
              const f = SYSTEM_FACTS[s.id];
              return (
                <article key={s.id} id={`doca-${s.id}`} className="pt-zone" style={{ '--c': s.color }} aria-labelledby={`z-${s.id}`}>
                  <span className="pt-fork pt-fork-zone" aria-hidden="true"><Arrow /></span>
                  <div className="pt-zone-floor" aria-hidden="true">
                    <span className="pt-zone-no">{pad(i + 1)}</span>
                  </div>
                  <div className="pt-zone-id">
                    <div className="pt-zone-mark">
                      <span className="pt-sign"><Picto id={s.id} /></span>
                      <span className="pt-zone-label">Doca {pad(i + 1)} · {s.area}</span>
                    </div>
                    <img className="pt-zone-logo" src={LOGOS[s.id]} alt={s.name} width="220" height="60" loading="lazy" />
                    <p className="pt-zone-sum">{f.summary}</p>
                  </div>
                  <div className="pt-zone-body">
                    <h3 id={`z-${s.id}`}>{f.siteHeadline}</h3>
                    <ul className="pt-zone-list">
                      {f.highlights.map(([k, v]) => (
                        <li key={k}><b>{k}.</b> {v}</li>
                      ))}
                    </ul>
                    <div className="pt-zone-foot">
                      <div className="pt-plate">
                        <span className="pt-plate-v">{s.stat}</span>
                        <span className="pt-plate-k">exemplo, dado fictício</span>
                      </div>
                      <div className="pt-zone-links">
                        <a className="pt-btn pt-btn-y pt-btn-sm" href={s.href} target="_blank" rel="noopener noreferrer">Abrir demonstração <Out /></a>
                        {s.app && <a className="pt-link" href={s.href} target="_blank" rel="noopener noreferrer">Testar o app</a>}
                        <span className="pt-dom">{s.dom}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <Receiving />

        {/* STEPS */}
        <section className="pt-sec" id="implantacao" aria-labelledby="st-h">
          <Fork />
          <div className="pt-head">
            <h2 id="st-h">{STEPS.title[0]} <em>{STEPS.title[1]}</em></h2>
          </div>
          <ol className="pt-road">
            {STEPS.items.map((s, i) => (
              <li key={s.title} className="pt-road-stop">
                <span className="pt-road-no">{pad(i + 1)}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* CUSTOM */}
        <section className="pt-sec" id="projetos" aria-labelledby="pj-h">
          <Fork />
          <div className="pt-reserved">
            <div className="pt-reserved-in">
              <span className="pt-reserved-tag" aria-hidden="true">Área reservada</span>
              <h2 id="pj-h">{BRAND.custom.title}</h2>
              <p className="pt-lead">{BRAND.custom.text}</p>
              <ul className="pt-ways">
                {SOB_MEDIDA.items.map((x) => (
                  <li key={x.title}><b>{x.title}</b><span>{x.text}</span></li>
                ))}
              </ul>
              <div className="pt-connect" aria-label="O que se conecta ao seu sistema">
                {SOB_MEDIDA.diagram.nodes.map((n) => <span key={n} className="pt-node">{n}</span>)}
                <span className="pt-node pt-node-c">{SOB_MEDIDA.diagram.center}</span>
              </div>
              <div className="pt-ctas">
                <a className="pt-btn pt-btn-y" href={WHATSAPP.projectHref} target="_blank" rel="noopener noreferrer">{BRAND.custom.cta} <Arrow /></a>
                <span className="pt-note">{SOB_MEDIDA.ctaNote}</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pt-sec pt-faq" id="duvidas" aria-labelledby="fq-h">
          <Fork />
          <div className="pt-head">
            <h2 id="fq-h">{FAQ.title[0]} <em>{FAQ.title[1]}</em></h2>
          </div>
          <div className="pt-faq-list">
            {FAQ.items.map((x) => (
              <details key={x.q}>
                <summary>{x.q}<svg className="pt-pm" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg></summary>
                <p>{x.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* CLOSE */}
      <section className="pt-close" aria-labelledby="cl-h">
        <div className="pt-close-in">
          <h2 id="cl-h">Escolha a primeira doca.</h2>
          <div>
            <p>{CLOSE.lead}</p>
            <div className="pt-ctas">
              <a className="pt-btn pt-btn-k" href="#solucoes">{CLOSE.primary} <Arrow /></a>
              <a className="pt-btn pt-btn-ko" href={WHATSAPP.href} target="_blank" rel="noopener noreferrer"><Wa /> {CLOSE.secondary}</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="pt-footer">
        <div className="pt-footer-in">
          <div>
            <img src={LOGOS.lp} alt="LP Gestão" width="130" height="30" loading="lazy" />
            <p>{FOOTER.legal}</p>
          </div>
          <p className="pt-footer-d">{FOOTER.disclaimer}</p>
        </div>
      </footer>
    </div>
  );
}
