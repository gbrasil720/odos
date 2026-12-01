// Signature: the Odos IA reads a workshop receipt and books it to the right truck (fictitious data).
import { useEffect, useRef, useState } from 'react';
import './tms.css';

// Steps 0..N; delays[s] = ms to wait at step s. Runs only when visible; reduced motion = final step.
function useLoop(ref, delays) {
  const N = delays.length - 1;
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [step, setStep] = useState(reduce ? N : 0);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (reduce || !ref.current) return undefined;
    let inView = false;
    const upd = () => setOn(inView && !document.hidden);
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; upd(); });
    io.observe(ref.current);
    document.addEventListener('visibilitychange', upd);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', upd); };
  }, [reduce]);
  useEffect(() => {
    if (reduce || !on) return undefined;
    const t = setTimeout(() => setStep((s) => (s >= N ? 0 : s + 1)), delays[step]);
    return () => clearTimeout(t);
  }, [step, on, reduce]);
  return step;
}

// Field k (0..4) is read at step k + 2. Step 1 = scan, step 7 = booked.
const FIELDS = [
  ['Veículo', 'ABC1D23 · Nº 01'],
  ['Fornecedor', 'Auto Center Silva'],
  ['Serviço', 'Embreagem'],
  ['Valor', 'R$ 850,50 · −5% Pix'],
  ['Destino', 'À vista, a pagar'],
];
const DELAYS = [900, 1500, 650, 650, 650, 650, 650, 2800];

export default function Tms() {
  const ref = useRef(null);
  const step = useLoop(ref, DELAYS);
  const read = (k) => step >= k + 2;
  const hl = (k) => `sg-tms-mark${read(k) ? ' is-read' : ''}${step === k + 2 ? ' is-now' : ''}`;
  const booked = step === DELAYS.length - 1;

  return (
    <figure ref={ref} className="od-win sg-tms" aria-label="Exemplo: a IA do Odos lê um recibo de oficina e lança a despesa no caminhão certo">
      <div className="od-win-bar" aria-hidden="true"><b>Documento lido pela IA</b><span>recibo fictício · exemplo</span></div>
      <div className="od-win-body sg-tms-body" aria-hidden="true">
        <div className="sg-tms-paper">
          {step === 1 && <span className="sg-tms-scan" />}
          <b className={hl(1)}>AUTO CENTER SILVA LTDA</b>
          <span>CNPJ 11.222.333/0001-44</span>
          <hr />
          <span>RECIBO Nº 4455 · 20/11</span>
          <span>Veículo: <i className={hl(0)}>ABC-1D23</i></span>
          <span className={hl(2)}>Kit embreagem + mão de obra</span>
          <hr />
          <b>TOTAL <i className={hl(3)}>R$ 850,50</i></b>
          <span className={hl(4)}>Venc. 05/12 · Pix 5% à vista</span>
        </div>
        <div className="sg-tms-out">
          <div className="od-panel">
            <div className="od-panel-h">Lançamento <span>{step >= 2 ? `${Math.min(5, step - 1)} de 5 campos` : 'aguardando leitura'}</span></div>
            <ul className="od-list sg-tms-fields">
              {FIELDS.map(([k, v], i) => (
                <li key={k}>
                  <span>{k}</span>
                  {read(i) ? <b key={`v${i}`} className={i === 4 ? 'is-warn' : ''}>{v}</b> : <i className="sg-tms-skel" />}
                </li>
              ))}
            </ul>
          </div>
          <p className={`od-hint sg-tms-done${booked ? ' is-on' : ''}`}><b>{booked ? 'OK' : 'IA'}</b>{booked ? 'Lançado no ABC1D23 · conta a pagar criada' : 'Lendo placa, fornecedor, serviço e valor…'}</p>
        </div>
      </div>
    </figure>
  );
}
