import { ArrowRight, Check, Trophy } from 'lucide-react';
import '../styles/profile-roadmap.css';

function MiniCertificatePreview({ allDone = false, remainingCount = 0 }) {
  return (
    <div className={`rm-cert-preview ${allDone ? 'is-unlocked' : ''}`}>
      <div className="rm-cert-inner">
        <div className="rm-cert-top">
          <div className="rm-cert-brand">
            <span className="rm-cert-logo" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none">
                <circle cx="7" cy="6" r="2.2" fill="#FFFFFF" />
                <circle cx="7" cy="18" r="2.2" fill="#FFFFFF" />
                <circle cx="17" cy="9" r="2.2" fill="#FFFFFF" />
                <path
                  d="M7 8.2V15.8M7 14C11.5 14 17 12.6 17 11.2"
                  stroke="#FFFFFF"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="rm-cert-brand-name">GitArena</span>
          </div>

          <div className="rm-cert-meta">
            <span className={`rm-score-pill ${allDone ? 'is-pass' : ''}`}>
              {allDone ? 'Unlocked ✓' : `${remainingCount} left`}
            </span>
            <span className="rm-cert-id">GA-2026-XXXX</span>
          </div>
        </div>

        <div className="rm-cert-body">
          <div className="rm-cert-kicker">CERTIFICATE OF COMPLETION</div>
          <div className="rm-cert-title">Git, GitHub &amp; Production Workflow Engineering</div>
          <div className="rm-cert-name-blank" aria-hidden="true">
            <span className="rm-cert-name-line" />
          </div>
        </div>

        <div className="rm-cert-foot">
          <div className="rm-cert-sig">
            <svg viewBox="0 0 90 22" width="66" height="16" fill="none" aria-hidden="true">
              <path
                d="M4 16 C12 4, 18 18, 26 9 C32 3, 36 17, 45 10 C53 4, 58 15, 68 9 C75 6, 80 12, 86 8"
                stroke="#111111"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <div className="rm-cert-sig-rule" />
            <div className="rm-cert-sig-sub">Who building GitArena · Verified Graduate</div>
          </div>

          <div className="rm-cert-qr-wrap" aria-hidden="true">
            <svg className="rm-cert-qr" viewBox="0 0 28 28" width="28" height="28" fill="none">
              <rect x="1" y="1" width="26" height="26" rx="2" fill="#FFFFFF" stroke="#D1D5DB" />
              <rect x="3" y="3" width="7" height="7" stroke="#111111" strokeWidth="1.6" />
              <rect x="5" y="5" width="3" height="3" fill="#111111" />
              <rect x="18" y="3" width="7" height="7" stroke="#111111" strokeWidth="1.6" />
              <rect x="20" y="5" width="3" height="3" fill="#111111" />
              <rect x="3" y="18" width="7" height="7" stroke="#111111" strokeWidth="1.6" />
              <rect x="5" y="20" width="3" height="3" fill="#111111" />
              <rect x="12" y="4" width="2" height="2" fill="#111111" />
              <rect x="13" y="8" width="3" height="2" fill="#111111" />
              <rect x="12" y="12" width="4" height="4" fill="#111111" />
              <rect x="5" y="12" width="4" height="2" fill="#111111" />
              <rect x="18" y="13" width="3" height="2" fill="#111111" />
              <rect x="23" y="13" width="2" height="4" fill="#111111" />
              <rect x="13" y="19" width="3" height="3" fill="#111111" />
              <rect x="18" y="18" width="2" height="6" fill="#111111" />
              <rect x="22" y="21" width="3" height="3" fill="#111111" />
            </svg>
            <span className="rm-cert-qr-caption">Scan to verify</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function GitBearMascot({ allDone = false, label = 'Here!' }) {
  return (
    <div className={`rm-mascot ${allDone ? 'is-master' : ''}`} aria-hidden="true">
      <div className="rm-speech">{label}</div>
      <div className="rm-mascot-bob">
        <svg
          className="rm-bear-svg"
          viewBox="0 0 96 104"
          width="68"
          height="74"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Optional Victory Crown */}
          {allDone && (
            <path
              d="M28 24 L33 9 L43 18 L48 6 L53 18 L63 9 L68 24 Z"
              fill="#FFD60A"
              stroke="#111111"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          )}

          {/* Ears */}
          <circle cx="24" cy="28" r="12" fill="#D98A4E" stroke="#111111" strokeWidth="3" />
          <circle cx="24" cy="28" r="6" fill="#F6C69F" />
          <circle cx="72" cy="28" r="12" fill="#D98A4E" stroke="#111111" strokeWidth="3" />
          <circle cx="72" cy="28" r="6" fill="#F6C69F" />

          {/* Coral Hoodie Body */}
          <path
            d="M22 68 C22 54, 32 48, 48 48 C64 48, 74 54, 74 68 L72 88 C72 91, 69 93, 65 93 L31 93 C27 93, 24 91, 24 88 Z"
            fill="#FF5A36"
            stroke="#111111"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Tiny White Git Branch Emblem on Hoodie */}
          <circle cx="44" cy="69" r="2.6" fill="#FFFFFF" />
          <circle cx="44" cy="81" r="2.6" fill="#FFFFFF" />
          <circle cx="54" cy="72" r="2.6" fill="#FFFFFF" />
          <path
            d="M44 71.5 V78.5 M44 77 C48 77, 54 75.5, 54 74.5"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />

          {/* Little Bear Paws */}
          <ellipse cx="20" cy="70" rx="7" ry="6" fill="#D98A4E" stroke="#111111" strokeWidth="3" />
          <ellipse cx="76" cy="70" rx="7" ry="6" fill="#D98A4E" stroke="#111111" strokeWidth="3" />
          <ellipse cx="36" cy="94" rx="8" ry="5.5" fill="#D98A4E" stroke="#111111" strokeWidth="3" />
          <ellipse cx="60" cy="94" rx="8" ry="5.5" fill="#D98A4E" stroke="#111111" strokeWidth="3" />

          {/* Head */}
          <ellipse cx="48" cy="40" rx="26" ry="22" fill="#D98A4E" stroke="#111111" strokeWidth="3" />

          {/* Cream Snout */}
          <ellipse cx="48" cy="46" rx="13" ry="10" fill="#FFF3E0" stroke="#111111" strokeWidth="2.5" />

          {/* Nose & Happy Smile */}
          <ellipse cx="48" cy="42" rx="4.5" ry="3.2" fill="#111111" />
          <path
            d="M43 48 Q48 52 53 48"
            stroke="#111111"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />

          {/* Eyes + Sparkle */}
          <circle cx="37" cy="36" r="3.6" fill="#111111" />
          <circle cx="38.2" cy="34.8" r="1.2" fill="#FFFFFF" />
          <circle cx="59" cy="36" r="3.6" fill="#111111" />
          <circle cx="60.2" cy="34.8" r="1.2" fill="#FFFFFF" />

          {/* Rosy Cheeks */}
          <ellipse cx="29" cy="43" rx="4" ry="2.4" fill="#FF8FA3" opacity="0.85" />
          <ellipse cx="67" cy="43" rx="4" ry="2.4" fill="#FF8FA3" opacity="0.85" />
        </svg>
      </div>
      <div className="rm-mascot-shadow" />
    </div>
  );
}

