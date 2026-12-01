import { useState } from 'react';
import {
  WHATSAPP, HERO, SYSTEMS, IA, SISTEMAS_SECTION, STEPS, SOB_MEDIDA, FAQ, CLOSE, FOOTER,
  LOGOS, BRAND, SYSTEM_FACTS,
} from '../../shared/content.js';
import { useRotation } from '../../shared/useRotation.js';
import Phone, { Icon, AppMark } from './Phone.jsx';
import './page.css';

const NAV = [
  { label: 'Apps', href: '#apps' },
  { label: 'IA', href: '#ia' },
  { label: 'Sob medida', href: '#sob-medida' },
  { label: 'Dúvidas', href: '#duvidas' },
];

function HeroCopy({ open }) {
  if (!open) {
    return (
      <div className="bo-copy" key="home">
        <p className="bo-lead">
          Financeiro, pessoas, loja, frota, rastreamento e equipe de rua: seis sistemas que colocam a operação em ordem,
          e todos têm versão para celular. Toque num app e veja funcionando.
        </p>
        <div className="bo-actions">
          <a className="bo-btn bo-btn-y" href="#apps">Ver os seis sistemas <Icon name="arrow" size={18} /></a>
          <a className="bo-btn bo-btn-o" href={WHATSAPP.href} target="_blank" rel="noopener"><Icon name="chat" size={18} /> {HERO.secondary}</a>
        </div>
        <p className="bo-note">{HERO.note}</p>
      </div>
    );
  }
  const s = SYSTEMS.find((x) => x.id === open);
  const f = SYSTEM_FACTS[open];
  return (
    <div className="bo-copy is-app" key={open}>
      <p className="bo-appname"><AppMark id={open} size={44} /> <span><b>{s.name}</b> {s.area}</span></p>
      <h2 className="bo-apphead">{f.siteHeadline}</h2>
      <dl className="bo-facts">
        {f.highlights.slice(0, 3).map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <div className="bo-actions">
        <a className="bo-btn bo-btn-y" href={s.href} target="_blank" rel="noopener">{SISTEMAS_SECTION.demoCta} <Icon name="out" size={18} /></a>
        {s.app && <a className="bo-btn bo-btn-o" href={s.href} target="_blank" rel="noopener">{SISTEMAS_SECTION.appCta}</a>}
      </div>
    </div>
  );
}

function Paper({ doc }) {
  const p = doc.paper;
  if (doc.id === 'nota') {
    return (
      <div className="bo-paper">
        <p className="bo-p-top"><b>{p.kind}</b><span>{p.number}</span></p>
        <p className="bo-p-f"><small>{p.issuerLabel}</small><mark>{p.issuer}</mark></p>
        <table>
          <thead><tr>{p.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{p.lines.map((l) => <tr key={l[1]}>{l.map((c, i) => <td key={i}>{i === 1 ? <mark>{c}</mark> : c}</td>)}</tr>)}</tbody>
        </table>
        <p className="bo-p-bot"><span><small>VENCIMENTO</small><mark>{p.due}</mark></span><span><small>VALOR TOTAL</small><mark>{p.total}</mark></span></p>
      </div>
    );
  }
  return (
    <div className="bo-paper">
      <p className="bo-p-top"><b>{p.kind}</b><span>{p.bank || p.sub}</span></p>
      {p.fields.map(([k, v]) => <p className="bo-p-f" key={k}><small>{k}</small><mark>{v}</mark></p>)}
      {doc.id === 'boleto' && <span className="bo-barcode" aria-hidden="true" />}
    </div>
  );
}

export default function Page() {
  const [open, setOpen] = useState(null);
  const rot = useRotation();
  const doc = IA.docs.find((d) => d.id === rot.doc);

  const showInPhone = (id) => {
    setOpen(id);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('celular')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  };

  return (
    <div className="bo">
      <a className="bo-skip" href="#apps">Pular para os sistemas</a>
      <header className="bo-header">
        <div className="bo-wrap bo-header-in">
          <a href="#topo" className="bo-logo" aria-label="LP Gestão, início"><img src={LOGOS.lp} alt="" /></a>
          <nav aria-label="Principal">
            <ul>{NAV.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}</ul>
          </nav>
          <a className="bo-btn bo-btn-y bo-btn-s" href={WHATSAPP.href} target="_blank" rel="noopener">Fale conosco</a>
        </div>
      </header>

      <main id="topo">
        <section className="bo-hero">
          <div className="bo-wrap bo-hero-in">
            <div className="bo-hero-text">
              <h1>O seu negócio inteiro cabe <span>no seu celular.</span></h1>
              <div aria-live="polite">
                <HeroCopy open={open} />
              </div>
            </div>
            <div className="bo-hero-phone" id="celular">
              <Phone open={open} onOpen={setOpen} onClose={() => setOpen(null)} />
              <p className="bo-under">Toque num app. Telas com dados fictícios.</p>
            </div>
          </div>
        </section>

        <section className="bo-sec" id="apps" aria-labelledby="apps-t">
          <div className="bo-wrap">
            <div className="bo-sec-head">
              <h2 id="apps-t">Seis apps. <span>{BRAND.hub.sub}.</span></h2>
              <p>{SISTEMAS_SECTION.lead}</p>
            </div>
            <ol className="bo-list">
              {SYSTEMS.map((s) => {
                const f = SYSTEM_FACTS[s.id];
                return (
                  <li key={s.id} className="bo-row" style={{ '--c': s.color }}>
                    <div className="bo-row-id">
                      <img src={LOGOS[s.id]} alt={s.name} loading="lazy" />
                      <p>{f.summary}</p>
                    </div>
                    <div className="bo-row-q">
                      <h3>{s.question}</h3>
                      <ul>{s.features.map((x) => <li key={x}><Icon name="check" size={16} /> {x}</li>)}</ul>
                    </div>
                    <div className="bo-row-go">
                      <button type="button" className="bo-btn bo-btn-o" onClick={() => showInPhone(s.id)}>Ver no celular</button>
                      <a className="bo-link" href={s.href} target="_blank" rel="noopener">{SISTEMAS_SECTION.demoCta} <Icon name="out" size={16} /></a>
                      {s.app && <a className="bo-link bo-link-q" href={s.href} target="_blank" rel="noopener">{SISTEMAS_SECTION.appCta}</a>}
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="bo-small">{SISTEMAS_SECTION.footnote}</p>
          </div>
        </section>

        <section className="bo-sec bo-ia" id="ia" aria-labelledby="ia-t">
          <div className="bo-wrap bo-ia-in">
            <div className="bo-ia-text">
              <h2 id="ia-t">{IA.title[0]} <span>{IA.title[1]}</span></h2>
              <p>{IA.lead}</p>
              <div className="bo-tabs" role="tablist" aria-label="Tipo de documento">
                {IA.docs.map((d) => (
                  <button key={d.id} type="button" role="tab" aria-selected={d.id === rot.doc} aria-controls="bo-vf"
                    className={d.id === rot.doc ? 'is-on' : ''} onClick={() => rot.chooseDoc(d.id)}>
                    {d.tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="bo-ia-stage" id="bo-vf" role="tabpanel" aria-label={doc.tab}>
              <div className="bo-vf" key={doc.id}>
                <span className="bo-vf-c" aria-hidden="true" />
                <Paper doc={doc} />
                <span className="bo-scan" aria-hidden="true" />
                <span className="bo-shutter" aria-hidden="true"><Icon name="camera" size={20} /></span>
              </div>
              <div className="bo-result" key={`${doc.id}-r`}>
                <p className="bo-result-h"><AppMark id={doc.result.system === 'PIN' ? 'pin' : 'merks'} size={30} /> <b>{doc.result.title}</b> <small>{doc.result.badge}</small></p>
                <ul>
                  {doc.result.rows.map(([k, v], i) => (
                    <li key={k} style={{ '--i': i }}><span>{k}</span><b>{v}</b></li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="bo-small bo-ia-foot">
              {IA.footnote.pre}{IA.footnote.parts.map((p, i) => (p.b ? <strong key={i}>{p.b}</strong> : <span key={i}>{p.t}</span>))}
            </p>
          </div>
        </section>

        <section className="bo-sec" id="implantacao" aria-labelledby="st-t">
          <div className="bo-wrap">
            <h2 id="st-t" className="bo-h2">{STEPS.title[0]} <span>{STEPS.title[1]}</span></h2>
            <ol className="bo-steps">
              {STEPS.items.map((s, i) => (
                <li key={s.title}>
                  <span className="bo-step-n" aria-hidden="true">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bo-sec bo-custom" id="sob-medida" aria-labelledby="cu-t">
          <div className="bo-wrap bo-custom-in">
            <div>
              <h2 id="cu-t" className="bo-h2">{SOB_MEDIDA.title[0]} <span>{SOB_MEDIDA.title[1]}</span></h2>
              <p className="bo-custom-lead">{BRAND.custom.text}</p>
              <a className="bo-btn bo-btn-y" href={WHATSAPP.projectHref} target="_blank" rel="noopener">{BRAND.custom.cta} <Icon name="arrow" size={18} /></a>
              <p className="bo-note">{SOB_MEDIDA.ctaNote}</p>
            </div>
            <ul className="bo-custom-list">
              {SOB_MEDIDA.items.map((it, i) => (
                <li key={it.title}>
                  <Icon name={['sliders', 'link', 'code'][i]} size={22} />
                  <div><h3>{it.title}</h3><p>{it.text}</p></div>
                </li>
              ))}
              <li className="bo-wire" aria-label={`${SOB_MEDIDA.diagram.nodes.join(', ')} ligados ao ${SOB_MEDIDA.diagram.center}`}>
                {SOB_MEDIDA.diagram.nodes.map((n) => <span key={n}>{n}</span>)}
                <b>{SOB_MEDIDA.diagram.center}</b>
              </li>
            </ul>
          </div>
        </section>

        <section className="bo-sec" id="duvidas" aria-labelledby="fq-t">
          <div className="bo-wrap bo-faq-in">
            <h2 id="fq-t" className="bo-h2">{FAQ.title[0]} <span>{FAQ.title[1]}</span></h2>
            <div className="bo-faq">
              {FAQ.items.map((it) => (
                <details key={it.q}>
                  <summary>{it.q}<Icon name="chevron" size={20} /></summary>
                  <p>{it.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bo-close" aria-labelledby="cl-t">
          <div className="bo-wrap bo-close-in">
            <h2 id="cl-t">{CLOSE.title[0]} {CLOSE.title[1]}</h2>
            <div>
              <p>{CLOSE.lead}</p>
              <div className="bo-actions">
                <a className="bo-btn bo-btn-k" href="#apps">{CLOSE.primary} <Icon name="arrow" size={18} /></a>
                <a className="bo-btn bo-btn-ko" href={WHATSAPP.href} target="_blank" rel="noopener"><Icon name="chat" size={18} /> {CLOSE.secondary}</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bo-foot">
        <div className="bo-wrap bo-foot-in">
          <div>
            <img src={LOGOS.lp} alt={`${FOOTER.brand}, ${BRAND.tagline}`} loading="lazy" />
            <p>{FOOTER.legal}</p>
          </div>
          <p>{FOOTER.disclaimer}</p>
        </div>
      </footer>
    </div>
  );
}
