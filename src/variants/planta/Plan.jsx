// The hero floor plan: one drawing, six rooms, one hub. Geometry is in a 1000×700 viewBox;
// HTML buttons sit over the drawing at the same percentages.

export const ROOMS = [
  { id: 'artha', n: '01', room: 'Escritório', x: 760, y: 40, w: 200, h: 260, cx: 860, cy: 205 },
  { id: 'squadra', n: '02', room: 'RH e ponto', x: 420, y: 300, w: 180, h: 220, cx: 510, cy: 420 },
  { id: 'merks', n: '03', room: 'Loja e balcão', x: 600, y: 300, w: 360, h: 220, cx: 780, cy: 440 },
  { id: 'odos', n: '04', room: 'Pátio da frota', x: 40, y: 40, w: 380, h: 480, cx: 230, cy: 360 },
  { id: 'pin', n: '05', room: 'Portão e estrada', x: 0, y: 532, w: 410, h: 106, cx: 230, cy: 585 },
  { id: 'promotor', n: '06', room: 'A rua e os mercados', x: 420, y: 532, w: 580, h: 168, cx: 710, cy: 668 },
];
const HUB = { x: 420, y: 40, w: 340, h: 260, cx: 590, cy: 170 };

const conduit = (r) => `M${HUB.cx} ${HUB.cy} H${r.cx} V${r.cy}`;
const pct = (r) => ({ left: `${r.x / 10}%`, top: `${r.y / 7}%`, width: `${r.w / 10}%`, height: `${r.h / 7}%` });

