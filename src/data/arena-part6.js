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
  {
    id: 'arena-79',
    code: '79',
    level: 3,
    title: "Master III · The Broken CI Pipeline",
    storyAr:
      'الـ Pull Request بتاعك وقف على GitHub Actions عشان ملف .github/workflows/ci.yml كان فيه إعداد قديم! خطة الإصلاح الكاملة: هات آخر تحديثات main، ادخل على فرع feature/ci، راجع الحالة بـ status، جهز ملف الـ CI للـ Staging Area، سجل Commit قياسي "ci: fix node test matrix"، وارفع الفرع بـ -u لـ origin.',
    repoState: {
      branch: 'feature/ci',
      files: ['.github/workflows/ci.yml (modified)'],
      remote: 'origin/feature/ci',
    },
    visual: { scene: 'cicd-deploy', label: 'CI.YML', target: 'GREEN CHECK ✓' },
    lessonRef: {
      number: 21,
      slug: 'github-actions-and-cicd',
      title: 'GitHub Actions & CI/CD Basics',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: اسحب آخر تحديثات السيرفر من غير ما تدمج.',
        acceptedAnswers: ['git fetch origin', 'git fetch'],
        hintAr: 'استخدم git fetch origin.',
        explanationAr: 'دايماً تأكد من أحدث حالة على السيرفر قبل تعديل الـ CI.',
      },
      {
        instructionAr: 'الخطوة 2: افحص حالة الملفات في الـ Working Directory.',
        acceptedAnswers: ['git status'],
        hintAr: 'استخدم git status.',
        explanationAr: 'بيأكدلك إن ملف .github/workflows/ci.yml هو اللي اتعدل فقط.',
      },
      {
        instructionAr: 'الخطوة 3: جهّز ملف .github/workflows/ci.yml في الـ Staging Area.',
        acceptedAnswers: ['git add .github/workflows/ci.yml', 'git add .'],
        hintAr: 'استخدم git add .github/workflows/ci.yml.',
        explanationAr: 'الملف جاهز دلوقتي يدخل الـ Commit.',
      },
      {
        instructionAr: 'الخطوة 4: احفظ التعديل برسالة Conventional Commit: "ci: fix node test matrix".',
        acceptedAnswers: [
          'git commit -m "ci: fix node test matrix"',
          "git commit -m 'ci: fix node test matrix'",
        ],
        hintAr: 'استخدم git commit -m "ci: fix node test matrix".',
        explanationAr: 'رسالة واضحة ومطابقة لمعايير الـ Conventional Commits.',
      },
      {
        instructionAr: 'الخطوة 5: ارفع فرع feature/ci لـ origin واحفظ الربط بـ -u.',
        acceptedAnswers: ['git push -u origin feature/ci', 'git push origin feature/ci'],
        hintAr: 'استخدم git push -u origin feature/ci.',
        explanationAr: 'أول ما يترفع، GitHub Actions هيشغّل التستات وينوّر بالأخضر!',
      },
    ],
  },
  {
    id: 'arena-80',
    code: '80',
    level: 4,
    title: "Master IV · The Ghost Regression Hunt",
    storyAr:
      'أداء البحث في الموقع وقع فجأة بعد 64 Commit، ومحدش عارف مين أو إمتى اتغيرت دالة rankScore! مهمة التحقيق: ابحث في التاريخ عن rankScore بـ pickaxe، ابدأ جلسة bisect، علّم HEAD الحالي إنه bad، علّم الإصدار v2.0.0 إنه good، ارجع للفرع الأصلي بـ bisect reset بعد ما تصطاد السبب، واعكس آخر Commit بأمان.',
    repoState: {
      branch: 'main',
      files: ['search.js'],
      remote: 'origin/main',
    },
    visual: { scene: 'bisect-hunt', label: '64 COMMITS', target: 'CULPRIT FOUND' },
    lessonRef: {
      number: 22,
      slug: 'git-debugging-bisect-and-blame',
      title: 'Git Debugging: Bisect & Blame',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: ابحث في التاريخ عن كل الـ Commits اللي عدلت أو مسحت "rankScore".',
        acceptedAnswers: ['git log -S "rankScore" --oneline', 'git log -S "rankScore"'],
        hintAr: 'استخدم git log -S "rankScore" --oneline.',
        explanationAr: 'فلاج -S بيجيبلك كل Commit لمس الكلمة دي في التاريخ.',
      },
      {
        instructionAr: 'الخطوة 2: ابدأ جلسة البحث الثنائي (Binary Search).',
        acceptedAnswers: ['git bisect start'],
        hintAr: 'استخدم git bisect start.',
        explanationAr: 'بتجهز Git لتقسيم التاريخ للنص في كل خطوة.',
      },
      {
        instructionAr: 'الخطوة 3: حدد إن HEAD الحالي فيه المشكلة (bad).',
        acceptedAnswers: ['git bisect bad HEAD', 'git bisect bad'],
        hintAr: 'استخدم git bisect bad HEAD.',
        explanationAr: 'حددت نهاية النطاق البايظ.',
      },
      {
        instructionAr: 'الخطوة 4: حدد إن الإصدار v2.0.0 كان شغال تمام (good).',
        acceptedAnswers: ['git bisect good v2.0.0'],
        hintAr: 'استخدم git bisect good v2.0.0.',
        explanationAr: 'Git نط فوراً لمنتصف الـ 64 Commit عشان يصطاد العطل في ~6 خطوات.',
      },
      {
        instructionAr: 'الخطوة 5: بعد ما لقيت الـ Commit السبب، اقفل جلسة البحث وارجع لـ main.',
        acceptedAnswers: ['git bisect reset'],
        hintAr: 'استخدم git bisect reset.',
        explanationAr: 'خرجت من Detached HEAD ورجعت لـ main بأمان.',
      },
      {
        instructionAr: 'الخطوة 6: اعكس تأثير آخر Commit على main بأمان بدون إعادة كتابة التاريخ.',
        acceptedAnswers: ['git revert HEAD'],
        hintAr: 'استخدم git revert HEAD.',
        explanationAr: 'تم إنقاذ البحث في الإنتاج بـ Commit عكسي آمن!',
      },
    ],
  },
  {
    id: 'arena-81',
    code: '81',
    level: 2,
    title: "Master V · Fork Upstream Conflict Rescue",
    storyAr:
      'الـ Fork بتاعك لمشروع Open Source اتأخر 15 Commit عن الريبو الأصلي (upstream)، وفرعك fix/readme محتاج يتحدث بنضافة قبل ما تفتح الـ PR! الخطوات: اسحب upstream، انقل لـ main، ادمج upstream/main، ادخل على fix/readme، اعمل rebase فوق main، وارفع الفرع بـ --force-with-lease.',
    repoState: {
      branch: 'fix/readme',
      files: ['README.md'],
      remote: 'origin / upstream',
    },
    visual: { scene: 'team-sync', label: 'UPSTREAM/MAIN', target: 'FORK SYNCED ✓' },
    lessonRef: {
      number: 9,
      slug: 'github-collaboration-and-forking',
      title: 'GitHub Collaboration & Forking',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: اسحب أحدث تحديثات الريبو الأصلي (upstream) من غير دمج.',
        acceptedAnswers: ['git fetch upstream'],
        hintAr: 'استخدم git fetch upstream.',
        explanationAr: 'سحبت أحدث تغييرات المشروع الأصلي محلياً.',
      },
      {
        instructionAr: 'الخطوة 2: انقل لفرع main في الـ Fork بتاعك.',
        acceptedAnswers: ['git switch main', 'git checkout main'],
        hintAr: 'استخدم git switch main.',
        explanationAr: 'لازم تحدث main الأول قبل ما تعمل rebase لفرعك.',
      },
      {
        instructionAr: 'الخطوة 3: ادمج upstream/main جوه main المحلي.',
        acceptedAnswers: ['git merge upstream/main'],
        hintAr: 'استخدم git merge upstream/main.',
        explanationAr: 'فرع main عندك بقى متطابق مع المشروع الأصلي.',
      },
      {
        instructionAr: 'الخطوة 4: ارجع لفرع fix/readme.',
        acceptedAnswers: ['git switch fix/readme', 'git checkout fix/readme'],
        hintAr: 'استخدم git switch fix/readme.',
        explanationAr: 'رجعت لفرع التعديلات بتاعك.',
      },
      {
        instructionAr: 'الخطوة 5: ركّب تعديلات fix/readme فوق أحدث main بـ rebase.',
        acceptedAnswers: ['git rebase main'],
        hintAr: 'استخدم git rebase main.',
        explanationAr: 'تعديلاتك اتركبت بنضافة فوق أحدث نسخة من المشروع.',
      },
      {
        instructionAr: 'الخطوة 6: ارفع فرعك المنظم لـ origin بأمان بـ --force-with-lease.',
        acceptedAnswers: [
          'git push --force-with-lease',
          'git push --force-with-lease origin fix/readme',
        ],
        hintAr: 'استخدم git push --force-with-lease.',
        explanationAr: 'الـ PR بتاعك بقى جاهز للمراجعة والـ Merge بدون أي تعارضات!',
      },
    ],
  },
  {
    id: 'arena-82',
    code: '82',
    level: 4,
    title: "Master VI · The Accidental Hard Reset",
    storyAr:
      'كارثة في التيم! زميلك شغل git reset --hard HEAD~3 على فرع محلي وطار شغل 3 ساعات من ميزة Auth. أنت القائد اللي هينقذ الشغل: افتح الصندوق الأسود (reflog)، أنشئ فرع إنقاذ rescue-auth عند HEAD@{1}، افحص السجل المختصر، انقل لـ main، وادمج فرع الإنقاذ!',
    repoState: {
      branch: 'main',
      files: ['auth.js (missing commits)'],
      remote: 'origin/main',
    },
    visual: { scene: 'master-boss', label: 'HEAD@{1}', target: 'WORK RESCUED ✓' },
    lessonRef: {
      number: 20,
      slug: 'git-cherry-pick-and-reflog',
      title: 'Git Cherry-Pick & Reflog',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: افتح سجل تحركات HEAD المحلي عشان تلاقي النقطة قبل الـ reset.',
        acceptedAnswers: ['git reflog'],
        hintAr: 'استخدم git reflog.',
        explanationAr: 'الصندوق الأسود حافظ كل حركة عملها HEAD لمدة 90 يوم.',
      },
      {
        instructionAr: 'الخطوة 2: أنشئ فرع إنقاذ باسم rescue-auth عند النقطة HEAD@{1}.',
        acceptedAnswers: ['git switch -c rescue-auth HEAD@{1}', 'git checkout -b rescue-auth HEAD@{1}'],
        hintAr: 'استخدم git switch -c rescue-auth HEAD@{1}.',
        explanationAr: 'أنقذت كل الـ Commits الضائعة جوه فرع آمن.',
      },
      {
        instructionAr: 'الخطوة 3: تأكد من وجود الـ Commits في فرع الإنقاذ بعرض السجل في سطر واحد.',
        acceptedAnswers: ['git log --oneline', 'git log --oneline -n 5'],
        hintAr: 'استخدم git log --oneline.',
        explanationAr: 'كل شغل الـ 3 ساعات موجود وسليم 100%!',
      },
      {
        instructionAr: 'الخطوة 4: انقل لفرع main عشان تدمج الشغل المسترجع.',
        acceptedAnswers: ['git switch main', 'git checkout main'],
        hintAr: 'استخدم git switch main.',
        explanationAr: 'وقفت على main استعداداً للدمج.',
      },
      {
        instructionAr: 'الخطوة 5: ادمج فرع rescue-auth في main.',
        acceptedAnswers: ['git merge rescue-auth'],
        hintAr: 'استخدم git merge rescue-auth.',
        explanationAr: 'تم استرجاع الشغل بالكامل وبأمان تام!',
      },
    ],
  },
  {
    id: 'arena-83',
    code: '83',
    level: 3,
    title: "Master VII · Submodule & Hook Guard",
    storyAr:
      'سحبت مشروع الشركة الجديد ولقيت فولدر مكتبة الـ UI (Submodule) نازل فاضي، والتيم كمان شغال بـ Conventional Commits و Release Tags! خطتك: فعّل واسحب كل الـ Submodules، افحص الحالة، جهز package.json، اعمل Commit قياسي "feat(ui): upgrade shared buttons"، أنشئ Tag v2.5.0، وارفعه لـ origin.',
    repoState: {
      branch: 'main',
      files: ['packages/ui (empty submodule)', 'package.json'],
      remote: 'origin/main',
    },
    visual: { scene: 'cicd-deploy', label: 'SUBMODULE', target: 'v2.5.0 TAGGED ✓' },
    lessonRef: {
      number: 24,
      slug: 'git-worktrees-and-submodules',
      title: 'Git Worktrees & Submodules',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: فعّل واسحب كل الـ Submodules المتداخلة في المشروع.',
        acceptedAnswers: ['git submodule update --init --recursive'],
        hintAr: 'استخدم git submodule update --init --recursive.',
        explanationAr: 'فولدر المكتبة المشتركة نزل ملفاته كاملة دلوقتي.',
      },
      {
        instructionAr: 'الخطوة 2: افحص حالة الملفات في المشروع.',
        acceptedAnswers: ['git status'],
        hintAr: 'استخدم git status.',
        explanationAr: 'اتأكدت إن package.json جاهز للتجهيز.',
      },
      {
        instructionAr: 'الخطوة 3: جهز ملف package.json في الـ Staging Area.',
        acceptedAnswers: ['git add package.json', 'git add .'],
        hintAr: 'استخدم git add package.json.',
        explanationAr: 'الملف اتضاف للـ Staging Area.',
      },
      {
        instructionAr: 'الخطوة 4: احفظ التعديل برسالة Conventional Commit: "feat(ui): upgrade shared buttons".',
        acceptedAnswers: [
          'git commit -m "feat(ui): upgrade shared buttons"',
          "git commit -m 'feat(ui): upgrade shared buttons'",
        ],
        hintAr: 'استخدم git commit -m "feat(ui): upgrade shared buttons".',
        explanationAr: 'الرسالة عدت من فحص الـ commit-msg hook بنجاح.',
      },
      {
        instructionAr: 'الخطوة 5: أنشئ Tag الإصدار باسم v2.5.0.',
        acceptedAnswers: ['git tag v2.5.0', 'git tag -a v2.5.0 -m "Release v2.5.0"'],
        hintAr: 'استخدم git tag v2.5.0.',
        explanationAr: 'وثقت نقطة الإصدار v2.5.0.',
      },
      {
        instructionAr: 'الخطوة 6: ارفع الـ Tag v2.5.0 لـ origin.',
        acceptedAnswers: ['git push origin v2.5.0', 'git push --tags'],
        hintAr: 'استخدم git push origin v2.5.0.',
        explanationAr: 'الإصدار والـ Submodule اترفعوا بنجاح!',
      },
    ],
  },
  {
    id: 'arena-84',
    code: '84',
    level: 4,
    title: "Master VIII · Parallel Hotfix & History Cleanup",
    storyAr:
      'أنت شغال على feature/billing وعملت آخر 3 Commits بعناوين عشوائية ("wip"، "fix")، وفجأة جالك عطل مستعجل على main! خطة المحترفين: نضّف آخر 3 Commits بـ Interactive Rebase، افتح main في فولدر جانبي ../urgent-fix بـ worktree، راجع قائمة الـ worktrees، اعكس آخر Commit على main بـ revert، وامسح الفولدر الجانبي بنضافة.',
    repoState: {
      branch: 'feature/billing',
      files: ['billing.js', '3 WIP commits'],
      remote: 'origin',
    },
    visual: { scene: 'team-sync', label: 'WORKTREE', target: 'CLEAN & SAFE ✓' },
    lessonRef: {
      number: 19,
      slug: 'git-rebase-and-interactive-rebase',
      title: 'Git Rebase & Interactive Rebase',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: افتح Interactive Rebase لتنظيف ودمج آخر 3 Commits في فرعك.',
        acceptedAnswers: ['git rebase -i HEAD~3'],
        hintAr: 'استخدم git rebase -i HEAD~3.',
        explanationAr: 'Interactive Rebase بيخليك تدمج الـ WIP commits في Commit واحد نظيف.',
      },
      {
        instructionAr: 'الخطوة 2: افتح فرع main في فولدر جانبي ../urgent-fix بـ worktree.',
        acceptedAnswers: ['git worktree add ../urgent-fix main'],
        hintAr: 'استخدم git worktree add ../urgent-fix main.',
        explanationAr: 'فتحت بيئة تصليح معزولة على main من غير ما تعطل فرعك.',
      },
      {
        instructionAr: 'الخطوة 3: اعرض قائمة كل الـ worktrees المفتوحة.',
        acceptedAnswers: ['git worktree list'],
        hintAr: 'استخدم git worktree list.',
        explanationAr: 'اتأكدت إن الفولدرين مربوطين بنفس الـ repo.',
      },
      {
        instructionAr: 'الخطوة 4: اعكس آخر Commit عطلان على main بأمان باستخدام revert.',
        acceptedAnswers: ['git revert HEAD'],
        hintAr: 'استخدم git revert HEAD.',
        explanationAr: 'صلحت العطل على الإنتاج من غير Force Push.',
      },
      {
        instructionAr: 'الخطوة 5: بعد ما خلصت، احذف الفولدر الجانبي ../urgent-fix بنضافة.',
        acceptedAnswers: ['git worktree remove ../urgent-fix'],
        hintAr: 'استخدم git worktree remove ../urgent-fix.',
        explanationAr: 'التاريخ اتنظف والإنتاج اتصلح والـ worktree اتقفل بأمان!',
      },
    ],
  },
  {
    id: 'arena-85',
    code: '85',
    level: 4,
    title: "Grand Finale · Operation Titan (85/85)",
    storyAr:
      'المهمة الأخيرة في GitArena! التيم بيطلق v4.0.0: عندك تعديلات مش محفوظة على جهازك، محتاج تخبيها بـ stash، تنقل على main وتجيب آخر تحديثات origin، تعمل فرع release/v4.0، تقطف Commit مهم رقم b8e41d0، ترجع تعديلاتك بـ stash pop، تحفظهم برسالة قياسية "chore(release): prepare v4.0.0"، وتختم بإنشاء Tag v4.0.0!',
    repoState: {
      branch: 'main -> release/v4.0',
      files: ['CHANGELOG.md (WIP)'],
      remote: 'origin/main',
    },
    visual: { scene: 'master-boss', label: 'TITAN 85', target: 'GIT MASTER ★' },
    lessonRef: {
      number: 15,
      slug: 'git-tags-and-releases',
      title: 'Git Tags & Releases',
    },
    steps: [
      {
        instructionAr: 'الخطوة 1: خبّي تعديلاتك الحالية غير المحفوظة في الـ Stash.',
        acceptedAnswers: ['git stash', 'git stash push -m "release wip"'],
        hintAr: 'استخدم git stash.',
        explanationAr: 'خبيت التعديلات مؤقتاً عشان تتحرك على نضيف.',
      },
      {
        instructionAr: 'الخطوة 2: انقل على فرع main.',
        acceptedAnswers: ['git switch main', 'git checkout main'],
        hintAr: 'استخدم git switch main.',
        explanationAr: 'بدلت لـ main عشان تبدأ الإصدار من أحدث نسخة.',
      },
      {
        instructionAr: 'الخطوة 3: اسحب أحدث تحديثات origin/main.',
        acceptedAnswers: ['git pull origin main', 'git pull'],
        hintAr: 'استخدم git pull origin main.',
        explanationAr: 'main المحلي بقى محدث 100%.',
      },
      {
        instructionAr: 'الخطوة 4: أنشئ وانتقل لفرع إطلاق جديد باسم release/v4.0.',
        acceptedAnswers: ['git switch -c release/v4.0', 'git checkout -b release/v4.0'],
        hintAr: 'استخدم git switch -c release/v4.0.',
        explanationAr: 'عملت فرع مخصص لتجهيز نسخة v4.0.0.',
      },
      {
        instructionAr: 'الخطوة 5: اقطف الـ Commit المطلوب رقم b8e41d0 وحطه على فرع الإطلاق.',
        acceptedAnswers: ['git cherry-pick b8e41d0'],
        hintAr: 'استخدم git cherry-pick b8e41d0.',
        explanationAr: 'جبت التعديل الحرج من الفرع التاني بنجاح.',
      },
      {
        instructionAr: 'الخطوة 6: رجّع تعديلاتك اللي خبيتها من الـ Stash بـ pop.',
        acceptedAnswers: ['git stash pop'],
        hintAr: 'استخدم git stash pop.',
        explanationAr: 'تعديلات CHANGELOG.md رجعت جاهزة للحفظ.',
      },
      {
        instructionAr: 'الخطوة 7: احفظ تعديلاتك برسالة: "chore(release): prepare v4.0.0".',
        acceptedAnswers: [
          'git commit -am "chore(release): prepare v4.0.0"',
          'git commit -m "chore(release): prepare v4.0.0"',
          "git commit -m 'chore(release): prepare v4.0.0'",
        ],
        hintAr: 'استخدم git commit -m "chore(release): prepare v4.0.0".',
        explanationAr: 'اتسجل آخر Commit للإصدار بصيغة احترافية.',
      },
      {
        instructionAr: 'الخطوة 8 (التتويج!): أنشئ Tag الإصدار الكبير باسم v4.0.0.',
        acceptedAnswers: ['git tag v4.0.0', 'git tag -a v4.0.0 -m "Release v4.0.0"'],
        hintAr: 'استخدم git tag v4.0.0.',
        explanationAr: 'مبروك!! خلّصت الـ 85 تحدي في GitArena بالكامل واستحقت لقب Git Master عن جدارة!',
      },
    ],
  },
];
