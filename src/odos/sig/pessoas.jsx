// Signature: admissão pelo celular. The candidate uploads documents on the phone; the RH panel follows.
import { useEffect, useRef, useState } from 'react';
import './pessoas.css';

const DOCS = [
  ['Carteira de trabalho digital', 'PDF ou print', 0],
  ['Foto bem legível', 'Câmera ou galeria', 1],
  ['Comprovante de residência', 'Foto ou PDF', 2],
  ['Certidão dos filhos menores', 'Se tiver', -1], // optional: Carlos has none, stays "anexar"
  ['CNH digital', 'Se tiver', 3],
];
const TICK = 800;
const TOTAL = 13; // 0 idle · 1–8 four uploads (2 ticks each) · 9 send · 10–12 conferido, hold
const FINAL = TOTAL - 1;

// Steps through 0..total-1 while visible; frozen on the final step with reduced motion.
function useLoop(total, ms, final) {
  const ref = useRef(null);
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [step, setStep] = useState(reduce ? final : 0);
  useEffect(() => {
    if (reduce || !ref.current) return undefined;
    let visible = false; let t;
    const run = () => { clearInterval(t); if (visible && !document.hidden) t = setInterval(() => setStep((s) => (s + 1) % total), ms); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }, { threshold: 0.25 });
    io.observe(ref.current);
    document.addEventListener('visibilitychange', run);
    return () => { clearInterval(t); io.disconnect(); document.removeEventListener('visibilitychange', run); };
  }, [reduce, total, ms]);
  return [ref, step];
}

export default function Pessoas() {
  const [ref, step] = useLoop(TOTAL, TICK, FINAL);
  const status = (k) => (k < 0 || step < 1 + 2 * k ? 'idle' : step === 1 + 2 * k ? 'up' : 'done');
  const sent = DOCS.filter(([, , k]) => status(k) === 'done').length;
  const pressed = step >= 9;
  const checked = step >= 10;

  return (
    <figure ref={ref} className="sg-pessoas" aria-label="Admissão pelo celular: o candidato envia os documentos e o RH acompanha (dados fictícios)">
      <div className="sg-pessoas-phone" aria-hidden="true">
        <div className="sg-pessoas-screen">
          <div className="sg-pessoas-status"><span>9:41</span><i /></div>
          <p className="sg-pessoas-co">Admissão · Empresa Exemplo</p>
          <p className="sg-pessoas-hi">Olá, Carlos! Envie seus documentos:</p>
          <ul className="sg-pessoas-docs">
            {DOCS.map(([name, hint, k]) => {
              const s = status(k);
              return (
                <li key={name} className={`is-${s}`}>
                  <span><b>{name}</b><small>{hint}</small></span>
                  <em>{s === 'done' ? 'enviado ✓' : s === 'up' ? 'enviando' : 'anexar'}</em>
                  {s === 'up' && <span className="sg-pessoas-bar"><i /></span>}
                </li>
              );
            })}
          </ul>
          <p className="sg-pessoas-lgpd">Termo LGPD aceito · sem cadastro nem senha</p>
          <span className={`sg-pessoas-send${pressed ? ' is-pressed' : ''}`}>{checked ? 'Documentos enviados' : 'Enviar documentos'}</span>
        </div>
      </div>

      <div className="sg-pessoas-rh od-win" aria-hidden="true">
        <div className="od-win-bar"><b>Portal RH</b><span>dados fictícios</span></div>
        <div className="sg-pessoas-rh-body">
          <div className="sg-pessoas-who">
            <span className="sg-pessoas-av">CE</span>
            <span><b>Carlos Eduardo Lima</b><small>Documentos da admissão</small></span>
          </div>
          <div className="sg-pessoas-count">
            <span>{checked ? 'Conferido' : sent ? `Enviou ${sent} de 5` : 'Link enviado'}</span>
            <b className="od-num">{sent}/5</b>
          </div>
          <div className="od-meter"><i style={{ '--v': `${(sent / 5) * 100}%` }} /></div>
          <ul className="sg-pessoas-checks">
            {DOCS.map(([name, , k]) => (
              <li key={name} className={status(k) === 'done' ? 'is-done' : ''}>{name}{k < 0 && ' · se tiver'}</li>
            ))}
          </ul>
          <span className={`sg-pessoas-hire${checked ? ' is-on' : ''}`}>{checked ? 'Contratar · ficha pronta' : 'Contratar'}</span>
        </div>
      </div>
    </figure>
  );
}
