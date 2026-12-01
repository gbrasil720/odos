import { useState } from 'react';
import './page.css';
import Plan, { ROOMS } from './Plan.jsx';
import { useRotation } from '../../shared/useRotation.js';
import {
  WHATSAPP, SYSTEMS, IA, STEPS, SOB_MEDIDA, FAQ, CLOSE, FOOTER, LOGOS, BRAND, SYSTEM_FACTS,
} from '../../shared/content.js';

const NAV = [
  { label: 'Planta', href: '#planta' },
  { label: 'Documentos', href: '#ia' },
  { label: 'Quadro', href: '#quadro' },
  { label: 'Sob medida', href: '#sob-medida' },
  { label: 'Dúvidas', href: '#duvidas' },
];

const sys = (id) => SYSTEMS.find((s) => s.id === id);
const room = (id) => ROOMS.find((r) => r.id === id);

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
const Out = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
);
const Chat = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.5L4 20z" /></svg>
);
const Chevron = () => (
  <svg className="pl-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
);

// Title block (carimbo) in the bottom-right corner of every sheet.
function Stamp({ n, name }) {
  return (
    <div className="pl-stamp" aria-hidden="true">
      <span>LP Gestão</span>
      <span>{name}</span>
      <span>Folha {n} de 06</span>
    </div>
  );
}

