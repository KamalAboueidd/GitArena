export const ARENA_PART_4 = [
  // ================= LEVEL 1 ADDITIONS (37–43) =================
  {
    id: 'arena-37',
    code: '37',
    level: 1,
    title: "Sara's Quick Status Check",
    storyAr:
      'سارة فتحت مشروع جديد بعد إجازة الويك إند ونسيت هي عدلت في أنهي ملفات بالضبط. عايزة تشوف حالة المشروع بسرعة وبشكل مختصر، وبعدين تراجع التعديلات اللي لسه ماتعملهاش Stage.',
    repoState: { branch: 'main', files: ['M src/app.js', '?? notes.txt'], remote: 'origin/main' },
    visual: { scene: 'staging', label: 'Working Tree', target: 'Short Status' },
    lessonRef: { number: 4, slug: 'basic-git-commands', title: 'Basic Git Commands' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اعرض حالة الملفات بشكل مختصر (Short format).',
        acceptedAnswers: ['git status -s', 'git status --short', 'git status'],
        hintAr: 'استخدم git status -s أو git status.',
        explanationAr: 'git status -s بيعرضلك كل ملف بحرف مختصر (M للتعديل و ?? للملف الجديد) في سطر واحد.',
      },
      {
        instructionAr: 'الخطوة 2: شوف السطور اللي اتغيرت جوا الملفات قبل ما تعمل add.',
        acceptedAnswers: ['git diff'],
        hintAr: 'استخدم أمر git diff.',
        explanationAr: 'git diff بيقارن الـ Working Directory بالـ Staging Area عشان تتأكد من شغلك قبل الحفظ.',
      },
    ],
  },
  {
    id: 'arena-38',
    code: '38',
    level: 1,
    title: "Omar's Secret .env Rescue",
    storyAr:
      'عمر كان هيرفع ملف .env فيه باسورد الداتابيز بالصدفة! لحق نفسه قبل ما يعمل commit، وعايز يمنع Git إنه يشوف .env خالص ويجهز بس ملف الكود src/config.js.',
    repoState: { branch: 'main', files: ['.env', 'src/config.js', '.gitignore'], remote: 'origin/main' },
    visual: { scene: 'gitignore', label: '.env', target: 'Ignored Safely' },
    lessonRef: { number: 12, slug: 'readme-and-gitignore', title: 'README & .gitignore' },
    steps: [
      {
        instructionAr: 'الخطوة 1: ضيف ملف src/config.js بس للـ Staging Area (ماتعملش add .).',
        acceptedAnswers: ['git add src/config.js'],
        hintAr: 'استخدم git add src/config.js.',
        explanationAr: 'إضافة ملف محدد بتمنع رفع ملفات حساسة زي .env عن طريق الغلط.',
      },
      {
        instructionAr: 'الخطوة 2: احفظ التعديل برسالة "add config without secrets".',
        acceptedAnswers: ['git commit -m "add config without secrets"'],
        hintAr: 'git commit -m "add config without secrets"',
        explanationAr: 'كده عمر حفظ الكود بأمان من غير ما يسرب أي مفاتيح سرية في الـ History.',
      },
    ],
  },
  {
    id: 'arena-39',
    code: '39',
    level: 1,
    title: "Youssef's Compact History",
    storyAr:
      'يوسف بيدور وسط 50 commit عشان يعرف مين غير ملف الدفع إمبارح، بس git log العادي طويل جداً. عايز يشوف آخر 5 commits كل واحد في سطر واحد، وبعدين يشوف تفاصيل آخر commit.',
    repoState: { branch: 'main', files: ['payment.js'], remote: 'origin/main' },
    visual: { scene: 'undo', label: 'Commit Log', target: '1-Line History' },
    lessonRef: { number: 4, slug: 'basic-git-commands', title: 'Basic Git Commands' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اعرض آخر 5 commits في سطر واحد لكل commit.',
        acceptedAnswers: ['git log --oneline -n 5', 'git log --oneline -5', 'git log --oneline'],
        hintAr: 'استخدم git log --oneline -n 5.',
        explanationAr: '--oneline بيختصر الـ Hash والرسالة في سطر واحد مريح للعين.',
      },
      {
        instructionAr: 'الخطوة 2: اعرض تفاصيل وتغييرات آخر commit اتعمل.',
        acceptedAnswers: ['git show', 'git show HEAD'],
        hintAr: 'استخدم git show.',
        explanationAr: 'git show بيعرضلك رسالة الـ commit والـ diff الكامل بتاع التغييرات اللي حصلت فيه.',
      },
    ],
  },
  {
    id: 'arena-40',
    code: '40',
    level: 1,
    title: "Mariam's Typo in Commit Message",
    storyAr:
      'مريم عملت commit على جهازها بس كتبت الرسالة غلط ("fixx logn") ولسه ما عملتش push. بدل ما تعمل commit جديد يبوظ الشكل، عايز تعدل رسالة آخر commit بس.',
    repoState: { branch: 'feat/login', files: ['login.tsx'], remote: 'local only' },
    visual: { scene: 'config', label: '"fixx logn"', target: '"fix login"' },
    lessonRef: { number: 13, slug: 'undoing-changes-and-fixing-mistakes', title: 'Undoing Changes & Fixing Mistakes' },
    steps: [
      {
        instructionAr: 'عدّل رسالة آخر commit لتصبح "fix login" باستخدام --amend.',
        acceptedAnswers: ['git commit --amend -m "fix login"'],
        hintAr: 'استخدم git commit --amend -m "fix login".',
        explanationAr: '--amend بيستبدل آخر commit محلي برسالة أو ملفات جديدة من غير ما يزود commit إضافي.',
      },
    ],
  },
  {
    id: 'arena-41',
    code: '41',
    level: 1,
    title: "Karim's Accidental File Edit",
    storyAr:
      'كريم كان بيجرب حاجة في ملف styles.css وبوظ التصميم خالص، وعايز يرجع الملف زي ما كان في آخر commit ومحتار يمسحه إزاي من غير ما يضيع باقي الملفات.',
    repoState: { branch: 'main', files: ['M styles.css', 'M index.html'], remote: 'origin/main' },
    visual: { scene: 'undo', label: 'styles.css', target: 'Restored' },
    lessonRef: { number: 13, slug: 'undoing-changes-and-fixing-mistakes', title: 'Undoing Changes & Fixing Mistakes' },
    steps: [
      {
        instructionAr: 'رجّع ملف styles.css لحالته في آخر commit باستخدام git restore.',
        acceptedAnswers: ['git restore styles.css', 'git checkout -- styles.css'],
        hintAr: 'استخدم git restore styles.css.',
        explanationAr: 'git restore بيلغي التعديلات غير المحفوظة في ملف معين وبيرجعه لآخر نسخة في HEAD.',
      },
    ],
  },
  {
    id: 'arena-42',
    code: '42',
    level: 1,
    title: "Nour's Default Branch Name",
    storyAr:
      'نور سطبت Git على جهاز ويندوز جديد ولقيته بيعمل الـ branch الأساسي باسم master، والتيم كله في الشركة شغال بـ main. عايزة تغير الـ branch الحالي لـ main وتضبطه كـ default لكل المشاريع الجاية.',
    repoState: { branch: 'master', files: ['README.md'], remote: 'none' },
    visual: { scene: 'rename-branch', label: 'master', target: 'main' },
    lessonRef: { number: 2, slug: 'git-installation-and-setup', title: 'Git Installation & Setup' },
    steps: [
      {
        instructionAr: 'الخطوة 1: غيّر اسم الـ branch الحالي من master إلى main.',
        acceptedAnswers: ['git branch -M main', 'git branch -m main'],
        hintAr: 'استخدم git branch -M main.',
        explanationAr: 'git branch -M بيغير اسم الـ branch الحالي فوراً.',
      },
      {
        instructionAr: 'الخطوة 2: اضبط init.defaultBranch على main بشكل Global.',
        acceptedAnswers: ['git config --global init.defaultBranch main'],
        hintAr: 'git config --global init.defaultBranch main',
        explanationAr: 'أي repo جديد تنشئه بعد كده هيتعمل أوتوماتيك بـ branch اسمه main.',
      },
    ],
  },
  {
    id: 'arena-43',
    code: '43',
    level: 1,
    title: "Huda's Unstage Before Commit",
    storyAr:
      'هدى عملت git add . بسرعة، وبعدها اكتشفت إن ملف debug.log اتضاف للـ Staging Area بالغلط. عايزة تشيله من الـ Staging Area من غير ما تمسح التغييرات اللي فيه.',
    repoState: { branch: 'main', files: ['A app.js', 'A debug.log'], remote: 'origin/main' },
    visual: { scene: 'staging', label: 'debug.log', target: 'Unstaged' },
    lessonRef: { number: 4, slug: 'basic-git-commands', title: 'Basic Git Commands' },
    steps: [
      {
        instructionAr: 'شيل ملف debug.log من الـ Staging Area بس من غير ما تلغي الملف.',
        acceptedAnswers: ['git restore --staged debug.log', 'git reset HEAD debug.log', 'git reset debug.log'],
        hintAr: 'استخدم git restore --staged debug.log.',
        explanationAr: 'git restore --staged بيرجع الملف من Staging للـ Working Directory بأمان تام.',
      },
    ],
  },

  // ================= LEVEL 2 ADDITIONS (44–50) =================
  {
    id: 'arena-44',
    code: '44',
    level: 2,
    title: "Salma's Clean Branch Rename",
    storyAr:
      'سلمى فتحت branch جديد للـ Navbar وسمته بالغلط navbr-fix. قبل ما ترفع الـ Pull Request قدام التيم، عايزة تصلح اسم الـ branch وتخليه fix/navbar.',
    repoState: { branch: 'navbr-fix', files: ['Navbar.jsx'], remote: 'local only' },
    visual: { scene: 'rename-branch', label: 'navbr-fix', target: 'fix/navbar' },
    lessonRef: { number: 5, slug: 'git-branches', title: 'Git Branches' },
    steps: [
      {
        instructionAr: 'غيّر اسم الـ branch الحالي إلى fix/navbar.',
        acceptedAnswers: ['git branch -m fix/navbar', 'git branch -M fix/navbar'],
        hintAr: 'استخدم git branch -m fix/navbar.',
        explanationAr: 'تسمية الـ branches بشكل واضح زي fix/navbar بتسهل على التيم مراجعة الكود.',
      },
    ],
  },
  {
    id: 'arena-45',
    code: '45',
    level: 2,
    title: "Tariq's Merge Conflict Bailout",
    storyAr:
      'طارق حاول يدمج branch قديم جوا main فظهرله 18 ملف فيهم Conflict وهو مستعجل ولسه مش فاضي يحلهم دلوقتي. عايز يلغي عملية الـ merge ويرجع main نضيف زي ما كان.',
    repoState: { branch: 'main|MERGING', files: ['18 conflicts'], remote: 'origin/main' },
    visual: { scene: 'merge-abort', label: 'CONFLICT', target: 'main (Clean)' },
    lessonRef: { number: 6, slug: 'git-merge-and-conflict-basics', title: 'Git Merge & Conflict Basics' },
    steps: [
      {
        instructionAr: 'ألغِ عملية الـ Merge الحالية ورجّع المشروع لحالته قبل الدمج.',
        acceptedAnswers: ['git merge --abort'],
        hintAr: 'استخدم git merge --abort.',
        explanationAr: 'git merge --abort بينهي حالة الـ MERGING ويرجع كل الملفات زي ما كانت قبل ما تبدأ.',
      },
    ],
  },
  {
    id: 'arena-46',
    code: '46',
    level: 2,
    title: "Ziad's Untracked Stash Trap",
    storyAr:
      'زياد شغال على feature جديدة وعمل ملف جديد لسه ماتعملوش track اسمه helper.js. جاله مكالمة طوارئ لازم يبدل لـ main فوراً! لو عمل git stash عادي، الملف الجديد هيفضل بره.',
    repoState: { branch: 'feat/search', files: ['M search.js', '?? helper.js'], remote: 'origin/main' },
    visual: { scene: 'stash-branch', label: 'Stash + Untracked', target: 'Clean Tree' },
    lessonRef: { number: 14, slug: 'git-stash', title: 'Git Stash' },
    steps: [
      {
        instructionAr: 'الخطوة 1: احفظ كل التعديلات بما فيها الملفات الجديدة (Untracked) في الـ Stash.',
        acceptedAnswers: ['git stash -u', 'git stash --include-untracked', 'git stash push -u'],
        hintAr: 'استخدم git stash -u.',
        explanationAr: 'الـ flag -u بيخلي Git Stash ياخد معاه الملفات الجديدة اللي لسه ماتعملهاش git add.',
      },
      {
        instructionAr: 'الخطوة 2: بدّل لـ branch الـ main عشان تشتغل على الطوارئ.',
        acceptedAnswers: ['git switch main', 'git checkout main'],
        hintAr: 'استخدم git switch main.',
        explanationAr: 'كده الـ Working Directory نضفت وتقدر تتنقل بحرية.',
      },
    ],
  },
  {
    id: 'arena-47',
    code: '47',
    level: 2,
    title: "Laila's Feature Branch Sync",
    storyAr:
      'ليلى شغالة على branch اسمه feat/profile وزميلها كمال لسه رافع تعديلات مهمة على main. عايزة تبدل لـ main تسحب الجديد، وبعدين ترجع لفرعها وتدمج فيه main.',
    repoState: { branch: 'feat/profile', files: ['Profile.jsx'], remote: 'origin/main' },
    visual: { scene: 'rebase-clean', label: 'main', target: 'feat/profile' },
    lessonRef: { number: 18, slug: 'common-git-workflows', title: 'Common Git Workflows' },
    steps: [
      {
        instructionAr: 'الخطوة 1: بدّل إلى main.',
        acceptedAnswers: ['git switch main', 'git checkout main'],
        hintAr: 'git switch main',
        explanationAr: 'لازم نحدث main الأول قبل ما نسحبه في فرعنا.',
      },
      {
        instructionAr: 'الخطوة 2: اسحب آخر تحديثات من origin/main.',
        acceptedAnswers: ['git pull', 'git pull origin main'],
        hintAr: 'git pull',
        explanationAr: 'كده نسختك المحلية من main بقت محدثة.',
      },
      {
        instructionAr: 'الخطوة 3: ارجع لفرع feat/profile.',
        acceptedAnswers: ['git switch feat/profile', 'git checkout feat/profile'],
        hintAr: 'git switch feat/profile',
        explanationAr: 'رجعنا لفرع الشغل عشان ندمج التحديثات.',
      },
      {
        instructionAr: 'الخطوة 4: ادمج main جوا feat/profile.',
        acceptedAnswers: ['git merge main'],
        hintAr: 'git merge main',
        explanationAr: 'فرع ليلى بقى واخد آخر شغل التيم من غير Conflicts مفاجئة في الـ PR.',
      },
    ],
  },
  {
    id: 'arena-48',
    code: '48',
    level: 2,
    title: "Amr's Stash Pop & Cleanup",
    storyAr:
      'عمرو خلص شغله على main ورجع لفرعه feat/cart، وعايز يرجّع التعديلات اللي كان شايلها في آخر Stash ويمسحها من قائمة الـ Stash في خطوة واحدة.',
    repoState: { branch: 'feat/cart', files: ['stash@{0}'], remote: 'origin/main' },
    visual: { scene: 'stash-branch', label: 'stash@{0}', target: 'Applied' },
    lessonRef: { number: 14, slug: 'git-stash', title: 'Git Stash' },
    steps: [
      {
        instructionAr: 'طبّق آخر stash وامسحه من القائمة في نفس الوقت.',
        acceptedAnswers: ['git stash pop'],
        hintAr: 'استخدم git stash pop.',
        explanationAr: 'git stash pop بيعمل apply وبيرمي الـ stash من القائمة أول ما يتطبق بنجاح.',
      },
    ],
  },
  {
    id: 'arena-49',
    code: '49',
    level: 2,
    title: "Nadia's Preserve Merge Commit",
    storyAr:
      'نادية خلصت ميزة الفلاتر على feat/filters وعايزة تدمجها في main مع الحفاظ على Merge Commit يوثق إن الشغل ده كان feature مستقلة (مش Fast-Forward).',
    repoState: { branch: 'main', files: ['filters.ts'], remote: 'origin/main' },
    visual: { scene: 'branch', label: 'feat/filters', target: 'Merge Commit' },
    lessonRef: { number: 6, slug: 'git-merge-and-conflict-basics', title: 'Git Merge & Conflict Basics' },
    steps: [
      {
        instructionAr: 'ادمج feat/filters جوا main مع إجبار إنشاء Merge Commit.',
        acceptedAnswers: ['git merge --no-ff feat/filters'],
        hintAr: 'استخدم git merge --no-ff feat/filters.',
        explanationAr: '--no-ff بيحافظ على شكل الـ Branching واضح في الـ History.',
      },
    ],
  },
  {
    id: 'arena-50',
    code: '50',
    level: 2,
    title: "Kamal's Stale Branch Cleanup",
    storyAr:
      'كمال دمج الـ Pull Request بتاع feat/banner على GitHub خلاص، وعايز ينضف جهازه: يتأكد الأول إنه واقف على main وبعدها يمسح فرع feat/banner المحلي.',
    repoState: { branch: 'main', files: ['merged: feat/banner'], remote: 'origin/main' },
    visual: { scene: 'rename-branch', label: 'feat/banner', target: 'Deleted' },
    lessonRef: { number: 5, slug: 'git-branches', title: 'Git Branches' },
    steps: [
      {
        instructionAr: 'امسح فرع feat/banner المحلي بأمان (لأنه مدموج خلاص).',
        acceptedAnswers: ['git branch -d feat/banner', 'git branch -D feat/banner'],
        hintAr: 'استخدم git branch -d feat/banner.',
        explanationAr: '-d بيمسح الفرع بأمان ويتأكد إنه اتدمج قبل الحذف.',
      },
    ],
  },

  // ================= LEVEL 3 ADDITIONS (51–55) =================
  {
    id: 'arena-51',
    code: '51',
    level: 3,
    title: "Omar's Remote Inspection & Prune",
    storyAr:
      'عمر لاحظ إن قائمة الـ remote branches على جهازه مليانة فروع اتمسحت من GitHub أصلاً. عايز يشوف روابط الـ remote الأول وبعدين ينضف الفروع الميتة بـ fetch.',
    repoState: { branch: 'main', files: ['stale remotes'], remote: 'origin' },
    visual: { scene: 'remote', label: 'origin', target: 'Pruned' },
    lessonRef: { number: 7, slug: 'working-with-remote-repositories', title: 'Working with Remote Repositories' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اعرض روابط الـ Remotes المتصلة بالمشروع.',
        acceptedAnswers: ['git remote -v'],
        hintAr: 'git remote -v',
        explanationAr: 'git remote -v بيعرضلك اسم كل remote ورابط الـ fetch والـ push.',
      },
      {
        instructionAr: 'الخطوة 2: اسحب التحديثات وامسح تتبع الفروع اللي اتحذفت من GitHub.',
        acceptedAnswers: ['git fetch --prune', 'git fetch -p'],
        hintAr: 'استخدم git fetch --prune.',
        explanationAr: '--prune بينضف الـ remote-tracking branches اللي اتمسحت من السيرفر.',
      },
    ],
  },
  {
    id: 'arena-52',
    code: '52',
    level: 3,
    title: "Sara's First Branch Push with Upstream",
    storyAr:
      'سارة عملت فرع محلي جديد اسمه feat/dark-mode وكتبت فيه 3 commits. دلوقتي عايزة ترفعه على GitHub لأول مرة وتربطه بـ origin عشان بعد كده تكتب git push بس.',
    repoState: { branch: 'feat/dark-mode', files: ['theme.css'], remote: 'origin' },
    visual: { scene: 'pr', label: 'feat/dark-mode', target: 'origin/feat/dark-mode' },
    lessonRef: { number: 8, slug: 'working-with-github-repositories', title: 'Working with GitHub Repositories' },
    steps: [
      {
        instructionAr: 'ارفع فرع feat/dark-mode على origin واضبط الـ upstream في نفس الأمر.',
        acceptedAnswers: [
          'git push -u origin feat/dark-mode',
          'git push --set-upstream origin feat/dark-mode',
        ],
        hintAr: 'استخدم git push -u origin feat/dark-mode.',
        explanationAr: '-u بيربط الفرع المحلي بالفرع اللي على GitHub عشان أوامر push و pull الجاية تشتغل أوتوماتيك.',
      },
    ],
  },
  {
    id: 'arena-53',
    code: '53',
    level: 3,
    title: "Youssef's SSH Connection Test",
    storyAr:
      'يوسف عمل SSH Key جديد وضافه على حسابه في GitHub عشان يبطل يكتب توكنات كل شوية. قبل ما يعمل clone، عايز يتأكد إن الاتصال بـ GitHub عن طريق SSH شغال تمام.',
    repoState: { branch: 'none', files: ['~/.ssh/id_ed25519.pub'], remote: 'github.com' },
    visual: { scene: 'auth', label: 'SSH Key', target: 'Authenticated' },
    lessonRef: { number: 16, slug: 'github-authentication', title: 'GitHub Authentication' },
    steps: [
      {
        instructionAr: 'اختبر اتصال SSH مع GitHub.',
        acceptedAnswers: ['ssh -T git@github.com'],
        hintAr: 'استخدم ssh -T git@github.com.',
        explanationAr: 'لو طبعلك "You\'ve successfully authenticated" يبقى الـ SSH شغال 100%.',
      },
    ],
  },
  {
    id: 'arena-54',
    code: '54',
    level: 3,
    title: "Mariam's Fork Upstream Sync",
    storyAr:
      'مريم عملت Fork لمشروع Open Source، وصاحب المشروع الأصلي نزل تحديثات جديدة. مريم ضافت المشروع الأصلي باسم upstream وعايزة تسحب تحديثات upstream/main لفرع main عندها.',
    repoState: { branch: 'main', files: ['open-source-app'], remote: 'origin + upstream' },
    visual: { scene: 'fork', label: 'upstream/main', target: 'Local main' },
    lessonRef: { number: 9, slug: 'github-collaboration-and-forking', title: 'GitHub Collaboration & Forking' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اسحب تحديثات الـ upstream من غير دمج.',
        acceptedAnswers: ['git fetch upstream'],
        hintAr: 'git fetch upstream',
        explanationAr: 'fetch بيجيب الكود الجديد من المستودع الأصلي من غير ما يعدل ملفاتك.',
      },
      {
        instructionAr: 'الخطوة 2: ادمج upstream/main جوا main المحلي.',
        acceptedAnswers: ['git merge upstream/main'],
        hintAr: 'git merge upstream/main',
        explanationAr: 'كده الـ Fork بتاع مريم بقى متزامن مع المشروع الأصلي.',
      },
    ],
  },
  {
    id: 'arena-55',
    code: '55',
    level: 3,
    title: "Karim's Clean Linear Pull",
    storyAr:
      'كريم عنده commit واحد محلي على main، وزميله رفع commit على GitHub. بدل ما git pull يعمل merge commit شكله وحش، كريم عايز يسحب بـ rebase عشان يفضل التاريخ خط مستقيم.',
    repoState: { branch: 'main', files: ['api.ts'], remote: 'origin/main (ahead 1)' },
    visual: { scene: 'rebase-clean', label: 'Pull Updates', target: 'Linear Sync' },
    lessonRef: { number: 18, slug: 'common-git-workflows', title: 'Common Git Workflows' },
    steps: [
      {
        instructionAr: 'اسحب التعديلات من origin مع تطبيق الـ commit المحلي فوقها بـ --rebase.',
        acceptedAnswers: ['git pull --rebase', 'git pull --rebase origin main'],
        hintAr: 'استخدم git pull --rebase.',
        explanationAr: '--rebase بيحط تعديلاتك المحلية فوق شغل التيم في خط مستقيم نضيف.',
      },
    ],
  },

  // ================= LEVEL 4 ADDITIONS (56–60) =================
  {
    id: 'arena-56',
    code: '56',
    level: 4,
    title: "Kamal's Emergency Cherry-Pick",
    storyAr:
      'الـ Production وقع! سلمى صلّحت الـ Bug في commit رقمه a1b2c3d على فرع dev، بس dev لسه فيه شغل غير جاهز للرفع. كمال واقف على main وعايز يسحب الـ commit ده بس فوراً.',
    repoState: { branch: 'main', files: ['hotfix: a1b2c3d on dev'], remote: 'origin/main' },
    visual: { scene: 'cherry-pick', label: 'a1b2c3d', target: 'main (Hotfix)' },
    lessonRef: { number: 18, slug: 'common-git-workflows', title: 'Common Git Workflows' },
    steps: [
      {
        instructionAr: 'اسحب الـ commit رقم a1b2c3d بس وحطه على main.',
        acceptedAnswers: ['git cherry-pick a1b2c3d'],
        hintAr: 'استخدم git cherry-pick a1b2c3d.',
        explanationAr: 'cherry-pick بينسخ commit محدد من أي branch ويطبقه على الـ branch الحالي فوراً.',
      },
    ],
  },
  {
    id: 'arena-57',
    code: '57',
    level: 4,
    title: "Nour's Reflog Time Machine",
    storyAr:
      'نور عملت git reset --hard HEAD~2 بالغلط ومسحت شغل يومين! بس لأنها كانت عاملة commits قبل الحذف، Git لسه محتفظ بنسخة في سجل التنقلات المخفي. ساعدها تلاقي الـ Hash المفقود وترجع عنده.',
    repoState: { branch: 'feat/auth', files: ['lost 2 commits'], remote: 'local' },
    visual: { scene: 'undo', label: 'Lost Commit', target: 'HEAD@{1}' },
    lessonRef: { number: 13, slug: 'undoing-changes-and-fixing-mistakes', title: 'Undoing Changes & Fixing Mistakes' },
    steps: [
      {
        instructionAr: 'الخطوة 1: افتح سجل الـ reflog عشان تشوف كل تحركات HEAD الأخيرة.',
        acceptedAnswers: ['git reflog'],
        hintAr: 'استخدم git reflog.',
        explanationAr: 'git reflog بيسجل كل حركة لـ HEAD حتى لو مسحت commits بـ reset --hard.',
      },
      {
        instructionAr: 'الخطوة 2: ارجع لـ HEAD@{1} اللي كان عليه الشغل قبل الـ reset.',
        acceptedAnswers: ['git reset --hard HEAD@{1}'],
        hintAr: 'استخدم git reset --hard HEAD@{1}.',
        explanationAr: 'رجّعنا الشغل كامل من الموت بفضل الـ Reflog!',
      },
    ],
  },
  {
    id: 'arena-58',
    code: '58',
    level: 4,
    title: "Tariq's Safe Public Revert",
    storyAr:
      'الـ commit رقم f9e8d7c اترفع على main وكل التيم سحبه خلاص، بس اكتشفنا إنه بيكسر تسجيل الدخول. طارق مينفعش يستخدم reset هنا عشان مايبوظش تاريخ التيم، لازم يلغيه بأمان.',
    repoState: { branch: 'main', files: ['auth.js (broken in f9e8d7c)'], remote: 'origin/main' },
    visual: { scene: 'undo', label: 'f9e8d7c', target: 'Safe Revert' },
    lessonRef: { number: 13, slug: 'undoing-changes-and-fixing-mistakes', title: 'Undoing Changes & Fixing Mistakes' },
    steps: [
      {
        instructionAr: 'اعكس تأثير الـ commit رقم f9e8d7c بـ commit جديد آمن للـ shared branch.',
        acceptedAnswers: ['git revert f9e8d7c'],
        hintAr: 'استخدم git revert f9e8d7c.',
        explanationAr: 'git revert بينشئ commit جديد يلغي التعديل من غير ما يمسح التاريخ، وده الأسلوب الصح على main.',
      },
    ],
  },
  {
    id: 'arena-59',
    code: '59',
    level: 4,
    title: "Salma's Soft Commit Undo",
    storyAr:
      'سلمى عملت commit لملفين بدري شوية ولسه عايزة تكمل تعديل عليهم قبل ما ترفعهم في commit واحد مرتب. عايزة تفك آخر commit بس تسيب الملفات جاهزة في الـ Staging Area.',
    repoState: { branch: 'feat/ui', files: ['Card.jsx', 'Card.css'], remote: 'local' },
    visual: { scene: 'staging', label: 'HEAD~1', target: 'Staged Changes' },
    lessonRef: { number: 13, slug: 'undoing-changes-and-fixing-mistakes', title: 'Undoing Changes & Fixing Mistakes' },
    steps: [
      {
        instructionAr: 'فك آخر commit مع الإبقاء على كل الملفات في الـ Staging Area.',
        acceptedAnswers: ['git reset --soft HEAD~1'],
        hintAr: 'استخدم git reset --soft HEAD~1.',
        explanationAr: '--soft بيلغي الـ commit بس وبيسيب كل تغييراتك متجهزة زي ما هي.',
      },
    ],
  },
  {
    id: 'arena-60',
    code: '60',
    level: 4,
    title: "Kamal's v2.0.0 Production Release",
    storyAr:
      'ألف مبروك! منصة GitArena خلصت وجاهزة للإطلاق الرسمي v2.0.0. كمال عايز يعمل Annotated Tag للإصدار الجديد ويرفعه على GitHub عشان ينزل كـ Release رسمي.',
    repoState: { branch: 'main', files: ['release-ready'], remote: 'origin/main' },
    visual: { scene: 'tag', label: 'v2.0.0', target: 'GitHub Release' },
    lessonRef: { number: 15, slug: 'git-tags-and-releases', title: 'Git Tags & Releases' },
    steps: [
      {
        instructionAr: 'الخطوة 1: أنشئ Annotated Tag باسم v2.0.0 ورسالة "GitArena v2.0.0".',
        acceptedAnswers: ['git tag -a v2.0.0 -m "GitArena v2.0.0"'],
        hintAr: 'git tag -a v2.0.0 -m "GitArena v2.0.0"',
        explanationAr: 'Annotated Tag بيخزن اسمك والتاريخ ورسالة الإصدار.',
      },
      {
        instructionAr: 'الخطوة 2: ارفع الـ tag الجديد v2.0.0 إلى origin.',
        acceptedAnswers: ['git push origin v2.0.0', 'git push --tags'],
        hintAr: 'استخدم git push origin v2.0.0.',
        explanationAr: 'git push العادي مابيرفعش الـ tags، لازم ترفعها بالاسم أو بـ --tags!',
      },
    ],
  },
];
