import { useState } from 'react';
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleDot,
  ExternalLink,
  FileText,
  FolderGit2,
  GitBranch,
  GitPullRequest,
  History,
  KeyRound,
  MessageSquare,
  RotateCcw,
  Search,
  ShieldCheck,
  Tag,
  UserCheck,
  XCircle,
} from 'lucide-react';

const ARABIC_DIGIT_MAP = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

function isolateLtrTokens(text) {
  if (typeof text !== 'string' || !text) return text;
  const tokenRegex = /(git\s+[a-z][a-z0-9-]*(?:\s+(?:--[a-z][a-z0-9-]*|-[a-zA-Z]|HEAD(?:~\d+)?|COMMIT_ID|<[^>]+>|[A-Za-z0-9._-]+))*|--[a-z][a-z0-9-]*|HEAD(?:~\d+)?|COMMIT_ID|<commit-id>)/g;
  const parts = [];
  let last = 0;
  let m;
  let k = 0;
  while ((m = tokenRegex.exec(text)) !== null) {
    if (m.index > last) {
      parts.push(text.slice(last, m.index));
    }
    parts.push(
      <span key={`ltr-${k++}`} dir="ltr" className="st-inline-ltr">
        {m[0]}
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last === 0) return text;
  if (last < text.length) {
    parts.push(text.slice(last));
  }
  return parts;
}

function renderWithGreenNumbers(text) {
  if (typeof text !== 'string' || !text) return text;
  const regex = /(^|\s)(?:([١-٩])\)|(?:\(([1-9])\)))\s*/g;
  const nodes = [];
  let lastIndex = 0;
  let match;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    const [full, lead, arDigit, enDigit] = match;
    if (match.index > lastIndex) {
      nodes.push(isolateLtrTokens(text.slice(lastIndex, match.index)));
    }
    if (lead) {
      nodes.push(lead);
    }
    const digit = arDigit ? ARABIC_DIGIT_MAP[arDigit] || arDigit : enDigit;
    nodes.push(
      <span key={`num-${keyIdx++}`} className="ar-num-badge">
        {digit}
      </span>
    );
    lastIndex = match.index + full.length;
  }

  if (lastIndex === 0) return isolateLtrTokens(text);
  if (lastIndex < text.length) {
    nodes.push(isolateLtrTokens(text.slice(lastIndex)));
  }
  return nodes;
}

