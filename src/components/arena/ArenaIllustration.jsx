const INK = '#111111';
const C_LAV = '#C4B5FD';
const C_YELLOW = '#FDE047';
const C_MINT = '#86EFAC';
const C_LIME = '#D9F99D';
const C_CYAN = '#A5F3FC';
const C_PINK = '#F9A8D4';
const C_PEACH = '#FDBA74';
const C_RED = '#FCA5A5';
const C_WHITE = '#FFFFFF';
const C_DARK = '#18181B';

function Sparkle({ x, y, s = 8, fill = C_YELLOW }) {
  const d = `M${x} ${y - s} L${x + s * 0.28} ${y - s * 0.28} L${x + s} ${y} L${x + s * 0.28} ${y + s * 0.28} L${x} ${y + s} L${x - s * 0.28} ${y + s * 0.28} L${x - s} ${y} L${x - s * 0.28} ${y - s * 0.28} Z`;
  return <path d={d} fill={fill} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />;
}

function PlusMark({ x, y, s = 5, stroke = INK }) {
  return (
    <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round">
      <line x1={x - s} y1={y} x2={x + s} y2={y} />
      <line x1={x} y1={y - s} x2={x} y2={y + s} />
    </g>
  );
}

function PopCard({ x, y, w, h, fill = C_WHITE, rx = 10, children }) {
  return (
    <g>
      <rect x={x + 4} y={y + 4} width={w} height={h} rx={rx} fill={INK} />
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={INK} strokeWidth="2.8" />
      {children}
    </g>
  );
}

function WindowDots({ x, y }) {
  return (
    <g>
      <circle cx={x} cy={y} r="3.4" fill={C_PINK} stroke={INK} strokeWidth="1.4" />
      <circle cx={x + 11} cy={y} r="3.4" fill={C_YELLOW} stroke={INK} strokeWidth="1.4" />
      <circle cx={x + 22} cy={y} r="3.4" fill={C_MINT} stroke={INK} strokeWidth="1.4" />
    </g>
  );
}

function AmbientShapes() {
  return (
    <g className="ga-anim-float">
      <Sparkle x={26} y={32} s={7} fill={C_YELLOW} />
      <Sparkle x={452} y={28} s={8} fill={C_LAV} />
      <circle cx={44} cy={138} r="4.5" fill={C_PINK} stroke={INK} strokeWidth="1.6" />
      <circle cx={446} cy={134} r="5" fill={C_CYAN} stroke={INK} strokeWidth="1.6" />
      <PlusMark x={428} y={44} s={4.5} stroke="#7C3AED" />
      <PlusMark x={64} y={24} s={4} stroke="#EC4899" />
    </g>
  );
}

function FlowArrow({ d, headPoints, color = INK }) {
  return (
    <g>
      <path d={d} stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="6 5" className="ga-anim-flow" fill="none" />
      {headPoints && <polygon points={headPoints} fill={color} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />}
    </g>
  );
}

