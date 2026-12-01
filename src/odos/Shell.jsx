import { BRAND } from './data.js';

export const Arrow = () => (
  <svg className="od-arrow" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const Check = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4.5 10.5 8 14l7.5-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const Plus = () => (
  <svg viewBox="0 0 18 18" aria-hidden="true">
    <path d="M9 3v12M3 9h12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
export const Store = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M5 13 7 6h18l2 7M5 13h22M5 13v1.5a3.7 3.7 0 0 0 7.3 0 3.7 3.7 0 0 0 7.4 0 3.7 3.7 0 0 0 7.3 0V13M7 17.5V26h18v-8.5M13 26v-5.5h6V26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

export const Mark = ({ src, id, alt = '' }) => <img className="od-mark" data-id={id} src={src} alt={alt} width="40" height="40" />;

export function Header({ current }) {
  return (
    <header className="od-top">
      <div className="od-wrap">
        <a className="od-brand" href="/" aria-label="Odos Sistemas de Gestão, início">
          <Mark src="/brand-odos/marks/odos.webp" id="odos" />
          <span className="od-brand-name" aria-hidden="true"><b>Odos</b><small>{BRAND.descriptor}</small></span>
        </a>
        <nav className="od-nav" aria-label="Principal">
          <a href="/#solucoes" aria-current={current === 'hub' ? 'page' : undefined}>Soluções</a>
          <a href="/#projetos">Projetos personalizados</a>
          <a className="od-btn od-btn-primary" href={BRAND.contactHref} target="_blank" rel="noopener">Fale conosco</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="od-foot">
      <div className="od-wrap">
        <span>{BRAND.legal}</span>
        <span>As telas mostram empresas e valores fictícios.</span>
      </div>
    </footer>
  );
}
