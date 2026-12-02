export const ARENA_PART_2 = [
  {
    id: 'arena-11',
    code: '11',
    level: 2,
    title: "Sara's Clean Fast-Forward Merge",
    storyAr:
      'سارة خلصت برانش feature/footer وعايزة ترجع لـ main، تدمج البرانش الجديد، وتمسح برانش الميزة عشان تنضف جهازها.',
    repoState: { branch: 'feature/footer', files: ['clean'], remote: 'origin' },
    visual: { scene: 'merge', label: 'feature/footer', target: 'Merged -> main ✓' },
    lessonRef: { number: 6, slug: 'git-merge-and-conflict-basics', title: 'Git Merge & Conflict Basics' },
    steps: [
      {
        instructionAr: 'الخطوة 1: ارجع لبرانش main.',
        acceptedAnswers: ['git switch main', 'git checkout main'],
        hintAr: 'git switch main',
        explanationAr: 'لازم تقف على البرانش المستهدف (main) قبل ما تدمج.',
      },
      {
        instructionAr: 'الخطوة 2: ادمج تعديلات feature/footer جوا main.',
        acceptedAnswers: ['git merge feature/footer'],
        pathKeywords: ['feature/footer'],
        hintAr: 'git merge feature/footer',
        explanationAr: 'تم الدمج بنجاح!',
      },
      {
        instructionAr: 'الخطوة 3: امسح برانش feature/footer بأمان.',
        acceptedAnswers: ['git branch -d feature/footer'],
        pathKeywords: ['feature/footer'],
        hintAr: 'git branch -d feature/footer',
        explanationAr: 'تم تنظيف البرانش المدموج.',
      },
    ],
  },
  {
    id: 'arena-12',
    code: '12',
    level: 2,
    title: "Sara & Omar's Merge Conflict",
    storyAr:
      'سارة وعمر عدلوا نفس السطر في ملف Header.jsx! سارة شغلت الدمج وظهر Conflict. فتحت الملف، اختارت الكود الصح، ومسحت علامات التعارض. فاضل تقفل الدمج.',
    repoState: { branch: 'main (MERGING)', files: ['both modified: Header.jsx'], remote: 'origin' },
    visual: { scene: 'conflict', label: 'Header.jsx (!)', target: 'Resolved ✓' },
    lessonRef: { number: 6, slug: 'git-merge-and-conflict-basics', title: 'Git Merge & Conflict Basics' },
    steps: [
      {
        instructionAr: 'الخطوة 1: راجع حالة الملفات المتعارضة.',
        acceptedAnswers: ['git status'],
        hintAr: 'git status',
        explanationAr: 'تأكدنا إن Header.jsx هو الملف المتأثر.',
      },
      {
        instructionAr: 'الخطوة 2: جهّز الملفات المحلولة للـ Commit.',
        acceptedAnswers: ['git add .', 'git add Header.jsx'],
        pathKeywords: ['Header.jsx'],
        hintAr: 'git add .',
        explanationAr: 'Git عرف إن التعارض اتحل.',
      },
      {
        instructionAr: 'الخطوة 3: اقفل الدمج بـ Commit برسالة "Resolve conflict".',
        acceptedAnswers: ['git commit -m "Resolve conflict"'],
        hintAr: 'git commit -m "Resolve conflict"',
        explanationAr: 'عاش! الـ Merge Conflict اتحل واتقفل بنجاح.',
      },
    ],
  },
  {
    id: 'arena-13',
    code: '13',
    level: 2,
    title: "Nour's Aborted Merge",
    storyAr:
      'نور دمجت برانش قديم بالغلط وظهرلها 12 Conflict مكلكعين! قررت تلغي الدمج ده دلوقتي وترجع زي ما كانت قبل ما تبدأ.',
    repoState: { branch: 'main (MERGING)', files: ['12 conflicts'], remote: 'origin' },
    visual: { scene: 'undo', label: 'MERGING (!)', target: 'Aborted Cleanly' },
    lessonRef: { number: 6, slug: 'git-merge-and-conflict-basics', title: 'Git Merge & Conflict Basics' },
    steps: [
      {
        instructionAr: 'الخطوة 1: الغي عملية الـ Merge الحالية تماماً.',
        acceptedAnswers: ['git merge --abort'],
        hintAr: 'استخدم git merge --abort.',
        explanationAr: 'رجعت نور لحالة ما قبل الدمج بأمان تام.',
      },
    ],
  },
  {
    id: 'arena-14',
    code: '14',
    level: 2,
    title: "Kamal's Urgent Hotfix Cherry-Pick",
    storyAr:
      'محمد صلح Bug خطير في برانش feature/payments جوا Commit رقمه 9f3a1c2. كمال واقف على main وعايز ياخد الـ Commit ده بس من غير ما يدمج باقي البرانش.',
    repoState: { branch: 'main', files: ['clean'], remote: 'origin' },
    visual: { scene: 'branch', label: '9f3a1c2', target: 'Cherry-picked ✓' },
    lessonRef: { number: 5, slug: 'git-branches', title: 'Git Branches' },
    steps: [
      {
        instructionAr: 'الخطوة 1: انقل الـ Commit رقم 9f3a1c2 لبرانش main.',
        acceptedAnswers: ['git cherry-pick 9f3a1c2'],
        hintAr: 'استخدم git cherry-pick متبوعاً برقم الـ Commit.',
        explanationAr: 'تم نقل تصليح الـ Bug لـ main فقط من غير سحب باقي الميزة.',
      },
    ],
  },
  {
    id: 'arena-15',
    code: '15',
    level: 2,
    title: "Mohamed's Linear Rebase",
    storyAr:
      'محمد شغال على برانش شخصي feature/cards وعايز يرص الكوميتات بتاعته في خط مستقيم فوق آخر تحديثات main بدل ما يعمل Merge Commit.',
    repoState: { branch: 'feature/cards', files: ['clean'], remote: 'origin' },
    visual: { scene: 'merge', label: 'feature/cards', target: 'Linear Rebase ✓' },
    lessonRef: { number: 6, slug: 'git-merge-and-conflict-basics', title: 'Git Merge & Conflict Basics' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اعمل Rebase للبرانش الحالي فوق main.',
        acceptedAnswers: ['git rebase main'],
        hintAr: 'git rebase main',
        explanationAr: 'تاريخ feature/cards بقى خط مستقيم نضيف فوق main.',
      },
    ],
  },
  {
    id: 'arena-16',
    code: '16',
    level: 2,
    title: "Omar's First Push Upstream",
    storyAr:
      'عمر خلص برانش feature/hero وعايز يرفعه على origin لأول مرة ويربطه كـ upstream عشان يفتح منه Pull Request على GitHub.',
    repoState: { branch: 'feature/hero', files: ['clean'], remote: 'origin' },
    visual: { scene: 'remote', label: 'feature/hero', target: 'origin/feature/hero' },
    lessonRef: { number: 10, slug: 'github-pull-requests', title: 'GitHub Pull Requests' },
    steps: [
      {
        instructionAr: 'الخطوة 1: ارفع البرانش لأول مرة مع ربط الـ upstream (-u).',
        acceptedAnswers: ['git push -u origin feature/hero', 'git push --set-upstream origin feature/hero'],
        pathKeywords: ['feature/hero'],
        hintAr: 'git push -u origin feature/hero',
        explanationAr: 'البرانش اترفع على GitHub وبقى جاهز لفتح Pull Request.',
      },
    ],
  },
  {
    id: 'arena-17',
    code: '17',
    level: 3,
    title: "Kamal's First Existing Project Upload",
    storyAr:
      'كمال عنده مشروع محلي فيه Commits جاهزة على برانش main، وعمل ريبو فاضي على https://github.com/kamal/shop.git. ساعده يربطه ويرفعه.',
    repoState: { branch: 'main', files: ['clean'], remote: 'none' },
    visual: { scene: 'remote', label: 'Local main', target: 'GitHub origin ✓' },
    lessonRef: { number: 7, slug: 'working-with-remote-repositories', title: 'Working with Remote Repositories' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اربط الريبو المحلي بالرابط https://github.com/kamal/shop.git باسم origin.',
        acceptedAnswers: ['git remote add origin https://github.com/kamal/shop.git'],
        hintAr: 'git remote add origin <url>',
        explanationAr: 'تم ربط origin بالرابط المطلوب.',
      },
      {
        instructionAr: 'الخطوة 2: تأكد من روابط الـ Remote المتصلة.',
        acceptedAnswers: ['git remote -v'],
        hintAr: 'git remote -v',
        explanationAr: 'الرابط ظاهر للـ fetch والـ push.',
      },
      {
        instructionAr: 'الخطوة 3: ارفع main لأول مرة مع -u.',
        acceptedAnswers: ['git push -u origin main'],
        hintAr: 'git push -u origin main',
        explanationAr: 'المشروع اترفع بالكامل على GitHub!',
      },
    ],
  },
  {
    id: 'arena-18',
    code: '18',
    level: 3,
    title: "Sara Clones the Team Repo",
    storyAr:
      'سارة انضمت لفريق جديد وعايزة تنزل مشروعهم من https://github.com/team/web.git على جهازها وتفتح برانش الشغل بتاعها.',
    repoState: { branch: 'none', files: [], remote: 'GitHub' },
    visual: { scene: 'remote', label: 'GitHub Cloud', target: 'Cloned Locally ✓' },
    lessonRef: { number: 8, slug: 'working-with-github-repositories', title: 'Working with GitHub Repositories' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اعمل Clone للريبو https://github.com/team/web.git.',
        acceptedAnswers: ['git clone https://github.com/team/web.git'],
        hintAr: 'git clone <url>',
        explanationAr: 'المشروع نزل على جهاز سارة في فولدر web.',
      },
    ],
  },
  {
    id: 'arena-19',
    code: '19',
    level: 3,
    title: "Mohamed Checks Updates Safely",
    storyAr:
      'محمد عايز يشوف زمايله رفعوا إيه على GitHub الصبح من غير ما يدمج أي حاجة في ملفاته حالياً، وبعدين لما يتأكد يسحب ويدمج.',
    repoState: { branch: 'main', files: ['clean'], remote: 'origin (ahead)' },
    visual: { scene: 'remote', label: 'origin/main', target: 'Fetched & Pulled ✓' },
    lessonRef: { number: 7, slug: 'working-with-remote-repositories', title: 'Working with Remote Repositories' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اسحب أخبار التحديثات من origin بدون دمج.',
        acceptedAnswers: ['git fetch origin', 'git fetch'],
        hintAr: 'استخدم git fetch origin.',
        explanationAr: 'git fetch جابلك أخبار التحديثات بأمان.',
      },
      {
        instructionAr: 'الخطوة 2: دلوقتي اسحب وادمج التحديثات في main.',
        acceptedAnswers: ['git pull origin main', 'git pull'],
        hintAr: 'git pull origin main',
        explanationAr: 'جهاز محمد بقى متزامن مع آخر نسخة على GitHub.',
      },
    ],
  },
  {
    id: 'arena-20',
    code: '20',
    level: 3,
    title: "Nour's Open Source Fork Sync",
    storyAr:
      'نور عملت Fork لمشروع Astro (https://github.com/withastro/astro.git) وعملتله Clone. دلوقتي عايزة تربط المشروع الأصلي كـ upstream وتسحب تحديثاته.',
    repoState: { branch: 'main', files: ['clean'], remote: 'origin (fork)' },
    visual: { scene: 'fork', label: 'upstream', target: 'Fork Synced ✓' },
    lessonRef: { number: 9, slug: 'github-collaboration-and-forking', title: 'GitHub Collaboration & Forking' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اربط المشروع الأصلي https://github.com/withastro/astro.git باسم upstream.',
        acceptedAnswers: ['git remote add upstream https://github.com/withastro/astro.git'],
        hintAr: 'git remote add upstream <url>',
        explanationAr: 'الـ upstream اتربط بالمشروع الأصلي.',
      },
      {
        instructionAr: 'الخطوة 2: اسحب التحديثات من upstream.',
        acceptedAnswers: ['git fetch upstream'],
        hintAr: 'git fetch upstream',
        explanationAr: 'جلبنا آخر Commits من المشروع الأصلي.',
      },
      {
        instructionAr: 'الخطوة 3: ادمج upstream/main في main عند نور.',
        acceptedAnswers: ['git merge upstream/main'],
        pathKeywords: ['upstream/main'],
        hintAr: 'git merge upstream/main',
        explanationAr: 'الـ Fork بقى متحدث بالكامل!',
      },
    ],
  },
];
