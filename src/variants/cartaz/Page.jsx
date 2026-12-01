import { useLayoutEffect, useRef, useState } from 'react';
import { WHATSAPP, SYSTEMS, IA, STEPS, SOB_MEDIDA, FAQ, FOOTER, LOGOS, BRAND, SYSTEM_FACTS } from '../../shared/content.js';
import { useRotation } from '../../shared/useRotation.js';
import './page.css';

// The six areas of a business, one giant word each.
const WORDS = { artha: 'Dinheiro', squadra: 'Pessoas', merks: 'Loja', odos: 'Frota', pin: 'Estrada', promotor: 'Rua' };

const Arrow = ({ up }) => (
  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
    {up ? <path d="M7 17 17 7M8 7h9v9" /> : <path d="M4 12h15M13 6l6 6-6 6" />}
  </svg>
);
const Chat = () => (
  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18.5V6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-5 2.5Z" /></svg>
);

// Sizes a word so it spans its container exactly, capped at `cap` × container width.
function useFit(cap) {
  const box = useRef(null);
  const probe = useRef(null);
  const [size, setSize] = useState(null);
  useLayoutEffect(() => {
    const fit = () => {
      const w = probe.current.offsetWidth; // probe is set at 100px
      const cw = box.current.clientWidth;
      setSize(Math.min((99 * cw) / w, cw * cap));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box.current);
    document.fonts?.ready.then(fit);
    document.fonts?.addEventListener('loadingdone', fit);
    return () => { ro.disconnect(); document.fonts?.removeEventListener('loadingdone', fit); };
  }, [cap]);
  return { box, probe, size };
}

function Word({ text, cap = 0.2, className = '' }) {
  const { box, probe, size } = useFit(cap);
  return (
    <span ref={box} className={`fit ${className}`} style={{ fontSize: size ? `${size}px` : undefined }}>
      <span ref={probe} className="probe" aria-hidden="true">{text}</span>
      {text}
    </span>
  );
}

function SystemRow({ s, open, onToggle, i }) {
  const { box, probe, size } = useFit(0.19);
  const f = SYSTEM_FACTS[s.id];
  const word = WORDS[s.id];
  return (
    <li className={`row${open ? ' open' : ''}`} style={{ '--i': i, fontSize: size ? `${size}px` : undefined }}>
      <h3 className="row-h">
        <button
          type="button"
          className="row-btn"
          aria-expanded={open}
          aria-controls={`p-${s.id}`}
          onClick={onToggle}
        >
          <span ref={box} className="row-word">
            <span ref={probe} className="probe" aria-hidden="true">{word}</span>
            <span className="half top"><span>{word}</span></span>
          </span>
          <span className="row-meta">
            <span className="row-name">{s.name}</span>
            <span className="row-area">{s.area}</span>
            <span className="row-plus" aria-hidden="true" />
          </span>
        </button>
      </h3>
      <div className="split" id={`p-${s.id}`} role="region" aria-label={s.name} inert={open ? undefined : ''}>
        <div className="split-in">
          <div className="panel">
            <img className="logo" src={LOGOS[s.id]} alt={s.name} width="240" height="66" />
            <p className="panel-lead">{f.siteHeadline}</p>
            <p className="panel-sum">{f.summary}</p>
            <dl className="facts">
              {f.highlights.map(([t, d]) => (
                <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
              ))}
            </dl>
            <p className="panel-q">
              <span>{s.question}</span> {s.name} responde.
            </p>
            <div className="links">
              <a className="btn btn-y" href={s.href} target="_blank" rel="noreferrer">Abrir demonstração <Arrow up /></a>
              {s.app && <a className="btn btn-line" href={s.href} target="_blank" rel="noreferrer">Testar o app <Arrow up /></a>}
              <span className="dom">{s.dom}</span>
            </div>
          </div>
        </div>
      </div>
      <span className="half bot" aria-hidden="true"><span>{word}</span></span>
      <span className="row-sub" aria-hidden="true">{s.name} · {s.area}</span>
    </li>
  );
}