function MergeVsRebaseDiagram() {
  return (
    <div className="brutal-card st-svg-wrap" dir="ltr">
      <div className="st-svg-caption rtl-text">
        شكل التاريخ والـ Commits والـ IDs والتواريخ: <strong>قبل الدمج</strong> مقابل{' '}
        <strong>git merge</strong> مقابل <strong>git rebase</strong>
      </div>
      <div className="st-svg-scroll">
        <svg
          viewBox="0 0 760 410"
          role="img"
          aria-label="Visual comparison of Git history before integration, after git merge, and after git rebase"
          style={{ width: '100%', minWidth: '580px', height: 'auto', display: 'block' }}
        >
          {/* Section 1: Before */}
          <rect x="12" y="10" width="736" height="112" rx="8" fill="#ffffff" stroke="#111111" strokeWidth="2.5" />
          <rect x="24" y="20" width="166" height="24" rx="4" fill="#f4f4f5" stroke="#111111" strokeWidth="1.8" />
          <text x="107" y="36" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11.5" fontWeight="800" fill="#111111">
            1. BEFORE (Diverged)
          </text>
          <text x="734" y="36" textAnchor="end" fontFamily="Cairo, sans-serif" fontSize="12" fontWeight="700" fill="#52525b">
            نور رفعت C3 على main — وخالد عمل F1 و F2 على feature
          </text>

          {/* Main line */}
          <line x1="90" y1="74" x2="430" y2="74" stroke="#111111" strokeWidth="3.2" />
          {/* Branch curve */}
          <path d="M 210 74 C 245 74, 245 100, 285 100 L 420 100" fill="none" stroke="#166534" strokeWidth="3" />

          {/* Labels */}
          <text x="26" y="78" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="800" fill="#111111">main</text>
          <text x="180" y="104" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#166534">feature</text>

          {/* Nodes */}
          <circle cx="95" cy="74" r="15" fill="#fef08a" stroke="#111111" strokeWidth="2.5" />
          <text x="95" y="78" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#111111">C1</text>
          <text x="95" y="55" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#52525b">10:00</text>

          <circle cx="210" cy="74" r="15" fill="#fef08a" stroke="#111111" strokeWidth="2.5" />
          <text x="210" y="78" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#111111">C2</text>
          <text x="210" y="55" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#52525b">10:15</text>

          <circle cx="425" cy="74" r="15" fill="#bfdbfe" stroke="#111111" strokeWidth="2.5" />
          <text x="425" y="78" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#111111">C3</text>
          <text x="425" y="55" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#1d4ed8">11:00 (نور)</text>

          <circle cx="300" cy="100" r="14" fill="#bbf7d0" stroke="#111111" strokeWidth="2.5" />
          <text x="300" y="104" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="800" fill="#111111">F1</text>
          <text x="348" y="104" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#166534">10:30</text>

          <circle cx="410" cy="100" r="14" fill="#bbf7d0" stroke="#111111" strokeWidth="2.5" />
          <text x="410" y="104" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="800" fill="#111111">F2</text>
          <text x="466" y="104" textAnchor="start" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#166534">10:45 (خالد) — IDs أصلية</text>

          {/* Section 2: git merge */}
          <rect x="12" y="138" width="736" height="122" rx="8" fill="#ffffff" stroke="#111111" strokeWidth="2.5" />
          <rect x="24" y="148" width="150" height="24" rx="4" fill="#bfdbfe" stroke="#111111" strokeWidth="1.8" />
          <text x="99" y="164" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11.5" fontWeight="800" fill="#111111">
            2. git merge
          </text>
          <text x="734" y="164" textAnchor="end" fontFamily="Cairo, sans-serif" fontSize="12" fontWeight="700" fill="#1d4ed8">
            بيحفظ التاريخ الحقيقي والتفرع + يضيف عقدة دمج M (آمن للتيم)
          </text>

          <line x1="90" y1="204" x2="555" y2="204" stroke="#111111" strokeWidth="3.2" />
          <path d="M 210 204 C 245 204, 245 234, 285 234 L 410 234 C 460 234, 495 204, 540 204" fill="none" stroke="#166534" strokeWidth="3" />

          <text x="26" y="208" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="800" fill="#111111">main</text>
          <text x="180" y="238" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#166534">feature</text>

          <circle cx="95" cy="204" r="15" fill="#fef08a" stroke="#111111" strokeWidth="2.5" />
          <text x="95" y="208" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#111111">C1</text>

          <circle cx="210" cy="204" r="15" fill="#fef08a" stroke="#111111" strokeWidth="2.5" />
          <text x="210" y="208" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#111111">C2</text>

          <circle cx="425" cy="204" r="15" fill="#bfdbfe" stroke="#111111" strokeWidth="2.5" />
          <text x="425" y="208" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#111111">C3</text>
          <text x="425" y="185" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#1d4ed8">11:00</text>

          <circle cx="300" cy="234" r="14" fill="#bbf7d0" stroke="#111111" strokeWidth="2.5" />
          <text x="300" y="238" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="800" fill="#111111">F1</text>

          <circle cx="410" cy="234" r="14" fill="#bbf7d0" stroke="#111111" strokeWidth="2.5" />
          <text x="410" y="238" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="800" fill="#111111">F2</text>

          <circle cx="550" cy="204" r="18" fill="#fed7aa" stroke="#111111" strokeWidth="2.8" />
          <text x="550" y="208" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="800" fill="#111111">M</text>
          <text x="550" y="181" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700" fill="#c2410c">11:15 Merge</text>

          <text x="585" y="201" fontFamily="Cairo, sans-serif" fontSize="11.5" fontWeight="700" fill="#111111">نفس IDs وتواريخ F1 و F2</text>
          <text x="585" y="218" fontFamily="Cairo, sans-serif" fontSize="11" fill="#52525b">التاريخ ما اتغيرش أبداً</text>

          {/* Section 3: git rebase */}
          <rect x="12" y="276" width="736" height="122" rx="8" fill="#ffffff" stroke="#111111" strokeWidth="2.5" />
          <rect x="24" y="286" width="150" height="24" rx="4" fill="#bbf7d0" stroke="#111111" strokeWidth="1.8" />
          <text x="99" y="302" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11.5" fontWeight="800" fill="#111111">
            3. git rebase
          </text>
          <text x="734" y="302" textAnchor="end" fontFamily="Cairo, sans-serif" fontSize="12" fontWeight="700" fill="#166534">
            خط مستقيم بدون M — بس F1' و F2' أخدوا IDs وتاريخ جديد!
          </text>

          <line x1="90" y1="348" x2="645" y2="348" stroke="#111111" strokeWidth="3.2" />
          <text x="26" y="352" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="800" fill="#111111">main</text>

          <circle cx="95" cy="348" r="15" fill="#fef08a" stroke="#111111" strokeWidth="2.5" />
          <text x="95" y="352" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#111111">C1</text>

          <circle cx="210" cy="348" r="15" fill="#fef08a" stroke="#111111" strokeWidth="2.5" />
          <text x="210" y="352" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#111111">C2</text>

          <circle cx="340" cy="348" r="15" fill="#bfdbfe" stroke="#111111" strokeWidth="2.5" />
          <text x="340" y="352" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#111111">C3</text>
          <text x="340" y="328" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#1d4ed8">11:00</text>

          <circle cx="480" cy="348" r="16" fill="#fbcfe8" stroke="#111111" strokeWidth="2.5" strokeDasharray="4 2" />
          <text x="480" y="352" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#111111">F1'</text>
          <text x="480" y="327" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700" fill="#be185d">11:15 ID جديد</text>

          <circle cx="620" cy="348" r="16" fill="#fbcfe8" stroke="#111111" strokeWidth="2.5" strokeDasharray="4 2" />
          <text x="620" y="352" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="800" fill="#111111">F2'</text>
          <text x="620" y="327" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700" fill="#be185d">11:15 ID جديد</text>

          <text x="480" y="382" textAnchor="middle" fontFamily="Cairo, sans-serif" fontSize="11" fontWeight="700" fill="#991b1b">
            تحذير: F1' و F2' مش نفس F1 و F2 الأصليين — ممنوع تعمله على فرع مشترك!
          </text>
        </svg>
      </div>
    </div>
  );
}

