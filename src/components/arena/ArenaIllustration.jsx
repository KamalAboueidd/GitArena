export default function ArenaIllustration({
  visual,
  solved,
  completedSteps,
  totalSteps,
}) {
  const { scene = 'branch', label = 'main', target = 'Done ✓' } = visual || {};
  const safeLabel = !solved && /\bgit\s+/i.test(label) ? 'Repo State' : label;
  const safeTarget = !solved && /\bgit\s+/i.test(target) ? 'Target ✓' : target;
  const statusFill = solved ? 'var(--color-badge-beginner)' : 'var(--color-accent-secondary)';
  const accent = solved ? 'var(--color-badge-beginner)' : 'var(--color-accent-primary)';

  return (
    <div className="ga-sim-wrap" aria-hidden="true">
      <div className="ga-sim-topbar">
        <span className="ga-sim-kicker">
          SIMULATION // {scene.toUpperCase()} ({completedSteps}/{totalSteps} STEPS)
        </span>
        <span className={`ga-sim-status ${solved ? 'is-solved' : ''}`}>
          {solved ? 'ACCEPTED ✓' : 'IN PROGRESS'}
        </span>
      </div>

      <div className="ga-sim-stage bg-swiss-dots">
        <svg viewBox="0 0 480 165" className="ga-sim-svg" fill="none">
          {/* Scene: init */}
          {scene === 'init' && (
            <>
              <path d="M46 42 H108 L120 56 H194 V128 H46 Z" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="120" y="96" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="11">{label}</text>
              <path d="M206 85 H264" stroke={accent} strokeWidth="3.5" className="ga-anim-flow" strokeDasharray="6 5" />
              <polygon points="260,78 274,85 260,92" fill={accent} />
              <path d="M286 42 H348 L360 56 H434 V128 H286 Z" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <rect x="314" y="72" width="92" height="36" rx="3" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2.5" />
              <text x="360" y="95" textAnchor="middle" fill="var(--color-accent-primary)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="14">{target}</text>
            </>
          )}

          {/* Scene: config */}
          {scene === 'config' && (
            <>
              <rect x="34" y="28" width="210" height="106" rx="4" fill="var(--color-code-bg)" stroke="var(--color-border)" strokeWidth="3" />
              <rect x="34" y="28" width="210" height="22" rx="3" fill="var(--color-surface-alt)" stroke="var(--color-border)" strokeWidth="2.5" />
              <text x="48" y="72" fill="#B8E986" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="11">$ identity setup</text>
              <text x="48" y="94" fill="#FFD166" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="10.5">{safeLabel}</text>
              <path d="M254 81 H298" stroke={accent} strokeWidth="3.5" className="ga-anim-flow" strokeDasharray="6 5" />
              <polygon points="294,74 308,81 294,88" fill={accent} />
              <rect x="314" y="34" width="132" height="94" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="380" cy="64" r="14" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2.5" />
              <path d="M356 106 C356 90, 404 90, 404 106" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2.5" />
              <text x="380" y="121" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{target}</text>
            </>
          )}

          {/* Scene: staging */}
          {scene === 'staging' && (
            <>
              <rect x="26" y="38" width="112" height="84" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="82" y="72" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="10">WORKING</text>
              <text x="82" y="94" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{label}</text>
              <path d="M144 80 H180" stroke={accent} strokeWidth="3.5" className="ga-anim-flow" strokeDasharray="5 4" />
              <rect x="184" y="38" width="112" height="84" rx="4" fill="var(--color-accent-secondary)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="240" y="72" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">STAGING</text>
              <text x="240" y="94" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="10">AREA</text>
              <path d="M302 80 H338" stroke={accent} strokeWidth="3.5" className="ga-anim-flow" strokeDasharray="5 4" />
              <rect x="342" y="38" width="112" height="84" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <text x="398" y="72" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">TARGET</text>
              <text x="398" y="94" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="10">{safeTarget}</text>
            </>
          )}

          {/* Scene: ignore (.env shield) */}
          {scene === 'ignore' && (
            <>
              <rect x="42" y="36" width="116" height="88" rx="4" fill="var(--color-warning-bg)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="100" y="72" textAnchor="middle" fill="var(--color-accent-primary)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="12">{label}</text>
              <text x="100" y="94" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontSize="10">API_KEY=***</text>
              <path d="M166 80 H206" stroke="var(--color-accent-primary)" strokeWidth="3.5" strokeDasharray="5 4" />
              {/* Shield Barrier */}
              <path d="M240 34 L274 46 V82 C274 106, 240 124, 240 124 C240 124, 206 106, 206 82 V46 Z" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" className="ga-anim-pulse" />
              <text x="240" y="84" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">.gitignore</text>
              <rect x="312" y="36" width="126" height="88" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="375" y="76" textAnchor="middle" fill="var(--color-border)" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="13">GitHub</text>
              <text x="375" y="96" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{target}</text>
            </>
          )}

          {/* Scene: history */}
          {scene === 'history' && (
            <>
              <line x1="60" y1="78" x2="420" y2="78" stroke="var(--color-border)" strokeWidth="4" />
              <circle cx="95" cy="78" r="14" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="195" cy="78" r="14" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="295" cy="78" r="14" fill="var(--color-accent-secondary)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="385" cy="78" r="18" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" className="ga-anim-pulse" />
              <text x="95" y="114" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontSize="10">c1</text>
              <text x="195" y="114" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontSize="10">c2</text>
              <text x="295" y="114" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="10">{label}</text>
              <text x="385" y="116" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{target}</text>
            </>
          )}

          {/* Scene: branch */}
          {scene === 'branch' && (
            <>
              <line x1="50" y1="104" x2="430" y2="104" stroke="var(--color-border)" strokeWidth="4" strokeLinecap="round" />
              <path d="M135 104 C175 104, 175 44, 225 44 H390" stroke={accent} strokeWidth="4" strokeDasharray="6 5" className="ga-anim-flow" strokeLinecap="round" />
              <circle cx="80" cy="104" r="10" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="135" cy="104" r="10" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="245" cy="44" r="11" fill={accent} stroke="var(--color-border)" strokeWidth="3" className="ga-anim-pulse" />
              <circle cx="370" cy="44" r="12" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <text x="80" y="128" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontSize="10">{label}</text>
              <text x="308" y="25" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">{target}</text>
            </>
          )}

          {/* Scene: merge */}
          {scene === 'merge' && (
            <>
              <line x1="50" y1="104" x2="430" y2="104" stroke="var(--color-border)" strokeWidth="4" strokeLinecap="round" />
              <path d="M110 104 C145 104, 145 46, 185 46 H285 C325 46, 325 104, 360 104" stroke={accent} strokeWidth="4" strokeDasharray="6 5" className="ga-anim-flow" strokeLinecap="round" />
              <circle cx="110" cy="104" r="10" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="235" cy="46" r="10" fill="var(--color-accent-primary)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="360" cy="104" r="15" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" className="ga-anim-pulse" />
              <text x="235" y="27" textAnchor="middle" fill="var(--color-accent-primary)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{label}</text>
              <text x="360" y="132" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{target}</text>
            </>
          )}

          {/* Scene: conflict / error */}
          {(scene === 'conflict' || scene === 'error') && (
            <>
              <rect x="40" y="38" width="136" height="84" rx="4" fill="var(--color-warning-bg)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="108" cy="68" r="16" fill="var(--color-accent-primary)" stroke="var(--color-border)" strokeWidth="2.5" className="ga-anim-pulse" />
              <text x="108" y="74" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="16">!</text>
              <text x="108" y="106" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{label}</text>
              <path d="M188 80 H290" stroke={accent} strokeWidth="3.5" className="ga-anim-flow" strokeDasharray="6 5" />
              <polygon points="286,73 300,80 286,87" fill={accent} />
              <rect x="306" y="38" width="134" height="84" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="373" cy="68" r="16" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2.5" />
              <text x="373" y="74" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="15">✓</text>
              <text x="373" y="106" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{target}</text>
            </>
          )}

          {/* Scene: remote / fork / pr / ssh */}
          {(scene === 'remote' || scene === 'fork' || scene === 'pr' || scene === 'ssh') && (
            <>
              <rect x="34" y="34" width="138" height="90" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="103" y="68" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="10">
                {scene === 'fork' ? 'UPSTREAM' : scene === 'ssh' ? 'SSH KEY' : 'LOCAL'}
              </text>
              <text x="103" y="92" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">{label}</text>

              <path d="M182 64 H292" stroke="var(--color-accent-primary)" strokeWidth="3.5" strokeDasharray="6 5" className="ga-anim-flow" />
              <polygon points="288,57 302,64 288,71" fill="var(--color-accent-primary)" />
              <path d="M298 94 H188" stroke="var(--color-border)" strokeWidth="3" strokeDasharray="6 5" className="ga-anim-flow" />
              <polygon points="192,87 178,94 192,101" fill="var(--color-border)" />

              <rect x="308" y="34" width="138" height="90" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <text x="377" y="68" textAnchor="middle" fill="var(--color-border)" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="12">
                {scene === 'pr' ? 'PULL REQUEST' : 'GITHUB'}
              </text>
              <text x="377" y="92" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{target}</text>
            </>
          )}

          {/* Scene: stash */}
          {scene === 'stash' && (
            <>
              <rect x="46" y="32" width="132" height="72" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="112" y="72" textAnchor="middle" fill="var(--color-accent-primary)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">{label}</text>
              <path d="M186 68 H240 V96" stroke={accent} strokeWidth="3.5" strokeDasharray="5 4" className="ga-anim-flow" />
              <rect x="190" y="96" width="120" height="36" rx="3" fill="var(--color-accent-secondary)" stroke="var(--color-border)" strokeWidth="2.8" />
              <text x="250" y="118" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">STASH SHELF</text>
              <rect x="326" y="32" width="116" height="72" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <text x="384" y="72" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{target}</text>
            </>
          )}

          {/* Scene: undo */}
          {scene === 'undo' && (
            <>
              <line x1="65" y1="98" x2="415" y2="98" stroke="var(--color-border)" strokeWidth="4" />
              <circle cx="115" cy="98" r="14" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="240" cy="98" r="12" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="365" cy="98" r="14" fill="var(--color-accent-primary)" stroke="var(--color-border)" strokeWidth="3" />
              <path d="M365 76 C365 34, 115 34, 115 72" stroke={accent} strokeWidth="3.8" strokeDasharray="6 5" className="ga-anim-flow" fill="none" />
              <polygon points="108,68 115,82 122,68" fill={accent} />
              <text x="365" y="128" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontSize="10">{label}</text>
              <text x="115" y="128" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{target}</text>
            </>
          )}

          {/* Scene: tag / workflow / release */}
          {(scene === 'tag' || scene === 'workflow' || scene === 'release') && (
            <>
              <line x1="56" y1="88" x2="424" y2="88" stroke="var(--color-border)" strokeWidth="4" strokeDasharray="6 5" className="ga-anim-flow" />
              <circle cx="96" cy="88" r="13" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="200" cy="88" r="13" fill="var(--color-accent-secondary)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="304" cy="88" r="13" fill="var(--color-accent-primary)" stroke="var(--color-border)" strokeWidth="3" className="ga-anim-pulse" />
              <circle cx="394" cy="88" r="17" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <rect x="256" y="34" width="96" height="26" rx="3" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2.5" />
              <text x="304" y="51" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{label}</text>
              <text x="394" y="124" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{target}</text>
            </>
          )}

          {/* Scene: rename-branch */}
          {scene === 'rename-branch' && (
            <>
              <rect x="46" y="54" width="142" height="52" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="117" y="84" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="11">{label}</text>
              <line x1="194" y1="80" x2="282" y2="80" stroke={accent} strokeWidth="4" strokeDasharray="6 4" className="ga-anim-flow" />
              <polygon points="278,72 292,80 278,88" fill={accent} />
              <rect x="296" y="50" width="144" height="60" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <text x="368" y="85" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11.5">{target}</text>
            </>
          )}

          {/* Scene: merge-abort */}
          {scene === 'merge-abort' && (
            <>
              <line x1="60" y1="98" x2="310" y2="98" stroke="var(--color-border)" strokeWidth="4" />
              <path d="M135 98 C165 44, 230 44, 265 82" stroke="var(--color-accent-primary)" strokeWidth="3.5" fill="none" />
              <rect x="242" y="64" width="66" height="44" rx="4" fill={solved ? statusFill : '#FEE2E2'} stroke="var(--color-border)" strokeWidth="3" />
              <text x="275" y="90" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">{solved ? 'CLEAN' : 'CONFLICT'}</text>
              <path d="M275 56 C275 26, 135 26, 135 74" stroke={accent} strokeWidth="3.2" strokeDasharray="5 4" className="ga-anim-flow" fill="none" />
              <polygon points="128,70 135,84 142,70" fill={accent} />
              <rect x="332" y="66" width="106" height="42" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <text x="385" y="91" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{target}</text>
            </>
          )}

          {/* Scene: cherry-pick */}
          {scene === 'cherry-pick' && (
            <>
              <line x1="56" y1="106" x2="424" y2="106" stroke="var(--color-border)" strokeWidth="4" />
              <path d="M110 106 C140 52, 200 52, 270 52" stroke="var(--color-muted)" strokeWidth="3.2" fill="none" />
              <circle cx="195" cy="54" r="11" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2.8" />
              <circle cx="255" cy="54" r="13" fill="var(--color-accent-primary)" stroke="var(--color-border)" strokeWidth="3" className="ga-anim-pulse" />
              <path d="M266 56 C320 58, 345 78, 366 96" stroke={accent} strokeWidth="3.8" strokeDasharray="5 4" className="ga-anim-flow" fill="none" />
              <circle cx="376" cy="106" r="15" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <text x="255" y="31" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{label}</text>
              <text x="376" y="136" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{target}</text>
            </>
          )}

          {/* Scene: rebase-clean */}
          {scene === 'rebase-clean' && (
            <>
              <line x1="52" y1="92" x2="428" y2="92" stroke="var(--color-border)" strokeWidth="4" />
              <circle cx="96" cy="92" r="12" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="192" cy="92" r="12" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="288" cy="92" r="13" fill="var(--color-accent-secondary)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="384" cy="92" r="15" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" className="ga-anim-pulse" />
              <rect x="240" y="34" width="146" height="28" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2.5" />
              <text x="313" y="52" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{label} → {target}</text>
            </>
          )}

          {/* Scene: stash-branch */}
          {scene === 'stash-branch' && (
            <>
              <rect x="46" y="56" width="130" height="54" rx="4" fill="var(--color-accent-secondary)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="111" y="87" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">{label}</text>
              <path d="M180 83 L290 83" stroke={accent} strokeWidth="4" strokeDasharray="6 4" className="ga-anim-flow" />
              <polygon points="286,75 300,83 286,91" fill={accent} />
              <rect x="304" y="50" width="136" height="64" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <text x="372" y="86" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">{target}</text>
            </>
          )}

          {/* Scene: gitignore */}
          {scene === 'gitignore' && (
            <>
              <rect x="46" y="54" width="118" height="54" rx="4" fill="#FEE2E2" stroke="var(--color-border)" strokeWidth="3" />
              <text x="105" y="85" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11.5">{label}</text>
              <line x1="176" y1="81" x2="226" y2="81" stroke="var(--color-border)" strokeWidth="3.5" />
              <circle cx="244" cy="81" r="18" fill="var(--color-accent-primary)" stroke="var(--color-border)" strokeWidth="3" />
              <line x1="234" y1="71" x2="254" y2="91" stroke="#FFFFFF" strokeWidth="3.5" />
              <rect x="288" y="52" width="148" height="58" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <text x="362" y="85" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{target}</text>
            </>
          )}

          {/* Scene: auth */}
          {scene === 'auth' && (
            <>
              <circle cx="110" cy="82" r="24" fill="var(--color-accent-secondary)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="110" cy="82" r="8" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2.5" />
              <line x1="134" y1="82" x2="188" y2="82" stroke="var(--color-border)" strokeWidth="4" />
              <line x1="168" y1="82" x2="168" y2="96" stroke="var(--color-border)" strokeWidth="4" />
              <line x1="184" y1="82" x2="184" y2="94" stroke="var(--color-border)" strokeWidth="4" />
              <path d="M202 82 L278 82" stroke={accent} strokeWidth="3.5" strokeDasharray="5 4" className="ga-anim-flow" />
              <polygon points="274,75 288,82 274,89" fill={accent} />
              <rect x="294" y="50" width="144" height="64" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <text x="366" y="79" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">{label}</text>
              <text x="366" y="98" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="10">{target}</text>
            </>
          )}

          {/* Scene: upstream (Fork Sync) */}
          {scene === 'upstream' && (
            <>
              <rect x="30" y="34" width="128" height="44" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="94" y="60" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{label}</text>
              <path d="M164 56 H220 V82" stroke={accent} strokeWidth="3.5" strokeDasharray="5 4" className="ga-anim-flow" />
              <rect x="166" y="84" width="110" height="42" rx="4" fill="var(--color-accent-secondary)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="221" y="109" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">LOCAL main</text>
              <path d="M282 105 H326" stroke={accent} strokeWidth="3.5" strokeDasharray="5 4" className="ga-anim-flow" />
              <polygon points="322,98 336,105 322,112" fill={accent} />
              <rect x="338" y="64" width="116" height="58" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <text x="396" y="97" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{target}</text>
            </>
          )}

          {/* Scene: pr-flow (Feature -> PR) */}
          {scene === 'pr-flow' && (
            <>
              <rect x="34" y="46" width="144" height="72" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="106" y="76" textAnchor="middle" fill="var(--color-accent-primary)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10.5">{label}</text>
              <text x="106" y="96" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontSize="9.5">git push -u</text>
              <path d="M186 82 H280" stroke={accent} strokeWidth="3.5" strokeDasharray="6 4" className="ga-anim-flow" />
              <polygon points="276,75 290,82 276,89" fill={accent} />
              <rect x="296" y="42" width="150" height="80" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="332" cy="70" r="7" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2.5" />
              <circle cx="410" cy="70" r="7" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2.5" />
              <path d="M339 70 H403" stroke="var(--color-border)" strokeWidth="2.5" />
              <text x="371" y="102" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">{target}</text>
            </>
          )}

          {/* Scene: revert-rescue (Safe Undo Commit) */}
          {scene === 'revert-rescue' && (
            <>
              <line x1="48" y1="84" x2="432" y2="84" stroke="var(--color-border)" strokeWidth="4" />
              <circle cx="100" cy="84" r="13" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <circle cx="210" cy="84" r="15" fill="#FEE2E2" stroke="var(--color-accent-primary)" strokeWidth="3" />
              <text x="210" y="88" textAnchor="middle" fill="var(--color-accent-primary)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">!</text>
              <text x="210" y="116" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontSize="9.5">{label}</text>
              <path d="M234 64 C264 38, 306 38, 336 64" stroke={accent} strokeWidth="3" strokeDasharray="5 4" fill="none" />
              <circle cx="356" cy="84" r="16" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" className="ga-anim-pulse" />
              <text x="356" y="88" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="11">✓</text>
              <text x="356" y="116" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{target}</text>
            </>
          )}

          {/* Scene: master-boss (Multi-Lane Production Rescue & Release Architecture) */}
          {scene === 'master-boss' && (
            <>
              {/* Master Header Pill */}
              <rect x="172" y="10" width="136" height="22" rx="3" fill="var(--color-border)" />
              <text x="240" y="25" textAnchor="middle" fill="#FFD166" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">
                ★ MASTER CAPSTONE
              </text>

              {/* Upper Feature / Rescue Arc */}
              <path d="M96 86 C122 44, 178 44, 214 54 H278 C314 54, 338 68, 354 86" stroke="var(--color-accent-primary)" strokeWidth="3" strokeDasharray="6 4" className="ga-anim-flow" fill="none" />
              <circle cx="216" cy="54" r="9" fill="var(--color-accent-secondary)" stroke="var(--color-border)" strokeWidth="2.5" />
              <circle cx="278" cy="54" r="9" fill="var(--color-accent-primary)" stroke="var(--color-border)" strokeWidth="2.5" className="ga-anim-pulse" />

              {/* Main Production Spine */}
              <line x1="42" y1="86" x2="366" y2="86" stroke="var(--color-border)" strokeWidth="4" />
              <circle cx="64" cy="86" r="10" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2.5" />
              <circle cx="140" cy="86" r="11" fill="#FEE2E2" stroke="var(--color-accent-primary)" strokeWidth="2.5" />
              <text x="140" y="90" textAnchor="middle" fill="var(--color-accent-primary)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">!</text>
              <circle cx="240" cy="86" r="11" fill="var(--color-accent-secondary)" stroke="var(--color-border)" strokeWidth="2.5" />

              {/* Lower Parallel Worktree / Stash Lane */}
              <path d="M96 86 C116 122, 168 122, 200 122 H276 C306 122, 336 108, 354 86" stroke="#16A34A" strokeWidth="2.75" strokeDasharray="5 4" fill="none" />
              <rect x="206" y="111" width="66" height="20" rx="3" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2" />
              <text x="239" y="124" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="8.5">
                {safeLabel}
              </text>

              {/* Final Release Crown Node */}
              <rect x="356" y="58" width="96" height="56" rx="5" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" className="ga-anim-pulse" />
              <polygon points="404,67 408,75 417,76 410,82 412,91 404,86 396,91 398,82 391,76 400,75" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.8" />
              <text x="404" y="104" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9">
                {safeTarget}
              </text>
            </>
          )}

          {/* Scene: cicd-deploy (Automated Pipeline & Release Gate) */}
          {scene === 'cicd-deploy' && (
            <>
              <rect x="28" y="42" width="94" height="72" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="75" y="72" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="9.5">BUILD</text>
              <text x="75" y="92" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{safeLabel}</text>
              <path d="M128 78 H172" stroke={accent} strokeWidth="3.5" className="ga-anim-flow" strokeDasharray="5 4" />
              <rect x="176" y="34" width="120" height="88" rx="4" fill="var(--color-accent-secondary)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="236" y="66" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">CI PIPELINE</text>
              <rect x="196" y="78" width="80" height="24" rx="3" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2" />
              <text x="236" y="94" textAnchor="middle" fill="#16A34A" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">TESTS PASS</text>
              <path d="M302 78 H346" stroke={accent} strokeWidth="3.5" className="ga-anim-flow" strokeDasharray="5 4" />
              <rect x="350" y="42" width="102" height="72" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" className="ga-anim-pulse" />
              <text x="401" y="72" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">DEPLOY</text>
              <text x="401" y="92" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{safeTarget}</text>
            </>
          )}

          {/* Scene: bisect-hunt (Binary Search Regression Finder) */}
          {scene === 'bisect-hunt' && (
            <>
              <line x1="44" y1="84" x2="436" y2="84" stroke="var(--color-border)" strokeWidth="3.5" />
              <circle cx="64" cy="84" r="11" fill="var(--color-badge-beginner)" stroke="var(--color-border)" strokeWidth="2.5" />
              <circle cx="144" cy="84" r="11" fill="var(--color-badge-beginner)" stroke="var(--color-border)" strokeWidth="2.5" />
              <circle cx="240" cy="84" r="18" fill="var(--color-accent-primary)" stroke="var(--color-border)" strokeWidth="3" className="ga-anim-pulse" />
              <text x="240" y="89" textAnchor="middle" fill="var(--color-surface)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="13">?</text>
              <circle cx="336" cy="84" r="11" fill="#FEE2E2" stroke="var(--color-accent-primary)" strokeWidth="2.5" />
              <circle cx="416" cy="84" r="11" fill="#FEE2E2" stroke="var(--color-accent-primary)" strokeWidth="2.5" />
              <path d="M64 56 H224 M416 56 H256" stroke="var(--color-border)" strokeWidth="2.5" strokeDasharray="4 4" />
              <rect x="172" y="20" width="136" height="24" rx="3" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2.5" />
              <text x="240" y="36" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">{safeLabel} → {safeTarget}</text>
            </>
          )}

          {/* Scene: team-sync (Upstream Fork & Rebase Sync) */}
          {scene === 'team-sync' && (
            <>
              <rect x="34" y="36" width="124" height="86" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="3" />
              <text x="96" y="70" textAnchor="middle" fill="var(--color-muted)" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="9.5">UPSTREAM</text>
              <text x="96" y="92" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{safeLabel}</text>
              <path d="M164 68 H312" stroke="var(--color-accent-primary)" strokeWidth="3.5" strokeDasharray="6 4" className="ga-anim-flow" />
              <polygon points="308,61 322,68 308,75" fill="var(--color-accent-primary)" />
              <path d="M316 96 H168" stroke="#16A34A" strokeWidth="3.5" strokeDasharray="6 4" className="ga-anim-flow" />
              <polygon points="172,89 158,96 172,103" fill="#16A34A" />
              <rect x="324" y="36" width="124" height="86" rx="4" fill={statusFill} stroke="var(--color-border)" strokeWidth="3" className="ga-anim-pulse" />
              <text x="386" y="70" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">TEAM SYNC</text>
              <text x="386" y="92" textAnchor="middle" fill="var(--color-border)" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="10">{safeTarget}</text>
            </>
          )}

          {/* Step progress nodes along the bottom */}
          {Array.from({ length: totalSteps }).map((_, idx) => {
            const spacing = 24;
            const startX = 240 - ((totalSteps - 1) * spacing) / 2;
            const cx = startX + idx * spacing;
            const done = idx < completedSteps;
            return (
              <circle
                key={idx}
                cx={cx}
                cy="151"
                r="5.5"
                fill={done ? 'var(--color-badge-beginner)' : 'var(--color-surface)'}
                stroke="var(--color-border)"
                strokeWidth="2"
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}
