import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GitBranch,
  GitMerge,
  GitPullRequest,
  MessageSquare,
  RotateCcw,
  Terminal,
  Trash2,
  UserCheck,
  XCircle,
} from 'lucide-react';

const SIMULATION_STEPS = [
  {
    num: 1,
    pillLabel: 'شغل معزول',
    actor: 'كمال',
    actorRole: 'kamal',
    titleAr: 'الخطوة 1: main مستقر وكمال شغال لوحده على feature-login',
    whatHappenedAr:
      'النسخة الأساسية main (الفرع الرئيسي الشغال قدام المستخدمين) مستقرة ومفيهاش مشاكل. كمال فتح فرع جانبي (Branch — نسخة مستقلة للشغل) سماه feature-login وكتب جواه كود صفحة تسجيل الدخول بعيد عن main عشان ما يبوّظش الشغل الأساسي.',
    actionBox: {
      kind: 'terminal',
      label: 'على جهاز كمال (Local)',
      lines: [
        '$ git switch -c feature-login',
        '# كمال كتب صفحة تسجيل الدخول جوا ملف login.jsx',
      ],
    },
    before: {
      main: 'v1.0 — شغال ومستقر على GitHub وعلى جهاز كمال',
      feature: 'لسه ما اتبناش فيه الميزة الجديدة',
    },
    after: {
      main: 'v1.0 — زي ما هو بالظبط (محدش لمسه!)',
      feature: 'عليه تعديلات صفحة تسجيل الدخول على جهاز كمال بس',
      featureChanged: true,
    },
  },
  {
    num: 2,
    pillLabel: 'Commit + Push',
    actor: 'كمال',
    actorRole: 'kamal',
    titleAr: 'الخطوة 2: كمال يحفظ شغله ويرفعه على GitHub',
    whatHappenedAr:
      'كمال اتأكد إن الصفحة تمام على جهازه، فحفظها في نقطة حفظ (commit)، وبعدين رفع الفرع بتاعه من جهازه لموقع GitHub بأمر git push -u origin feature-login عشان سارة تقدر تشوفه.',
    actionBox: {
      kind: 'terminal',
      label: 'أوامر الرفع من شاشة الأوامر (Terminal)',
      lines: [
        '$ git add .',
        '$ git commit -m "Add login page"',
        '$ git push -u origin feature-login',
      ],
    },
    before: {
      main: 'v1.0 — مستقر على GitHub',
      feature: 'موجود على جهاز كمال بس (GitHub لسه مش شايفه)',
    },
    after: {
      main: 'v1.0 — لسه مستقر ومحدش لمسه',
      feature: 'اترفع على GitHub وبقى فيه Commit "Add login page"',
      featureChanged: true,
    },
  },
  {
    num: 3,
    pillLabel: 'فتح الـ PR',
    actor: 'GitHub ثم كمال',
    actorRole: 'both',
    titleAr: 'الخطوة 3: زرار Compare & pull request يظهر وكمال يدوس عليه',
    whatHappenedAr:
      'أول ما كمال رفع الفرع، موقع GitHub طلعله شريط أصفر واضح فيه زرار Compare & pull request (قارن الشغل وافتح طلب مراجعة). كمال داس عليه، وكتب لسارة: "أنا خلصت صفحة تسجيل الدخول، تعالي راجعيها قبل ما تدخل main".',
    actionBox: {
      kind: 'github-banner',
      bannerText: 'feature-login had recent pushes less than a minute ago',
      buttonLabel: 'Compare & pull request',
      prTitle: 'PR #14: إضافة صفحة تسجيل الدخول (feature-login -> main)',
      prNote: 'من كمال إلى سارة: يا ريت تراجعي التحقق من الإيميل قبل الدمج.',
    },
    before: {
      main: 'v1.0 — شغال ومستقر',
      feature: 'مرفوع على GitHub كفرع عادي من غير طلب دمج',
    },
    after: {
      main: 'v1.0 — لسه ما دخلش فيه أي كود جديد',
      feature: 'مفتوح به طلب مراجعة رسمي PR #14 موجه إلى main',
      featureChanged: true,
    },
  },
  {
    num: 4,
    pillLabel: 'مقارنة Diff',
    actor: 'GitHub',
    actorRole: 'github',
    titleAr: 'الخطوة 4: تظهر مقارنة Diff (سطور خضرا وسطور حمرا)',
    whatHappenedAr:
      'موقع GitHub بيعرض صفحة مقارنة اسمها Diff (مقارنة التعديلات سطر بسطر) عشان سارة تشوف كل تغيير عمله كمال بوضوح: السطور الخضراء (+) هي الكود الجديد اللي اتضاف، والسطور الحمراء (-) هي الكود القديم اللي اتشال.',
    actionBox: {
      kind: 'diff',
      fileName: 'src/pages/login.jsx',
      lines: [
        { type: 'context', text: '  function handleLogin(email, password) {' },
        { type: 'del', text: '-   return fetch("/api/old-auth");' },
        { type: 'add', text: '+   if (!password) return showError("اكتب الباسورد");' },
        { type: 'add', text: '+   return fetch("/api/login", { email, password });' },
        { type: 'context', text: '  }' },
      ],
    },
    before: {
      main: 'v1.0 — فيها دالة old-auth القديمة',
      feature: 'PR #14 مفتوح ومستني سارة تشوف إيه اللي اتغير',
    },
    after: {
      main: 'v1.0 — لسه زي ما هو',
      feature: 'PR #14 بيعرض الفروقات (+ سطور خضرا / - سطور حمرا) بوضوح',
    },
  },
  {
    num: 5,
    pillLabel: 'Request Changes',
    actor: 'سارة',
    actorRole: 'sara',
    titleAr: 'الخطوة 5: سارة تراجع وتسيب Comment وتطلب تعديل',
    whatHappenedAr:
      'سارة فتحت المقارنة ولقت إن كمال نسي يتأكد إن خانة الإيميل مش فاضية (لو المستخدم سابها فاضية هتبقى غلطة Bug!). فكتبت Comment (تعليق) على السطر ده مباشرة، واختارت Request Changes (طلب تعديل قبل الموافقة على الدمج).',
    actionBox: {
      kind: 'review-comment',
      reviewer: 'سارة',
      lineCode: '+   if (!password) return showError("اكتب الباسورد");',
      commentText:
        'عاش يا كمال! بس نسيت تتأكد إن الإيميل كمان مش فاضي. زود شرط !email عشان ما يحصلش Bug.',
      badgeText: 'Request Changes (مطلوب تعديل)',
    },
    before: {
      main: 'v1.0 — محمي ومستقر',
      feature: 'PR #14 في حالة انتظار المراجعة',
    },
    after: {
      main: 'v1.0 — محمي (ممنوع الدمج لحد ما التعديل يتعمل)',
      feature: 'PR #14 عليه تعليق سارة ومعلّم بـ Request Changes',
      featureChanged: true,
    },
  },
  {
    num: 6,
    pillLabel: 'تحديث تلقائي',
    actor: 'كمال ثم GitHub',
    actorRole: 'both',
    titleAr: 'الخطوة 6: كمال يعدّل ويرفع تاني، والـ PR يتحدث لوحده',
    whatHappenedAr:
      'كمال ما قفلش الـ Pull Request خالص! هو بس عدّل نفس الملف على نفس الفرع (feature-login) وعمل commit ثم git push تاني. وأوتوماتيك موقع GitHub حدّث نفس الـ PR #14 وضَاف التعديل الجديد جواه.',
    actionBox: {
      kind: 'terminal-update',
      lines: [
        '# كمال عدّل login.jsx وزوّد: if (!email || !password)',
        '$ git add .',
        '$ git commit -m "Validate empty email too"',
        '$ git push',
      ],
      updateBanner: 'نفس PR #14 اتحدث لوحده أوتوماتيك بالـ Commit الجديد — من غير ما يتقفل!',
    },
    before: {
      main: 'v1.0 — محمي',
      feature: 'PR #14 واقف على كود قديم فيه Bug الإيميل',
    },
    after: {
      main: 'v1.0 — لسه محمي لحد ما سارة تشوف التعديل',
      feature: 'نفس PR #14 اتحدث أوتوماتيك وبقى فيه التحقق من الإيميل!',
      featureChanged: true,
    },
  },
  {
    num: 7,
    pillLabel: 'Approve + Checks',
    actor: 'سارة و GitHub',
    actorRole: 'sara',
    titleAr: 'الخطوة 7: سارة توافق Approve والاختبارات تنجح',
    whatHappenedAr:
      'سارة شافت التعديل الجديد واتبسطت إنه تمام، فضغطت Approve (موافقة على الدمج). وفي نفس الوقت، الاختبارات التلقائية على GitHub (اسمها Checks — بتجرب الكود أوتوماتيك) اشتغلت ونجحت كلها باللون الأخضر.',
    actionBox: {
      kind: 'approve',
      approver: 'سارة وافقت على الطلب (Approved)',
      checksText: 'All Checks Passed — الاختبارات التلقائية نجحت ومفيش أخطاء',
    },
    before: {
      main: 'v1.0 — مستني الموافقة النهائية',
      feature: 'PR #14 فيه التعديل الجديد بس لسه ما خدش Approve',
    },
    after: {
      main: 'v1.0 — جاهز يستقبل الميزة بأمان',
      feature: 'PR #14 واخد علامة خضرا (Approved + Checks Passed) وجاهز للدمج!',
      featureChanged: true,
    },
  },
  {
    num: 8,
    pillLabel: 'Merge + Delete',
    actor: 'كمال و GitHub',
    actorRole: 'kamal',
    titleAr: 'الخطوة 8: Merge pull request وبعدها Delete branch',
    whatHappenedAr:
      'كمال ضغط على زرار Merge pull request (دمج الطلب)، فكل شغله في صفحة تسجيل الدخول دخل جوا main بأمان تام. وبعد ما اتأكد إن الدمج خلص، داس على Delete branch (مسح الفرع الجانبي) عشان المشروع على GitHub يفضل نضيف ومترتب.',
    actionBox: {
      kind: 'merge',
      mergeText: 'Merged PR #14 into main — تم دمج صفحة تسجيل الدخول بنجاح!',
      deleteText: 'Delete branch (feature-login) — تم تنظيف الفرع بعد انتهاء مهمته',
    },
    before: {
      main: 'v1.0 — من غير صفحة تسجيل الدخول',
      feature: 'PR #14 جاهز للدمج وفرع feature-login موجود على GitHub',
    },
    after: {
      main: 'v1.1 — بقى فيه صفحة تسجيل الدخول الجديدة كاملة ومتراجعة!',
      feature: 'اتدمج واتمسح بنضافة (Delete branch) عشان الزحمة تروح',
      mainChanged: true,
      featureChanged: true,
    },
  },
];

