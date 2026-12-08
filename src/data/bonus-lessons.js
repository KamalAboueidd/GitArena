export const BONUS_LESSONS = {
  'git-branches': {
    badge: 'BONUS 02 · INTERMEDIATE',
    title: 'Git Cherry-pick — تنقي Commit واحد بعينه',
    conceptAr:
      'أحياناً زميلك يعمل Commit في Feature Branch فيه Bug Fix مهم ومحتاج تاخد التعديل ده بس على main من غير ما تدمج البرانش كله! هنا git cherry-pick بيخليك تنقي Commit واحد برقم الـ ID بتاعه وتطبقه في البرانش اللي واقف عليه.',
    practicalAr:
      'هات رقم الـ Commit من git log --oneline، اقف على البرانش المستهدف (مثلاً main)، وشغل git cherry-pick <commit-id>. لو حصل Conflict حله بنفس طريقة الـ Merge وبعدين كمل بـ git cherry-pick --continue.',
    comparison: {
      headers: ['Comparison', 'git merge', 'git cherry-pick'],
      rows: [
        ['What it takes', 'All commits from the entire branch', 'One specific commit by ID'],
        ['When to use', 'When a full feature is ready to join main', 'When you urgently need a single bug-fix commit'],
      ],
    },
    codeBlock: {
      label: 'Cherry-pick a hotfix commit',
      code: 'git log --oneline\n# Suppose commit 9f3a1c2 fixes a navbar crash\ngit switch main\ngit cherry-pick 9f3a1c2',
    },
  },
  'git-merge-and-conflict-basics': {
    badge: 'BONUS 01 · INTERMEDIATE',
    title: 'Git Rebase — تاريخ نظيف في خط مستقيم',
    conceptAr:
      'بدل ما git merge يعمل Merge Commit إضافي يجمع البرانشين، git rebase بياخد الـ Commits بتاعتك اللي على الـ Feature Branch ويرصها من جديد فوق آخر Commit في main، فيخلي التاريخ كله خط مستقيم نضيف! وعندنا كمان Interactive Rebase (git rebase -i) اللي بيخليك تدمج أو تعيد ترتيب Commits محلية قبل ما ترفعها.',
    practicalAr:
      'شرح الخطوات الموجودة في الكود تحت واحدة واحدة:\n• git switch feature/login : بتتنقل للبرانش الشخصي بتاعك (feature/login).\n• git fetch origin : origin هو اسم الريبو البعيد على GitHub، والأمر ده بيجيبلك آخر تحديثات زمايلك من GitHub من غير ما يغير ملفاتك.\n• git rebase origin/main : بياخد شغلك اللي على feature/login ويرصه فوق آخر تحديث وصل على main في GitHub (origin/main). ولو ظهرلك Conflict أثناء الـ rebase وحبيت تلغي وترجع زي ما كنت قبل ما تبدأ، اكتب git rebase --abort (أما لو كنت شغال بـ merge فبنكتب git merge --abort).\n• git rebase -i HEAD~3 : HEAD هو آخر Commit أنت واقف عليه، و HEAD~3 معناها "آخر 3 Commits عملتهم". الـ -i بتفتحلك شاشة تعدل أو تدمج بيها آخر 3 Commits قبل ما ترفعهم.\n\nإمتى تستخدم Rebase أصلاً؟ لما تكون شغال على فرع جانبي شخصي (Feature Branch) وعايز تحدثه بآخر التغييرات من main من غير ما تعمل فوضى أو Merge Commits زيادة في التاريخ!\n\nتحذير مهم: استخدم git rebase على البرانش الشخصي بتاعك قبل ما ترفعه بس! أوعى تعمل Rebase لبرانش مشترك (زي main) عشان بيعيد كتابة التاريخ وهيسبب تعارضات لفريقك.',
    comparison: {
      headers: ['Comparison', 'git merge', 'git rebase'],
      rows: [
        ['History style', 'Preserves branching & creates a merge commit', 'Linear, clean history without merge commits'],
        ['Safe on shared branches?', 'Yes, always safe', 'No — only rebase local/personal branches'],
      ],
    },
    codeBlock: {
      label: 'Rebase local feature branch onto main',
      code: 'git switch feature/login\ngit fetch origin\ngit rebase origin/main\n# Interactive rebase for last 3 local commits:\ngit rebase -i HEAD~3',
    },
  },
  'working-with-github-repositories': {
    badge: 'BONUS 03 · GITHUB PAGES',
    title: 'GitHub Pages — انشر موقعك مجاناً في دقيقة',
    conceptAr:
      'GitHub Pages هي خدمة مجانية جوا GitHub بتخليك تنشر أي موقع Static (HTML/CSS/JS أو Astro أو React) أونلاين مباشرة من ملفات الـ Repository بتاعك على رابط زي username.github.io/project-name.',
    practicalAr:
      'ارفع ملفات موقعك (وخاصة index.html في الجذر أو في فولدر docs/) على برانش main، وبعدين افتح Settings -> Pages في الريبو، اختار Deploy from a branch وحدد main واضغط Save.',
    comparison: {
      headers: ['Step', 'Where', 'Action'],
      rows: [
        ['1. Push code', 'Terminal', 'Push your static site (with index.html) to main'],
        ['2. Enable Pages', 'GitHub -> Settings -> Pages', 'Select Source: Deploy from branch (main)'],
        ['3. Go Live', 'GitHub Actions / Pages', 'Wait ~30 seconds and open your live .github.io URL'],
      ],
    },
    codeBlock: {
      label: 'Push portfolio site for GitHub Pages',
      code: 'git add .\ngit commit -m "Ready for GitHub Pages deployment"\ngit push origin main',
    },
  },
};