function Panel({ mode, onPick }) {
  if (mode === 'all') {
    return (
      <div className="pl-panel" aria-live="polite">
        <h2 className="pl-panel-h">{BRAND.hub.title}: {BRAND.hub.sub.toLowerCase()}.</h2>
        <p className="pl-panel-p">Seis sistemas ligados ao mesmo centro. Cada um funciona sozinho; juntos, a operação inteira cabe numa planta só. Escolha um cômodo.</p>
        <ul className="pl-hublist">
          {ROOMS.map((r) => (
            <li key={r.id}>
              <button type="button" onClick={() => onPick(r.id)}>
                <span className="pl-tag">{r.n}</span>
                <span className="pl-hublist-t">
                  <strong>{r.room}</strong>
                  <span>{SYSTEM_FACTS[r.id].summary}</span>
                </span>
                <Arrow />
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  const s = sys(mode);
  const f = SYSTEM_FACTS[mode];
  const r = room(mode);
  return (
    <div className="pl-panel" aria-live="polite" key={mode}>
      <img className="pl-logo" src={LOGOS[mode]} alt={s.name} height="44" />
      <h2 className="pl-panel-h">{f.siteHeadline}</h2>
      <dl className="pl-meta">
        <div><dt>Cômodo</dt><dd>{r.n} · {r.room}</dd></div>
        <div><dt>Área</dt><dd>{s.area}</dd></div>
        <div><dt>Responde</dt><dd>{s.question}</dd></div>
      </dl>
      <ul className="pl-feats">
        {f.highlights.slice(0, 4).map(([t, d]) => (
          <li key={t}><strong>{t}.</strong> {d}</li>
        ))}
      </ul>
      <div className="pl-actions">
        <a className="pl-btn" href={s.href} target="_blank" rel="noreferrer">Abrir demonstração <Out /></a>
        {s.app && <a className="pl-link" href={s.href} target="_blank" rel="noreferrer">Testar o app <Out /></a>}
      </div>
    </div>
  );
}

function Paper({ doc }) {
  const p = doc.paper;
  if (doc.id === 'nota') {
    return (
      <div className="pl-paper">
        <div className="pl-paper-top"><strong>{p.kind}</strong><span>{p.number}</span></div>
        <div className="pl-paper-f"><span>{p.issuerLabel}</span><b className="pl-mark">{p.issuer}</b></div>
        <table>
          <thead><tr>{p.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {p.lines.map((l) => (
              <tr key={l[1]}>{l.map((c, i) => <td key={i}>{i === 1 ? <b className="pl-mark">{c}</b> : c}</td>)}</tr>
            ))}
          </tbody>
        </table>
        <div className="pl-paper-bottom">
          <div className="pl-paper-f"><span>VENCIMENTO</span><b className="pl-mark">{p.due}</b></div>
          <div className="pl-paper-f pl-right"><span>VALOR TOTAL</span><b className="pl-mark pl-big">{p.total}</b></div>
        </div>
      </div>
    );
  }
  return (
    <div className="pl-paper">
      <div className="pl-paper-top"><strong>{p.kind}</strong><span>{p.bank || p.sub}</span></div>
      {p.fields.map(([k, v]) => (
        <div className="pl-paper-f" key={k}><span>{k}</span><b className="pl-mark">{v}</b></div>
      ))}
      {doc.id === 'boleto' && (
        <svg className="pl-barcode" viewBox="0 0 240 36" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 60 }, (_, i) => <rect key={i} x={i * 4} y="0" width={(i * 7) % 3 + 1} height="36" />)}
        </svg>
      )}
    </div>
  );
}

export default function Page() {
  const [mode, setMode] = useState('all');
  const rot = useRotation();
  const doc = IA.docs.find((d) => d.id === rot.doc);

  return (
    <div className="pl">
      <header className="pl-head">
        <a href="#topo" className="pl-brand"><img src={LOGOS.lp} alt="LP Gestão, Tecnologia & Negócios" height="36" /></a>
        <nav aria-label="Seções">
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <a className="pl-btn pl-btn-s" href={WHATSAPP.href} target="_blank" rel="noreferrer">Fale conosco</a>
      </header>

      <main id="topo">
        {/* Folha 01: the plan */}
        <section className="pl-sheet pl-hero" id="planta" aria-labelledby="pl-h1">
          <div className="pl-hero-text">
            <h1 id="pl-h1">Sua empresa, cômodo por cômodo<span className="pl-dotmark">.</span></h1>
            <div className="pl-hero-side">
              <p className="pl-lead">{BRAND.headline} Seis sistemas, cada um cuidando de uma parte da operação: o escritório, o RH, a loja, o pátio, a estrada e a rua. Escolha um cômodo e veja o que ele resolve.</p>
              <div className="pl-actions">
                <a className="pl-btn" href="#legenda">Ver os seis sistemas <Arrow /></a>
                <a className="pl-btn pl-btn-ghost" href={WHATSAPP.href} target="_blank" rel="noreferrer"><Chat /> Falar no WhatsApp</a>
              </div>
              <p className="pl-note">Cada sistema tem demonstração aberta: sem cadastro e sem vendedor te ligando.</p>
            </div>
          </div>

          <div className="pl-board">
            <div className="pl-board-plan">
              <Plan mode={mode} onPick={setMode} />
              <div className="pl-legend" id="legenda" role="group" aria-label="Cômodos da planta">
                <button type="button" aria-pressed={mode === 'all'} className="pl-leg pl-leg-all" onClick={() => setMode('all')}>
                  <span className="pl-tag pl-tag-hub" aria-hidden="true" />
                  <span><strong>Seu negócio</strong><span>ligar tudo</span></span>
                </button>
                {ROOMS.map((r) => (
                  <button key={r.id} type="button" aria-pressed={mode === r.id} className="pl-leg" onClick={() => setMode(r.id)}>
                    <span className="pl-tag">{r.n}</span>
                    <span><strong>{r.room}</strong><span>{sys(r.id).name} · {sys(r.id).area}</span></span>
                  </button>
                ))}
              </div>
            </div>
            <Panel mode={mode} onPick={setMode} />
          </div>

          <div className="pl-carimbo" aria-label="Carimbo da folha">
            <div className="pl-c-cell pl-c-wide"><span>Projeto</span><b>Operação em ordem</b></div>
            <div className="pl-c-cell"><span>Proprietário</span><b>Seu negócio</b></div>
            <div className="pl-c-cell"><span>Responsável</span><b>{FOOTER.legal.split(' CNPJ')[0]}</b></div>
            <div className="pl-c-cell"><span>Folha</span><b>01 de 06 · Planta baixa</b></div>
            <div className="pl-c-cell pl-c-north" aria-hidden="true">
              <svg width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" /><path d="M20 5 L26 26 L20 22 L14 26 Z" /><text x="20" y="38" textAnchor="middle">N</text></svg>
              <svg width="96" height="20" viewBox="0 0 96 20"><path d="M2 12 H94 M2 6 V16 M33 8 V16 M64 8 V16 M94 6 V16" /><rect x="2" y="10" width="31" height="4" /><rect x="64" y="10" width="30" height="4" /></svg>
            </div>
          </div>
        </section>

        {/* Folha 02: documents */}
        <section className="pl-sheet" id="ia" aria-labelledby="pl-ia">
          <div className="pl-sec-head">
            <h2 id="pl-ia">Documento entra.<br />Lançamento sai.</h2>
            <p className="pl-lead">{IA.lead}</p>
          </div>
          <div className="pl-tabs" role="tablist" aria-label="Tipo de documento">
            {IA.docs.map((d) => (
              <button key={d.id} type="button" role="tab" aria-selected={rot.doc === d.id} className="pl-tab" onClick={() => rot.chooseDoc(d.id)}>{d.tab}</button>
            ))}
          </div>
          <div className="pl-flow" role="tabpanel" aria-label={doc.tab}>
            <div className="pl-flow-in" key={`p-${doc.id}`}><Paper doc={doc} /></div>
            <div className="pl-flow-mid" aria-hidden="true">
              <svg viewBox="0 0 120 200" className="pl-flow-svg"><path d="M0 100 H120" className="pl-flow-line" /><path d="M108 92 L120 100 L108 108" /></svg>
              <div className="pl-flow-box"><b>Leitura por IA</b><span>fornecedor · itens · valor · vencimento</span></div>
            </div>
            <div className="pl-ledger" key={`r-${doc.id}`}>
              <div className="pl-ledger-top"><strong>{doc.result.title}</strong><span>{doc.result.badge}</span></div>
              <ul>
                {doc.result.rows.map(([k, v], i) => (
                  <li key={k} style={{ '--i': i }}><span>{k}</span><b>{v}</b></li>
                ))}
              </ul>
            </div>
          </div>
          <p className="pl-foot">
            {IA.footnote.pre}
            {IA.footnote.parts.map((x, i) => (x.b ? <strong key={i}>{x.b}</strong> : <span key={i}>{x.t}</span>))}
          </p>
          <Stamp n="02" name="Fluxo de documentos" />
        </section>

        {/* Folha 03: quadro de áreas */}
        <section className="pl-sheet" id="quadro" aria-labelledby="pl-q">
          <div className="pl-sec-head">
            <h2 id="pl-q">Quadro de áreas.</h2>
            <p className="pl-lead">Cada cômodo da planta é um sistema com site e demonstração próprios. Contrate só o que dói hoje; o resto continua no papel até você precisar.</p>
          </div>
          <div className="pl-table" role="table" aria-label="Sistemas por cômodo">
            <div className="pl-tr pl-th" role="row">
              <span role="columnheader">Cômodo</span>
              <span role="columnheader">Sistema</span>
              <span role="columnheader">O problema</span>
              <span role="columnheader">O que resolve</span>
              <span role="columnheader">Ver</span>
            </div>
            {ROOMS.map((r) => {
              const s = sys(r.id);
              return (
                <div className="pl-tr" role="row" key={r.id}>
                  <span role="cell" className="pl-td-room"><span className="pl-tag">{r.n}</span>{r.room}</span>
                  <span role="cell" className="pl-td-sys"><img src={LOGOS[r.id]} alt={s.name} height="30" /><span>{s.area}</span></span>
                  <span role="cell" className="pl-td-pain">{s.pain}</span>
                  <span role="cell">
                    <ul className="pl-feats pl-feats-s">{s.features.map((t) => <li key={t}>{t}</li>)}</ul>
                  </span>
                  <span role="cell" className="pl-td-go">
                    <a className="pl-link" href={s.href} target="_blank" rel="noreferrer">{s.dom} <Out /></a>
                  </span>
                </div>
              );
            })}
          </div>
          <p className="pl-foot">PIN a partir de R$ 60 por mês por veículo, rastreador à parte. Telas das demonstrações com dados fictícios.</p>
          <Stamp n="03" name="Quadro de áreas" />
        </section>

        {/* Folha 04: cronograma */}
        <section className="pl-sheet" id="implantacao" aria-labelledby="pl-s">
          <div className="pl-sec-head">
            <h2 id="pl-s">{STEPS.title[0]}<br />{STEPS.title[1]}</h2>
            <p className="pl-lead">O cronograma da implantação: cada etapa começa quando a anterior termina, e você acompanha todas.</p>
          </div>
          <ol className="pl-gantt">
            {STEPS.items.map((s, i) => (
              <li key={s.title} style={{ '--c': i }}>
                <div className="pl-g-label"><span className="pl-tag">{String(i + 1).padStart(2, '0')}</span><h3>{s.title}</h3></div>
                <div className="pl-g-track" aria-hidden="true"><span className="pl-g-bar" /></div>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <Stamp n="04" name="Cronograma" />
        </section>

        {/* Folha 05: sob medida */}
        <section className="pl-sheet" id="sob-medida" aria-labelledby="pl-m">
          <div className="pl-sec-head">
            <h2 id="pl-m">Reforma, ampliação<br />ou obra nova.</h2>
            <p className="pl-lead">{BRAND.custom.title} {BRAND.custom.text}</p>
          </div>
          <div className="pl-works">
            {SOB_MEDIDA.items.map((it, i) => (
              <article key={it.title} className="pl-work">
                <svg viewBox="0 0 160 100" className="pl-work-svg" aria-hidden="true">
                  {i === 0 && (<g><rect x="20" y="15" width="120" height="70" className="pl-w-old" /><path d="M80 15 V85" className="pl-w-new" /><path d="M20 50 H80" className="pl-w-old" /></g>)}
                  {i === 1 && (<g><rect x="12" y="20" width="70" height="60" className="pl-w-old" /><rect x="82" y="20" width="66" height="60" className="pl-w-new pl-w-dash" /><path d="M82 40 V60" className="pl-w-gap" /></g>)}
                  {i === 2 && (<g><rect x="30" y="15" width="100" height="70" className="pl-w-new" /><path d="M30 50 H130 M80 15 V50" className="pl-w-new" /></g>)}
                </svg>
                <h3>{['Reforma', 'Ampliação', 'Obra nova'][i]}<span>{it.title}</span></h3>
                <p>{it.text}</p>
              </article>
            ))}
          </div>
          <div className="pl-actions">
            <a className="pl-btn" href={WHATSAPP.projectHref} target="_blank" rel="noreferrer">{BRAND.custom.cta} <Arrow /></a>
            <span className="pl-note">{SOB_MEDIDA.ctaNote}</span>
          </div>
          <Stamp n="05" name="Projetos personalizados" />
        </section>

        {/* Folha 06: FAQ */}
        <section className="pl-sheet pl-faqsheet" id="duvidas" aria-labelledby="pl-f">
          <div className="pl-sec-head">
            <h2 id="pl-f">{FAQ.title[0]}<br />{FAQ.title[1]}</h2>
          </div>
          <div className="pl-faq">
            {FAQ.items.map((it) => (
              <details key={it.q}>
                <summary><span>{it.q}</span><Chevron /></summary>
                <p>{it.a}</p>
              </details>
            ))}
          </div>
          <Stamp n="06" name="Memorial de dúvidas" />
        </section>

        <section className="pl-close" aria-labelledby="pl-c">
          <h2 id="pl-c">Escolha o primeiro cômodo.</h2>
          <div>
            <p>{CLOSE.lead}</p>
            <div className="pl-actions">
              <a className="pl-btn pl-btn-dark" href="#planta">{CLOSE.primary} <Arrow /></a>
              <a className="pl-btn pl-btn-line" href={WHATSAPP.href} target="_blank" rel="noreferrer"><Chat /> {CLOSE.secondary}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="pl-footer">
        <img src={LOGOS.lp} alt="LP Gestão" height="30" />
        <p>{FOOTER.legal}</p>
        <p>{FOOTER.disclaimer}</p>
      </footer>
    </div>
  );
}
