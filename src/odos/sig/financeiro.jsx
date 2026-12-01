// Signature: the bank statement being reconciled by the Odos IA, row by row (fictitious data).
import { useEffect, useRef, useState } from 'react';
import './financeiro.css';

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

const ROWS = [
  ['03/11', 'PIX recebido · Mercado Bom', 18400, 'Vendas'],
  ['05/11', 'Distribuidora Exemplo Ltda', -12880, 'Fornecedores'],
  ['05/11', 'Folha de pagamento', -9150, 'Pessoal'],
  ['10/11', 'Aluguel da loja', -4200, 'Aluguel e contas'],
  ['12/11', 'Energia Exemplo S.A.', -1284.1, 'Aluguel e contas'],
  ['20/11', 'DAS Simples Nacional', -3960, 'Impostos'],
  ['28/11', 'PIX recebido · vendas balcão', 7350, 'Vendas'],
];
// The month closes at Entrou 92.150 / Saiu 67.750; what this sample adds is on top of the base.
const IN_END = 92150; const OUT_END = 67750;
const IN_BASE = IN_END - ROWS.filter((r) => r[2] > 0).reduce((s, r) => s + r[2], 0);
const OUT_BASE = OUT_END + ROWS.filter((r) => r[2] < 0).reduce((s, r) => s + r[2], 0);

// step 0 idle; row i: 2i+1 = IA suggests category, 2i+2 = reconciled; last = hint
const DELAYS = [900, ...ROWS.flatMap(() => [700, 450]), 2600];
const brl = (v, d = 0) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });

const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function Financeiro() {
  const ref = useRef(null);
  const step = useLoop(ref, DELAYS);
  const done = Math.min(ROWS.length, Math.floor(step / 2));
  const entrou = IN_BASE + ROWS.slice(0, done).filter((r) => r[2] > 0).reduce((s, r) => s + r[2], 0);
  const saiu = OUT_BASE - ROWS.slice(0, done).filter((r) => r[2] < 0).reduce((s, r) => s + r[2], 0);
  const last = step === DELAYS.length - 1;

  return (
    <figure ref={ref} className="od-win sg-financeiro" aria-label="Exemplo: extrato bancário sendo conciliado pela IA do Odos, com o lucro do mês atualizando">
      <div className="od-win-bar" aria-hidden="true">
        <b>Extrato importado<span className="sg-financeiro-bank"> · Banco Exemplo</span> · OFX</b>
        <span className="sg-financeiro-count">{done} de {ROWS.length} conciliados</span>
      </div>
      <div className="od-win-body" aria-hidden="true">
        <ul className="sg-financeiro-rows">
          {ROWS.map(([date, desc, val, cat], i) => {
            const chip = step >= 2 * i + 1;
            const ok = step >= 2 * i + 2;
            return (
              <li key={desc} className={`${step === 2 * i + 1 ? 'is-active' : ''}${ok ? ' is-ok' : ''}`}>
                <span className="sg-financeiro-desc">
                  <b>{desc}</b>
                  <small>{date}{chip && <em key={`c${i}`} className="sg-financeiro-chip">{ok ? cat : `IA: ${cat}?`}</em>}</small>
                </span>
                <span className={`sg-financeiro-val${val > 0 ? ' is-in' : ''}`}>{val > 0 ? '+' : '−'} {brl(Math.abs(val), 2)}</span>
                <span className="sg-financeiro-state">{ok ? <Tick /> : null}</span>
              </li>
            );
          })}
        </ul>
        <div className="od-kpis sg-financeiro-dre">
          <div className="od-kpi"><small>Entrou</small><b>R$ {brl(entrou)}</b></div>
          <div className="od-kpi"><small>Saiu</small><b>R$ {brl(saiu)}</b></div>
          <div className="od-kpi"><small>Lucro do mês</small><b className="sg-financeiro-lucro">R$ {brl(entrou - saiu)}</b></div>
        </div>
        <p className={`od-hint sg-financeiro-hint${last ? ' is-on' : ''}`}><b>IA</b>{last ? 'Fornecedores subiram 6%. Renegociar o frete?' : 'Classificando o extrato pelos lançamentos anteriores…'}</p>
        <small className="sg-financeiro-note">Empresa e valores fictícios · exemplo</small>
      </div>
    </figure>
  );
}
