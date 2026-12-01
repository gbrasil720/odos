import { useEffect, useRef, useState } from 'react';
import { SYSTEMS, LOGOS as LOGOS_V1, BRAND, WHATSAPP } from '../../shared/content.js';
import { useBeamPaths, AnimatedBeams, WordRotate, BlurFade } from './magic.jsx';
import './page.css';

// ?logos=v2 swaps in the modernized logo family (public/logos-v2) for comparison.
// ?logos=v3 uses the constructed vector family (public/logos-v3).
const LOGO_SET = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('logos') : null;
// v4 files share one scale (symbol box 230px, name 240px type), so each is drawn at
// natural width × V4_K: same symbol size and same type size in every lockup.
// v5: Manrope 800, same build; web files are rendered at an 80px cap height.
const SCALED = {
  v4: { w: { lp: 1421, artha: 932, squadra: 1207, merks: 956, odos: 1389, pin: 631, promotor: 1725 }, k: 0.115, file: (n) => `/logos-v4/web/${n}-u.webp` },
  v5: { w: { lp: 700, artha: 479, squadra: 605, merks: 517, odos: 745, pin: 328, promotor: 859 }, k: 0.23, file: (n) => `/logos-v5/web/${n}.webp` },
}[LOGO_SET];
const V4_W = SCALED?.w || {};
const V4_K = SCALED?.k || 0;
const logoWidth = (k) => (SCALED ? Math.round(V4_W[k] * V4_K) : undefined);
const LOGOS = SCALED
  ? Object.fromEntries(Object.keys(LOGOS_V1).map((k) => [k, SCALED.file(k === 'lp' ? 'lp-gestao' : k)]))
  : LOGO_SET === 'v2' || LOGO_SET === 'v3'
  ? Object.fromEntries(Object.keys(LOGOS_V1).map((k) => [k, `/logos-${LOGO_SET}/web/${k === 'lp' ? 'lp-gestao' : k}.webp`]))
  : LOGOS_V1;

// Live-site copy, split into a short area name and the detail line.
// `by` completes the hero line "começando ___" for that system.
const ENTRIES = {
  artha: { area: 'Gestão financeira', by: 'pelo financeiro.', detail: 'DRE, fluxo de caixa, conciliação bancária, centros de custo.' },
  squadra: { area: 'Gestão de pessoas', by: 'pelas pessoas.', detail: 'Ponto eletrônico, admissão online, documentos, folha e contracheque.' },
  merks: { area: 'Gestão comercial', by: 'pela loja.', detail: 'Frente de loja, estoque, contas a pagar e receber, CRM de clientes.' },
  odos: { area: 'Gestão de frota (TMS)', by: 'pela frota.', detail: 'Manutenção, abastecimento, pneus, multas e custos por veículo.' },
  pin: { area: 'Rastreamento', by: 'pelos veículos.', detail: 'Veículos em tempo real, histórico de rotas e app para o cliente.' },
  promotor: { area: 'Equipes de rua', by: 'pela equipe de rua.', detail: 'Promotores e vendedores, rotas, check-in, fotos e checklist.' },
};
const LEFT = ['artha', 'merks', 'pin'];
const RIGHT = ['squadra', 'odos', 'promotor'];
const CYCLE = ['artha', 'squadra', 'merks', 'odos', 'pin', 'promotor']; // alternates sides
const WORDS = CYCLE.map((id) => ENTRIES[id].by);
const STEP = 2800; // ms per system: beam travels, hub receives, then the next fires
const byId = Object.fromEntries(SYSTEMS.map((s) => [s.id, s]));

