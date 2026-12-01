import { useEffect } from 'react';
import { LIVE, WHATSAPP_NUMBER } from './data.js';
import { Header, Footer, Mark, Arrow, Check, Plus } from './Shell.jsx';
import { BlurFade } from './magic.jsx';
import { PREVIEWS, TruckSimulator } from './previews.jsx';
import { SIGNATURES } from './sig/index.js';

export default function Module({ m }) {
  const Preview = SIGNATURES[m.slug] || PREVIEWS[m.slug];
  useEffect(() => { document.title = `${m.name} · Odos Sistemas de Gestão`; }, [m]);
  const others = LIVE.filter((o) => o.slug !== m.slug);

  return (
    <div className="od od-page">
      <Header />
      <main>
        <section className={`od-mhero is-${m.layout || 'split'}`} data-module={m.slug}>
          <div className="od-wrap">
            <div className="od-mhero-copy">
              <a className="od-crumb" href="/"><Arrow />Todas as soluções</a>
              <BlurFade className="od-ident" delay={0}>
                <Mark src={m.mark} id={m.slug} />
                <span><b>{m.name}</b><small>{m.summary}</small></span>
              </BlurFade>
              <BlurFade as="h1" delay={60}>{m.hero.title}</BlurFade>
              <div className="od-mhero-side">
              <BlurFade as="p" delay={120} className="od-mhero-lead">{m.hero.lead}</BlurFade>
              <BlurFade className="od-cta" delay={180}>
                <a className="od-btn od-btn-primary" href={m.links.primary.href} target="_blank" rel="noopener">{m.links.primary.label}<Arrow /></a>
                <a className="od-btn od-btn-ghost" href={m.links.secondary.href} target="_blank" rel="noopener">{m.links.secondary.label}</a>
                <a className="od-link" href={m.links.whatsapp} target="_blank" rel="noopener">Falar no WhatsApp</a>
              </BlurFade>
              <p className="od-note">{m.hero.note}</p>
              </div>
            </div>
            <BlurFade className="od-mhero-demo" delay={160}>{Preview && <Preview />}</BlurFade>
          </div>
        </section>

        <section className="od-sec" aria-label="Principais recursos">
          <div className="od-wrap">
            <div className="od-high">
              {m.highlights.map(([t, d]) => <div key={t}><b>{t}</b><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        {m.slug === 'tms' && (
          <section className="od-sec" aria-labelledby="sim-h">
            <div className="od-wrap">
              <div className="od-sec-head">
                <h2 id="sim-h">Simule o resultado de um caminhão.</h2>
                <p>Altere os valores e veja o DRE do veículo no mês. No Odos esse DRE sai pronto para cada veículo da sua frota, com os lançamentos reais.</p>
              </div>
              <TruckSimulator />
            </div>
          </section>
        )}

        {m.detail && (
          <section className="od-sec" aria-labelledby="det-h">
            <div className="od-wrap od-detail">
              <div>
                <h2 id="det-h">{m.detail.title}</h2>
                <p className="od-detail-lead">{m.detail.lead}</p>
                {m.detail.note && <p className="od-note">{m.detail.note}</p>}
              </div>
              <ul className="od-checks">
                {m.detail.items.map((t) => <li key={t}><Check />{t}</li>)}
              </ul>
            </div>
          </section>
        )}

        {m.plans && (
          <section className="od-sec" aria-labelledby="plans-h">
            <div className="od-wrap">
              <div className="od-sec-head">
                <h2 id="plans-h">Um plano para cada tipo de uso.</h2>
                <p>Do carro da família à frota da empresa. A mensalidade é por veículo rastreado.</p>
              </div>
              <div className="od-plans">
                {m.plans.map((p, i) => (
                  <div key={p.name} className={`od-plan${i === 0 ? ' is-main' : ''}`}>
                    <small>{p.for}</small>
                    <h3>{p.name}</h3>
                    <span className="od-price">{p.price}</span>
                    <ul>{p.items.map((t) => <li key={t}><Check />{t}</li>)}</ul>
                    <a className={`od-btn ${i === 0 ? 'od-btn-primary' : 'od-btn-ghost'}`} href={m.links.whatsapp} target="_blank" rel="noopener">{p.cta}</a>
                  </div>
                ))}
              </div>
              <p className="od-fine">O equipamento rastreador não está incluso na mensalidade. * O bloqueio remoto tem condições de uso: só é executado com o veículo parado ou em velocidade muito baixa. A Odos é um serviço de monitoramento e localização, e não um seguro.</p>
            </div>
          </section>
        )}

        <section className="od-sec" aria-labelledby="steps-h">
          <div className="od-wrap">
            <div className="od-sec-head"><h2 id="steps-h">{m.steps.title}</h2></div>
            <ol className={`od-steps${m.steps.items.length === 6 ? ' od-steps-3' : ''}`} style={{ '--n': m.steps.items.length === 6 ? 3 : m.steps.items.length }}>
              {m.steps.items.map(([t, d]) => <li key={t}><b>{t}</b><p>{d}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="od-sec" aria-labelledby="faq-h">
          <div className="od-wrap od-faq">
            <h2 id="faq-h">Perguntas frequentes.</h2>
            <div>
              {m.faq.map(([q, a]) => (
                <details key={q}><summary>{q}<Plus /></summary><p>{a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="od-sec" aria-labelledby="close-h">
          <div className="od-wrap">
            <div className="od-close">
              <div>
                <h2 id="close-h">Veja o {m.name} com os dados da sua empresa.</h2>
                <p>Demonstração com a sua operação, importação do que você já tem e treinamento da equipe.</p>
              </div>
              <div className="od-close-act">
                <a className="od-btn od-btn-ink" href={m.links.whatsapp} target="_blank" rel="noopener">WhatsApp {WHATSAPP_NUMBER}<Arrow /></a>
                {m.links.login && <a className="od-link" style={{ color: 'var(--on-yellow)' }} href={m.links.login} target="_blank" rel="noopener">Já é cliente? Entrar</a>}
              </div>
            </div>
            <nav className="od-others" aria-label="Outras soluções Odos">
              {others.map((o) => (
                <a key={o.slug} href={`/${o.slug}`}><Mark src={o.mark} id={o.slug} /><span><b>{o.name}</b><span>{o.summary}</span></span></a>
              ))}
            </nav>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