export default function Plan({ mode, onPick }) {
  const all = mode === 'all';
  return (
    <div className="pl-plan">
      <svg viewBox="0 0 1000 700" aria-hidden="true" className="pl-draw">
        <defs>
          <pattern id="pl-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="10" className="pl-hatch-line" />
          </pattern>
        </defs>

        {/* lit room fills */}
        {ROOMS.map((r) => (
          <rect key={r.id} x={r.x} y={r.y} width={r.w} height={r.h} className={`pl-lit${all || mode === r.id ? ' on' : ''}${mode === r.id ? ' sel' : ''}`} />
        ))}
        <rect x={HUB.x} y={HUB.y} width={HUB.w} height={HUB.h} className={`pl-lit${all ? ' on sel' : ''}`} />

        {/* street, sidewalk, markets */}
        <g className="pl-thin">
          <line x1="0" y1="532" x2="1000" y2="532" />
          <line x1="0" y1="540" x2="1000" y2="540" />
          <line x1="0" y1="630" x2="1000" y2="630" />
          <line x1="0" y1="585" x2="1000" y2="585" className="pl-dash" />
          {[560, 574, 588, 602].map((x) => <rect key={x} x={x} y="544" width="8" height="82" className="pl-zebra" />)}
        </g>
        {[[440, 'Mercado'], [640, 'Mercado'], [840, 'Mercado']].map(([x, t], i) => (
          <g key={x}>
            <rect x={x} y="648" width="140" height="52" fill="url(#pl-hatch)" className="pl-thin" />
            <text x={x + 70} y="680" className="pl-txt pl-txt-s" textAnchor="middle">{t}</text>
            {i === 1 && (
              <g className="pl-pinmark">
                <circle cx={x + 120} cy="660" r="14" className="pl-ping" />
                <circle cx={x + 120} cy="660" r="6" className="pl-dot" />
              </g>
            )}
          </g>
        ))}
        {/* vehicle on the road */}
        <g className="pl-car">
          <rect x="250" y="562" width="56" height="18" rx="3" className="pl-thin" />
          <circle cx="278" cy="571" r="14" className="pl-ping" />
          <circle cx="278" cy="571" r="4" className="pl-dot" />
        </g>
        <path d="M200 610 H360" className="pl-thin pl-arrow" />
        <path d="M352 604 L362 610 L352 616" className="pl-thin" />

        {/* pátio: fence, stalls, trucks, pump, gate */}
        <g className="pl-thin">
          <path d="M40 520 V40 H420" className="pl-dash" />
          <path d="M40 520 H140 M320 520 H420" className="pl-dash" />
          {[40, 112, 184, 256, 328, 400].map((x) => <line key={x} x1={x} y1="40" x2={x} y2="210" />)}
          <line x1="40" y1="210" x2="400" y2="210" />
          {[56, 200, 344].map((x) => (
            <g key={x}>
              <rect x={x} y="52" width="40" height="30" rx="3" />
              <rect x={x - 2} y="86" width="44" height="108" rx="2" />
            </g>
          ))}
          <rect x="300" y="420" width="38" height="38" />
          <path d="M310 430 h18 v18 h-18 z M319 430 v-8" />
          <path d="M150 512 H310" className="pl-gate" />
          <path d="M120 300 C 160 380, 220 400, 230 480" className="pl-dash" />
          <path d="M222 470 L230 482 L238 470" />
        </g>
        <text x="320" y="476" className="pl-txt pl-txt-s" textAnchor="middle">bomba</text>

        {/* building walls (poché) */}
        <g className="pl-wall">
          <path d="M420 40 H960 V520 H920 M640 520 H530 M470 520 H420 V260 M420 200 V40" />
          <path d="M420 300 H480 M530 300 H640 M700 300 H960" />
          <path d="M760 40 V160 M760 210 V300" />
          <path d="M600 300 V520" />
        </g>
        {/* storefront glazing */}
        <g className="pl-thin">
          <path d="M640 516 H920 M640 524 H920" />
          {[710, 780, 850].map((x) => <line key={x} x1={x} y1="514" x2={x} y2="526" />)}
        </g>
        {/* door swings */}
        <g className="pl-thin">
          <path d="M470 520 V460 M470 460 A60 60 0 0 1 530 520" />
          <path d="M420 200 H360 M360 200 A60 60 0 0 0 420 260" />
          <path d="M480 300 V350 M480 350 A50 50 0 0 0 530 300" />
          <path d="M700 300 V360 M700 360 A60 60 0 0 1 640 300" />
          <path d="M760 160 H810 M810 160 A50 50 0 0 1 760 210" />
        </g>
        {/* furniture */}
        <g className="pl-thin">
          <circle cx={HUB.cx} cy={HUB.cy} r="46" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <circle key={a} cx={HUB.cx + Math.cos((a * Math.PI) / 180) * 64} cy={HUB.cy + Math.sin((a * Math.PI) / 180) * 64} r="9" />
          ))}
          <rect x="800" y="70" width="128" height="46" />
          <circle cx="864" cy="136" r="12" />
          <rect x="930" y="160" width="20" height="120" />
          <rect x="436" y="470" width="14" height="26" />
          <circle cx="443" cy="480" r="4" />
          <rect x="520" y="320" width="64" height="20" />
          <path d="M660 360 H800 V392 H692 V440 H660 Z" />
          <rect x="770" y="366" width="20" height="16" />
          {[848, 880, 912].map((x) => <rect key={x} x={x} y="330" width="16" height="150" />)}
        </g>

        {/* dimension lines */}
        <g className="pl-dim">
          <path d="M420 18 H960 M420 10 V26 M960 10 V26" />
          <path d="M18 40 V520 M10 40 H26 M10 520 H26" />
        </g>
        <text x="690" y="12" className="pl-txt pl-txt-s" textAnchor="middle">54,00</text>
        <text x="12" y="280" className="pl-txt pl-txt-s" textAnchor="middle" transform="rotate(-90 12 280)">48,00</text>

        {/* conduits: faint dashed always, bright on the active path */}
        <g className="pl-cond-base">
          {ROOMS.map((r) => <path key={r.id} d={conduit(r)} />)}
        </g>
        <g key={mode} className="pl-cond-live">
          {ROOMS.filter((r) => all || mode === r.id).map((r, i) => (
            <g key={r.id} style={{ '--i': i }}>
              <path d={conduit(r)} pathLength="1" />
              <circle cx={r.cx} cy={r.cy} r="6" />
            </g>
          ))}
          <circle cx={HUB.cx} cy={HUB.cy} r="8" />
        </g>
      </svg>

      {ROOMS.map((r) => (
        <button
          key={r.id}
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className={`pl-room${mode === r.id ? ' sel' : ''}${all ? ' on' : ''}`}
          style={pct(r)}
          onClick={() => onPick(r.id)}
        >
          <span className="pl-tag">{r.n}</span>
          <span className="pl-rname">{r.room}</span>
        </button>
      ))}
      <button type="button" tabIndex={-1} aria-hidden="true" className={`pl-room pl-hubbtn${all ? ' sel' : ''}`} style={pct(HUB)} onClick={() => onPick('all')}>
        <span className="pl-rname">Seu negócio</span>
      </button>
    </div>
  );
}
