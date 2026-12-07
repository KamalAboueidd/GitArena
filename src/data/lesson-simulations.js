export const LESSON_SIMULATIONS = {
  'introduction-to-git-and-github': {
    titleAr: 'محاكاة حية: إزاي Git و GitHub بيشتغلوا مع بعض؟',
    scenarioAr: 'تخيل إنك بدأت مشروع موقع جديد على جهازك، وعايز تحفظ تعديلاتك من غير ما تكرر فولدرات وبعدين ترفعها على GitHub.',
    steps: [
      {
        cmd: 'تعديل ملف index.html',
        explainAr: 'أول مرحلة هي الـ Working Directory: بتكتب كودك عادي في ملفات المشروع على جهازك. Git شايف إن الملف اتعدل بس لسه ما اتحفظش في التاريخ.',
        stages: [
          { name: 'Working Dir', status: 'active', detail: 'index.html (modified)' },
          { name: 'Staging Area', status: 'idle', detail: 'فاضية' },
          { name: 'Local Repo (.git)', status: 'idle', detail: 'لسه مفيش حفظ' },
          { name: 'GitHub (Remote)', status: 'idle', detail: 'لسه مفيش نت مطلوب' },
        ],
      },
      {
        cmd: 'git add index.html',
        explainAr: 'هنا بتحط الملف في منطقة التجهيز (Staging Area)، يعني بتقول لـ Git: "الملف ده جاهز يدخل نقطة الحفظ الجاية".',
        stages: [
          { name: 'Working Dir', status: 'done', detail: 'index.html متجهز' },
          { name: 'Staging Area', status: 'active', detail: 'index.html مستني الحفظ' },
          { name: 'Local Repo (.git)', status: 'idle', detail: 'لسه مستني commit' },
          { name: 'GitHub (Remote)', status: 'idle', detail: 'Offline عادي' },
        ],
      },
      {
        cmd: 'git commit -m "Add home page"',
        explainAr: 'أمر commit بياخد لقطة دائمة (Save Point) لكل اللي في الـ Staging Area ويحفظها جوا جهازك بالوقت واسمك.',
        stages: [
          { name: 'Working Dir', status: 'done', detail: 'نضيف ومستقر' },
          { name: 'Staging Area', status: 'done', detail: 'اتفرغت بعد الحفظ' },
          { name: 'Local Repo (.git)', status: 'active', detail: 'Commit #a1b2c3 محفوظ!' },
          { name: 'GitHub (Remote)', status: 'idle', detail: 'لسه على جهازك بس' },
        ],
      },
      {
        cmd: 'git push origin main',
        explainAr: 'لما تفتح نت وتحب ترفع شغلك للسحابة أو تشاركه مع التيم، بتعمل push عشان الـ Commits تتنسخ على GitHub.',
        stages: [
          { name: 'Working Dir', status: 'done', detail: 'متطابق' },
          { name: 'Staging Area', status: 'done', detail: 'نضيف' },
          { name: 'Local Repo (.git)', status: 'done', detail: 'Commit #a1b2c3' },
          { name: 'GitHub (Remote)', status: 'active', detail: 'اترفع على السحابة!' },
        ],
      },
    ],
  },

  'git-installation-and-setup': {
    titleAr: 'محاكاة حية: إزاي Git بيبصم اسمك وإيميلك على كل Commit؟',
    scenarioAr: 'بعد ما تثبت Git، بتعرّفه بنفسك مرة واحدة عشان أي مشروع تشتغل عليه يعرف مين اللي كتب الكود.',
    steps: [
      {
        cmd: 'git --version',
        explainAr: 'أول خطوة تتأكد إن Git متثبت ومقري في الـ Terminal بتاعك.',
        stages: [
          { name: 'Git CLI', status: 'active', detail: 'git version 2.47.x' },
          { name: 'user.name', status: 'idle', detail: 'غير مسجل' },
          { name: 'user.email', status: 'idle', detail: 'غير مسجل' },
          { name: 'Default Branch', status: 'idle', detail: 'master (قديم)' },
        ],
      },
      {
        cmd: 'git config --global user.name "Kamal"',
        explainAr: 'كده Git سجل اسمك على مستوى الجهاز كله، وأي Commit هتعمله هيتكتب عليه Author: Kamal.',
        stages: [
          { name: 'Git CLI', status: 'done', detail: 'جاهز' },
          { name: 'user.name', status: 'active', detail: '"Kamal" اتسجل!' },
          { name: 'user.email', status: 'idle', detail: 'لسه فاضي' },
          { name: 'Default Branch', status: 'idle', detail: 'master' },
        ],
      },
      {
        cmd: 'git config --global user.email "kamal@example.com"',
        explainAr: 'بتربط نفس إيميل GitHub عشان لما ترفع شغلك، المربعات الخضراء في بروفايلك على GitHub تنوّر وتتحسبلك.',
        stages: [
          { name: 'Git CLI', status: 'done', detail: 'جاهز' },
          { name: 'user.name', status: 'done', detail: '"Kamal"' },
          { name: 'user.email', status: 'active', detail: 'اتربط بإيميل GitHub!' },
          { name: 'Default Branch', status: 'idle', detail: 'master' },
        ],
      },
      {
        cmd: 'git config --global init.defaultBranch main',
        explainAr: 'بتخلي اسم المسار الأساسي لأي مشروع جديد هو main عشان يطابق GitHub وما يحصلش اختلاف أسماء.',
        stages: [
          { name: 'Git CLI', status: 'done', detail: 'جاهز' },
          { name: 'user.name', status: 'done', detail: '"Kamal"' },
          { name: 'user.email', status: 'done', detail: 'kamal@example.com' },
          { name: 'Default Branch', status: 'active', detail: 'main (مظبوط!)' },
        ],
      },
    ],
  },

  'creating-and-initializing-repositories': {
    titleAr: 'محاكاة حية: إزاي ترفع فولدر مشروع عادي على GitHub من الصفر؟',
    scenarioAr: 'تخيل عندك فولدر اسمه my-mobile-app/ فيه ملفات مشروعك (App.js و styles.css). يلا نشوف كل أمر بيعمل إيه بالترتيب!',
    steps: [
      {
        cmd: 'git init',
        explainAr: 'أول خطوة جوا فولدر مشروعك: git init بينشئ فولدر مخفي اسمه .git/ — ده "مخ المشروع" اللي بيحوّل الفولدر العادي لـ Git Repository يراقب الملفات.',
        stages: [
          { name: '1. Project Folder', status: 'active', detail: '.git/ اتعمل جوا الفولدر!' },
          { name: '2. Staging Area', status: 'idle', detail: 'مستنية git add' },
          { name: '3. Local Repo', status: 'idle', detail: 'لسه مفيش حفظ' },
          { name: '4. GitHub Repo', status: 'idle', detail: 'لسه ما اترفعش' },
        ],
      },
      {
        cmd: 'git add .',
        explainAr: 'النقطة (.) معناها "كل الملفات اللي في الفولدر". بتلم كل ملفاتك (App.js و styles.css) وتحطها في الـ Staging Area عشان تضمن إنها تدخل الحفظ الجاي.',
        stages: [
          { name: '1. Project Folder', status: 'done', detail: 'App.js, styles.css' },
          { name: '2. Staging Area', status: 'active', detail: 'كل الملفات اتجهزت!' },
          { name: '3. Local Repo', status: 'idle', detail: 'مستني commit' },
          { name: '4. GitHub Repo', status: 'idle', detail: 'لسه ما اترفعش' },
        ],
      },
      {
        cmd: 'git commit -m "Initial commit"',
        explainAr: 'كده بتقفل أول نقطة حفظ رسمية لشغلك بالرسالة دي، وتاريخ المشروع اتسجل محلياً في جهازك.',
        stages: [
          { name: '1. Project Folder', status: 'done', detail: 'متتبع بالكامل' },
          { name: '2. Staging Area', status: 'done', detail: 'اتنقلت للحفظ' },
          { name: '3. Local Repo', status: 'active', detail: 'Commit #1 محفوظ!' },
          { name: '4. GitHub Repo', status: 'idle', detail: 'لسه على جهازك بس' },
        ],
      },
      {
        cmd: 'Create Repo على GitHub',
        explainAr: 'بتفتح GitHub وتدوس New Repository وتعمل مخزن فاضي (من غير README) وتنسخ الرابط بتاعه.',
        stages: [
          { name: '1. Project Folder', status: 'done', detail: 'متتبع' },
          { name: '2. Staging Area', status: 'done', detail: 'نضيف' },
          { name: '3. Local Repo', status: 'done', detail: 'Commit #1 جاهز' },
          { name: '4. GitHub Repo', status: 'active', detail: 'اتعمل Repo فاضي أونلاين!' },
        ],
      },
      {
        cmd: 'git remote add origin https://github.com/user/my-app.git',
        explainAr: 'كلمة remote معناها "مخزن بعيد على النت"، و origin هو الاسم المختصر للرابط. الأمر ده بيربط جهازك بالريبو اللي على GitHub.',
        stages: [
          { name: '1. Project Folder', status: 'done', detail: 'جاهز' },
          { name: '2. Staging Area', status: 'done', detail: 'نضيف' },
          { name: '3. Local Repo', status: 'done', detail: 'Commit #1' },
          { name: '4. GitHub Repo', status: 'active', detail: 'اتربط بـ origin!' },
        ],
      },
      {
        cmd: 'git push -u origin main',
        explainAr: 'أخيراً بتدفع (push) أول Commit على فرع main في origin. و -u (--set-upstream) بتحفظ الربط عشان بعد كده تكتب git push بس!',
        stages: [
          { name: '1. Project Folder', status: 'done', detail: 'App.js, styles.css' },
          { name: '2. Staging Area', status: 'done', detail: 'نضيف' },
          { name: '3. Local Repo', status: 'done', detail: 'Commit #1' },
          { name: '4. GitHub Repo', status: 'done', detail: 'المشروع بقى لايف!' },
        ],
      },
    ],
  },

  'basic-git-commands': {
    titleAr: 'محاكاة حية: دورة الشغل اليومية (status → diff → add → commit)',
    scenarioAr: 'عدّلت ملف app.js وضفت سطر جديد في README.md. شوف إزاي الأوامر اليومية بتتعامل معاهم.',
    steps: [
      {
        cmd: 'git status',
        explainAr: 'دايماً ابدأ بـ status: بيقولك إيه الملفات اللي اتعدلت (بالأحمر) وإيه اللي جاهز في الـ Staging Area (بالأخضر).',
        stages: [
          { name: 'app.js', status: 'warn', detail: 'Modified (أحمر)' },
          { name: 'README.md', status: 'warn', detail: 'Modified (أحمر)' },
          { name: 'Staging Area', status: 'idle', detail: 'فاضية' },
          { name: 'History (log)', status: 'idle', detail: 'Commit #1' },
        ],
      },
      {
        cmd: 'git diff',
        explainAr: 'قبل ما تضيف الملفات، diff بيوريك السطور اللي زادت (+) والسطور اللي اتمسحت (-) بالظبط عشان تراجع نفسك.',
        stages: [
          { name: 'app.js', status: 'active', detail: '+3 lines / -1 line' },
          { name: 'README.md', status: 'active', detail: '+2 lines' },
          { name: 'Staging Area', status: 'idle', detail: 'لسه' },
          { name: 'History (log)', status: 'idle', detail: 'Commit #1' },
        ],
      },
      {
        cmd: 'git add app.js',
        explainAr: 'تقدر تضيف ملف واحد محدد بس لو عايز ترفع تعديله لوحده (أو تستخدم git add . لو عايز كلهم).',
        stages: [
          { name: 'app.js', status: 'done', detail: 'Staged (أخضر!)' },
          { name: 'README.md', status: 'warn', detail: 'لسه Modified' },
          { name: 'Staging Area', status: 'active', detail: 'app.js جواها' },
          { name: 'History (log)', status: 'idle', detail: 'Commit #1' },
        ],
      },
      {
        cmd: 'git commit -m "Fix login validation"',
        explainAr: 'بيحفظ التغييرات المتجهزة في التاريخ مع رسالة واضحة تفهمك عملت إيه لما ترجع لها بعد شهر.',
        stages: [
          { name: 'app.js', status: 'done', detail: 'محفوظ في #2' },
          { name: 'README.md', status: 'warn', detail: 'لسه بره الحفظ' },
          { name: 'Staging Area', status: 'done', detail: 'اتفرغت' },
          { name: 'History (log)', status: 'active', detail: 'Commit #2: Fix login validation' },
        ],
      },
    ],
  },

  'working-with-github-repositories': {
    titleAr: 'محاكاة حية: الفرق بين clone و fetch و pull و push',
    scenarioAr: 'زميلك رفع تعديل جديد على GitHub، وأنت عندك تعديل تاني على جهازك.',
    steps: [
      {
        cmd: 'git clone https://github.com/team/app.git',
        explainAr: 'أول مرة بس بتنزل المشروع كامل من GitHub لجهازك بأمر clone، وبيعملك فولدر جاهز مربوط أوتوماتيك بـ origin.',
        stages: [
          { name: 'GitHub (origin)', status: 'done', detail: 'Commit #1, #2' },
          { name: 'Local Repo', status: 'active', detail: 'اتنسخ لجهازك!' },
          { name: 'Working Files', status: 'done', detail: 'جاهز للشغل' },
        ],
      },
      {
        cmd: 'git fetch',
        explainAr: 'زميلك رفع Commit #3 على GitHub. أمر fetch بيجيب لك أخبار التحديثات الجديدة من غير ما يلمس أو يغير ملفاتك.',
        stages: [
          { name: 'GitHub (origin)', status: 'done', detail: 'Commit #1, #2, #3' },
          { name: 'Local Repo', status: 'active', detail: 'عرف إن فيه #3 جديد' },
          { name: 'Working Files', status: 'idle', detail: 'لسه على #2 (ماتلمستش)' },
        ],
      },
      {
        cmd: 'git pull origin main',
        explainAr: 'أمر pull بيسحب Commit #3 الجديد ويدمجه جوا ملفاتك الحالية عشان تبقى شغال على أحدث نسخة.',
        stages: [
          { name: 'GitHub (origin)', status: 'done', detail: 'Commit #1, #2, #3' },
          { name: 'Local Repo', status: 'done', detail: 'Commit #1, #2, #3' },
          { name: 'Working Files', status: 'active', detail: 'اتحدثت لـ #3!' },
        ],
      },
      {
        cmd: 'git push origin main',
        explainAr: 'بعد ما تخلص شغلك وتعمل Commit #4، بتعمل push عشان ترفع تعديلك على GitHub لباقي الفريق.',
        stages: [
          { name: 'GitHub (origin)', status: 'active', detail: 'وصل Commit #4!' },
          { name: 'Local Repo', status: 'done', detail: 'Commit #1..#4' },
          { name: 'Working Files', status: 'done', detail: 'متزامن 100%' },
        ],
      },
    ],
  },

  'git-branches': {
    titleAr: 'محاكاة حية: ليه بنعمل Branch جديد بدل ما نعدل على main؟',
    scenarioAr: 'الموقع شغال على main. عايز تبني صفحة Profile جديدة من غير ما تبوّظ النسخة الشغالة.',
    steps: [
      {
        cmd: 'git branch',
        explainAr: 'حالياً أنت واقف على فرع main الوحيد والمستقر.',
        stages: [
          { name: 'main (الإنتاج)', status: 'done', detail: 'Commit #1 (نسخة شغالة)' },
          { name: 'feature/profile', status: 'idle', detail: 'لسه ماتعملش' },
        ],
      },
      {
        cmd: 'git switch -c feature/profile',
        explainAr: 'بتفتح فرع جديد وتتنقل عليه فوراً! أي تعديل تعمله هنا معزول تماماً عن main.',
        stages: [
          { name: 'main (الإنتاج)', status: 'done', detail: 'سليم ومحمي 100%' },
          { name: 'feature/profile', status: 'active', detail: 'HEAD واقف هنا دلوقتي' },
        ],
      },
      {
        cmd: 'git commit -m "Build profile UI"',
        explainAr: 'عملت Commit على feature/profile. لو حصل أي bug هنا، المستخدمين على main مش هيحسوا بأي حاجة.',
        stages: [
          { name: 'main (الإنتاج)', status: 'done', detail: 'Commit #1 (لسه مستقر)' },
          { name: 'feature/profile', status: 'active', detail: 'Commit #1 + Build profile UI' },
        ],
      },
      {
        cmd: 'git switch main && git merge feature/profile',
        explainAr: 'لما تتأكد إن الميزة شغالة تمام، بترجع لـ main وتدمج الشغل فيه، وكده main أخد الميزة جاهزة ونضيفة.',
        stages: [
          { name: 'main (الإنتاج)', status: 'active', detail: 'اتحدث بالميزة الجديدة!' },
          { name: 'feature/profile', status: 'done', detail: 'اندمج — تقدر تمسحه' },
        ],
      },
    ],
  },

  'git-rebase-and-interactive-rebase': {
    titleAr: 'محاكاة حية: إزاي Rebase بينقل شغلك فوق أحدث main؟',
    scenarioAr: 'تخيل إنك عملت 2 commits على feature/auth وفي نفس الوقت زميلك رفع commit جديد على main.',
    steps: [
      {
        cmd: 'git switch feature/auth && git fetch origin',
        explainAr: 'تتأكد إنك واقف على فرعك الشخصي وبتسحب آخر أخبار origin/main من غير ما تلمس شغلك.',
        stages: [
          { name: 'main', status: 'active', detail: 'C1 -> C2 -> C3 (جديد)' },
          { name: 'feature/auth', status: 'idle', detail: 'متفرع من C2 (قديم)' },
          { name: 'History Shape', status: 'idle', detail: 'متفرع' },
        ],
      },
      {
        cmd: 'git rebase origin/main',
        explainAr: 'Git بيشيل commits فرعك مؤقتاً، يمشي لحد C3، ويركب commits فرعك فوق C3 بخط مستقيم.',
        stages: [
          { name: 'main', status: 'done', detail: 'C1 -> C2 -> C3' },
          { name: 'feature/auth', status: 'active', detail: 'اتنقل فوق C3!' },
          { name: 'History Shape', status: 'active', detail: 'خط مستقيم نظيف' },
        ],
      },
      {
        cmd: 'git rebase -i HEAD~2',
        explainAr: 'تفتح الـ Interactive Rebase وتغير تاني commit لـ squash عشان تدمج التعديلات في Commit واحد شيك.',
        stages: [
          { name: 'main', status: 'done', detail: 'C3' },
          { name: 'feature/auth', status: 'active', detail: '1 Clean Commit!' },
          { name: 'History Shape', status: 'done', detail: 'جاهز للـ PR' },
        ],
      },
      {
        cmd: 'git push --force-with-lease',
        explainAr: 'ترفع الفرع المنظم بأمان بـ --force-with-lease عشان ما تضربش شغل أي زميل بالصدفة.',
        stages: [
          { name: 'main', status: 'done', detail: 'ثابت' },
          { name: 'feature/auth', status: 'done', detail: 'اترفع بنجاح' },
          { name: 'GitHub PR', status: 'active', detail: 'نضيف 100% للمراجعة' },
        ],
      },
    ],
  },

  'git-cherry-pick-and-reflog': {
    titleAr: 'محاكاة حية: قطف Commit واحد وإنقاذ الشغل من Reflog',
    scenarioAr: 'محتاج تصلح خطأ على main بتعديل واحد من feature، وبعدها ترجع شغل اتمسح بـ reset --hard.',
    steps: [
      {
        cmd: 'git log --oneline feature/pay',
        explainAr: 'تفتش على رقم الـ Commit اللي فيه تصليح الدفع (مثلاً a3f91c2).',
        stages: [
          { name: 'feature/pay', status: 'active', detail: 'a3f91c2: fix tax' },
          { name: 'main', status: 'idle', detail: 'مستني التصليح' },
          { name: 'Reflog', status: 'idle', detail: 'بيسجل كل حركة' },
        ],
      },
      {
        cmd: 'git switch main && git cherry-pick a3f91c2',
        explainAr: 'Git يقطف تعديل a3f91c2 لوحده وينسخه على main من غير ما يجيب بقية فرع feature/pay.',
        stages: [
          { name: 'feature/pay', status: 'done', detail: 'زي ما هو' },
          { name: 'main', status: 'active', detail: 'أخد a3f91c2 لوحده!' },
          { name: 'Reflog', status: 'done', detail: 'اتسجل HEAD@{1}' },
        ],
      },
      {
        cmd: 'git reflog',
        explainAr: 'لو مسحت شغل بالغلط بـ reset --hard، git reflog يعرضلك الكاميرا الخلفية بكل الحركات القديمة.',
        stages: [
          { name: 'feature/pay', status: 'done', detail: 'آمن' },
          { name: 'main', status: 'done', detail: 'شغال' },
          { name: 'Reflog', status: 'active', detail: 'لقينا 9d4e21a قبل الغلطة!' },
        ],
      },
      {
        cmd: 'git switch -c rescue 9d4e21a',
        explainAr: 'ترجع الـ Commit المفقود في فرع إنقاذ جديد في ثانية واحدة من غير أي خسارة.',
        stages: [
          { name: 'rescue', status: 'active', detail: 'الشغل رجع بالكامل!' },
          { name: 'main', status: 'done', detail: 'مستقر' },
          { name: 'Reflog', status: 'done', detail: 'تم الإنقاذ ✓' },
        ],
      },
    ],
  },

  'github-actions-and-cicd': {
    titleAr: 'محاكاة حية: إزاي GitHub Actions بيختبر كودك لوحده؟',
    scenarioAr: 'ضفت ملف .github/workflows/ci.yml وعملت push؛ شوف الروبوت بيعمل إيه على سيرفر GitHub.',
    steps: [
      {
        cmd: 'git push origin feature/login',
        explainAr: 'أول ما ترفع كودك، GitHub بيسمع حدث push/pull_request ويصحّي Runner جديد.',
        stages: [
          { name: 'Trigger (on)', status: 'active', detail: 'تم استقبال push' },
          { name: 'Checkout', status: 'idle', detail: 'السيرفر لسه فاضي' },
          { name: 'Install & Test', status: 'idle', detail: 'مستني' },
          { name: 'PR Status', status: 'idle', detail: 'Pending' },
        ],
      },
      {
        cmd: 'uses: actions/checkout@v4',
        explainAr: 'أول خطوة دايماً إن السيرفر الافتراضي (ubuntu-latest) يسحب ملفات الـ repo.',
        stages: [
          { name: 'Trigger (on)', status: 'done', detail: 'شغال' },
          { name: 'Checkout', status: 'active', detail: 'تم سحب الكود' },
          { name: 'Install & Test', status: 'idle', detail: 'جاهز يبدأ' },
          { name: 'PR Status', status: 'idle', detail: 'Running...' },
        ],
      },
      {
        cmd: 'run: npm ci && npm test',
        explainAr: 'الـ Runner يثبت المكتبات ويشغل كل الاختبارات أوتوماتيكياً.',
        stages: [
          { name: 'Trigger (on)', status: 'done', detail: 'تمام' },
          { name: 'Checkout', status: 'done', detail: 'تمام' },
          { name: 'Install & Test', status: 'active', detail: 'كل التستات نجحت!' },
          { name: 'PR Status', status: 'idle', detail: 'جاري التحديث' },
        ],
      },
      {
        cmd: 'All checks have passed ✓',
        explainAr: 'يظهر علامة صح خضراء على الـ Pull Request وتقدر تعمل Merge وأنت مطمئن.',
        stages: [
          { name: 'Trigger (on)', status: 'done', detail: 'مكتمل' },
          { name: 'Checkout', status: 'done', detail: 'مكتمل' },
          { name: 'Install & Test', status: 'done', detail: 'Passed ✓' },
          { name: 'PR Status', status: 'active', detail: 'Ready to Merge!' },
        ],
      },
    ],
  },

  'git-debugging-bisect-and-blame': {
    titleAr: 'محاكاة حية: صيد Bug وسط 100 Commit في ثواني بـ Bisect',
    scenarioAr: 'ظهرت مشكلة في الموقع ومش عارف دخلت في أي Commit ما بين v1.0 السليم و HEAD البايظ.',
    steps: [
      {
        cmd: 'git bisect start',
        explainAr: 'تشغل وضع التحقيق والبحث الثنائي في Git.',
        stages: [
          { name: 'Range', status: 'active', detail: '100 Commits' },
          { name: 'HEAD Check', status: 'idle', detail: 'مستني' },
          { name: 'Culprit', status: 'idle', detail: 'مجهول' },
        ],
      },
      {
        cmd: 'git bisect bad HEAD && git bisect good v1.0',
        explainAr: 'تحدد آخر نقطة شغالة ونقطة الخراب؛ Git ينط تلقائياً لنص المسافة (Commit #50).',
        stages: [
          { name: 'Range', status: 'done', detail: 'اتقسم للنص (#50)' },
          { name: 'HEAD Check', status: 'active', detail: 'اختبر Commit #50' },
          { name: 'Culprit', status: 'idle', detail: 'جاري التضييق' },
        ],
      },
      {
        cmd: 'git bisect bad (أو good)',
        explainAr: 'في كل خطوة بترمّي نص التاريخ السليم لحد ما توصل في ~7 خطوات للـ Commit السبب بالظبط!',
        stages: [
          { name: 'Range', status: 'done', detail: 'اتبقى Commit واحد!' },
          { name: 'HEAD Check', status: 'done', detail: 'لقينا السبب!' },
          { name: 'Culprit', status: 'active', detail: 'Commit #37 is the bad commit' },
        ],
      },
      {
        cmd: 'git bisect reset',
        explainAr: 'ترجع لفرعك الطبيعي وتصلح السطر اللي سبّب المشكلة.',
        stages: [
          { name: 'Range', status: 'done', detail: 'منتهي' },
          { name: 'HEAD Check', status: 'done', detail: 'رجع لـ main' },
          { name: 'Culprit', status: 'done', detail: 'اتحل المشكلة ✓' },
        ],
      },
    ],
  },

  'git-hooks-and-conventional-commits': {
    titleAr: 'محاكاة حية: حارس الـ Pre-Commit والرسايل القياسية',
    scenarioAr: 'حاولت تعمل commit برسالة عشوائية أو كود فيه خطأ تست؛ شوف الحارس بيعمل إيه.',
    steps: [
      {
        cmd: 'git commit -m "fix stuff"',
        explainAr: 'كتبت أمر الـ commit؛ قبل ما يتحفظ، Git بيشغّل pre-commit و commit-msg hooks تلقائياً.',
        stages: [
          { name: 'pre-commit Hook', status: 'active', detail: 'بيشغل npm test' },
          { name: 'commit-msg Hook', status: 'idle', detail: 'مستني' },
          { name: 'Local Repo', status: 'idle', detail: 'معلق' },
        ],
      },
      {
        cmd: 'Tests failed -> exit 1',
        explainAr: 'الـ Hook اكتشف خطأ أو رسالة غير مطابقة فوقّف الـ commit فوراً ومنع الكود البايظ يدخل التاريخ.',
        stages: [
          { name: 'pre-commit Hook', status: 'active', detail: 'رفض الحفظ (exit 1)' },
          { name: 'commit-msg Hook', status: 'idle', detail: 'لازم feat: أو fix:' },
          { name: 'Local Repo', status: 'idle', detail: 'محمي ونضيف' },
        ],
      },
      {
        cmd: 'تصلح الكود + git commit -m "fix(auth): validate OTP"',
        explainAr: 'تصلح المشكلة وتكتب رسالة Conventional Commit واضحة.',
        stages: [
          { name: 'pre-commit Hook', status: 'done', detail: 'Tests Passed ✓' },
          { name: 'commit-msg Hook', status: 'active', detail: 'صيغة fix(auth) سليمة ✓' },
          { name: 'Local Repo', status: 'idle', detail: 'جاري الحفظ' },
        ],
      },
      {
        cmd: 'Commit Saved!',
        explainAr: 'تم الحفظ بنجاح بتاريخ نظيف ومنظم 100%.',
        stages: [
          { name: 'pre-commit Hook', status: 'done', detail: 'Passed ✓' },
          { name: 'commit-msg Hook', status: 'done', detail: 'Valid ✓' },
          { name: 'Local Repo', status: 'active', detail: 'Commit مسجل بنجاح' },
        ],
      },
    ],
  },

  'git-worktrees-and-submodules': {
    titleAr: 'محاكاة حية: فتح فرعين في نفس الوقت بـ git worktree',
    scenarioAr: 'أنت شغال في فولدر المشروع على feature/ui وجالك عطل فوري لازم تصلحه على main.',
    steps: [
      {
        cmd: 'شغال في /project على feature/ui',
        explainAr: 'ملفاتك مفتوحة ولسه ما عملتش commit، ومش عايز تبوظ تركيزك بالـ stash.',
        stages: [
          { name: '/project (feature/ui)', status: 'active', detail: 'شغال فيه دلوقتي' },
          { name: '../hotfix (main)', status: 'idle', detail: 'لسه مش موجود' },
          { name: 'Shared .git', status: 'done', detail: 'قاعدة البيانات' },
        ],
      },
      {
        cmd: 'git worktree add ../hotfix main',
        explainAr: 'Git بينشئ فولدر جديد جنبه مربوط بنفس الـ .git، بس فاتح فرع main!',
        stages: [
          { name: '/project (feature/ui)', status: 'done', detail: 'مفتوح وسليم زي ما هو' },
          { name: '../hotfix (main)', status: 'active', detail: 'اتفتح على main!' },
          { name: 'Shared .git', status: 'done', detail: 'مربوطين ببعض' },
        ],
      },
      {
        cmd: 'cd ../hotfix && git commit -am "fix bug" && git push',
        explainAr: 'بتصلح العطل وترفعه من الفولدر التاني من غير ما تقرب لشغلك الأصلي.',
        stages: [
          { name: '/project (feature/ui)', status: 'done', detail: 'لسه مفتوح في نافذتك' },
          { name: '../hotfix (main)', status: 'active', detail: 'اتصلح واترفع!' },
          { name: 'Shared .git', status: 'done', detail: 'محدث' },
        ],
      },
      {
        cmd: 'git worktree remove ../hotfix',
        explainAr: 'بعد ما تخلص بتشيل الفولدر المؤقت بنضافة وترجع تكمل شغلك فوراً.',
        stages: [
          { name: '/project (feature/ui)', status: 'active', detail: 'كمل شغلك عادي' },
          { name: '../hotfix (main)', status: 'done', detail: 'اتشال بنضافة ✓' },
          { name: 'Shared .git', status: 'done', detail: 'نضيف' },
        ],
      },
    ],
  },
};