export default function ProfileRoadmap({ topics = [], completedSlugs = [], practiceByLesson = {} }) {
  const completedSet = new Set(completedSlugs || []);
  const completedCount = topics.filter((t) => completedSet.has(t.slug)).length;
  const allDone = topics.length > 0 && completedCount === topics.length;
  const firstPendingIdx = topics.findIndex((t) => !completedSet.has(t.slug));

  // Find highest completed lesson and most recently practiced uncompleted lesson
  let highestCompletedIdx = -1;
  let latestPracticedIdx = -1;
  let latestPracticedAt = 0;

  topics.forEach((t, idx) => {
    if (completedSet.has(t.slug)) {
      highestCompletedIdx = idx;
    } else {
      const lessonData = practiceByLesson?.[t.slug];
      const hasAnswers = lessonData && Object.keys(lessonData.answers || {}).length > 0;
      const updatedAt = Number(lessonData?.updatedAt || 0);
      if (hasAnswers && updatedAt >= latestPracticedAt) {
        latestPracticedAt = updatedAt;
        latestPracticedIdx = idx;
      }
    }
  });

  let currentIndex = 0;
  if (allDone) {
    currentIndex = Math.max(0, topics.length - 1);
  } else if (latestPracticedIdx >= 0) {
    currentIndex = latestPracticedIdx;
  } else if (highestCompletedIdx >= 0 && highestCompletedIdx + 1 < topics.length) {
    currentIndex = highestCompletedIdx + 1;
  } else {
    currentIndex = Math.max(0, firstPendingIdx);
  }

  const currentTopic = topics[currentIndex] || topics[0];
  const pct = topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0;

  // Append Step 25 (Final Certificate Milestone) onto the winding road
  const certItem = {
    isCertificate: true,
    slug: 'certificate',
    number: topics.length + 1,
    title: 'GitArena Certificate',
  };
  const allItems = [...topics, certItem];

  // Split items into serpentine rows of 4
  const rows = [];
  for (let i = 0; i < allItems.length; i += 4) {
    rows.push(allItems.slice(i, i + 4));
  }

  const mascotLabel = allDone
    ? 'Master! 🏆'
    : completedCount === 0
      ? 'Start!'
      : `Lesson ${String(currentTopic?.number || currentIndex + 1).padStart(2, '0')}`;

  return (
    <section className="brutal-card pf-section-card rm-section">
      <div className="pf-section-head rm-head">
        <div>
          <div className="rm-title-row">
            <h2>Git &amp; GitHub Course Roadmap</h2>
            <span className="rm-pct-pill">
              {completedCount}/{topics.length} · {pct}%
            </span>
          </div>
          <p>Follow the explorer bear along the 24-lesson winding trail to unlock Step 25.</p>
        </div>

        {currentTopic && (
          <a
            href={allDone ? '/certificate' : `/topics/${currentTopic.slug}`}
            className="brutal-btn brutal-btn-primary rm-continue-btn"
          >
            <span>
              {allDone
                ? 'Claim Certificate'
                : completedCount === 0
                  ? 'Start Lesson 01'
                  : `Continue: ${String(currentTopic.number).padStart(2, '0')}`}
            </span>
            <ArrowRight size={15} strokeWidth={2.6} />
          </a>
        )}
      </div>

      {/* Serpentine Winding Trail */}
      <div className="rm-trail" role="list" aria-label="Course roadmap">
        {rows.map((rowItems, rowIdx) => {
          const isRtlRow = rowIdx % 2 === 1;
          const isSingleRow = rowItems.length === 1;
          const rowDoneCount = rowItems.filter((item) =>
            item.isCertificate ? allDone : completedSet.has(item.slug)
          ).length;
          const rowFillPct =
            rowItems.length > 0 ? Math.round((rowDoneCount / rowItems.length) * 100) : 0;
          const hasNextRow = rowIdx < rows.length - 1;
          const lastItemInRow = rowItems[rowItems.length - 1];
          const turnDone = Boolean(
            lastItemInRow &&
              (lastItemInRow.isCertificate ? allDone : completedSet.has(lastItemInRow.slug))
          );

          return (
            <div
              key={rowIdx}
              className={`rm-row-wrap ${isRtlRow ? 'is-rtl' : 'is-ltr'} ${isSingleRow ? 'is-single' : ''}`}
            >
              {/* Decorative Horizontal Road Track (Desktop, multi-node rows) */}
              {rowItems.length > 1 && (
                <div className="rm-row-road" aria-hidden="true">
                  <div
                    className={`rm-row-road-fill ${isRtlRow ? 'is-rtl' : 'is-ltr'}`}
                    style={{ width: `${rowFillPct}%` }}
                  />
                </div>
              )}

              {/* Curved U-turn Connector to Next Row (Desktop) */}
              {hasNextRow && (
                <div
                  className={`rm-uturn ${isRtlRow ? 'is-left' : 'is-right'} ${turnDone ? 'is-done' : ''}`}
                  aria-hidden="true"
                />
              )}

              <div className={`rm-row ${isRtlRow ? 'is-rtl' : 'is-ltr'} ${isSingleRow ? 'rm-row-single' : ''}`}>
                {rowItems.map((item, colIdx) => {
                  if (item.isCertificate) {
                    const certClass = `is-cert ${allDone ? 'is-done' : 'is-pending'}`;
                    return (
                      <div key="cert-step-25" className={`rm-node-slot ${certClass}`} role="listitem">
                        {allDone && (
                          <div className="rm-mascot-anchor">
                            <GitBearMascot allDone label={mascotLabel} />
                          </div>
                        )}

                        <a
                          href="/certificate"
                          className={`rm-node ${certClass}`}
                          aria-label="Step 25: GitArena Certificate"
                        >
                          <div className="rm-marker">
                            <Trophy size={18} strokeWidth={2.6} />
                          </div>

                          <MiniCertificatePreview
                            allDone={allDone}
                            remainingCount={topics.length - completedCount}
                          />
                        </a>
                      </div>
                    );
                  }

                  const globalIdx = rowIdx * 4 + colIdx;
                  const isDone = completedSet.has(item.slug);
                  const isCurrent = !allDone && globalIdx === currentIndex;
                  const isSkipped = !isDone && !isCurrent && globalIdx < highestCompletedIdx;
                  const statusClass = isDone
                    ? 'is-done'
                    : isCurrent
                      ? 'is-current'
                      : isSkipped
                        ? 'is-skipped'
                        : 'is-pending';

                  const lessonData = practiceByLesson?.[item.slug];
                  const answers = Object.values(lessonData?.answers || {});
                  const correct = answers.filter((a) => a && a.isCorrect).length;
                  const totalAttempted = answers.length;

                  return (
                    <div key={item.slug} className={`rm-node-slot ${statusClass}`} role="listitem">
                      {isCurrent && (
                        <div className="rm-mascot-anchor">
                          <GitBearMascot label={mascotLabel} />
                        </div>
                      )}

                      <a
                        href={`/topics/${item.slug}`}
                        className={`rm-node ${statusClass}`}
                        aria-label={`Lesson ${item.number}: ${item.title}`}
                      >
                        <div className="rm-marker">
                          {isDone ? (
                            <Check size={17} strokeWidth={3.2} />
                          ) : (
                            <span>{String(item.number).padStart(2, '0')}</span>
                          )}
                        </div>

                        <div className="rm-card">
                          <div className="rm-card-top">
                            <span className="rm-card-num">
                              Lesson {String(item.number).padStart(2, '0')}
                            </span>
                            {totalAttempted > 0 && (
                              <span className={`rm-score-pill ${isDone ? 'is-pass' : ''}`}>
                                {correct}/8
                              </span>
                            )}
                          </div>
                          <div className="rm-card-title">{item.title}</div>
                        </div>
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