function Doc({ d }) {
  const p = d.paper;
  if (p.lines) {
    return (
      <>
        <p className="paper-k">{p.kind} <span>{p.number}</span></p>
        <p className="paper-k">{p.issuerLabel} <span>{p.issuer}</span></p>
        <table className="paper-t">
          <thead><tr>{p.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{p.lines.map((l) => <tr key={l[1]}>{l.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
        </table>
        <p className="paper-k">VENCIMENTO <span>{p.due}</span></p>
        <p className="paper-k">VALOR TOTAL <span>{p.total}</span></p>
      </>
    );
  }
  return (
    <>
      <p className="paper-k">{p.kind} <span>{p.bank || p.sub}</span></p>
      {p.fields.map(([k, v]) => <p className="paper-k" key={k}>{k} <span>{v}</span></p>)}
    </>
  );
}

export default function Page() {
  const [open, setOpen] = useState(null);
  const r = useRotation();
  const doc = IA.docs.find((d) => d.id === r.doc);

  return (
    <div className="cz">
      <a className="skip" href="#sistemas">Pular para os sistemas</a>

      <header className="masthead">
        <a href="#topo" className="brand" aria-label="LP Gestão, início">
          <img src={LOGOS.lp} alt="" width="156" height="36" />
        </a>
        <nav aria-label="Principal">
          <a href="#sistemas">Sistemas</a>
          <a href="#ia">IA</a>
          <a href="#sob-medida">Sob medida</a>
          <a href="#duvidas">Dúvidas</a>
          <a className="nav-cta" href={WHATSAPP.href} target="_blank" rel="noreferrer">Fale conosco</a>
        </nav>
      </header>

      <main id="topo">
        {/* Hero: a full yellow field, the headline is the poster */}
        <section className="hero field-y" aria-labelledby="h-hero">
          <h1 id="h-hero" className="hero-h">
            <Word text="A operação" cap={0.2} />
            <Word text="do seu negócio," cap={0.2} />
            <Word text="em ordem." cap={0.3} className="hero-last" />
          </h1>
          <div className="hero-foot">
            <p className="hero-lead">
              Seis sistemas de gestão, um para cada parte da empresa. Cada um funciona sozinho e todos funcionam juntos. Escolha a parte que mais dói e abra a demonstração: sem cadastro, sem vendedor te ligando.
            </p>
            <div className="hero-act">
              <a className="btn btn-k" href="#sistemas">Escolher por onde começar <Arrow /></a>
              <a className="btn btn-kline" href={WHATSAPP.href} target="_blank" rel="noreferrer"><Chat /> WhatsApp {WHATSAPP.label}</a>
            </div>
          </div>
        </section>

        {/* The six words */}
        <section id="sistemas" className="sys" aria-labelledby="h-sys">
          <div className="sys-head">
            <h2 id="h-sys" className="h2">Seu negócio tem seis partes.<br />Abra a que mais dói.</h2>
            <p className="sys-note">{BRAND.hub.title}: {BRAND.hub.sub.toLowerCase()}. Toque numa palavra para ver o sistema.</p>
          </div>
          <ol className="rows">
            {SYSTEMS.map((s, i) => (
              <SystemRow key={s.id} s={s} i={i} open={open === s.id} onToggle={() => setOpen(open === s.id ? null : s.id)} />
            ))}
          </ol>
          <p className="fine">Telas e indicadores dos sistemas usam dados fictícios.</p>
        </section>

        {/* IA: typographic before / after */}
        <section id="ia" className="ia" aria-labelledby="h-ia">
          <h2 id="h-ia" className="ia-h">
            <span className="ia-a">{IA.title[0]}</span>
            <span className="ia-b">{IA.title[1]}</span>
          </h2>
          <p className="ia-lead">{IA.lead}</p>
          <div className="tabs" role="tablist" aria-label="Documento de exemplo">
            {IA.docs.map((d) => (
              <button
                key={d.id}
                type="button"
                role="tab"
                id={`t-${d.id}`}
                aria-selected={r.doc === d.id}
                aria-controls="doc-panel"
                className="tab"
                onClick={() => r.chooseDoc(d.id)}
              >
                {d.tab}
              </button>
            ))}
          </div>
          <div className="ba" id="doc-panel" role="tabpanel" aria-labelledby={`t-${r.doc}`} key={r.doc}>
            <div className="ba-col paper">
              <p className="ba-label">A foto</p>
              <Doc d={doc} />
            </div>
            <div className="ba-arrow" aria-hidden="true"><Arrow /></div>
            <div className="ba-col result">
              <p className="ba-label">{doc.result.title}, {doc.result.badge}</p>
              <dl>
                {doc.result.rows.map(([k, v], j) => (
                  <div key={k} style={{ '--j': j }}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
          </div>
          <p className="fine ia-fine">
            {IA.footnote.pre}
            {IA.footnote.parts.map((x, j) => (x.b ? <strong key={j}>{x.b}</strong> : <span key={j}>{x.t}</span>))}
          </p>
        </section>

        {/* Steps on a yellow field: the sequence carries information, so it gets numerals */}
        <section className="steps field-y" aria-labelledby="h-steps">
          <h2 id="h-steps" className="h2">{STEPS.title[0]}<br />{STEPS.title[1]}</h2>
          <ol className="step-list">
            {STEPS.items.map((s, i) => (
              <li key={s.title}>
                <span className="step-n" aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Projetos personalizados */}
        <section id="sob-medida" className="custom" aria-labelledby="h-custom">
          <h2 id="h-custom" className="custom-h">
            <Word text="O seu sistema," cap={0.16} />
            <Word text="do seu jeito." cap={0.16} className="y" />
          </h2>
          <div className="custom-grid">
            <p className="custom-lead">{BRAND.custom.text}</p>
            <ul className="custom-list">
              {SOB_MEDIDA.items.map((it) => (
                <li key={it.title}><h3>{it.title}</h3><p>{it.text}</p></li>
              ))}
            </ul>
            <div className="custom-act">
              <a className="btn btn-y" href={WHATSAPP.projectHref} target="_blank" rel="noreferrer">{BRAND.custom.cta} <Arrow /></a>
              <p className="fine">{SOB_MEDIDA.ctaNote}</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="duvidas" className="faq" aria-labelledby="h-faq">
          <h2 id="h-faq" className="h2">{FAQ.title[0]}<br />{FAQ.title[1]}</h2>
          <div className="faq-list">
            {FAQ.items.map((it) => (
              <details key={it.q}>
                <summary><span>{it.q}</span><span className="faq-x" aria-hidden="true" /></summary>
                <p>{it.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Close: full yellow field */}
        <section className="close field-y" aria-labelledby="h-close">
          <h2 id="h-close" className="close-h">
            <Word text="Abra uma" cap={0.24} />
            <Word text="demonstração." cap={0.24} />
          </h2>
          <div className="close-foot">
            <p>Sem cadastro: ninguém pede o seu telefone. Prefere conversar antes? É só chamar.</p>
            <div className="hero-act">
              <a className="btn btn-k" href="#sistemas">Escolher um sistema <Arrow /></a>
              <a className="btn btn-kline" href={WHATSAPP.href} target="_blank" rel="noreferrer"><Chat /> WhatsApp {WHATSAPP.label}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div>
          <strong>{FOOTER.brand}</strong> · {BRAND.tagline}
          <br />{FOOTER.legal}
        </div>
        <p>{FOOTER.disclaimer}</p>
      </footer>
    </div>
  );
}
