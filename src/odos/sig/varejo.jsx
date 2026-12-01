// Signature: a loja no seu bolso. Hourly sales build up on the phone; Odos IA raises alerts beside it.
import { useEffect, useRef, useState } from 'react';
import './varejo.css';

const HOURS = [['8h', 22], ['9h', 38], ['10h', 55], ['11h', 72], ['12h', 92], ['13h', 64], ['14h', 58], ['15h', 80]];
const SUM = HOURS.reduce((s, [, v]) => s + v, 0);
const TOTAL_SALES = 6310;
const ALERTS = [
  [3, 'Arroz 5 kg acaba em 2 dias', 'repor', 'warn'],
  [6, 'Nota de compra lida: 38 itens', 'no estoque', 'ok'],
  [8, 'Boleto fotografado, vence sexta', 'R$ 1.240,00', ''],
];
const TICK = 700;
const TOTAL = 14; // 0 empty · 1–8 one hour per tick · alerts at 3, 6, 8 · 9–13 hold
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

export default function Varejo() {
  const [ref, step] = useLoop(TOTAL, TICK, FINAL);
  const shown = Math.min(step, HOURS.length);
  const cum = HOURS.slice(0, shown).reduce((s, [, v]) => s + v, 0);
  const sales = Math.round((TOTAL_SALES * cum) / SUM);

  return (
    <figure ref={ref} className="sg-varejo" aria-label="A loja no seu bolso: vendas do dia no celular e alertas da Odos IA (dados fictícios)">
      <div className="sg-varejo-phone" aria-hidden="true">
        <div className="sg-varejo-screen">
          <div className="sg-varejo-status"><span>9:41</span><i /></div>
          <p className="sg-varejo-co">Loja Exemplo · Centro</p>
          <p className="sg-varejo-when">Hoje · até as 15h</p>
          <div className="sg-varejo-total">
            <small>Vendas</small>
            <b className="od-num">R$ {sales.toLocaleString('pt-BR')}</b>
            <span>Margem do dia <b>31%</b></span>
          </div>
          <div className="sg-varejo-bars">
            {HOURS.map(([h, v], i) => (
              <div key={h} className={i < shown ? 'is-on' : ''}><i style={{ '--h': `${v}%` }} /><span>{h}</span></div>
            ))}
          </div>
          <div className="sg-varejo-tiles">
            <div className="sg-varejo-cam"><span><i />Câmeras</span><b>3 ao vivo</b></div>
            <div><span>Equipe</span><b>5 de 6</b></div>
          </div>
        </div>
      </div>

      <div className="sg-varejo-ia od-win" aria-hidden="true">
        <div className="od-win-bar"><b>Diagnóstico do dia</b><span>Odos IA · fictício</span></div>
        <ul className="sg-varejo-alerts">
          {ALERTS.map(([at, text, tag, tone]) => (
            <li key={text} className={step >= at ? 'is-on' : ''}>
              <span>{text}</span>
              <b className={tone ? `is-${tone}` : ''}>{tag}</b>
            </li>
          ))}
        </ul>
        <p className="sg-varejo-foot">A IA lê o histórico da loja e avisa antes de virar problema.</p>
      </div>
    </figure>
  );
}