const DEFAULT_FALLBACK_STEPS = (slug, topicTitle) => ({
  titleAr: `محاكاة خطوات: ${topicTitle}`,
  scenarioAr: 'تابع تسلسل الخطوات العملي ده عشان تفهم إزاي الأوامر بتأثر على المشروع.',
  steps: [
    {
      cmd: 'git status',
      explainAr: 'تبدأ دايماً بفحص حالة المشروع الحالية قبل تنفيذ أي تغيير.',
      stages: [
        { name: 'Working Dir', status: 'active', detail: 'فحص التغييرات' },
        { name: 'Local Repo', status: 'idle', detail: 'مستعد' },
        { name: 'Remote (GitHub)', status: 'idle', detail: 'متصل' },
      ],
    },
    {
      cmd: 'تنفيذ أوامر الدرس',
      explainAr: 'تطبيق أوامر الدرس بالترتيب في بيئة معزولة آمنة.',
      stages: [
        { name: 'Working Dir', status: 'done', detail: 'اتطبق بنجاح' },
        { name: 'Local Repo', status: 'active', detail: 'اتسجل التغيير' },
        { name: 'Remote (GitHub)', status: 'idle', detail: 'جاهز للمزامنة' },
      ],
    },
    {
      cmd: 'مراجعة النتيجة',
      explainAr: 'التأكد بـ git status أو git log إن التاريخ والملفات في الحالة المظبوطة.',
      stages: [
        { name: 'Working Dir', status: 'done', detail: 'نضيف' },
        { name: 'Local Repo', status: 'done', detail: 'محدّث' },
        { name: 'Remote (GitHub)', status: 'active', detail: 'متطابق' },
      ],
    },
  ],
});

export function getSimulationForTopic(slug, title) {
  if (slug === 'git-merge-and-conflict-basics') return null;
  return LESSON_SIMULATIONS[slug] || DEFAULT_FALLBACK_STEPS(slug, title);
}
