import { useEffect, useRef, useState } from 'react';
import { SYSTEMS, DEMOS, TOASTS, LOGOS } from '../../shared/content.js';

const P = {
  back: 'M15 5l-7 7 7 7',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  out: 'M7 17L17 7M9 7h8v8',
  chat: 'M5 18.5V6.5A1.5 1.5 0 0 1 6.5 5h11A1.5 1.5 0 0 1 19 6.5v8a1.5 1.5 0 0 1-1.5 1.5H8.5L5 18.5Z',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  chevron: 'M6 9l6 6 6-6',
  camera: 'M4 8h3l1.5-2h7L17 8h3v11H4zM12 16.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  face: 'M8 4H5v3M16 4h3v3M8 20H5v-3M16 20h3v-3M9.5 10v1M14.5 10v1M9.5 15c1.4 1 3.6 1 5 0',
  alert: 'M12 4l9 16H3L12 4ZM12 10v4M12 17v.5',
  code: 'M9 8l-4 4 4 4M15 8l4 4-4 4',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  sliders: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
};

export function Icon({ name, size = 20, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name]} />
    </svg>
  );
}

// App icon: the left mark of each real logo, cropped into a rounded square.
export function AppMark({ id, size }) {
  return (
    <span className={`bo-mark bo-mark-${id}`} style={size ? { width: size, height: size } : undefined} aria-hidden="true">
      <img src={LOGOS[id]} alt="" draggable="false" />
    </span>
  );
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useClock() {
  const fmt = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const [t, setT] = useState(fmt);
  useEffect(() => { const i = setInterval(() => setT(fmt()), 15000); return () => clearInterval(i); }, []);
  return t;
}

/* ---------------- demo screens (fictitious data) ---------------- */

function Bars({ data, label, hot = data.length - 1, k = 'v', l = 'm' }) {
  return (
    <div className="bo-bars" role="img" aria-label={label}>
      {data.map((d, i) => (
        <span key={d[l]} className={i === hot ? 'is-hot' : ''}>
          <i style={{ height: `${Math.round(d[k] * 100)}%`, '--i': i }} />
          <b>{d[l]}</b>
        </span>
      ))}
    </div>
  );
}

function Meter({ ratio, warn }) {
  return <span className={`bo-meter${warn ? ' is-warn' : ''}`} aria-hidden="true"><i style={{ width: `${ratio * 100}%` }} /></span>;
}

function Artha() {
  const d = DEMOS.artha;
  return (
    <>
      <section className="bo-tile bo-tile-hero">
        <p className="bo-t-label">Lucro de março</p>
        <p className="bo-big is-pos">{d.dre.lucro}</p>
        <div className="bo-pair">
          <span><small>Receita</small>{d.dre.receita}</span>
          <span><small>Despesas</small>{d.dre.despesas}</span>
        </div>
        <Bars data={d.bars} label="Lucro mês a mês, de outubro a março, em alta" />
      </section>
      <section className="bo-tile">
        <p className="bo-t-head"><span>{d.extrato.title}</span><small>{d.extrato.count}</small></p>
        <ul className="bo-rows">
          {d.extrato.rows.map((r) => (
            <li key={r.label}>
              <span>{r.label}<small className={r.ai ? 'is-ai' : ''}>{r.tag}</small></span>
              <b className={r.in ? 'is-pos' : ''}>{r.value}</b>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Squadra() {
  const d = DEMOS.squadra;
  return (
    <>
      <section className="bo-tile bo-tile-hero">
        <p className="bo-t-label">{d.pend.items[2].label}</p>
        <p className="bo-big">{d.pend.items[2].value}</p>
        <Meter ratio={d.pend.items[2].ratio} />
        <div className="bo-stack">
          {d.pend.items.slice(0, 2).map((it) => (
            <div key={it.label}>
              <p className="bo-t-head"><span>{it.label}</span><b>{it.value}</b></p>
              <Meter ratio={it.ratio} warn />
              <small>{it.note}</small>
            </div>
          ))}
        </div>
      </section>
      <section className="bo-tile">
        <p className="bo-t-head"><span>{d.ponto.title}</span><small><Icon name="face" size={13} /> {d.ponto.tag}</small></p>
        <ul className="bo-rows">
          {d.ponto.rows.map((r) => (
            <li key={r.name}>
              <span>{r.name}<small className={r.warn ? 'is-warn' : ''}>{r.status}</small></span>
              <b>{r.time}</b>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Merks() {
  const d = DEMOS.merks;
  return (
    <>
      <section className="bo-tile bo-tile-hero">
        <p className="bo-t-label">{d.vendas.title}, {d.vendas.until}</p>
        <p className="bo-big">{d.vendas.total}</p>
        <div className="bo-pair">
          <span><small>Margem do dia</small>{d.vendas.margem}</span>
          <span><small>Na loja</small>{d.vendas.naLoja}</span>
        </div>
        <Bars data={d.hours} l="h" hot={4} label="Vendas por hora, das 8h às 15h, pico ao meio-dia" />
      </section>
      <section className="bo-tile">
        <p className="bo-t-head"><span>{d.feed.title}</span><small><Icon name="camera" size={13} /> foto</small></p>
        <ul className="bo-rows">
          {d.feed.rows.map((r) => (
            <li key={r.label}><span>{r.label}<small>{r.meta}</small></span><b>{r.value}</b></li>
          ))}
        </ul>
        <p className="bo-live"><i /> {d.cams.title}: {d.cams.meta}</p>
      </section>
    </>
  );
}

function Odos() {
  const d = DEMOS.odos;
  return (
    <>
      <section className="bo-tile">
        <p className="bo-t-head"><span>{d.table.title}</span><small>{d.table.period}</small></p>
        <ul className="bo-rows bo-fleet">
          {d.table.rows.map((r, i) => (
            <li key={r[0]} className={i === d.table.lossRow ? 'is-loss' : ''}>
              <span className="bo-plate">{r[0]}</span>
              <span>R$/km {r[4]}</span>
              <b className={i === d.table.lossRow ? 'is-neg' : 'is-pos'}>{r[3]}</b>
            </li>
          ))}
        </ul>
      </section>
      <section className="bo-tile">
        <p className="bo-t-head"><span>{d.venc.title}</span></p>
        <ul className="bo-rows">
          {d.venc.rows.map((r) => (
            <li key={r.label}>
              <span>{r.label}<small>{r.plate}</small></span>
              <b className={r.urgent ? 'is-warnc' : ''}>{r.due}</b>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Pin() {
  const d = DEMOS.pin;
  return (
    <>
      <section className="bo-tile bo-map">
        <svg viewBox="0 0 300 190" role="img" aria-label="Mapa com veículos; um deles fora da cerca virtual">
          <g className="bo-streets">
            <path d="M0 40 L300 62" /><path d="M0 120 L300 104" /><path d="M0 170 L300 160" />
            <path d="M60 0 L82 190" /><path d="M170 0 L150 190" /><path d="M250 0 L268 190" />
            <path d="M0 0 L300 190" className="is-road" />
          </g>
          <circle cx="132" cy="96" r="62" className="bo-fence" />
          <g className="bo-car"><circle cx="110" cy="72" r="5" /></g>
          <g className="bo-car"><circle cx="160" cy="118" r="5" /></g>
          <g className="bo-car"><circle cx="96" cy="128" r="5" /></g>
          <g className="bo-car is-alert"><circle className="bo-ping" cx="242" cy="150" r="5" /><circle cx="242" cy="150" r="5" /></g>
        </svg>
        <p className="bo-t-head bo-map-cap"><span>{d.map.title}</span><small>{d.map.meta}</small></p>
      </section>
      <section className="bo-tile">
        <p className="bo-t-head"><span>{d.alerts.title}</span></p>
        <ul className="bo-rows">
          {d.alerts.rows.map((r) => (
            <li key={r.plate} className={`lv-${r.level}`}>
              <span><span className="bo-plate">{r.plate}</span><small>{r.label}</small></span>
              <b>{r.time}</b>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Promotor() {
  const d = DEMOS.promotor;
  return (
    <>
      <section className="bo-tile">
        <p className="bo-t-head"><span>{d.torre.title}</span><small>{d.torre.meta}</small></p>
        <div className="bo-stack">
          {d.torre.rows.map((r) => (
            <div key={r.name}>
              <p className="bo-t-head"><span>{r.name}</span><b>{r.value}</b></p>
              <Meter ratio={r.ratio} warn={r.warn} />
              <small className={r.warn ? 'is-warn' : ''}>{r.status}</small>
            </div>
          ))}
        </div>
      </section>
      <section className="bo-tile">
        <p className="bo-t-head"><span>{d.pesquisa.title}</span><small>{d.pesquisa.meta}</small></p>
        <ul className="bo-rows">
          {d.pesquisa.rows.map((r) => (
            <li key={r.label}>
              <span>{r.label}<small>{r.value}</small></span>
              <b className={r.level === 'alerta' ? 'is-warnc' : ''}>{r.level === 'alerta' ? 'alerta' : r.level === 'ok' ? 'ok' : `${r.level} fotos`}</b>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

const SCREENS = { artha: Artha, squadra: Squadra, merks: Merks, odos: Odos, pin: Pin, promotor: Promotor };

/* ---------------- the phone ---------------- */

export default function Phone({ open, onOpen, onClose }) {
  const time = useClock();
  const screenRef = useRef(null);
  const homeRef = useRef(null);
  const iconRefs = useRef({});
  const backRef = useRef(null);
  const [shown, setShown] = useState(null); // app id currently mounted
  const [phase, setPhase] = useState('idle'); // opening | open | closing
  const [origin, setOrigin] = useState({ x: 0, y: 0, s: 0.2 });
  const [note, setNote] = useState(null);

  const measure = (id) => {
    const icon = iconRefs.current[id];
    const scr = screenRef.current;
    if (!icon || !scr) return;
    const a = icon.getBoundingClientRect();
    const b = scr.getBoundingClientRect();
    setOrigin({ x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2, s: Math.max(0.12, a.width / b.width) });
  };

  // Drive the open/close choreography from the `open` prop.
  useEffect(() => {
    if (open && open !== shown) {
      measure(open);
      setShown(open);
      setPhase('opening');
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase('open')));
    } else if (!open && shown) {
      measure(shown);
      setPhase('closing');
      const id = shown;
      const t = setTimeout(() => { setShown(null); setPhase('idle'); iconRefs.current[id]?.focus({ preventScroll: true }); }, reduced() ? 0 : 460);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [open]);

  useEffect(() => { if (phase === 'open') backRef.current?.focus({ preventScroll: true }); }, [phase]);
  useEffect(() => { if (homeRef.current) homeRef.current.inert = !!shown; }, [shown]);

  // Notifications drop in from the top, one at a time.
  useEffect(() => {
    if (reduced()) return undefined;
    let i = 0; let hide;
    const show = () => { setNote({ ...TOASTS[i % TOASTS.length], k: i }); i += 1; hide = setTimeout(() => setNote(null), 4200); };
    const first = setTimeout(show, 2200);
    const loop = setInterval(show, 7600);
    return () => { clearTimeout(first); clearTimeout(hide); clearInterval(loop); };
  }, []);

  const sys = SYSTEMS.find((s) => s.id === shown);
  const Screen = shown ? SCREENS[shown] : null;

  return (
    <div className="bo-phone" onKeyDown={(e) => { if (e.key === 'Escape' && open) onClose(); }}>
      <div className="bo-screen" ref={screenRef}>
        <div className="bo-status" aria-hidden="true">
          <span className="bo-time">{time}</span>
          <span className="bo-sig">
            <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.5" y="5" width="3" height="6" rx="1" /><rect x="9" y="2.5" width="3" height="8.5" rx="1" /><rect x="13.5" y="0" width="3" height="11" rx="1" /></svg>
            <svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke="currentColor" opacity=".5" /><rect x="2" y="2" width="15" height="8" rx="1.6" /><rect x="22.5" y="4" width="2" height="4" rx="1" opacity=".5" /></svg>
          </span>
        </div>

        <div className={`bo-home${shown ? ' is-back' : ''}`} ref={homeRef}>
          <div className="bo-widget" aria-label="Resumo de hoje, dados fictícios" role="group">
            <p className="bo-w-date">Hoje, na sua empresa</p>
            <div className="bo-w-grid">
              <button type="button" onClick={() => onOpen('artha')}><small>Lucro de março</small><b>{DEMOS.artha.dre.lucro}</b></button>
              <button type="button" onClick={() => onOpen('merks')}><small>Vendas até as 15h</small><b>{DEMOS.merks.vendas.total}</b></button>
              <button type="button" onClick={() => onOpen('squadra')}><small>Ponto batido</small><b>46 de 48</b></button>
              <button type="button" onClick={() => onOpen('pin')}><small>Veículos no mapa</small><b>14</b></button>
            </div>
          </div>
          <ul className="bo-grid" aria-label="Aplicativos">
            {SYSTEMS.map((s) => (
              <li key={s.id}>
                <button type="button" className="bo-app" ref={(el) => { iconRefs.current[s.id] = el; }} onClick={() => onOpen(s.id)} aria-label={`Abrir ${s.name}, ${s.area}`}>
                  <AppMark id={s.id} />
                  <span>{s.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <img className="bo-wall" src={LOGOS.lp} alt="" aria-hidden="true" />
        </div>

        {shown && (
          <div
            className="bo-appview"
            data-phase={phase}
            style={{ transformOrigin: `${origin.x}px ${origin.y}px`, '--s': origin.s }}
            role="region"
            aria-label={`${sys.name}, demonstração com dados fictícios`}
          >
            <div className="bo-appbar">
              <button type="button" ref={backRef} className="bo-back" onClick={onClose}><Icon name="back" size={18} /> Início</button>
              <AppMark id={shown} size={34} />
            </div>
            <div className="bo-appbody">
              <p className="bo-q">{sys.question}</p>
              <Screen />
              <p className="bo-fict">Dados fictícios, para demonstração.</p>
            </div>
          </div>
        )}

        <div className="bo-notes" aria-live="polite">
          {note && (
            <button type="button" key={note.k} className="bo-notif" onClick={() => { setNote(null); onOpen(note.system); }}>
              <AppMark id={note.system} size={30} />
              <span><b>{note.title}</b><small>{note.meta}</small></span>
            </button>
          )}
        </div>

        <button type="button" className="bo-homebar" onClick={onClose} aria-label="Voltar para a tela inicial" disabled={!open}><i /></button>
      </div>
    </div>
  );
}