const QUICK_QUIZ = [
  {
    id: 'pr-q1',
    questionAr:
      '١) سارة عدّلت حاجات في فرع main على GitHub وأنت عايز تسحب شغلها لجهازك، وبعدين تخلص شغلك وتطلب منها تراجعه قبل ما يدخل main. تستخدم إيه لكل خطوة؟',
    options: [
      'أستخدم git pull عشان أسحب شغلهم، وأفتح Pull Request عشان أطلب منهم يراجعوا ويسحبوا شغلي.',
      'أفتح Pull Request عشان أسحب شغلهم لجهازي، وأعمل git pull عشان سارة تراجع الكود.',
      'الاتنين نفس الحاجة ومفيش فرق بين git pull و Pull Request.',
    ],
    correctIndex: 0,
    explainRightAr:
      'بالظبط! git pull أمر على جهازك بيسحب لك التحديثات، أما Pull Request فصفحة على GitHub بتطلب بيها من الفريق يراجع شغلك ويسحبه جوا main.',
    explainWrongAr:
      'خلّي بالك من الاتجاه: git pull أنا اللي بسحب لجهازي، أما Pull Request فأنا اللي بطلب من الفريق يراجع ويسحب شغلي من فرعي لـ main.',
  },
  {
    id: 'pr-q2',
    questionAr:
      '٢) سارة راجعت الـ Pull Request بتاع كمال وطلبت تعديل (Request Changes). كمال المفروض يعمل إيه؟',
    options: [
      'يقفل الـ Pull Request الحالي ويفتح فرع جديد وPR جديد من الصفر.',
      'يعدّل الكود على نفس الفرع على جهازه ويعمل commit و push تاني، والـ PR هيتحدث لوحده.',
      'يمسح فرع main عشان يقدر يدمج الكود من غير مراجعة.',
    ],
    correctIndex: 1,
    explainRightAr:
      'برافو! مش بتقفل الـ PR أبداً؛ مجرد ما تعمل commit و push على نفس الفرع، الـ PR المفتوح بيتحدث تلقائياً بالتعديل الجديد.',
    explainWrongAr:
      'لأ، غلط إنك تقفل الـ PR أو تمسح حاجة! بتفضل على نفس الفرع، تعدّل وتعمل commit و push، وGitHub بيحدّث نفس الـ PR لوحده.',
  },
];