export default function ArenaIllustration({
  visual,
  solved,
  completedSteps,
  totalSteps,
}) {
  const { scene = 'branch', label = 'main', target = 'Done ✓' } = visual || {};
  const safeLabel = !solved && /\bgit\s+/i.test(label) ? 'Repo State' : label;
  const safeTarget = !solved && /\bgit\s+/i.test(target) ? 'Target ✓' : target;
  const statusFill = solved ? C_MINT : C_LIME;
  const accent = solved ? '#16A34A' : '#7C3AED';

  const clipLabel = (str, max = 16) => {
    const s = String(str || '');
    return s.length > max ? `${s.slice(0, max - 1)}…` : s;
  };

  return (
    <div className="ga-sim-wrap" aria-hidden="true">
      <div className="ga-sim-topbar">
        <span className="ga-sim-kicker">
          ✦ {scene.toUpperCase()} · {completedSteps}/{totalSteps} STEPS
        </span>
        <span className={`ga-sim-status ${solved ? 'is-solved' : ''}`}>
          {solved ? 'ACCEPTED ✓' : 'IN PROGRESS'}
        </span>
      </div>

      <div className="ga-sim-stage">
        <svg viewBox="0 0 480 176" className="ga-sim-svg" fill="none">
          <AmbientShapes />

          {/* Scene: init */}
          {scene === 'init' && (
            <g>
              {/* Plain folder with shadow */}
              <path d="M52 44 H112 L124 58 H196 V128 H52 Z" fill={INK} />
              <path d="M48 40 H108 L120 54 H192 V124 H48 Z" fill={C_WHITE} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
              <line x1="68" y1="80" x2="148" y2="80" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
              <line x1="68" y1="96" x2="128" y2="96" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
              <text x="120" y="114" textAnchor="middle" fill="#52525B" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{clipLabel(label)}</text>

              <FlowArrow d="M204 82 H268" headPoints="264,74 280,82 264,90" color={accent} />

              {/* Initialized .git folder */}
              <path d="M294 42 H356 L368 56 H438 V128 H294 Z" fill={INK} />
              <path d="M290 38 H352 L364 52 H434 V124 H290 Z" fill={solved ? C_MINT : C_YELLOW} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
              <rect x="314" y="66" width="100" height="40" rx="8" fill={C_WHITE} stroke={INK} strokeWidth="2.4" />
              <circle cx="332" cy="86" r="5" fill={C_LAV} stroke={INK} strokeWidth="2" />
              <text x="372" y="90" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="12">{clipLabel(target, 10)}</text>
              <Sparkle x={428} y={40} s={9} fill={C_PINK} />
            </g>
          )}

          {/* Scene: config */}
          {scene === 'config' && (
            <g>
              <PopCard x={36} y={30} w={204} h={104} fill={C_DARK} rx={10}>
                <rect x={36} y={30} width={204} height={24} rx={8} fill={C_LAV} stroke={INK} strokeWidth="2.6" />
                <WindowDots x={52} y={42} />
                <text x="50" y="78" fill={C_MINT} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="10.5">$ identity setup</text>
                <text x="50" y="102" fill={C_YELLOW} fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="10">{clipLabel(safeLabel, 22)}</text>
              </PopCard>

              <FlowArrow d="M250 82 H298" headPoints="294,74 310,82 294,90" color={accent} />

              <PopCard x={316} y={28} w={132} h={108} fill={solved ? C_MINT : C_CYAN} rx={12}>
                <circle cx="382" cy="64" r="16" fill={C_WHITE} stroke={INK} strokeWidth="2.6" />
                <circle cx="382" cy="59" r="5.5" fill={C_PEACH} stroke={INK} strokeWidth="2" />
                <path d="M369 75 C372 67, 392 67, 395 75" fill={C_LAV} stroke={INK} strokeWidth="2" />
                <rect x="330" y="92" width="104" height="26" rx="13" fill={C_WHITE} stroke={INK} strokeWidth="2.2" />
                <text x="382" y="109" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(target, 14)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: staging */}
          {scene === 'staging' && (
            <g>
              <PopCard x={24} y={38} w={118} h={88} fill={C_WHITE} rx={10}>
                <rect x="34" y="48" width="60" height="16" rx="8" fill={C_CYAN} stroke={INK} strokeWidth="1.8" />
                <text x="64" y="59" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="8">WORK</text>
                <line x1="36" y1="78" x2="112" y2="78" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="36" y1="90" x2="96" y2="90" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
                <text x="83" y="112" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(label, 14)}</text>
              </PopCard>

              <FlowArrow d="M148 82 H178" headPoints="174,76 184,82 174,88" color={accent} />

              <PopCard x={186} y={38} w={112} h={88} fill={C_YELLOW} rx={10}>
                <rect x="196" y="48" width="66" height="16" rx="8" fill={C_WHITE} stroke={INK} strokeWidth="1.8" />
                <text x="229" y="59" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="8">STAGING</text>
                <rect x="202" y="76" width="80" height="14" rx="4" fill={C_LAV} stroke={INK} strokeWidth="2" />
                <rect x="202" y="96" width="80" height="14" rx="4" fill={C_WHITE} stroke={INK} strokeWidth="2" />
              </PopCard>

              <FlowArrow d="M304 82 H334" headPoints="330,76 340,82 330,88" color={accent} />

              <PopCard x={342} y={38} w={116} h={88} fill={statusFill} rx={10}>
                <rect x="352" y="48" width="66" height="16" rx="8" fill={C_WHITE} stroke={INK} strokeWidth="1.8" />
                <text x="385" y="59" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="8">COMMIT</text>
                <circle cx="400" cy="96" r="16" fill={C_WHITE} stroke={INK} strokeWidth="2.4" />
                <text x="400" y="100" textAnchor="middle" fill="#166534" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="13">✓</text>
              </PopCard>
            </g>
          )}

          {/* Scene: ignore (.env shield) */}
          {scene === 'ignore' && (
            <g>
              <PopCard x={36} y={36} w={122} h={92} fill={C_RED} rx={10}>
                <rect x="48" y="48" width="48" height="16" rx="8" fill={C_WHITE} stroke={INK} strokeWidth="1.8" />
                <text x="72" y="59" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="8">SECRET</text>
                <text x="97" y="88" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="12">{clipLabel(label, 12)}</text>
                <text x="97" y="108" textAnchor="middle" fill="#7F1D1D" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="9.5">API_KEY=***</text>
              </PopCard>

              <FlowArrow d="M166 82 H200" color="#DC2626" />

              {/* Bold Shield */}
              <path d="M244 32 L284 46 V84 C284 112, 244 134, 244 134 C244 134, 204 112, 204 84 V46 Z" fill={INK} />
              <path d="M240 28 L280 42 V80 C280 108, 240 130, 240 130 C240 130, 200 108, 200 80 V42 Z" fill={solved ? C_MINT : C_YELLOW} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
              <text x="240" y="84" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">.gitignore</text>

              <PopCard x={312} y={36} w={132} h={92} fill={C_CYAN} rx={10}>
                <text x="378" y="76" textAnchor="middle" fill={INK} fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="15">GitHub</text>
                <rect x="330" y="90" width="96" height="24" rx="12" fill={C_WHITE} stroke={INK} strokeWidth="2.2" />
                <text x="378" y="105" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(target, 12)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: history */}
          {scene === 'history' && (
            <g>
              <line x1="58" y1="84" x2="422" y2="84" stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <circle cx="96" cy="84" r="15" fill={C_WHITE} stroke={INK} strokeWidth="2.8" />
              <circle cx="192" cy="84" r="15" fill={C_CYAN} stroke={INK} strokeWidth="2.8" />
              <circle cx="288" cy="84" r="16" fill={C_YELLOW} stroke={INK} strokeWidth="2.8" />
              <circle cx="384" cy="84" r="20" fill={statusFill} stroke={INK} strokeWidth="3" className="ga-anim-pulse" />
              <rect x="352" y="28" width="64" height="24" rx="12" fill={C_LAV} stroke={INK} strokeWidth="2.4" />
              <text x="384" y="44" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">HEAD</text>
              <path d="M384 52 V61" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
              <text x="96" y="118" textAnchor="middle" fill="#52525B" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">c1</text>
              <text x="192" y="118" textAnchor="middle" fill="#52525B" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">c2</text>
              <text x="288" y="118" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(label, 12)}</text>
              <text x="384" y="122" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(target, 12)}</text>
            </g>
          )}

          {/* Scene: branch */}
          {scene === 'branch' && (
            <g>
              <line x1="48" y1="108" x2="432" y2="108" stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <path d="M140 108 C180 108, 180 48, 232 48 H386" stroke={accent} strokeWidth="4.5" strokeDasharray="7 5" className="ga-anim-flow" strokeLinecap="round" fill="none" />
              <circle cx="84" cy="108" r="12" fill={C_YELLOW} stroke={INK} strokeWidth="2.8" />
              <circle cx="140" cy="108" r="12" fill={C_YELLOW} stroke={INK} strokeWidth="2.8" />
              <circle cx="256" cy="48" r="13" fill={C_PINK} stroke={INK} strokeWidth="2.8" />
              <circle cx="372" cy="48" r="15" fill={statusFill} stroke={INK} strokeWidth="3" className="ga-anim-pulse" />
              <rect x="46" y="124" width="76" height="22" rx="11" fill={C_WHITE} stroke={INK} strokeWidth="2" />
              <text x="84" y="139" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(label, 10)}</text>
              <rect x="266" y="14" width="126" height="22" rx="11" fill={C_LAV} stroke={INK} strokeWidth="2.2" />
              <text x="329" y="29" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(target, 16)}</text>
            </g>
          )}

          {/* Scene: merge */}
          {scene === 'merge' && (
            <g>
              <line x1="48" y1="108" x2="432" y2="108" stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <path d="M112 108 C148 108, 148 48, 192 48 H288 C328 48, 328 108, 362 108" stroke={accent} strokeWidth="4.5" strokeDasharray="7 5" className="ga-anim-flow" strokeLinecap="round" fill="none" />
              <circle cx="112" cy="108" r="12" fill={C_YELLOW} stroke={INK} strokeWidth="2.8" />
              <circle cx="240" cy="48" r="13" fill={C_PINK} stroke={INK} strokeWidth="2.8" />
              <circle cx="362" cy="108" r="19" fill={statusFill} stroke={INK} strokeWidth="3" className="ga-anim-pulse" />
              <text x="362" y="113" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="13">M</text>
              <rect x="180" y="14" width="120" height="22" rx="11" fill={C_LAV} stroke={INK} strokeWidth="2.2" />
              <text x="240" y="29" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(label, 14)}</text>
              <Sparkle x={392} y={84} s={7} fill={C_YELLOW} />
              <text x="362" y="142" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(target, 14)}</text>
            </g>
          )}

          {/* Scene: conflict / error */}
          {(scene === 'conflict' || scene === 'error') && (
            <g>
              <PopCard x={38} y={36} w={138} h={92} fill={C_RED} rx={12}>
                <polygon points="107,48 113,58 124,56 120,67 128,74 118,80 118,91 107,86 96,91 96,80 86,74 94,67 90,56 101,58" fill={C_YELLOW} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
                <text x="107" y="76" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="14">!</text>
                <text x="107" y="114" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(label, 16)}</text>
              </PopCard>

              <FlowArrow d="M188 82 H288" headPoints="284,74 300,82 284,90" color={accent} />

              <PopCard x={306} y={36} w={138} h={92} fill={statusFill} rx={12}>
                <circle cx="375" cy="70" r="18" fill={C_WHITE} stroke={INK} strokeWidth="2.6" />
                <text x="375" y="76" textAnchor="middle" fill="#166534" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="16">✓</text>
                <text x="375" y="114" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(target, 16)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: remote / fork / pr / ssh */}
          {(scene === 'remote' || scene === 'fork' || scene === 'pr' || scene === 'ssh') && (
            <g>
              <PopCard x={30} y={34} w={140} h={96} fill={C_WHITE} rx={12}>
                <rect x="30" y="34" width="140" height="24" rx={10} fill={C_YELLOW} stroke={INK} strokeWidth="2.6" />
                <WindowDots x={44} y={46} />
                <text x="100" y="80" textAnchor="middle" fill="#52525B" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">
                  {scene === 'fork' ? 'UPSTREAM' : scene === 'ssh' ? 'SSH KEY' : 'LOCAL'}
                </text>
                <text x="100" y="104" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{clipLabel(label, 14)}</text>
              </PopCard>

              <FlowArrow d="M180 66 H292" headPoints="288,59 302,66 288,73" color="#7C3AED" />
              <FlowArrow d="M298 98 H186" headPoints="190,91 176,98 190,105" color={INK} />

              <PopCard x={308} y={34} w={142} h={96} fill={solved ? C_MINT : C_CYAN} rx={12}>
                <rect x="308" y="34" width="142" height="24" rx={10} fill={C_LAV} stroke={INK} strokeWidth="2.6" />
                <text x="379" y="50" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">
                  {scene === 'pr' ? 'PULL REQUEST' : 'GITHUB'}
                </text>
                <text x="379" y="92" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{clipLabel(target, 15)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: stash (Playful Illustrated Drawer Cabinet!) */}
          {scene === 'stash' && (
            <g>
              {/* WIP File card on the left */}
              <PopCard x={30} y={28} w={132} h={74} fill={C_WHITE} rx={10}>
                <rect x="30" y="28" width="132" height="22" rx="8" fill={C_PINK} stroke={INK} strokeWidth="2.4" />
                <WindowDots x={44} y={39} />
                <text x="96" y="76" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{clipLabel(label, 14)}</text>
              </PopCard>

              {/* Dashed flow down into Stash Drawer */}
              <FlowArrow d="M168 64 H238 V86" headPoints="231,82 238,94 245,82" color={accent} />

              {/* Real Illustrated Stash Drawer Cabinet */}
              <g>
                <rect x="172" y="98" width="140" height="44" rx="10" fill={INK} />
                <rect x="168" y="94" width="140" height="44" rx="10" fill={C_YELLOW} stroke={INK} strokeWidth="2.8" />
                <rect x="218" y="106" width="40" height="8" rx="4" fill={C_WHITE} stroke={INK} strokeWidth="2" />
                <text x="238" y="130" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">STASH DRAWER</text>
              </g>

              {/* Dashed flow back out to Solved card */}
              <FlowArrow d="M278 90 V64 H316" headPoints="312,57 324,64 312,71" color="#16A34A" />

              {/* Popped / Clean Card on right */}
              <PopCard x={326} y={28} w={128} h={74} fill={statusFill} rx={10}>
                <rect x="326" y="28" width="128" height="22" rx="8" fill={C_LAV} stroke={INK} strokeWidth="2.4" />
                <text x="390" y="43" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="8.5">RESTORED</text>
                <text x="390" y="76" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(target, 16)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: undo */}
          {scene === 'undo' && (
            <g>
              <line x1="62" y1="106" x2="418" y2="106" stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <circle cx="114" cy="106" r="16" fill={statusFill} stroke={INK} strokeWidth="2.8" />
              <circle cx="240" cy="106" r="13" fill={C_WHITE} stroke={INK} strokeWidth="2.8" />
              <circle cx="366" cy="106" r="16" fill={C_PINK} stroke={INK} strokeWidth="2.8" />
              <FlowArrow d="M366 84 C366 28, 114 28, 114 78" headPoints="106,72 114,88 122,72" color={accent} />
              <text x="366" y="138" textAnchor="middle" fill="#52525B" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(label, 14)}</text>
              <text x="114" y="138" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(target, 14)}</text>
            </g>
          )}

          {/* Scene: tag / workflow / release */}
          {(scene === 'tag' || scene === 'workflow' || scene === 'release') && (
            <g>
              <line x1="56" y1="98" x2="424" y2="98" stroke={INK} strokeWidth="4.5" strokeDasharray="7 5" className="ga-anim-flow" strokeLinecap="round" />
              <circle cx="94" cy="98" r="13" fill={C_WHITE} stroke={INK} strokeWidth="2.6" />
              <circle cx="196" cy="98" r="13" fill={C_CYAN} stroke={INK} strokeWidth="2.6" />
              <circle cx="298" cy="98" r="15" fill={C_PINK} stroke={INK} strokeWidth="2.8" className="ga-anim-pulse" />
              <circle cx="394" cy="98" r="19" fill={statusFill} stroke={INK} strokeWidth="3" />
              {/* Playful Tag Pill pinned above commit */}
              <path d="M248 28 H338 L352 44 L338 60 H248 Z" fill={INK} />
              <path d="M244 24 H334 L348 40 L334 56 H244 Z" fill={C_YELLOW} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
              <circle cx="332" cy="40" r="3.8" fill={C_WHITE} stroke={INK} strokeWidth="2" />
              <text x="290" y="44" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(label, 12)}</text>
              <line x1="298" y1="56" x2="298" y2="83" stroke={INK} strokeWidth="2.4" />
              <text x="394" y="136" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(target, 12)}</text>
            </g>
          )}

          {/* Scene: rename-branch */}
          {scene === 'rename-branch' && (
            <g>
              <PopCard x={38} y={50} w={148} h={64} fill={C_WHITE} rx={12}>
                <text x="112" y="86" textAnchor="middle" fill="#52525B" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{clipLabel(label, 16)}</text>
              </PopCard>
              <FlowArrow d="M194 82 H280" headPoints="276,74 292,82 276,90" color={accent} />
              <PopCard x={296} y={46} w={148} h={72} fill={statusFill} rx={12}>
                <Sparkle x={436} y={48} s={7} fill={C_YELLOW} />
                <text x="370" y="86" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">{clipLabel(target, 16)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: merge-abort */}
          {scene === 'merge-abort' && (
            <g>
              <line x1="52" y1="104" x2="278" y2="104" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
              <path d="M126 104 C156 50, 220 50, 252 84" stroke="#DC2626" strokeWidth="3.5" fill="none" />
              <PopCard x={228} y={66} w={82} h={48} fill={solved ? C_MINT : C_RED} rx={10}>
                <text x="269" y="94" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{solved ? 'CLEAN' : 'CONFLICT'}</text>
              </PopCard>
              <FlowArrow d="M268 62 C268 22, 126 22, 126 78" headPoints="119,73 126,86 133,73" color={accent} />
              <PopCard x={332} y={66} w={114} h={48} fill={statusFill} rx={12}>
                <text x="389" y="94" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(target, 13)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: cherry-pick (Real Cute Cherry Icon!) */}
          {scene === 'cherry-pick' && (
            <g>
              <line x1="52" y1="112" x2="428" y2="112" stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <path d="M104 112 C136 56, 198 56, 274 56" stroke="#94A3B8" strokeWidth="3.5" fill="none" />
              <circle cx="186" cy="56" r="11" fill={C_WHITE} stroke={INK} strokeWidth="2.5" />
              {/* Cute Cherry! */}
              <path d="M248 48 C252 34, 260 28, 268 26" stroke="#166534" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <ellipse cx="272" cy="26" rx="7" ry="4" fill={C_MINT} stroke={INK} strokeWidth="1.8" transform="rotate(-18 272 26)" />
              <circle cx="248" cy="56" r="13" fill="#FB7185" stroke={INK} strokeWidth="2.8" className="ga-anim-pulse" />
              <circle cx="244" cy="52" r="2.8" fill={C_WHITE} />
              <FlowArrow d="M266 58 C318 62, 346 82, 368 98" color={accent} />
              <circle cx="380" cy="112" r="16" fill={statusFill} stroke={INK} strokeWidth="3" />
              <text x="200" y="34" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(label, 12)}</text>
              <text x="380" y="142" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(target, 14)}</text>
            </g>
          )}

          {/* Scene: rebase-clean */}
          {scene === 'rebase-clean' && (
            <g>
              <line x1="50" y1="98" x2="430" y2="98" stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <circle cx="96" cy="98" r="13" fill={C_WHITE} stroke={INK} strokeWidth="2.8" />
              <circle cx="192" cy="98" r="13" fill={C_CYAN} stroke={INK} strokeWidth="2.8" />
              <circle cx="288" cy="98" r="14" fill={C_YELLOW} stroke={INK} strokeWidth="2.8" />
              <circle cx="384" cy="98" r="17" fill={statusFill} stroke={INK} strokeWidth="3" className="ga-anim-pulse" />
              <PopCard x={166} y={26} w={168} h={34} fill={C_LAV} rx={17}>
                <text x="250" y="47" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(label, 10)} → {clipLabel(target, 10)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: stash-branch */}
          {scene === 'stash-branch' && (
            <g>
              <PopCard x={42} y={50} w={136} h={64} fill={C_YELLOW} rx={12}>
                <rect x="90" y="60" width="40" height="7" rx="3.5" fill={C_WHITE} stroke={INK} strokeWidth="1.8" />
                <text x="110" y="92" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{clipLabel(label, 15)}</text>
              </PopCard>
              <FlowArrow d="M184 82 H290" headPoints="286,74 302,82 286,90" color={accent} />
              <PopCard x={306} y={46} w={136} h={72} fill={statusFill} rx={12}>
                <text x="374" y="86" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{clipLabel(target, 15)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: gitignore */}
          {scene === 'gitignore' && (
            <g>
              <PopCard x={42} y={52} w={122} h={60} fill={C_RED} rx={12}>
                <text x="103" y="86" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">{clipLabel(label, 12)}</text>
              </PopCard>
              <line x1="174" y1="82" x2="218" y2="82" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="242" cy="82" r="21" fill="#FB7185" stroke={INK} strokeWidth="3" />
              <line x1="230" y1="70" x2="254" y2="94" stroke={C_WHITE} strokeWidth="4" strokeLinecap="round" />
              <PopCard x={290} y={48} w={148} h={68} fill={statusFill} rx={12}>
                <text x="364" y="86" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{clipLabel(target, 16)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: auth (Chunky Retro Key + Padlock!) */}
          {scene === 'auth' && (
            <g>
              <circle cx="102" cy="84" r="26" fill={C_YELLOW} stroke={INK} strokeWidth="3" />
              <circle cx="102" cy="84" r="9" fill={C_WHITE} stroke={INK} strokeWidth="2.5" />
              <line x1="128" y1="84" x2="188" y2="84" stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <line x1="162" y1="84" x2="162" y2="100" stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <line x1="180" y1="84" x2="180" y2="97" stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <FlowArrow d="M200 84 H276" headPoints="272,76 288,84 272,92" color={accent} />
              <PopCard x={294} y={44} w={148} h={78} fill={statusFill} rx={12}>
                <rect x="304" y="54" width="60" height="16" rx="8" fill={C_LAV} stroke={INK} strokeWidth="1.8" />
                <text x="334" y="65" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="8">VERIFIED</text>
                <text x="368" y="92" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{clipLabel(label, 15)}</text>
                <text x="368" y="110" textAnchor="middle" fill="#166534" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(target, 16)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: upstream */}
          {scene === 'upstream' && (
            <g>
              <PopCard x={24} y={26} w={130} h={48} fill={C_CYAN} rx={12}>
                <text x="89" y="54" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(label, 14)}</text>
              </PopCard>
              <FlowArrow d="M160 50 H218 V76" headPoints="211,72 218,84 225,72" color={accent} />
              <PopCard x={162} y={88} w={118} h={44} fill={C_YELLOW} rx={10}>
                <text x="221" y="114" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">LOCAL main</text>
              </PopCard>
              <FlowArrow d="M286 110 H326" headPoints="322,102 336,110 322,118" color="#16A34A" />
              <PopCard x={338} y={60} w={118} h={64} fill={statusFill} rx={12}>
                <text x="397" y="96" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(target, 13)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: pr-flow */}
          {scene === 'pr-flow' && (
            <g>
              <PopCard x={30} y={42} w={146} h={80} fill={C_WHITE} rx={12}>
                <rect x="30" y="42" width="146" height="22" rx="10" fill={C_PINK} stroke={INK} strokeWidth="2.4" />
                <WindowDots x={44} y={53} />
                <text x="103" y="88" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(label, 16)}</text>
                <text x="103" y="106" textAnchor="middle" fill="#52525B" fontFamily="JetBrains Mono, monospace" fontSize="9">git push -u</text>
              </PopCard>
              <FlowArrow d="M184 82 H280" headPoints="276,74 292,82 276,90" color={accent} />
              <PopCard x={296} y={38} w={152} h={88} fill={statusFill} rx={12}>
                <circle cx="332" cy="70" r="8" fill={C_WHITE} stroke={INK} strokeWidth="2.4" />
                <circle cx="412" cy="70" r="8" fill={C_YELLOW} stroke={INK} strokeWidth="2.4" />
                <path d="M340 70 H404" stroke={INK} strokeWidth="2.8" />
                <text x="372" y="104" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{clipLabel(target, 16)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: revert-rescue */}
          {scene === 'revert-rescue' && (
            <g>
              <line x1="48" y1="92" x2="432" y2="92" stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <circle cx="102" cy="92" r="14" fill={C_WHITE} stroke={INK} strokeWidth="2.8" />
              <circle cx="212" cy="92" r="17" fill={C_RED} stroke={INK} strokeWidth="2.8" />
              <text x="212" y="97" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="13">!</text>
              <text x="212" y="128" textAnchor="middle" fill="#52525B" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(label, 12)}</text>
              <FlowArrow d="M234 72 C264 36, 312 36, 342 70" color={accent} />
              <circle cx="362" cy="92" r="19" fill={statusFill} stroke={INK} strokeWidth="3" className="ga-anim-pulse" />
              <text x="362" y="97" textAnchor="middle" fill="#166534" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="14">✓</text>
              <text x="362" y="128" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(target, 14)}</text>
            </g>
          )}

          {/* Scene: master-boss */}
          {scene === 'master-boss' && (
            <g>
              <rect x="166" y="10" width="148" height="24" rx="12" fill={C_DARK} stroke={INK} strokeWidth="2" />
              <text x="240" y="26" textAnchor="middle" fill={C_YELLOW} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">★ MASTER CAPSTONE</text>
              <path d="M96 86 C122 44, 178 44, 214 54 H278 C314 54, 338 68, 354 86" stroke="#7C3AED" strokeWidth="3.2" strokeDasharray="6 4" className="ga-anim-flow" fill="none" />
              <circle cx="216" cy="54" r="10" fill={C_YELLOW} stroke={INK} strokeWidth="2.5" />
              <circle cx="278" cy="54" r="10" fill={C_PINK} stroke={INK} strokeWidth="2.5" className="ga-anim-pulse" />
              <line x1="42" y1="86" x2="366" y2="86" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="64" cy="86" r="11" fill={C_WHITE} stroke={INK} strokeWidth="2.6" />
              <circle cx="140" cy="86" r="12" fill={C_RED} stroke={INK} strokeWidth="2.6" />
              <text x="140" y="90" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">!</text>
              <circle cx="240" cy="86" r="12" fill={C_CYAN} stroke={INK} strokeWidth="2.6" />
              <path d="M96 86 C116 124, 168 124, 200 124 H276 C306 124, 336 110, 354 86" stroke="#16A34A" strokeWidth="3" strokeDasharray="5 4" fill="none" />
              <rect x="200" y="112" width="76" height="22" rx="11" fill={C_WHITE} stroke={INK} strokeWidth="2" />
              <text x="238" y="127" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="8.5">{clipLabel(safeLabel, 11)}</text>
              <PopCard x={356} y={56} w={98} h={60} fill={statusFill} rx={12}>
                <polygon points="405,65 409,73 418,74 411,80 413,89 405,84 397,89 399,80 392,74 401,73" fill={C_YELLOW} stroke={INK} strokeWidth="1.8" />
                <text x="405" y="106" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9">{clipLabel(safeTarget, 11)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: cicd-deploy */}
          {scene === 'cicd-deploy' && (
            <g>
              <PopCard x={24} y={42} w={98} h={76} fill={C_WHITE} rx={10}>
                <text x="73" y="72" textAnchor="middle" fill="#52525B" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9">BUILD</text>
                <text x="73" y="96" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(safeLabel, 12)}</text>
              </PopCard>
              <FlowArrow d="M128 80 H168" headPoints="164,74 174,80 164,86" color={accent} />
              <PopCard x={176} y={32} w={128} h={96} fill={C_LAV} rx={12}>
                <rect x="176" y="32" width="128" height="22" rx="10" fill={C_YELLOW} stroke={INK} strokeWidth="2.4" />
                <WindowDots x={190} y={43} />
                <text x="240" y="74" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">CI PIPELINE</text>
                <rect x="196" y="86" width="88" height="24" rx="12" fill={C_WHITE} stroke={INK} strokeWidth="2" />
                <text x="240" y="102" textAnchor="middle" fill="#166534" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9">TESTS PASS</text>
              </PopCard>
              <FlowArrow d="M310 80 H348" headPoints="344,74 354,80 344,86" color={accent} />
              <PopCard x={356} y={42} w={100} h={76} fill={statusFill} rx={10}>
                <text x="406" y="72" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">DEPLOY</text>
                <text x="406" y="96" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(safeTarget, 12)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: bisect-hunt (Magnifying Glass!) */}
          {scene === 'bisect-hunt' && (
            <g>
              <line x1="44" y1="94" x2="436" y2="94" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="66" cy="94" r="12" fill={C_MINT} stroke={INK} strokeWidth="2.6" />
              <circle cx="144" cy="94" r="12" fill={C_MINT} stroke={INK} strokeWidth="2.6" />
              <circle cx="240" cy="94" r="22" fill={C_YELLOW} stroke={INK} strokeWidth="3.2" className="ga-anim-pulse" />
              <line x1="256" y1="110" x2="274" y2="128" stroke={INK} strokeWidth="6" strokeLinecap="round" />
              <text x="240" y="100" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="16">?</text>
              <circle cx="336" cy="94" r="12" fill={C_RED} stroke={INK} strokeWidth="2.6" />
              <circle cx="414" cy="94" r="12" fill={C_RED} stroke={INK} strokeWidth="2.6" />
              <PopCard x={156} y={24} w={168} h={30} fill={C_LAV} rx={15}>
                <text x="240" y="43" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{clipLabel(safeLabel, 10)} → {clipLabel(safeTarget, 10)}</text>
              </PopCard>
            </g>
          )}

          {/* Scene: team-sync */}
          {scene === 'team-sync' && (
            <g>
              <PopCard x={30} y={36} w={128} h={92} fill={C_WHITE} rx={12}>
                <rect x="30" y="36" width="128" height="22" rx="10" fill={C_CYAN} stroke={INK} strokeWidth="2.4" />
                <text x="94" y="51" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="8.5">UPSTREAM</text>
                <text x="94" y="92" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(safeLabel, 14)}</text>
              </PopCard>
              <FlowArrow d="M166 68 H308" headPoints="304,60 318,68 304,76" color="#7C3AED" />
              <FlowArrow d="M314 100 H172" headPoints="176,92 162,100 176,108" color="#16A34A" />
              <PopCard x={322} y={36} w={128} h={92} fill={statusFill} rx={12}>
                <rect x="322" y="36" width="128" height="22" rx="10" fill={C_YELLOW} stroke={INK} strokeWidth="2.4" />
                <text x="386" y="51" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="8.5">TEAM SYNC</text>
                <text x="386" y="92" textAnchor="middle" fill={INK} fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{clipLabel(safeTarget, 14)}</text>
              </PopCard>
            </g>
          )}

          {/* Step progress dots along the bottom */}
          {Array.from({ length: totalSteps }).map((_, idx) => {
            const spacing = 24;
            const startX = 240 - ((totalSteps - 1) * spacing) / 2;
            const cx = startX + idx * spacing;
            const done = idx < completedSteps;
            return (
              <circle
                key={idx}
                cx={cx}
                cy="161"
                r={done ? '6.5' : '5.5'}
                fill={done ? C_MINT : C_WHITE}
                stroke={INK}
                strokeWidth="2.2"
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}
