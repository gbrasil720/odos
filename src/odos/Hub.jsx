import { useEffect, useRef, useState } from 'react';
import { BRAND, MODULES, WHATSAPP_NUMBER } from './data.js';
import { useBeamPaths, AnimatedBeams, WordRotate, BlurFade } from './magic.jsx';
import { Header, Footer, Mark, Arrow, Store } from './Shell.jsx';

const LEFT = MODULES.slice(0, 4);
const RIGHT = MODULES.slice(4);
// Only live modules fire; alternate sides for rhythm.
const CYCLE = ['gerenciador-financeiro', 'merchandising', 'gestao-pessoas', 'rastreamento-veicular', 'gestao-varejo', 'tms'];
const bySlug = Object.fromEntries(MODULES.map((m) => [m.slug, m]));
const WORDS = CYCLE.map((s) => bySlug[s].by);
const STEP = 2800;

function useCycle(paused) {
  const [n, setN] = useState(0);
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    if (reduce || paused) return undefined;
    const t = setInterval(() => setN((x) => x + 1), STEP);
    return () => clearInterval(t);
  }, [paused, reduce]);
  return { n, reduce };
}

export default function Hub() {
  const [hovered, setHovered] = useState(null);
  useEffect(() => { document.title = 'Odos · Sistemas de Gestão'; }, []);
  const { n, reduce } = useCycle(!!hovered);
  const firing = hovered || CYCLE[n % CYCLE.length];
  const fireKey = hovered ? `h-${hovered}` : n;
  const stage = useRef(null);
  const hub = useRef(null);
  const rows = useRef({});
  const beams = useBeamPaths(stage, () => [...LEFT.map((m, i) => ['l', m, i]), ...RIGHT.map((m, i) => ['r', m, i])]
    .map(([side, m, i]) => ({ id: m.slug, side, from: rows.current[m.slug], to: hub.current, slot: 0.2 + i * 0.2 })));

  const row = (m, side, i) => {
    const cls = ['od-row', m.soon ? 'od-soon' : '', firing === m.slug && !reduce ? 'is-firing' : '', hovered === m.slug ? 'is-hover' : ''].join(' ');
    const inner = (
      <>
        <Mark src={m.mark} id={m.slug} />
        <span className="od-row-text"><strong>{m.name}</strong><span>{m.summary}</span></span>
        {m.soon ? <span className="od-badge">Em breve</span> : <span className="od-row-go"><Arrow /></span>}
      </>
    );
    return (
      <BlurFade as="li" key={m.slug} delay={240 + i * 55} className={cls}>
        {m.soon
          ? <div ref={(el) => { rows.current[m.slug] = el; }}>{inner}</div>
          : (
            <a
              ref={(el) => { rows.current[m.slug] = el; }} href={`/${m.slug}`}
              onMouseEnter={() => setHovered(m.slug)} onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(m.slug)} onBlur={() => setHovered(null)}
            >{inner}</a>
          )}
      </BlurFade>
    );
  };

  return (
    <div className={`od od-hub${hovered ? ' has-hover' : ''}`}>
      <Header current="hub" />
      <main className="od-hub-main">
        <div className="od-hero">
          <BlurFade as="h1" delay={40}>
            <span className="od-h1-a">A operação do seu negócio em ordem,</span>{' '}
            <span className="od-h1-b">
              começando{' '}
              {reduce
                ? <span className="od-word">pelo que mais pesa.</span>
                : <WordRotate words={WORDS} index={Math.max(0, CYCLE.indexOf(firing))} className="od-word" />}
              {!reduce && <span className="od-sr">pelo que mais pesa.</span>}
            </span>
          </BlurFade>
          <BlurFade as="p" delay={160} className="od-lead">
            Oito soluções de gestão que funcionam sozinhas ou juntas. Cada uma tem a própria página, com demonstração aberta: sem cadastro e sem vendedor te ligando.
          </BlurFade>
        </div>

        <section id="solucoes" className="od-stage" ref={stage} aria-label="Soluções">
          <AnimatedBeams beams={beams} firing={reduce ? null : firing} fireKey={fireKey} hovered={hovered} />
          <ul className="od-col">{LEFT.map((m, i) => row(m, 'l', i * 2))}</ul>
          <BlurFade className="od-hub-wrap" delay={200}>
            <div className="od-hub-box" ref={hub}>
              {!reduce && <span key={fireKey} className="od-ping" aria-hidden="true" />}
              <Store />
              <strong>{BRAND.hub.title}</strong>
              <span>{BRAND.hub.sub}</span>
            </div>
          </BlurFade>
          <ul className="od-col">{RIGHT.map((m, i) => row(m, 'r', i * 2 + 1))}</ul>
        </section>

        <BlurFade as="section" delay={700} id="projetos" className="od-custom" aria-labelledby="od-custom-h">
          <div className="od-custom-copy">
            <h2 id="od-custom-h">{BRAND.custom.title} <span>{BRAND.custom.titleRest}</span></h2>
            <p>{BRAND.custom.text}</p>
          </div>
          <div className="od-custom-act">
            <a className="od-phone" href={BRAND.custom.href} target="_blank" rel="noopener"><small>WhatsApp</small>{WHATSAPP_NUMBER}</a>
            <a className="od-btn od-btn-ink" href={BRAND.custom.href} target="_blank" rel="noopener">{BRAND.custom.cta}<Arrow /></a>
          </div>
        </BlurFade>
      </main>
      <Footer />
    </div>
  );
}