function Arrow() {
  return (
    <svg className="hb-arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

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

export default function Page() {
  const [hovered, setHovered] = useState(null);
  const { n, reduce } = useCycle(!!hovered);
  const firing = hovered || CYCLE[n % CYCLE.length];
  const fireKey = hovered ? `h-${hovered}` : n;

  const stage = useRef(null);
  const hub = useRef(null);
  const rows = useRef({});
  const beams = useBeamPaths(stage, () => [...LEFT.map((id, i) => ['l', id, i]), ...RIGHT.map((id, i) => ['r', id, i])]
    .map(([side, id, i]) => ({ id, side, from: rows.current[id], to: hub.current, slot: 0.28 + i * 0.22 })));

  const row = (id, side, i) => {
    const s = byId[id]; const e = ENTRIES[id];
    const cls = ['hb-row', `hb-${side}`, firing === id && !reduce ? 'is-firing' : '', hovered === id ? 'is-hover' : ''].join(' ');
    return (
      <BlurFade as="li" key={id} delay={260 + i * 70} className={cls}>
        <a
          ref={(el) => { rows.current[id] = el; }}
          href={s.href} target="_blank" rel="noopener"
          onMouseEnter={() => setHovered(id)} onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered(id)} onBlur={() => setHovered(null)}
        >
          <span className="hb-logo"><img src={LOGOS[id]} alt={s.name} width="180" height="48" style={logoWidth(id) ? { width: logoWidth(id) } : undefined} /></span>
          <span className="hb-text">
            <strong>{e.area}</strong>
            <span className="hb-detail">{e.detail}</span>
            <span className="hb-dom">{s.dom}<Arrow /></span>
          </span>
        </a>
      </BlurFade>
    );
  };

  return (
    <div className={`hb${hovered ? ' has-hover' : ''}`}>
      <header className="hb-top">
        <a className="hb-brand" href="#" aria-label="LP Gestão, início">
          <img src={LOGOS.lp} alt="" width="195" height="46" style={logoWidth('lp') ? { width: Math.round(V4_W.lp * V4_K * 1.12), height: 'auto' } : undefined} />
        </a>
        <nav aria-label="Principal">
          <a href="#solucoes">Soluções</a>
          <a href="#projetos">Projetos personalizados</a>
          <a className="hb-btn" href={WHATSAPP.href} target="_blank" rel="noopener">Fale conosco</a>
        </nav>
      </header>

      <main className="hb-main">
        <div className="hb-hero">
          <BlurFade as="h1" delay={40}>
            <span className="hb-h1-a">A operação do seu negócio em ordem,</span>{' '}
            <span className="hb-h1-b">
              começando{' '}
              {reduce
                ? <span className="hb-word">pelo que mais pesa.</span>
                : <WordRotate words={WORDS} index={CYCLE.indexOf(firing)} className="hb-word" />}
              {!reduce && <span className="hb-sr">pelo que mais pesa.</span>}
            </span>
          </BlurFade>
          <BlurFade as="p" delay={160} className="hb-lead">
            Seis sistemas de gestão que funcionam sozinhos ou juntos. Cada um tem o próprio site, com demonstração aberta: sem cadastro e sem vendedor te ligando.
          </BlurFade>
        </div>

        <section id="solucoes" className="hb-stage" ref={stage} aria-label="Soluções">
          <AnimatedBeams beams={beams} firing={reduce ? null : firing} fireKey={fireKey} hovered={hovered} />
          <ul className="hb-col">{LEFT.map((id, i) => row(id, 'l', i * 2))}</ul>
          <BlurFade className="hb-hub-wrap" delay={200}>
            <div className="hb-hub" ref={hub}>
              {!reduce && <span key={fireKey} className="hb-hub-ping" aria-hidden="true" />}
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <path d="M5 13 7 6h18l2 7M5 13h22M5 13v1.5a3.7 3.7 0 0 0 7.3 0 3.7 3.7 0 0 0 7.4 0 3.7 3.7 0 0 0 7.3 0V13M7 17.5V26h18v-8.5M13 26v-5.5h6V26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
              <strong>{BRAND.hub.title}</strong>
              <span>{BRAND.hub.sub}</span>
            </div>
          </BlurFade>
          <ul className="hb-col">{RIGHT.map((id, i) => row(id, 'r', i * 2 + 1))}</ul>
        </section>

        <BlurFade as="section" delay={700} id="projetos" className="hb-custom" aria-labelledby="hb-custom-h">
          <div className="hb-custom-copy">
            <h2 id="hb-custom-h">Projetos personalizados: <span>o seu sistema, do seu jeito.</span></h2>
            <p>{BRAND.custom.text}</p>
          </div>
          <div className="hb-custom-act">
            <a className="hb-phone" href={WHATSAPP.projectHref} target="_blank" rel="noopener">
              <small>WhatsApp</small>{WHATSAPP.label}
            </a>
            <a className="hb-btn hb-btn-ink" href={WHATSAPP.projectHref} target="_blank" rel="noopener">
              {BRAND.custom.cta}<Arrow />
            </a>
          </div>
        </BlurFade>
      </main>

      <footer className="hb-foot">
        <span>© 2026 L.P. Gestão Comercial Ltda · CNPJ 46.281.146/0001-53</span>
        <span>Artha · Squadra · Merks · Odos · PIN · promotor.tec</span>
      </footer>
    </div>
  );
}