function renderCompareIcon(kind) {
  const props = { size: 17, strokeWidth: 2.3, 'aria-hidden': true };
  switch (kind) {
    case 'pull':
      return <ArrowDownToLine {...props} />;
    case 'pr':
      return <GitPullRequest {...props} />;
    case 'issue':
      return <CircleDot {...props} />;
    case 'discussion':
      return <MessageSquare {...props} />;
    case 'file':
      return <FileText {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'tag':
    case 'release':
      return <Tag {...props} />;
    case 'key':
      return <KeyRound {...props} />;
    case 'branch':
      return <GitBranch {...props} />;
    case 'history':
      return <History {...props} />;
    case 'search':
      return <Search {...props} />;
    case 'folder':
      return <FolderGit2 {...props} />;
    default:
      return <GitBranch {...props} />;
  }
}

export default function StoryLessonExperience({ lesson }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});

  if (!lesson) return null;

  const steps = lesson.steps || [];
  const step = steps[stepIdx] || steps[0];

  function handleSelectQuiz(qId, optIdx) {
    setQuizAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  }

  return (
    <div className="st-lesson-root rtl-text">
      {/* 1. القصة (نص واضح من غير كارد تقيل — زي دروس أول 10) */}
      <section className="ar-section" aria-label="قصة الدرس">
        <div className="ar-heading-row rtl-text">
          <span className="ar-square" aria-hidden="true" />
          <h2>{lesson.storyTitleAr}</h2>
        </div>
        <div className="ar-body-stack">
          {lesson.storyParagraphs.map((para, idx) => (
            <p key={idx} className="ar-body">
              {renderWithGreenNumbers(para)}
            </p>
          ))}
        </div>
        {lesson.storyResourceLink && (
          <div className="st-resource-row rtl-text">
            {lesson.storyResourceLink.descAr && (
              <p className="st-resource-desc">{lesson.storyResourceLink.descAr}</p>
            )}
            <a
              href={lesson.storyResourceLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="st-resource-link"
            >
              <span>{lesson.storyResourceLink.labelAr}</span>
              <ExternalLink size={14} strokeWidth={2.4} aria-hidden="true" />
            </a>
          </div>
        )}
      </section>

      {/* 2. صندوق الفرق الأساسي (كارد واحد منقسم بنضافة من غير كاردات جوة كارد) */}
      {lesson.compare && (
        <section className="ar-section" aria-label={lesson.compare.titleAr}>
          <div className="ar-heading-row rtl-text">
            <span className="ar-square" aria-hidden="true" />
            <h2>{lesson.compare.titleAr}</h2>
          </div>

          <div className="brutal-card st-compare-card">
            <div className="st-compare-grid">
              {[lesson.compare.left, lesson.compare.right].map((col, idx) => (
                <div key={idx} className="st-compare-col">
                  <div
                    className="st-compare-col-head"
                    dir={/[\u0600-\u06FF]/.test(col.label) ? 'rtl' : 'ltr'}
                  >
                    {renderCompareIcon(col.icon)}
                    <span>{col.label}</span>
                  </div>
                  <p>{renderWithGreenNumbers(col.body)}</p>
                  <p className="st-compare-example">
                    <strong>{col.exampleLabel}</strong> {renderWithGreenNumbers(col.example)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2.5. شرح الأوامر والمفاهيم بالتفصيل (اختياري — بنفس أسلوب الصفحة الهادئ) */}
      {lesson.guideSections?.length > 0 &&
        lesson.guideSections.map((sec, sIdx) => (
          <section key={sIdx} className="ar-section" aria-label={sec.titleAr}>
            <div className="ar-heading-row rtl-text">
              <span className="ar-square" aria-hidden="true" />
              <h2>{sec.titleAr}</h2>
            </div>
            <div className="st-guide-stack">
              {sec.blocks.map((block, bIdx) => {
                if (block.kind === 'heading') {
                  return (
                    <h3 key={bIdx} className="st-guide-subhead rtl-text">
                      {renderWithGreenNumbers(block.text)}
                    </h3>
                  );
                }
                if (block.kind === 'code') {
                  return (
                    <div key={bIdx} className="st-terminal-box" dir="ltr">
                      {block.lines.map((line, lIdx) => (
                        <div key={lIdx} className="st-terminal-line">
                          {line}
                        </div>
                      ))}
                    </div>
                  );
                }
                if (block.kind === 'list') {
                  return (
                    <ol key={bIdx} className="st-summary-list">
                      {block.items.map((item, iIdx) => (
                        <li key={iIdx}>
                          <span className="st-summary-num">{iIdx + 1}</span>
                          <span>{renderWithGreenNumbers(item)}</span>
                        </li>
                      ))}
                    </ol>
                  );
                }
                if (block.kind === 'svg' && block.variant === 'merge-vs-rebase') {
                  return <MergeVsRebaseDiagram key={bIdx} />;
                }
                if (block.kind === 'summary') {
                  return (
                    <p key={bIdx} className="st-guide-summary rtl-text">
                      <strong>{block.label || 'الخلاصة:'}</strong>{' '}
                      {renderWithGreenNumbers(block.text)}
                    </p>
                  );
                }
                return (
                  <p key={bIdx} className="ar-body">
                    {renderWithGreenNumbers(block.text)}
                  </p>
                );
              })}
            </div>
          </section>
        ))}

      {/* 3. المحاكاة التفاعلية خطوة بخطوة (تصميم هادي ومتوازن زي LessonSimulator) */}
      {steps.length > 0 && step && (
        <section className="brutal-card ls-sim-card st-sim-card" aria-label={lesson.simTitleAr}>
          <div className="ls-sim-head">
            <div className="ls-sim-top-bar" dir="ltr">
              <div className="ls-sim-controls">
                <button
                  type="button"
                  className="brutal-btn ls-sim-ctrl-btn"
                  onClick={() => setStepIdx(0)}
                  title="إعادة المحاكاة من البداية"
                >
                  <RotateCcw size={12} strokeWidth={2.5} />
                  <span>إعادة</span>
                </button>
              </div>
              <h3 className="ls-sim-title rtl-text">{lesson.simTitleAr}</h3>
            </div>
            <p className="ls-sim-scenario rtl-text">{lesson.simSubtitleAr}</p>
          </div>

          {/* Step Pills */}
          <div className="ls-sim-steps-bar" dir="ltr" role="tablist" aria-label="خطوات المحاكاة">
            {steps.map((s, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === stepIdx}
                onClick={() => setStepIdx(idx)}
                className={`ls-sim-step-pill ${
                  idx === stepIdx ? 'is-active' : idx < stepIdx ? 'is-done' : ''
                }`}
              >
                <span className="ls-sim-step-num">{String(idx + 1).padStart(2, '0')}</span>
                <span className="ls-sim-step-cmd">{s.pill}</span>
              </button>
            ))}
          </div>

          <div className="ls-sim-body">
            {/* Step Heading & Neutral Actor Label */}
            <div className="st-step-meta-row">
              <h4 className="st-step-heading">{step.titleAr}</h4>
              <span className="st-actor-pill">
                <UserCheck size={14} strokeWidth={2.4} aria-hidden="true" />
                <span>المسؤول: {step.actor}</span>
              </span>
            </div>

            {/* Plain Arabic Explanation */}
            <p className="ls-sim-explain rtl-text">{renderWithGreenNumbers(step.whatAr)}</p>

            {/* Compact Step Scene */}
            {step.visual?.kind === 'terminal' && (
              <div className="st-terminal-box" dir="ltr">
                {step.visual.lines.map((line, i) => (
                  <div key={i} className="st-terminal-line">
                    {line}
                  </div>
                ))}
              </div>
            )}

            {step.visual?.kind === 'github-action' && (
              <div className="st-gh-action-box">
                <div className="st-gh-strip" dir="ltr">
                  <span className="st-gh-strip-text">{step.visual.stripText}</span>
                  <span className="st-gh-btn-chip">{step.visual.buttonText}</span>
                </div>
                <div className="st-gh-action-detail">{step.visual.detail}</div>
              </div>
            )}

            {step.visual?.kind === 'diff' && (
              <div className="st-diff-box" dir="ltr">
                <div className="st-diff-head">{step.visual.fileName}</div>
                {step.visual.lines.map((line, i) => (
                  <div key={i} className={`st-diff-line is-${line.type}`}>
                    <code>{line.text}</code>
                  </div>
                ))}
              </div>
            )}

            {step.visual?.kind === 'comment' && (
              <div className="st-diff-box">
                <div className="st-diff-line is-add" dir="ltr">
                  <code>{step.visual.lineCode}</code>
                </div>
                <div className="st-comment-inner">
                  <div className="st-comment-head">
                    <span className="st-comment-author">
                      <MessageSquare size={14} strokeWidth={2.3} aria-hidden="true" />
                      {step.visual.author}
                    </span>
                    <span className="st-comment-tag">{step.visual.badge}</span>
                  </div>
                  <p>{step.visual.text}</p>
                </div>
              </div>
            )}

            {step.visual?.kind === 'status' && (
              <div className="st-status-list">
                {step.visual.items.map((item, i) => (
                  <div key={i} className="st-status-row">
                    <CheckCircle2 size={15} strokeWidth={2.4} aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}

            {step.resourceLink && (
              <div className="st-resource-row rtl-text">
                {step.resourceLink.descAr && (
                  <p className="st-resource-desc">{step.resourceLink.descAr}</p>
                )}
                <a
                  href={step.resourceLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="st-resource-link"
                >
                  <span>{step.resourceLink.labelAr}</span>
                  <ExternalLink size={14} strokeWidth={2.4} aria-hidden="true" />
                </a>
              </div>
            )}

            {/* Calm Neutral Before & After State */}
            <div className="st-before-after-grid">
              <div className="st-state-panel">
                <div className="st-state-panel-title">قبل الخطوة</div>
                <div className="st-branch-row">
                  <span className="st-branch-name" dir="ltr">
                    {lesson.leftBranchName}
                  </span>
                  <span className="st-branch-desc">{step.before.left}</span>
                </div>
                <div className="st-branch-row">
                  <span className="st-branch-name" dir="ltr">
                    {lesson.rightBranchName}
                  </span>
                  <span className="st-branch-desc">{step.before.right}</span>
                </div>
              </div>

              <div className="st-state-panel is-after">
                <div className="st-state-panel-title">بعد الخطوة</div>
                <div className={`st-branch-row ${step.after.leftChanged ? 'is-changed' : ''}`}>
                  <div className="st-branch-head-line">
                    <span className="st-branch-name" dir="ltr">
                      {lesson.leftBranchName}
                    </span>
                    {step.after.leftChanged && <span className="st-changed-tag">اتحدّث</span>}
                  </div>
                  <span className="st-branch-desc">{step.after.left}</span>
                </div>
                <div className={`st-branch-row ${step.after.rightChanged ? 'is-changed' : ''}`}>
                  <div className="st-branch-head-line">
                    <span className="st-branch-name" dir="ltr">
                      {lesson.rightBranchName}
                    </span>
                    {step.after.rightChanged && <span className="st-changed-tag">اتحدّث</span>}
                  </div>
                  <span className="st-branch-desc">{step.after.right}</span>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="ls-sim-nav" dir="ltr">
              <button
                type="button"
                className="brutal-btn ls-sim-nav-btn"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((p) => Math.max(0, p - 1))}
              >
                <ArrowLeft size={15} strokeWidth={2.5} />
                <span>السابق</span>
              </button>

              <span className="ls-sim-counter">
                {stepIdx + 1} / {steps.length}
              </span>

              <button
                type="button"
                className="brutal-btn brutal-btn-primary ls-sim-nav-btn"
                disabled={stepIdx === steps.length - 1}
                onClick={() => setStepIdx((p) => Math.min(steps.length - 1, p + 1))}
              >
                <span>التالي</span>
                <ArrowRight size={15} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 4. ملخص في 3 سطور بس (قسم عادي بسيط من غير كارد تقيل) */}
      {lesson.summaryLines?.length > 0 && (
        <section className="ar-section" aria-label="ملخص الدرس">
          <div className="ar-heading-row rtl-text">
            <span className="ar-square" aria-hidden="true" />
            <h2>ملخص في 3 سطور بس</h2>
          </div>
          <ol className="st-summary-list">
            {lesson.summaryLines.map((line, i) => (
              <li key={i}>
                <span className="st-summary-num">{i + 1}</span>
                <span>{renderWithGreenNumbers(line)}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* 5. أخطاء شائعة (نفس شكل دروس 1-10) */}
      {lesson.mistakes?.length > 0 && (
        <section className="ar-section" aria-label="أخطاء شائعة">
          <div className="ar-heading-row rtl-text">
            <span className="ar-square" aria-hidden="true" />
            <h2>أخطاء شائعة خلي بالك منها</h2>
          </div>
          <div className="mistakes-list">
            {lesson.mistakes.map((m, i) => (
              <div key={i} className="brutal-card mistake-card">
                <span className="brutal-badge">COMMON MISTAKE</span>
                <h3 className="mistake-title">{m.title}</h3>
                <p className="mistake-desc">{m.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. سؤالين Quiz سريعين (بدون كارد خارجي بيجمع كاردات) */}
      {lesson.quiz?.length > 0 && (
        <section className="ar-section" aria-label="اختبار سريع">
          <div className="ar-heading-row rtl-text">
            <span className="ar-square" aria-hidden="true" />
            <h2>سؤالين Quiz سريعين</h2>
          </div>
          <div className="st-quiz-list">
            {lesson.quiz.map((q) => {
              const picked = quizAnswers[q.id];
              const answered = picked !== undefined;
              const isRight = picked === q.correctIndex;
              const letters = ['أ', 'ب', 'ج', 'د'];
              return (
                <div key={q.id} className="brutal-card st-quiz-item">
                  <p className="st-quiz-q">{renderWithGreenNumbers(q.questionAr)}</p>
                  <div className="pl-mc-list">
                    {q.options.map((opt, idx) => {
                      const chosen = picked === idx;
                      const rightOpt = answered && idx === q.correctIndex;
                      const wrongChosen = answered && chosen && idx !== q.correctIndex;
                      let stateClass = '';
                      if (rightOpt) stateClass = 'is-correct';
                      else if (wrongChosen) stateClass = 'is-wrong';
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectQuiz(q.id, idx)}
                          className={`brutal-btn pl-mc-btn st-quiz-btn rtl-text ${stateClass}`}
                          aria-pressed={chosen}
                        >
                          <span className="st-quiz-letter">{letters[idx] || idx + 1}</span>
                          <span style={{ flex: 1, minWidth: 0 }}>{opt}</span>
                          {answered && (rightOpt || wrongChosen) && (
                            <span className="pl-mc-icon" aria-hidden="true">
                              {rightOpt ? (
                                <CheckCircle2 size={17} strokeWidth={2.5} />
                              ) : (
                                <XCircle size={17} strokeWidth={2.5} />
                              )}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div
                      className={`st-quiz-feedback ${isRight ? 'is-right' : 'is-wrong'}`}
                      role="status"
                    >
                      <div className="st-quiz-fb-title">
                        {isRight ? (
                          <CheckCircle2 size={16} strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          <XCircle size={16} strokeWidth={2.5} aria-hidden="true" />
                        )}
                        <span>{isRight ? 'تفسير الإجابة الصحيحة' : 'ليه الاختيار ده مش صح؟'}</span>
                      </div>
                      <p className="st-quiz-fb-text">
                        {isRight ? q.explainRightAr : q.explainWrongAr}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
