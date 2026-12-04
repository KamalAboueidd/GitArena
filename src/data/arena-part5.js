export const ARENA_PART_5 = [
  // ================= LEVEL 1 ADDITIONS (61–63) =================
  {
    id: 'arena-61',
    code: '61',
    level: 1,
    title: "Youssef's First Mobile App Init",
    storyAr:
      'يوسف خلص أول شاشة في مشروع الموبايل بتاعه جوا فولدر my-app/ ولسه فولدر عادي مش متتبع بـ Git. عايز يحوّله لـ Git Repository، يشيك على الحالة، ويجهّز كل الملفات لأول حفظ.',
    repoState: { branch: 'main', files: ['App.js', 'package.json'], remote: 'none' },
    visual: { scene: 'init', label: 'my-app/', target: '.git/ Ready' },
    lessonRef: { number: 3, slug: 'creating-and-initializing-repositories', title: 'Creating & Initializing Repositories' },
    steps: [
      {
        instructionAr: 'الخطوة 1: حوّل الفولدر الحالي لـ Git Repository.',
        acceptedAnswers: ['git init'],
        hintAr: 'استخدم أمر git init.',
        explanationAr: 'git init بينشئ فولدر .git/ المخفي ويبدأ تتبع المشروع.',
      },
      {
        instructionAr: 'الخطوة 2: شيك على حالة الملفات الموجودة في الفولدر.',
        acceptedAnswers: ['git status', 'git status -s'],
        hintAr: 'استخدم git status.',
        explanationAr: 'git status بيوريك الملفات الجديدة اللي لسه ما اتضافتش للـ Staging.',
      },
      {
        instructionAr: 'الخطوة 3: ضيف كل الملفات لمنطقة التجهيز (Staging Area).',
        acceptedAnswers: ['git add .', 'git add -A'],
        hintAr: 'استخدم git add .',
        explanationAr: 'النقطة (.) بتجهّز كل ملفات الفولدر دفعة واحدة للـ Commit.',
      },
    ],
  },
  {
    id: 'arena-62',
    code: '62',
    level: 1,
    title: "Salma's Ignored API Keys",
    storyAr:
      'سلمى شغالة على مشروع React ولاحظت إن فولدر node_modules وملف .env موجودين في المشروع. ضافتهم جوا .gitignore وعايزة تتأكد إنهم اختفوا من git status وبعدين تحفظ ملف .gitignore في Commit.',
    repoState: { branch: 'main', files: ['.gitignore', 'src/index.js'], remote: 'origin/main' },
    visual: { scene: 'ignore', label: '.env + node_modules', target: 'Protected' },
    lessonRef: { number: 12, slug: 'readme-and-gitignore', title: 'README & .gitignore' },
    steps: [
      {
        instructionAr: 'الخطوة 1: شيك على الحالة عشان تتأكد إن .gitignore بس هو اللي ظاهر.',
        acceptedAnswers: ['git status'],
        hintAr: 'استخدم git status.',
        explanationAr: 'الملفات المذكورة في .gitignore بتختفي فوراً من git status.',
      },
      {
        instructionAr: 'الخطوة 2: جهّز ملف .gitignore للـ Staging.',
        acceptedAnswers: ['git add .gitignore', 'git add .'],
        hintAr: 'استخدم git add .gitignore.',
        explanationAr: 'ملف .gitignore نفسه لازم يتحفظ في الريبو عشان باقي التيم يستفيد منه.',
      },
      {
        instructionAr: 'الخطوة 3: احفظ التعديل برسالة "Add gitignore rules".',
        acceptedAnswers: ['git commit -m "Add gitignore rules"', "git commit -m 'Add gitignore rules'"],
        hintAr: 'استخدم git commit -m "Add gitignore rules".',
        explanationAr: 'كده قواعد التجاهل اتحفظت رسمياً في تاريخ المشروع.',
      },
    ],
  },
  {
    id: 'arena-63',
    code: '63',
    level: 1,
    title: "Omar's Global Branch & Name",
    storyAr:
      'عمر اشترى لابتوب جديد ولسه مثبت Git. عايز يضبط اسمه العالمي "Omar" ويخلي اسم البرانش الأساسي الافتراضي main عشان يطابق GitHub.',
    repoState: { branch: 'main', files: [], remote: 'none' },
    visual: { scene: 'config', label: 'user.name = Omar', target: 'main default' },
    lessonRef: { number: 2, slug: 'git-installation-and-setup', title: 'Git Installation & Setup' },
    steps: [
      {
        instructionAr: 'الخطوة 1: سجّل اسمك Global (مثلاً "Omar").',
        acceptedAnswers: ['git config --global user.name "Omar"', "git config --global user.name 'Omar'"],
        hintAr: 'استخدم git config --global user.name "Omar".',
        explanationAr: 'بيسجل اسمك على كل مشاريع الجهاز.',
      },
      {
        instructionAr: 'الخطوة 2: خلي اسم البرانش الأساسي الافتراضي main.',
        acceptedAnswers: ['git config --global init.defaultBranch main'],
        hintAr: 'استخدم git config --global init.defaultBranch main.',
        explanationAr: 'بيخلي أي مشروع جديد يبدأ بفرع main تلقائياً.',
      },
    ],
  },

  // ================= LEVEL 2 ADDITIONS (64–66) =================
  {
    id: 'arena-64',
    code: '64',
    level: 2,
    title: "Hana's Hotfix Branch",
    storyAr:
      'هنا لقت غلطة بسيطة في الهيدر على الموقع وعايزة تصلحها في فرع معزول اسمه hotfix/header من غير ما تلمس main مباشرة. أنشئ الفرع واتنقل عليه، جهّز التعديل، واعمل Commit.',
    repoState: { branch: 'main', files: ['M src/Header.jsx'], remote: 'origin/main' },
    visual: { scene: 'branch', label: 'hotfix/header', target: 'Isolated Fix' },
    lessonRef: { number: 6, slug: 'git-branches', title: 'Git Branches' },
    steps: [
      {
        instructionAr: 'الخطوة 1: أنشئ فرع hotfix/header واتنقل عليه فوراً.',
        acceptedAnswers: ['git switch -c hotfix/header', 'git checkout -b hotfix/header'],
        hintAr: 'استخدم git switch -c hotfix/header.',
        explanationAr: 'git switch -c بينشئ الفرع وينقلك عليه في أمر واحد.',
      },
      {
        instructionAr: 'الخطوة 2: جهّز كل التعديلات في الـ Staging Area.',
        acceptedAnswers: ['git add .', 'git add src/Header.jsx'],
        hintAr: 'استخدم git add .',
        explanationAr: 'تم تجهيز التعديل داخل فرع الهوتفيكس.',
      },
      {
        instructionAr: 'الخطوة 3: احفظ الإصلاح برسالة "Fix header alignment".',
        acceptedAnswers: ['git commit -m "Fix header alignment"', "git commit -m 'Fix header alignment'"],
        hintAr: 'استخدم git commit -m "Fix header alignment".',
        explanationAr: 'كده الإصلاح اتسجل بأمان بعيد عن main.',
      },
    ],
  },
  {
    id: 'arena-65',
    code: '65',
    level: 2,
    title: "Ziad's Quick Stash Switch",
    storyAr:
      'زياد كان شغال على ميزة نص خلصانة، وطلبوا منه يرجع لـ main يشيك على حاجة بسرعة. خبي تعديلاتك في الـ Stash، ارجع لـ main، وبعدين ارجع للفرع بتاعك ورجّع شغلك.',
    repoState: { branch: 'feature/search', files: ['M src/Search.jsx'], remote: 'origin/main' },
    visual: { scene: 'stash-branch', label: 'Saved Stash', target: 'Restored ✓' },
    lessonRef: { number: 14, slug: 'git-stash', title: 'Git Stash' },
    steps: [
      {
        instructionAr: 'الخطوة 1: احفظ التعديلات المؤقتة في الـ Stash.',
        acceptedAnswers: ['git stash', 'git stash push'],
        hintAr: 'استخدم git stash.',
        explanationAr: 'git stash بيشيل التعديلات غير المكتملة على جنب وينضف الفولدر.',
      },
      {
        instructionAr: 'الخطوة 2: اتنقل لفرع main.',
        acceptedAnswers: ['git switch main', 'git checkout main'],
        hintAr: 'استخدم git switch main.',
        explanationAr: 'دلوقتي تقدر تتنقل على main من غير أي تعارض.',
      },
      {
        instructionAr: 'الخطوة 3: رجّع شغلك المحفوظ من الـ Stash.',
        acceptedAnswers: ['git stash pop', 'git stash apply'],
        hintAr: 'استخدم git stash pop.',
        explanationAr: 'git stash pop بيرجعلك تعديلاتك ويمسحها من قائمة الـ stash.',
      },
    ],
  },
  {
    id: 'arena-66',
    code: '66',
    level: 2,
    title: "Laila's Merge & Cleanup",
    storyAr:
      'ليلى خلصت شغلها في فرع feature/ui وواقفة دلوقتي على main. عايزة تدمج feature/ui في main وبعدين تمسح الفرع القديم عشان الريبو يفضل نضيف.',
    repoState: { branch: 'main', files: ['clean'], remote: 'origin/main' },
    visual: { scene: 'merge', label: 'feature/ui', target: 'Merged & Deleted' },
    lessonRef: { number: 7, slug: 'git-merge-and-conflict-basics', title: 'Git Merge & Conflict Basics' },
    steps: [
      {
        instructionAr: 'الخطوة 1: ادمج فرع feature/ui جوا main.',
        acceptedAnswers: ['git merge feature/ui'],
        hintAr: 'استخدم git merge feature/ui.',
        explanationAr: 'تم دمج كل الـ Commits من feature/ui داخل main.',
      },
      {
        instructionAr: 'الخطوة 2: امسح فرع feature/ui بعد ما اندمج.',
        acceptedAnswers: ['git branch -d feature/ui', 'git branch -D feature/ui'],
        hintAr: 'استخدم git branch -d feature/ui.',
        explanationAr: '-d بتمسح الفرع بأمان طالما اندمج بالفعل.',
      },
    ],
  },

  // ================= LEVEL 3 ADDITIONS (67–68) =================
  {
    id: 'arena-67',
    code: '67',
    level: 3,
    title: "Karim's Fork Upstream Sync",
    storyAr:
      'كريم عامل Fork لمشروع Open Source، والمشروع الأصلي (المربوط باسم upstream) نزل عليه تحديثات جديدة. عايز يسحب التحديثات من upstream، يدمجها في main المحلي، ويرفعها على نسخته origin.',
    repoState: { branch: 'main', files: ['clean'], remote: 'origin + upstream' },
    visual: { scene: 'upstream', label: 'upstream/main', target: 'origin/main Synced' },
    lessonRef: { number: 9, slug: 'github-collaboration-and-forking', title: 'GitHub Collaboration & Forking' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اسحب أخبار وتحديثات الريبو الأصلي upstream.',
        acceptedAnswers: ['git fetch upstream'],
        hintAr: 'استخدم git fetch upstream.',
        explanationAr: 'git fetch upstream بيجيب التحديثات من المشروع الأصلي من غير ما يغير ملفاتك.',
      },
      {
        instructionAr: 'الخطوة 2: ادمج upstream/main جوا فرعك الحالي.',
        acceptedAnswers: ['git merge upstream/main'],
        hintAr: 'استخدم git merge upstream/main.',
        explanationAr: 'كده نسختك المحلية اتحدثت بآخر شغل المشروع الأصلي.',
      },
      {
        instructionAr: 'الخطوة 3: ارفع التحديث لنسختك على GitHub (origin).',
        acceptedAnswers: ['git push origin main', 'git push'],
        hintAr: 'استخدم git push origin main.',
        explanationAr: 'كده الـ Fork بتاعك على GitHub بقى متطابق مع المشروع الأصلي.',
      },
    ],
  },
  {
    id: 'arena-68',
    code: '68',
    level: 3,
    title: "Nour's PR Branch Push",
    storyAr:
      'نور جهّزت ميزة Dark Mode وعايزة ترفعها في فرع جديد feat/dark-mode على GitHub مع حفظ الربط (-u) عشان تفتح Pull Request للتيم.',
    repoState: { branch: 'main', files: ['M src/theme.css'], remote: 'origin' },
    visual: { scene: 'pr-flow', label: 'feat/dark-mode', target: 'PR Ready ↗' },
    lessonRef: { number: 10, slug: 'github-pull-requests', title: 'GitHub Pull Requests' },
    steps: [
      {
        instructionAr: 'الخطوة 1: أنشئ فرع feat/dark-mode واتنقل عليه.',
        acceptedAnswers: ['git switch -c feat/dark-mode', 'git checkout -b feat/dark-mode'],
        hintAr: 'استخدم git switch -c feat/dark-mode.',
        explanationAr: 'دايماً اعمل فرع مستقل لكل Pull Request.',
      },
      {
        instructionAr: 'الخطوة 2: ارفع الفرع لـ origin واحفظ الربط بـ -u.',
        acceptedAnswers: ['git push -u origin feat/dark-mode'],
        hintAr: 'استخدم git push -u origin feat/dark-mode.',
        explanationAr: '-u بتحفظ الربط مع origin/feat/dark-mode وتجهز الفرع لفتح PR على GitHub.',
      },
    ],
  },

  // ================= LEVEL 4 ADDITIONS (69–70) =================
  {
    id: 'arena-69',
    code: '69',
    level: 4,
    title: "Tarek's Production Release Tag",
    storyAr:
      'طارق جهّز نسخة الإصدار v2.1.0 على فرع main وعايز يعمل لها Tag رسمي ويرفعه على GitHub عشان التيم ينزل Release.',
    repoState: { branch: 'main', files: ['clean'], remote: 'origin/main' },
    visual: { scene: 'release', label: 'v2.1.0', target: 'Release Tagged' },
    lessonRef: { number: 15, slug: 'git-tags-and-releases', title: 'Git Tags & Releases' },
    steps: [
      {
        instructionAr: 'الخطوة 1: أنشئ Tag باسم v2.1.0.',
        acceptedAnswers: ['git tag v2.1.0', 'git tag -a v2.1.0 -m "Release v2.1.0"'],
        hintAr: 'استخدم git tag v2.1.0.',
        explanationAr: 'الـ Tag بيعلم نقطة ثابتة في التاريخ كإصدار رسمي.',
      },
      {
        instructionAr: 'الخطوة 2: ارفع الـ Tag v2.1.0 على origin.',
        acceptedAnswers: ['git push origin v2.1.0', 'git push --tags'],
        hintAr: 'استخدم git push origin v2.1.0.',
        explanationAr: 'git push العادي ما بيرفعش الـ tags، لازم تحدد اسم الـ tag أو --tags.',
      },
    ],
  },
  {
    id: 'arena-70',
    code: '70',
    level: 4,
    title: "Mona's Safe Production Revert",
    storyAr:
      'منى اكتشفت إن آخر Commit اترفع على main سبب مشكلة في الإنتاج. لأن الفرع مشترك مع التيم، مينفعش تعمل reset وتعيد كتابة التاريخ! لازم تتأكد من آخر Commit وترجعه بأمان بـ revert وبعدين ترفع الإصلاح.',
    repoState: { branch: 'main', files: ['clean'], remote: 'origin/main' },
    visual: { scene: 'revert-rescue', label: 'Bad HEAD', target: 'Safe Revert ✓' },
    lessonRef: { number: 13, slug: 'undoing-changes-and-fixing-mistakes', title: 'Undoing Changes & Fixing Mistakes' },
    steps: [
      {
        instructionAr: 'الخطوة 1: راجع آخر الـ Commits بشكل مختصر في سطر واحد.',
        acceptedAnswers: ['git log --oneline', 'git log --oneline -n 5'],
        hintAr: 'استخدم git log --oneline.',
        explanationAr: 'دايماً راجع الـ log قبل أي عملية تراجع.',
      },
      {
        instructionAr: 'الخطوة 2: الغي تأثير آخر Commit (HEAD) بعمل Commit عكسي آمن.',
        acceptedAnswers: ['git revert HEAD'],
        hintAr: 'استخدم git revert HEAD.',
        explanationAr: 'git revert بيعمل Commit جديد يعكس الغلطة من غير ما يمسح التاريخ المشترك.',
      },
      {
        instructionAr: 'الخطوة 3: ارفع التراجع الآمن لـ origin/main.',
        acceptedAnswers: ['git push origin main', 'git push'],
        hintAr: 'استخدم git push origin main.',
        explanationAr: 'تم إنقاذ الإنتاج بأمان وبدون Force Push!',
      },
    ],
  },
];
