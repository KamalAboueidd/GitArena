export const ARENA_PART_1 = [
  {
    id: 'arena-01',
    code: '01',
    level: 1,
    title: "Kamal's Fresh Portfolio",
    storyAr:
      'كمال لسه عامل فولدر لمشروع Portfolio جديد على جهازه (my-portfolio) ولسه ما فيهوش Git خالص. عايز يبدأ يتتبع الملفات ويعمل أول حفظ.',
    repoState: { branch: 'none', files: ['index.html', 'style.css'], remote: 'none' },
    visual: { scene: 'init', label: 'my-portfolio', target: '.git/' },
    lessonRef: { number: 3, slug: 'creating-and-initializing-repositories', title: 'Creating & Initializing Repositories' },
    steps: [
      {
        instructionAr: 'الخطوة 1: حوّل الفولدر الحالي لـ Git Repository.',
        acceptedAnswers: ['git init'],
        hintAr: 'استخدم أمر التهيئة الأساسي git init.',
        explanationAr: 'git init بينشئ فولدر .git المخفي ويبدأ مراقبة المشروع.',
      },
      {
        instructionAr: 'الخطوة 2: جهّز كل الملفات للـ Commit الأول.',
        acceptedAnswers: ['git add .', 'git add -A', 'git add --all'],
        hintAr: 'استخدم git add .',
        explanationAr: 'git add . بيحط كل الملفات في الـ Staging Area.',
      },
      {
        instructionAr: 'الخطوة 3: احفظ أول Commit برسالة "Initial commit".',
        acceptedAnswers: ['git commit -m "Initial commit"'],
        hintAr: 'git commit -m "Initial commit"',
        explanationAr: 'أول نقطة حفظ في تاريخ مشروع كمال اتسجلت بنجاح!',
      },
    ],
  },
  {
    id: 'arena-02',
    code: '02',
    level: 1,
    title: "Mohamed's Anonymous Commits",
    storyAr:
      'محمد ثبت Git على لابتوب جديد وبدأ يعمل Commits، بس Git بيقوله إنه مش عارف اسمه ولا إيميله. ساعده يضبط هويته بشكل Global.',
    repoState: { branch: 'main', files: ['config: unset'], remote: 'none' },
    visual: { scene: 'config', label: 'user.name & email', target: 'Global Config' },
    lessonRef: { number: 2, slug: 'git-installation-and-setup', title: 'Git Installation & Setup' },
    steps: [
      {
        instructionAr: 'الخطوة 1: سجّل الاسم بشكل Global (مثلاً "Mohamed").',
        acceptedAnswers: ['git config --global user.name "Mohamed"'],
        hintAr: 'git config --global user.name "Mohamed"',
        explanationAr: 'الاسم اتسجل على مستوى الجهاز كله.',
      },
      {
        instructionAr: 'الخطوة 2: سجّل الإيميل بشكل Global ("mohamed@dev.com").',
        acceptedAnswers: ['git config --global user.email "mohamed@dev.com"'],
        hintAr: 'git config --global user.email "mohamed@dev.com"',
        explanationAr: 'الإيميل اتسجل وهيربط كل Commits محمد بحساب GitHub.',
      },
    ],
  },
  {
    id: 'arena-03',
    code: '03',
    level: 1,
    title: "Sara's Inspection Before Saving",
    storyAr:
      'سارة عدّلت ملف App.jsx في مشروع React وعايز تتأكد من حالة الملفات وتشوف السطور اللي اتعدلت قبل ما تعمل Commit.',
    repoState: { branch: 'main', files: ['M src/App.jsx'], remote: 'origin' },
    visual: { scene: 'staging', label: 'src/App.jsx', target: 'Diff & Status' },
    lessonRef: { number: 4, slug: 'basic-git-commands', title: 'Basic Git Commands' },
    steps: [
      {
        instructionAr: 'الخطوة 1: افحص حالة الملفات في المشروع.',
        acceptedAnswers: ['git status'],
        hintAr: 'أشهر أمر لفحص الحالة: git status.',
        explanationAr: 'git status وضحلسارة إن src/App.jsx متعدل ولسه ما اتضافش للـ Staging.',
      },
      {
        instructionAr: 'الخطوة 2: اعرض السطور اللي اتغيرت في الملفات غير المتجهزة.',
        acceptedAnswers: ['git diff'],
        hintAr: 'استخدم git diff.',
        explanationAr: 'git diff بيوريك السطور الخضراء والحمراء قبل ما تجهز الملف.',
      },
    ],
  },
  {
    id: 'arena-04',
    code: '04',
    level: 1,
    title: "Omar's Staged File Check",
    storyAr:
      'عمر عمل git add لملف Navbar.jsx، بس نسي هو عدّل إيه جواه بالظبط وعايز يراجع التعديلات اللي جوا الـ Staging Area قبل الـ Commit.',
    repoState: { branch: 'main', files: ['A src/Navbar.jsx'], remote: 'origin' },
    visual: { scene: 'staging', label: 'Staging Area', target: 'git diff --staged' },
    lessonRef: { number: 4, slug: 'basic-git-commands', title: 'Basic Git Commands' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اعرض الفروقات الموجودة جوا الـ Staging Area.',
        acceptedAnswers: ['git diff --staged', 'git diff --cached'],
        hintAr: 'استخدم git diff --staged.',
        explanationAr: 'git diff --staged بيعرض التعديلات الجاهزة للـ Commit.',
      },
      {
        instructionAr: 'الخطوة 2: احفظ الـ Commit برسالة "Update navbar".',
        acceptedAnswers: ['git commit -m "Update navbar"'],
        hintAr: 'git commit -m "Update navbar"',
        explanationAr: 'عمر راجع شغله وحفظه برسالة واضحة.',
      },
    ],
  },
  {
    id: 'arena-05',
    code: '05',
    level: 1,
    title: "Nour's Accidental Staging",
    storyAr:
      'نور شغالة على موقع Astro وعملت git add . بالغلط فدخلت ملف notes.txt الشخصي في الـ Staging Area. عايزة تطلعه من غير ما تمسحه من جهازها.',
    repoState: { branch: 'main', files: ['A notes.txt', 'A index.astro'], remote: 'origin' },
    visual: { scene: 'undo', label: 'notes.txt', target: 'Unstaged ✓' },
    lessonRef: { number: 13, slug: 'undoing-changes-and-fixing-mistakes', title: 'Undoing Changes & Fixing Mistakes' },
    steps: [
      {
        instructionAr: 'الخطوة 1: فك الـ Staging Area عن ملف notes.txt من غير ما تضيع محتواه.',
        acceptedAnswers: ['git restore --staged notes.txt', 'git reset HEAD notes.txt'],
        pathKeywords: ['notes.txt'],
        hintAr: 'استخدم git restore --staged notes.txt.',
        explanationAr: 'notes.txt طلع من الـ Staging Area ولسه محفوظ على جهاز نور.',
      },
    ],
  },
  {
    id: 'arena-06',
    code: '06',
    level: 1,
    title: "Mohamed's Secret .env Leak",
    storyAr:
      'محمد عمل Commit لملف .env اللي فيه الـ API Keys بالغلط قبل ما يضيفه في .gitignore! لحسن الحظ لسه ما عملش Push. أنقذه قبل ما المفاتيح تتفضح.',
    repoState: { branch: 'main', files: ['tracked: .env', '.gitignore'], remote: 'origin' },
    visual: { scene: 'ignore', label: '.env Secret', target: 'Protected ✓' },
    lessonRef: { number: 12, slug: 'readme-and-gitignore', title: 'README & .gitignore' },
    steps: [
      {
        instructionAr: 'الخطوة 1: وقف تتبع ملف .env في Git من غير ما يتمسح من جهاز محمد.',
        acceptedAnswers: ['git rm --cached .env'],
        pathKeywords: ['.env'],
        hintAr: 'استخدم git rm --cached .env.',
        explanationAr: '--cached بيشيل الملف من ذاكرة Git ويسيبه على الجهاز.',
      },
      {
        instructionAr: 'الخطوة 2: بعد ما ضاف .env في .gitignore، جهز .gitignore للـ Commit.',
        acceptedAnswers: ['git add .gitignore', 'git add .'],
        pathKeywords: ['.gitignore'],
        hintAr: 'git add .gitignore',
        explanationAr: 'جهزنا .gitignore عشان يحمي .env من أي تتبع مستقبلي.',
      },
      {
        instructionAr: 'الخطوة 3: احفظ Commit برسالة "Ignore .env file".',
        acceptedAnswers: ['git commit -m "Ignore .env file"'],
        hintAr: 'git commit -m "Ignore .env file"',
        explanationAr: 'تم تأمين المفاتيح بنجاح!',
      },
    ],
  },
  {
    id: 'arena-07',
    code: '07',
    level: 1,
    title: "Kamal's Clean File Rename",
    storyAr:
      'كمال عايز يغير اسم ملف old-header.jsx لـ Header.jsx في مشروع React من غير ما Git يفتكره ملف جديد ويمسح تاريخه القديم.',
    repoState: { branch: 'main', files: ['old-header.jsx'], remote: 'origin' },
    visual: { scene: 'staging', label: 'old-header.jsx', target: 'Header.jsx' },
    lessonRef: { number: 4, slug: 'basic-git-commands', title: 'Basic Git Commands' },
    steps: [
      {
        instructionAr: 'الخطوة 1: أعد تسمية الملف بـ Git مع الحفاظ على تاريخه.',
        acceptedAnswers: ['git mv old-header.jsx Header.jsx'],
        pathKeywords: ['old-header.jsx', 'Header.jsx'],
        hintAr: 'استخدم git mv.',
        explanationAr: 'git mv غير الاسم وجهزه في الـ Staging Area مع الحفاظ على الـ History.',
      },
      {
        instructionAr: 'الخطوة 2: اعمل Commit للتغيير برسالة "Rename header".',
        acceptedAnswers: ['git commit -m "Rename header"'],
        hintAr: 'git commit -m "Rename header"',
        explanationAr: 'اتسجل التغيير بنظافة في التاريخ.',
      },
    ],
  },
  {
    id: 'arena-08',
    code: '08',
    level: 1,
    title: "Sara's Quick History Check",
    storyAr:
      'سارة عايزة تشوف آخر التعديلات اللي اتعملت في المشروع بشكل مختصر (سطر لكل Commit)، وبعدين تشوف تفاصيل آخر Commit بالكامل.',
    repoState: { branch: 'main', files: ['clean'], remote: 'origin' },
    visual: { scene: 'history', label: 'git log --oneline', target: 'git show' },
    lessonRef: { number: 4, slug: 'basic-git-commands', title: 'Basic Git Commands' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اعرض تاريخ الـ Commits في سطور مختصرة.',
        acceptedAnswers: ['git log --oneline'],
        hintAr: 'git log --oneline',
        explanationAr: 'كل Commit ظهر في سطر واحد برقم الـ ID والرسالة.',
      },
      {
        instructionAr: 'الخطوة 2: اعرض تفاصيل وتعديلات آخر Commit.',
        acceptedAnswers: ['git show'],
        hintAr: 'استخدم git show.',
        explanationAr: 'git show عرض كل السطور اللي اتغيرت في آخر Commit.',
      },
    ],
  },
  {
    id: 'arena-09',
    code: '09',
    level: 2,
    title: "Kamal's Isolated Search Feature",
    storyAr:
      'كمال شغال على main وعايز يبني ميزة البحث في الموقع من غير ما يعطل زمايله. لازم يفتح برانش جديد اسمه feature/search ويتنقل ليه فوراً.',
    repoState: { branch: 'main', files: ['clean'], remote: 'origin' },
    visual: { scene: 'branch', label: 'main', target: 'feature/search' },
    lessonRef: { number: 5, slug: 'git-branches', title: 'Git Branches' },
    steps: [
      {
        instructionAr: 'الخطوة 1: أنشئ برانش feature/search واتنقل ليه في أمر واحد.',
        acceptedAnswers: ['git switch -c feature/search', 'git checkout -b feature/search'],
        pathKeywords: ['feature/search'],
        hintAr: 'git switch -c feature/search',
        explanationAr: 'كمال بقى واقف على برانش feature/search ومعزول عن main.',
      },
      {
        instructionAr: 'الخطوة 2: اتأكد من قائمة البرانشات والبرانش اللي واقف عليه.',
        acceptedAnswers: ['git branch'],
        hintAr: 'اكتب git branch.',
        explanationAr: 'النجمة (*) بتأكد إنك شغال على feature/search.',
      },
    ],
  },
  {
    id: 'arena-10',
    code: '10',
    level: 2,
    title: "Omar's Branch Rename",
    storyAr:
      'عمر عمل برانش وسماه feat-typo بالغلط، وعايز يغير اسمه لـ feature/login قبل ما يرفعه لـ GitHub.',
    repoState: { branch: 'feat-typo', files: ['clean'], remote: 'origin' },
    visual: { scene: 'branch', label: 'feat-typo', target: 'feature/login' },
    lessonRef: { number: 5, slug: 'git-branches', title: 'Git Branches' },
    steps: [
      {
        instructionAr: 'الخطوة 1: غيّر اسم البرانش الحالي لـ feature/login.',
        acceptedAnswers: ['git branch -m feature/login'],
        pathKeywords: ['feature/login'],
        hintAr: 'استخدم git branch -m.',
        explanationAr: 'البرانش اتغير اسمه لـ feature/login من غير ما يضيع أي Commit جواه.',
      },
    ],
  },
];
