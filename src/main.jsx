import { StrictMode, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';

// Each variant is its own chunk; switching variants is a full page load so CSS never leaks between them.
const VARIANTS = {
  hub: { label: 'Site atual, refinado (tela única)', load: () => import('./variants/hub/Page.jsx') },
  original: { label: 'Original (port 1:1)', load: () => import('./Original.jsx') },
  fachada: { label: 'A · Fachada de comércio', load: () => import('./variants/fachada/Page.jsx') },
  painel: { label: 'B · Painel da rodoviária', load: () => import('./variants/painel/Page.jsx') },
  valvula: { label: 'C · Números em válvula', load: () => import('./variants/valvula/Page.jsx') },
  saas: { label: 'D · SaaS escuro padrão', load: () => import('./variants/saas/Page.jsx') },
  planta: { label: 'E · Planta da operação', load: () => import('./variants/planta/Page.jsx') },
  patio: { label: 'F · Pátio demarcado', load: () => import('./variants/patio/Page.jsx') },
  cartaz: { label: 'G · Cartaz tipográfico', load: () => import('./variants/cartaz/Page.jsx') },
  bolso: { label: 'H · O negócio no bolso', load: () => import('./variants/bolso/Page.jsx') },
};

const key = new URLSearchParams(location.search).get('v');
const v = VARIANTS[key];

// The Odos site: "/" is the one-screen hub, "/<slug>" is a module page. ?v= keeps the old explorations.
const slug = location.pathname.replace(/^\/+|\/+$/g, '');
const loadOdos = () => Promise.all([import('./odos/data.js'), import('./odos/Hub.jsx'), import('./odos/Module.jsx'), import('./odos/odos.css')])
  .then(([d, H, M]) => {
    const m = d.bySlug[slug];
    return { default: m && !m.soon ? () => <M.default m={m} /> : H.default };
  });

function Index() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: 32, color: '#F3F2ED', background: '#0A0A0B', minHeight: '100vh' }}>
      <h1 style={{ fontSize: 20 }}>LP Gestão: versões</h1>
      <ul style={{ lineHeight: 2 }}>
        {Object.entries(VARIANTS).map(([k, x]) => (
          <li key={k}><a style={{ color: '#F5B93A' }} href={`?v=${k}`}>{x.label}</a></li>
        ))}
      </ul>
    </main>
  );
}

const Page = lazy(v ? v.load : key === 'index' ? async () => ({ default: Index }) : loadOdos);
document.body.style.margin = '0';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  </StrictMode>
);