function ActorBadge({ actor, role }) {
  const paletteClass =
    role === 'sara'
      ? 'is-sara'
      : role === 'github'
        ? 'is-github'
        : role === 'both'
          ? 'is-both'
          : 'is-kamal';

  return (
    <span className={`pr-actor-badge ${paletteClass}`}>
      <UserCheck size={14} strokeWidth={2.5} aria-hidden="true" />
      <span>مين عمل الخطوة: {actor}</span>
    </span>
  );
}

export default function PullRequestStoryLesson() {
  const [stepIdx, setStepIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});

  const step = SIMULATION_STEPS[stepIdx];

  function handleSelectQuiz(qId, optIdx) {
    setQuizAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  }

  return (
    <div className="pr-story-root rtl-text">
      {/* 1. القصة القصيرة في البداية */}
      <section className="brutal-card pr-story-intro-card" aria-label="قصة الدرس">
        <div className="pr-section-tag">قصة من الشغل الحقيقي</div>
        <h2 className="pr-block-title">حكاية كمال وسارة مع الـ Pull Request</h2>
        <div className="pr-story-dialogue">
          <p>
            كمال وسارة شغالين مع بعض في فريق على موقع واحد. كمال عمل فرع جانبي اسمه{' '}
            <code className="inline-cmd-highlight" dir="ltr">feature-login</code>{' '}
            (فرع منفصل للشغل من غير ما يلمس النسخة الأساسية) وخلّص عليه صفحة تسجيل الدخول.
          </p>
          <p>
            بس كمال مش هيدمج شغله في{' '}
            <code className="inline-cmd-highlight" dir="ltr">main</code>{' '}
            (الفرع الأساسي اللي شغال قدام الناس) على طول، لأنه ممكن يكون فيه{' '}
            <code className="inline-cmd-highlight" dir="ltr">Bug</code>{' '}
            (غلطة أو عطل في الكود) تبوّظ الموقع.
          </p>
          <p className="pr-story-quote">
            فكمال فتح <strong>Pull Request</strong> (طلب مراجعة ودمج على GitHub — واختصاره <strong>PR</strong>) وقال لسارة:
            <br />
            <span>&laquo;أنا خلصت، تعالي راجعي شغلي قبل ما يدخل main!&raquo;</span>
          </p>
        </div>
      </section>

      {/* 2. صندوق المقارنة الواضح: git pull vs Pull Request */}
      <section className="brutal-card pr-compare-card" aria-label="الفرق بين git pull و Pull Request">
        <div className="pr-compare-head">
          <span className="brutal-badge">فرق مهم للمبتدئين</span>
          <h2>إيه الفرق بين git pull و Pull Request؟ (اوعى تتلخبط بينهم!)</h2>
        </div>

        <div className="pr-compare-grid">
          <div className="pr-compare-col is-pull">
            <div className="pr-compare-col-head" dir="ltr">
              <Terminal size={17} strokeWidth={2.5} aria-hidden="true" />
              <span>1. git pull</span>
            </div>
            <p>
              <strong>أمر في الـ Terminal</strong> (شاشة الأوامر) على جهازي.
              <br />
              معناه: <strong>أنا بسحب</strong> أحدث نسخة من <span dir="ltr">GitHub</span> لجهازي.
            </p>
            <div className="pr-compare-example">
              <strong>مثال:</strong> الفريق عدّل{' '}
              <code className="inline-cmd-highlight" dir="ltr">main</code>، فأنا أعمل{' '}
              <code className="inline-cmd-highlight" dir="ltr">git pull</code> عشان أجيب تعديلاتهم عندي.
            </div>
          </div>

          <div className="pr-compare-col is-pr">
            <div className="pr-compare-col-head" dir="ltr">
              <GitPullRequest size={17} strokeWidth={2.5} aria-hidden="true" />
              <span>2. Pull Request</span>
            </div>
            <p>
              <strong>مش أمر Git</strong>. دي <strong>صفحة على موقع GitHub</strong>.
              <br />
              معناها: <strong>أنا بطلب من الفريق يسحب شغلي</strong> من فرعي ويدمجه في{' '}
              <code className="inline-cmd-highlight" dir="ltr">main</code> بعد ما يراجعوه.
            </p>
            <div className="pr-compare-example">
              <strong>الخلاصة:</strong>{' '}
              <code className="inline-cmd-highlight" dir="ltr">git pull</code> أنا اللي بسحب، و{' '}
              <strong>Pull Request</strong> أنا بطلب منهم يسحبوا شغلي.
            </div>
          </div>
        </div>
      </section>

      {/* 3. الـ Simulation التفاعلية خطوة بخطوة (8 خطوات) */}
      <section className="brutal-card ls-sim-card pr-sim-card" aria-label="محاكاة تفاعلية للـ Pull Request">
        <div className="ls-sim-head">
          <div className="ls-sim-top-bar" dir="ltr">
            <div className="ls-sim-controls">
              <button
                type="button"
                className="brutal-btn ls-sim-ctrl-btn"
                onClick={() => setStepIdx(0)}
                title="إعادة المحاكاة من الخطوة 1"
              >
                <RotateCcw size={12} strokeWidth={2.5} />
                <span>من الأول</span>
              </button>
            </div>
            <h3 className="ls-sim-title rtl-text">
              محاكاة حية خطوة بخطوة: رحلة كمال وسارة من أول الكود لحد الدمج (8 خطوات)
            </h3>
          </div>
          <p className="ls-sim-scenario rtl-text">
            دوس <strong>التالي (Next)</strong> في كل خطوة وشوف بنفسك مين عمل إيه، وإيه اللي اتغير في الفرعين قبل وبعد الخطوة!
          </p>
        </div>

        {/* Step Pills */}
        <div className="ls-sim-steps-bar" dir="ltr" role="tablist" aria-label="خطوات المحاكاة">
          {SIMULATION_STEPS.map((s, idx) => (
            <button
              key={s.num}
              type="button"
              role="tab"
              aria-selected={idx === stepIdx}
              onClick={() => setStepIdx(idx)}
              className={`ls-sim-step-pill ${
                idx === stepIdx ? 'is-active' : idx < stepIdx ? 'is-done' : ''
              }`}
            >
              <span className="ls-sim-step-num">{String(s.num).padStart(2, '0')}</span>
              <span className="ls-sim-step-cmd">{s.pillLabel}</span>
            </button>
          ))}
        </div>

        <div className="ls-sim-body">
          {/* Actor & Step Title */}
          <div className="pr-step-meta-row">
            <h4 className="pr-step-heading">{step.titleAr}</h4>
            <ActorBadge actor={step.actor} role={step.actorRole} />
          </div>

          {/* Simple Arabic Explanation */}
          <p className="ls-sim-explain rtl-text">{step.whatHappenedAr}</p>

          {/* Visual Action Snippet */}
          {step.actionBox.kind === 'terminal' && (
            <div className="pr-terminal-box" dir="ltr">
              <div className="pr-box-caption rtl-text">{step.actionBox.label}</div>
              {step.actionBox.lines.map((line, i) => (
                <div key={i} className="pr-terminal-line">
                  {line}
                </div>
              ))}
            </div>
          )}

          {step.actionBox.kind === 'github-banner' && (
            <div className="pr-gh-banner-box">
              <div className="pr-gh-yellow-strip" dir="ltr">
                <span className="pr-gh-strip-text">{step.actionBox.bannerText}</span>
                <span className="pr-gh-green-btn">{step.actionBox.buttonLabel}</span>
              </div>
              <div className="pr-gh-opened-card">
                <strong dir="ltr">{step.actionBox.prTitle}</strong>
                <span>{step.actionBox.prNote}</span>
              </div>
            </div>
          )}

          {step.actionBox.kind === 'diff' && (
            <div className="pr-diff-box" dir="ltr">
              <div className="pr-diff-head">
                <span>Files changed: {step.actionBox.fileName}</span>
                <span className="pr-diff-legend">أخضر (+) اتضاف | أحمر (-) اتشال</span>
              </div>
              {step.actionBox.lines.map((line, i) => (
                <div key={i} className={`pr-diff-line is-${line.type}`}>
                  <code>{line.text}</code>
                </div>
              ))}
            </div>
          )}

          {step.actionBox.kind === 'review-comment' && (
            <div className="pr-review-box">
              <div className="pr-diff-line is-add" dir="ltr">
                <code>{step.actionBox.lineCode}</code>
              </div>
              <div className="pr-comment-bubble">
                <div className="pr-comment-head">
                  <span className="pr-comment-author">
                    <MessageSquare size={14} strokeWidth={2.4} aria-hidden="true" />
                    تعليق من {step.actionBox.reviewer}:
                  </span>
                  <span className="pr-req-changes-badge">{step.actionBox.badgeText}</span>
                </div>
                <p>{step.actionBox.commentText}</p>
              </div>
            </div>
          )}

          {step.actionBox.kind === 'terminal-update' && (
            <div className="pr-terminal-box" dir="ltr">
              {step.actionBox.lines.map((line, i) => (
                <div key={i} className="pr-terminal-line">
                  {line}
                </div>
              ))}
              <div className="pr-auto-update-note rtl-text">
                <CheckCircle2 size={15} strokeWidth={2.5} aria-hidden="true" />
                <span>{step.actionBox.updateBanner}</span>
              </div>
            </div>
          )}

          {step.actionBox.kind === 'approve' && (
            <div className="pr-approve-box">
              <div className="pr-status-pill is-green">
                <CheckCircle2 size={16} strokeWidth={2.5} aria-hidden="true" />
                <span>{step.actionBox.approver}</span>
              </div>
              <div className="pr-status-pill is-green">
                <CheckCircle2 size={16} strokeWidth={2.5} aria-hidden="true" />
                <span>{step.actionBox.checksText}</span>
              </div>
            </div>
          )}

          {step.actionBox.kind === 'merge' && (
            <div className="pr-merge-box">
              <div className="pr-status-pill is-purple">
                <GitMerge size={16} strokeWidth={2.5} aria-hidden="true" />
                <span>{step.actionBox.mergeText}</span>
              </div>
              <div className="pr-status-pill is-clean">
                <Trash2 size={16} strokeWidth={2.5} aria-hidden="true" />
                <span>{step.actionBox.deleteText}</span>
              </div>
            </div>
          )}

          {/* Before & After Branch States */}
          <div className="pr-before-after-grid">
            <div className="pr-state-panel is-before">
              <div className="pr-state-panel-title">قبل الخطوة دي</div>
              <div className="pr-branch-row">
                <span className="pr-branch-name" dir="ltr">
                  <GitBranch size={13} strokeWidth={2.4} aria-hidden="true" />
                  main
                </span>
                <span className="pr-branch-desc">{step.before.main}</span>
              </div>
              <div className="pr-branch-row">
                <span className="pr-branch-name" dir="ltr">
                  <GitBranch size={13} strokeWidth={2.4} aria-hidden="true" />
                  feature-login
                </span>
                <span className="pr-branch-desc">{step.before.feature}</span>
              </div>
            </div>

            <div className="pr-state-panel is-after">
              <div className="pr-state-panel-title">بعد الخطوة دي</div>
              <div className={`pr-branch-row ${step.after.mainChanged ? 'is-highlighted' : ''}`}>
                <span className="pr-branch-name" dir="ltr">
                  <GitBranch size={13} strokeWidth={2.4} aria-hidden="true" />
                  main
                </span>
                <span className="pr-branch-desc">{step.after.main}</span>
              </div>
              <div className={`pr-branch-row ${step.after.featureChanged ? 'is-highlighted' : ''}`}>
                <span className="pr-branch-name" dir="ltr">
                  <GitBranch size={13} strokeWidth={2.4} aria-hidden="true" />
                  feature-login
                </span>
                <span className="pr-branch-desc">{step.after.feature}</span>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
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
              الخطوة {stepIdx + 1} من {SIMULATION_STEPS.length}
            </span>

            <button
              type="button"
              className="brutal-btn brutal-btn-primary ls-sim-nav-btn"
              disabled={stepIdx === SIMULATION_STEPS.length - 1}
              onClick={() => setStepIdx((p) => Math.min(SIMULATION_STEPS.length - 1, p + 1))}
            >
              <span>التالي (Next)</span>
              <ArrowRight size={15} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </section>

      {/* 4. ملخص في 3 سطور بس */}
      <section className="brutal-card pr-summary-card" aria-label="ملخص الدرس">
        <div className="ar-heading-row">
          <span className="ar-square" aria-hidden="true" />
          <h2>ملخص في 3 سطور بس</h2>
        </div>
        <ol className="pr-summary-list">
          <li>
            <strong>1.</strong> بتشتغل على فرع جانبي وترفعه بـ{' '}
            <code className="inline-cmd-highlight" dir="ltr">git push</code>، وبعدين تفتح{' '}
            <strong>Pull Request</strong> على <span dir="ltr">GitHub</span> عشان فريقك يراجع قبل ما تدخل{' '}
            <code className="inline-cmd-highlight" dir="ltr">main</code>.
          </li>
          <li>
            <strong>2.</strong> فرقهم في كلمة:{' '}
            <code className="inline-cmd-highlight" dir="ltr">git pull</code> أنت اللي بتسحب التحديثات لجهازك، أما{' '}
            <strong>Pull Request</strong> فأنت اللي بتطلب من الفريق يراجع ويسحب شغلك.
          </li>
          <li>
            <strong>3.</strong> لو حد طلب تعديل، بتصلح وتعمل{' '}
            <code className="inline-cmd-highlight" dir="ltr">commit</code> و{' '}
            <code className="inline-cmd-highlight" dir="ltr">push</code> على نفس الفرع، فالطلب بيتحدث لوحده لحد ما ياخد موافقة (Approve) ويندمج في{' '}
            <code className="inline-cmd-highlight" dir="ltr">main</code>.
          </li>
        </ol>
      </section>

      {/* 5. أخطاء شائعة */}
      <section className="ar-section" aria-label="أخطاء شائعة">
        <div className="ar-heading-row">
          <span className="ar-square" aria-hidden="true" />
          <h2>أخطاء شائعة خلي بالك منها</h2>
        </div>
        <div className="mistakes-list">
          <div className="brutal-card mistake-card">
            <span className="brutal-badge">COMMON MISTAKE</span>
            <h3 className="mistake-title">1. فتح PR ضخم فيه 50 ملف مرة واحدة</h3>
            <p className="mistake-desc">
              محدش هيقدر يراجع 50 ملف بتركيز! خليك ذكي واقسم شغلك: كل Pull Request لميزة واحدة صغيرة عشان يتراجع بسرعة ومن غير أخطاء.
            </p>
          </div>
          <div className="brutal-card mistake-card">
            <span className="brutal-badge">COMMON MISTAKE</span>
            <h3 className="mistake-title">2. قفل الـ PR وفتح واحد جديد لما يتطلب منك تعديل</h3>
            <p className="mistake-desc">
              إوعى تقفل الـ Pull Request لو سارة طلبت تعديل (Request Changes)! عدّل على نفس الفرع في جهازك واعمل commit و push تاني، والـ PR المفتوح هيتحدث لوحده أوتوماتيك.
            </p>
          </div>
        </div>
      </section>

      {/* 6. سؤالين Quiz سريعين */}
      <section className="brutal-card pr-quiz-card" aria-label="اختبار سريع">
        <div className="ar-heading-row">
          <span className="ar-square" aria-hidden="true" />
          <h2>سؤالين Quiz سريعين — اتأكد إنك فهمت</h2>
        </div>
        <div className="pr-quiz-list">
          {QUICK_QUIZ.map((q) => {
            const picked = quizAnswers[q.id];
            const answered = picked !== undefined;
            const isRight = picked === q.correctIndex;
            return (
              <div key={q.id} className="pr-quiz-item">
                <p className="pr-quiz-q">{q.questionAr}</p>
                <div className="pr-quiz-options">
                  {q.options.map((opt, idx) => {
                    const chosen = picked === idx;
                    const rightOpt = answered && idx === q.correctIndex;
                    const wrongChosen = answered && chosen && idx !== q.correctIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectQuiz(q.id, idx)}
                        className={`pr-quiz-opt ${rightOpt ? 'is-right' : ''} ${wrongChosen ? 'is-wrong' : ''} ${chosen ? 'is-picked' : ''}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div className={`pr-quiz-feedback ${isRight ? 'is-right' : 'is-wrong'}`}>
                    {isRight ? (
                      <CheckCircle2 size={16} strokeWidth={2.5} aria-hidden="true" />
                    ) : (
                      <XCircle size={16} strokeWidth={2.5} aria-hidden="true" />
                    )}
                    <span>{isRight ? q.explainRightAr : q.explainWrongAr}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
