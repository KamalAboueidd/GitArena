export const ARENA_PART_6 = [
  {
    id: 'arena-71',
    code: '71',
    level: 2,
    title: "Nour's Clean PR Rebase",
    storyAr:
      'نور شغالة على فرع feature/search بس main اتقدم عليها بـ 3 Commits. قبل ما تفتح Pull Request، عايزة تجيب أحدث تحديثات origin وتنقل فرعها فوق origin/main بـ Rebase، وبعدين ترفع الفرع بأمان بـ --force-with-lease.',
    repoState: { branch: 'feature/search', files: ['search.js'], remote: 'origin/feature/search' },
    visual: { scene: 'rebase-clean', label: 'feature/search', target: 'Linear History ✓' },
    lessonRef: {
      number: 19,
      slug: 'git-rebase-and-interactive-rebase',
      title: 'Git Rebase & Interactive Rebase',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: اسحب أحدث تحديثات السيرفر من غير ما تدمج.',
        acceptedAnswers: ['git fetch origin', 'git fetch'],
        hintAr: 'استخدم git fetch origin.',
        explanationAr: 'git fetch بيجيب أحدث حالة لـ origin/main من غير ما يعدل ملفاتك.',
      },
      {
        instructionAr: 'الخطوة 2: انقل commits فرعك فوق origin/main باستخدام rebase.',
        acceptedAnswers: ['git rebase origin/main', 'git rebase main'],
        hintAr: 'استخدم git rebase origin/main.',
        explanationAr: 'الـ Rebase بيعيد تركيب تعديلاتك فوق أحدث نقطة بخط مستقيم نظيف.',
      },
      {
        instructionAr: 'الخطوة 3: ارفع الفرع المنظم بأمان بـ --force-with-lease.',
        acceptedAnswers: [
          'git push --force-with-lease',
          'git push --force-with-lease origin feature/search',
        ],
        hintAr: 'استخدم git push --force-with-lease.',
        explanationAr: '--force-with-lease بيرفع التاريخ الجديد بأمان من غير ما يضرب شغل أي زميل.',
      },
    ],
  },
  {
    id: 'arena-72',
    code: '72',
    level: 4,
    title: "Ziad's Cherry-Pick & Reflog Rescue",
    storyAr:
      'زياد محتاج ينسخ تعديل الـ Hotfix رقم f4c82a1 من فرع التجارب على main فوراً. وبعدها افتكر إنه مسح commit تاني غلط بـ reset --hard وعايز يفتح الصندوق الأسود (reflog) عشان يلاقيه.',
    repoState: { branch: 'main', files: ['billing.js'], remote: 'origin/main' },
    visual: { scene: 'cherry-pick', label: 'f4c82a1', target: 'Rescued ✓' },
    lessonRef: {
      number: 20,
      slug: 'git-cherry-pick-and-reflog',
      title: 'Git Cherry-Pick & Reflog',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: اقطف الـ Commit رقم f4c82a1 وطبقه على main.',
        acceptedAnswers: ['git cherry-pick f4c82a1'],
        hintAr: 'استخدم git cherry-pick متبوعاً بالـ hash.',
        explanationAr: 'cherry-pick بينسخ التعديل المحدد بس من غير ما يدمج بقية الفرع.',
      },
      {
        instructionAr: 'الخطوة 2: افتح سجل حركات HEAD المحلي عشان تلاقي الشغل اللي اتعمله reset.',
        acceptedAnswers: ['git reflog'],
        hintAr: 'استخدم git reflog.',
        explanationAr: 'git reflog بيعرضلك كل الحركات السابقة عشان تسترجع أي commit مفقود.',
      },
    ],
  },
  {
    id: 'arena-73',
    code: '73',
    level: 3,
    title: "Salma's GitHub Actions CI Setup",
    storyAr:
      'سلمى عايزة تخلي GitHub يشغّل الاختبارات أوتوماتيكياً مع كل Push. جهزت ملف .github/workflows/ci.yml، ومحتاجة تنشئ المسار، تجهز الملف للـ commit، وتعمل commit نظيف وتدفعه على main.',
    repoState: { branch: 'main', files: ['.github/workflows/ci.yml'], remote: 'origin/main' },
    visual: { scene: 'workflow', label: 'ci.yml', target: 'CI Passing ✓' },
    lessonRef: {
      number: 21,
      slug: 'github-actions-and-cicd',
      title: 'GitHub Actions & CI/CD Basics',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: جهز ملف .github/workflows/ci.yml للـ commit.',
        acceptedAnswers: ['git add .github/workflows/ci.yml', 'git add .'],
        hintAr: 'استخدم git add .github/workflows/ci.yml.',
        explanationAr: 'GitHub Actions بيشتغل تلقائياً أول ما الملف يترفع جوه .github/workflows/.',
      },
      {
        instructionAr: 'الخطوة 2: احفظ الملف بـ commit رسالته "ci: add test workflow".',
        acceptedAnswers: [
          'git commit -m "ci: add test workflow"',
          "git commit -m 'ci: add test workflow'",
        ],
        hintAr: 'استخدم git commit -m "ci: add test workflow".',
        explanationAr: 'تم تسجيل ملف الـ CI في التاريخ.',
      },
      {
        instructionAr: 'الخطوة 3: ارفع التحديث على origin main.',
        acceptedAnswers: ['git push origin main', 'git push'],
        hintAr: 'استخدم git push origin main.',
        explanationAr: 'أول ما يترفع على GitHub، تاب Actions هيبدأ يشغل التستات لوحده!',
      },
    ],
  },
  {
    id: 'arena-74',
    code: '74',
    level: 4,
    title: "Hossam's Binary-Search Bug Hunt",
    storyAr:
      'حسام اكتشف Bug في ملف src/auth.js ومش عارف ظهر في أي commit ما بين الإصدار السليم v1.0 والـ HEAD الحالي. محتاج يشوف تاريخ سطور الملف، وبعدين يبدأ جلسة bisect ويقفلها بـ reset.',
    repoState: { branch: 'main', files: ['src/auth.js'], remote: 'origin/main' },
    visual: { scene: 'undo', label: 'Binary Search', target: 'Bug Found ✓' },
    lessonRef: {
      number: 22,
      slug: 'git-debugging-bisect-and-blame',
      title: 'Git Debugging: Bisect & Blame',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: افحص مين عدّل كل سطر في ملف src/auth.js.',
        acceptedAnswers: ['git blame src/auth.js'],
        hintAr: 'استخدم git blame src/auth.js.',
        explanationAr: 'git blame بيعرضلك المؤلف ورقم الـ commit قدام كل سطر.',
      },
      {
        instructionAr: 'الخطوة 2: ابدأ جلسة البحث الثنائي (bisect).',
        acceptedAnswers: ['git bisect start'],
        hintAr: 'استخدم git bisect start.',
        explanationAr: 'بتبدأ جلسة البحث الثنائي لتقسيم الـ commits للنص في كل خطوة.',
      },
      {
        instructionAr: 'الخطوة 3: بعد ما لقيت الـ commit السبب، اقفل جلسة bisect وارجع لوضعك الطبيعي.',
        acceptedAnswers: ['git bisect reset'],
        hintAr: 'استخدم git bisect reset.',
        explanationAr: 'بيخرجك من Detached HEAD ويرجعك لفرع main بأمان.',
      },
    ],
  },
  {
    id: 'arena-75',
    code: '75',
    level: 3,
    title: "Yara's Conventional Commit & Hook Guard",
    storyAr:
      'يارا شغالة في تيم بيطبق Conventional Commits و pre-commit hooks. عدلت ملف header.jsx وعايزة تجهزه وتعمل commit قياسي بصيغة feat(ui): add dark toggle.',
    repoState: { branch: 'feature/header', files: ['header.jsx (modified)'], remote: 'origin/feature/header' },
    visual: { scene: 'staging', label: 'feat(ui):', target: 'Hook Passed ✓' },
    lessonRef: {
      number: 23,
      slug: 'git-hooks-and-conventional-commits',
      title: 'Git Hooks & Conventional Commits',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: جهز ملف header.jsx في الـ Staging Area.',
        acceptedAnswers: ['git add header.jsx', 'git add .'],
        hintAr: 'استخدم git add header.jsx.',
        explanationAr: 'تجهيز الملف قبل تشغيل الـ pre-commit hook.',
      },
      {
        instructionAr: 'الخطوة 2: سجل commit قياسي بالرسالة: "feat(ui): add dark toggle".',
        acceptedAnswers: [
          'git commit -m "feat(ui): add dark toggle"',
          "git commit -m 'feat(ui): add dark toggle'",
        ],
        hintAr: 'استخدم git commit -m "feat(ui): add dark toggle".',
        explanationAr: 'صيغة Conventional Commits بتخلي التاريخ منظم وبتعدي من فحص commit-msg.',
      },
    ],
  },
  {
    id: 'arena-76',
    code: '76',
    level: 4,
    title: "Kareem's Emergency Parallel Worktree",
    storyAr:
      'كريم شغال على ميزة كبيرة في الفولدر الحالي ومش عايز يعمل stash. جاله عطل مستعجل على main فعايز يفتح main في فولدر جانبي ../hotfix بـ worktree، يراجع القائمة، وبعد ما يخلص يمسح الفولدر الجانبي بنضافة.',
    repoState: { branch: 'feature/checkout', files: ['checkout.js (unsaved)'], remote: 'origin/main' },
    visual: { scene: 'stash-branch', label: '../hotfix', target: 'Parallel Fix ✓' },
    lessonRef: {
      number: 24,
      slug: 'git-worktrees-and-submodules',
      title: 'Git Worktrees & Submodules',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: افتح فرع main في فولدر جانبي اسمه ../hotfix باستخدام worktree.',
        acceptedAnswers: ['git worktree add ../hotfix main'],
        hintAr: 'استخدم git worktree add ../hotfix main.',
        explanationAr: 'بينشئ فولدر منفصل شغال على main من غير ما يلمس شغلك الحالي.',
      },
      {
        instructionAr: 'الخطوة 2: اعرض قائمة كل الـ worktrees المفتوحة حالياً.',
        acceptedAnswers: ['git worktree list'],
        hintAr: 'استخدم git worktree list.',
        explanationAr: 'بيأكدلك الفولدرات المربوطة بالمستودع.',
      },
      {
        instructionAr: 'الخطوة 3: بعد ما خلصت التصليح، امسح ../hotfix بنضافة.',
        acceptedAnswers: ['git worktree remove ../hotfix'],
        hintAr: 'استخدم git worktree remove ../hotfix.',
        explanationAr: 'بيحذف الفولدر المؤقت وينضف ربطه من Git.',
      },
    ],
  },
  {
    id: 'arena-77',
    code: '77',
    level: 4,
    title: "Master I · The Midnight Payment Outage",
    storyAr:
      'الساعة 12 بالليل والإنتاج واقع! الدفع على الموقع اتكسر بعد آخر Commit اترفع على main، وفي نفس الوقت أنت فاتح شغل مش كامل على فرع تاني ومش عايز تبهدله. خطة الإنقاذ: افتح main في worktree جانبي ../prod-fix، راجع السجل بـ oneline، اعكس آخر Commit بأمان، اقطف تصليح الضريبة c7a91e2 من فرع التجارب، علم الإصدار بـ Tag v2.4.1، ارفع main والـ Tag، وامسح الفولدر المؤقت.',
    repoState: {
      branch: 'feature/ui (untouched)',
      files: ['payment.js (broken on main)'],
      remote: 'origin/main',
    },
    visual: { scene: 'master-boss', label: 'OUTAGE FIX', target: 'v2.4.1 LIVE ✓' },
    lessonRef: {
      number: 24,
      slug: 'git-worktrees-and-submodules',
      title: 'Git Worktrees & Submodules',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: افتح فرع main في فولدر جانبي ../prod-fix باستخدام worktree عشان ما تلمسش شغلك الحالي.',
        acceptedAnswers: ['git worktree add ../prod-fix main'],
        hintAr: 'استخدم git worktree add <path> <branch>.',
        explanationAr: 'الـ worktree بيفتحلك نسخة تانية على main في ثانية من غير stash.',
      },
      {
        instructionAr: 'الخطوة 2: راجع آخر الـ Commits في سطر واحد عشان تتأكد من الـ Commit اللي سبب العطل.',
        acceptedAnswers: ['git log --oneline', 'git log --oneline -n 5'],
        hintAr: 'استخدم git log --oneline.',
        explanationAr: 'دايماً افحص التاريخ المختصر قبل أي تراجع على الإنتاج.',
      },
      {
        instructionAr: 'الخطوة 3: الغي تأثير آخر Commit (HEAD) على main بأمان من غير ما تعيد كتابة التاريخ المشترك.',
        acceptedAnswers: ['git revert HEAD'],
        hintAr: 'على الفروع المشتركة بنستخدم revert مش reset.',
        explanationAr: 'git revert HEAD بيعمل Commit عكسي نظيف وآمن على الفروع المشتركة.',
      },
      {
        instructionAr: 'الخطوة 4: اقطف Commit تصليح الضريبة رقم c7a91e2 وحطه على main.',
        acceptedAnswers: ['git cherry-pick c7a91e2'],
        hintAr: 'استخدم git cherry-pick مع رقم الـ Commit.',
        explanationAr: 'cherry-pick بينقل التعديل المطلوب بس من فرع تاني.',
      },
      {
        instructionAr: 'الخطوة 5: أنشئ Tag للإصدار العاجل باسم v2.4.1 وارفع main والـ Tag لـ origin.',
        acceptedAnswers: [
          'git tag v2.4.1',
          'git tag -a v2.4.1 -m "Hotfix v2.4.1"',
        ],
        hintAr: 'أنشئ الـ tag أولاً بأمر git tag v2.4.1.',
        explanationAr: 'تعليم نقطة الإصدار بـ Tag بيسهل الرجوع ليها وتتبع النسخ.',
      },
      {
        instructionAr: 'الخطوة 6: ارفع الـ Tag v2.4.1 على origin وبعدين امسح الفولدر الجانبي ../prod-fix.',
        acceptedAnswers: ['git push origin v2.4.1', 'git push --tags'],
        hintAr: 'ارفع الـ tag بأمر git push origin v2.4.1.',
        explanationAr: 'ممتاز! الـ hotfix اتوثق واترفع على السيرفر — دلوقتي الإنتاج مستقر 100%.',
      },
    ],
  },
  {
    id: 'arena-78',
    code: '78',
    level: 4,
    title: "Master II · Operation Phoenix (Final Boss)",
    storyAr:
      'التحدي النهائي! أنت بتجهز لإطلاق v3.0.0: عندك تعديلات مش محفوظة في checkout.js، وفرع feature/checkout متأخر عن origin/main، والتيم شغال بـ Conventional Commits. مهمتك الكاملة: خبّي تعديلاتك المؤقتة بـ stash، انقل على feature/checkout، هات تحديثات origin، اعمل rebase فوق origin/main، ارفع الفرع بأمان بـ --force-with-lease، رجّع تعديلاتك المخبية بـ stash pop، جهّزها واعمل Commit قياسي "feat(checkout): finalize order guard"، وأخيراً أنشئ Tag v3.0.0!',
    repoState: {
      branch: 'main / feature/checkout',
      files: ['checkout.js (WIP)', 'guard.test.js'],
      remote: 'origin',
    },
    visual: { scene: 'master-boss', label: 'PHOENIX', target: 'v3.0.0 MASTER ★' },
    lessonRef: {
      number: 19,
      slug: 'git-rebase-and-interactive-rebase',
      title: 'Git Rebase & Interactive Rebase',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: خبّي تعديلاتك المؤقتة في checkout.js في المخزن المؤقت (Stash).',
        acceptedAnswers: ['git stash', 'git stash push -m "wip checkout"'],
        hintAr: 'استخدم git stash.',
        explanationAr: 'git stash بينضف الـ Working Directory مؤقتاً عشان تقدر تتحرك بين الفروع بأمان.',
      },
      {
        instructionAr: 'الخطوة 2: بدّل على فرع feature/checkout.',
        acceptedAnswers: ['git switch feature/checkout', 'git checkout feature/checkout'],
        hintAr: 'استخدم git switch feature/checkout.',
        explanationAr: 'اتنقلت لفرع الميزة عشان تحدثه قبل الإطلاق.',
      },
      {
        instructionAr: 'الخطوة 3: اسحب أحدث أخبار السيرفر (origin) من غير ما تدمج.',
        acceptedAnswers: ['git fetch origin', 'git fetch'],
        hintAr: 'استخدم git fetch origin.',
        explanationAr: 'git fetch بيحدث فروع الـ remote المتتبعة زي origin/main.',
      },
      {
        instructionAr: 'الخطوة 4: ركّب commits فرعك فوق أحدث نقطة في origin/main باستخدام rebase.',
        acceptedAnswers: ['git rebase origin/main', 'git rebase main'],
        hintAr: 'استخدم git rebase origin/main.',
        explanationAr: 'التاريخ بقى خط مستقيم ونضيف فوق أحدث كود في الإنتاج.',
      },
      {
        instructionAr: 'الخطوة 5: ارفع فرعك المنظم بعد الـ Rebase بأمان بـ --force-with-lease.',
        acceptedAnswers: [
          'git push --force-with-lease',
          'git push --force-with-lease origin feature/checkout',
        ],
        hintAr: 'استخدم git push --force-with-lease.',
        explanationAr: 'أأمن طريقة لرفع فرع بعد إعادة كتابة تاريخه المحلي.',
      },
      {
        instructionAr: 'الخطوة 6: رجّع التعديلات اللي خبيتها من الـ Stash وامسحها من المخزن بـ pop.',
        acceptedAnswers: ['git stash pop'],
        hintAr: 'استخدم git stash pop.',
        explanationAr: 'تعديلاتك رجعت في ملفاتك جاهزة للحفظ النهائي.',
      },
      {
        instructionAr: 'الخطوة 7: احفظ تعديلاتك بعد التجهيز برسالة Conventional Commit: "feat(checkout): finalize order guard".',
        acceptedAnswers: [
          'git commit -am "feat(checkout): finalize order guard"',
          'git commit -m "feat(checkout): finalize order guard"',
          "git commit -m 'feat(checkout): finalize order guard'",
        ],
        hintAr: 'استخدم git commit -m "feat(checkout): finalize order guard".',
        explanationAr: 'رسالة قياسية نظيفة جاهزة للـ Changelog.',
      },
      {
        instructionAr: 'الخطوة 8 (الأخيرة!): أنشئ Tag الإطلاق الكبير باسم v3.0.0.',
        acceptedAnswers: ['git tag v3.0.0', 'git tag -a v3.0.0 -m "Release v3.0.0"'],
        hintAr: 'استخدم git tag v3.0.0.',
        explanationAr: 'أسطورة! خلّصت التحدي النهائي Master Boss بالكامل واستخدمت كل مهارات مهندسي Git المحترفين!',
      },
    ],
  },
];
