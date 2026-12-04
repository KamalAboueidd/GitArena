export const ARENA_PART_3 = [
  {
    id: 'arena-21',
    code: '21',
    level: 3,
    title: "Kamal Switches Remote to SSH",
    storyAr:
      'كمال زهق من كتابة الـ Token مع HTTPS، وعمل SSH Key. عايز يحوّل رابط origin بتاع مشروعه إلى git@github.com:kamal/app.git.',
    repoState: { branch: 'main', files: ['clean'], remote: 'https://...' },
    visual: { scene: 'ssh', label: 'HTTPS -> SSH', target: 'SSH Connected ✓' },
    lessonRef: { number: 16, slug: 'github-authentication', title: 'GitHub Authentication' },
    steps: [
      {
        instructionAr: 'الخطوة 1: غيّر رابط origin إلى git@github.com:kamal/app.git.',
        acceptedAnswers: ['git remote set-url origin git@github.com:kamal/app.git'],
        hintAr: 'استخدم git remote set-url origin <ssh-url>.',
        explanationAr: 'تم تحويل المشروع لاستخدام SSH.',
      },
      {
        instructionAr: 'الخطوة 2: اختبر اتصال الـ SSH مع GitHub.',
        acceptedAnswers: ['ssh -T git@github.com'],
        hintAr: 'ssh -T git@github.com (حرف T كبير).',
        explanationAr: 'GitHub أكد نجاح المصادقة بمفتاح الـ SSH!',
      },
    ],
  },
  {
    id: 'arena-22',
    code: '22',
    level: 3,
    title: "Sara's Clean PR Preparation",
    storyAr:
      'سارة خلصت تعديل صفحة About في برانش feature/about وعايزة تحفظ الكوميت وترفع البرانش عشان تفتح Pull Request يغلق Issue #12.',
    repoState: { branch: 'feature/about', files: ['M src/pages/about.astro'], remote: 'origin' },
    visual: { scene: 'pr', label: 'feature/about', target: 'PR Ready ✓' },
    lessonRef: { number: 10, slug: 'github-pull-requests', title: 'GitHub Pull Requests' },
    steps: [
      {
        instructionAr: 'الخطوة 1: جهّز كل التعديلات للـ Commit.',
        acceptedAnswers: ['git add .', 'git add src/pages/about.astro'],
        pathKeywords: ['src/pages/about.astro'],
        hintAr: 'git add .',
        explanationAr: 'الملف اتجهز في الـ Staging Area.',
      },
      {
        instructionAr: 'الخطوة 2: اعمل Commit برسالة "Update about page (Closes #12)".',
        acceptedAnswers: ['git commit -m "Update about page (Closes #12)"'],
        hintAr: 'git commit -m "Update about page (Closes #12)"',
        explanationAr: 'ربطنا الكوميت بـ Issue #12.',
      },
      {
        instructionAr: 'الخطوة 3: ارفع البرانش لـ origin مع -u.',
        acceptedAnswers: ['git push -u origin feature/about'],
        pathKeywords: ['feature/about'],
        hintAr: 'git push -u origin feature/about',
        explanationAr: 'تقدر تفتح الـ PR دلوقتي وأول ما يتدمج هيقفل Issue #12 أوتوماتيك!',
      },
    ],
  },
  {
    id: 'arena-23',
    code: '23',
    level: 3,
    title: "Omar's GitHub Pages Deploy",
    storyAr:
      'عمر بنى موقع Portfolio بسيط بملف index.html وعايز يحفظ تعديله الأخير ويرفعه على main عشان يتنشر أوتوماتيك على GitHub Pages.',
    repoState: { branch: 'main', files: ['M index.html'], remote: 'origin' },
    visual: { scene: 'remote', label: 'index.html', target: 'github.io Live ✓' },
    lessonRef: { number: 8, slug: 'working-with-github-repositories', title: 'Working with GitHub Repositories' },
    steps: [
      {
        instructionAr: 'الخطوة 1: جهز ملف index.html.',
        acceptedAnswers: ['git add index.html', 'git add .'],
        pathKeywords: ['index.html'],
        hintAr: 'git add index.html',
        explanationAr: 'تم تجهيز الملف.',
      },
      {
        instructionAr: 'الخطوة 2: اعمل Commit برسالة "Deploy portfolio".',
        acceptedAnswers: ['git commit -m "Deploy portfolio"'],
        hintAr: 'git commit -m "Deploy portfolio"',
        explanationAr: 'تم حفظ النسخة.',
      },
      {
        instructionAr: 'الخطوة 3: ارفع على origin main.',
        acceptedAnswers: ['git push origin main', 'git push'],
        hintAr: 'git push origin main',
        explanationAr: 'موقع عمر هيتحدث على GitHub Pages خلال ثواني!',
      },
    ],
  },
  {
    id: 'arena-24',
    code: '24',
    level: 4,
    title: "Mohamed's Urgent Stash Rescue",
    storyAr:
      'محمد نص شغله في برانش feature/cart لسه بايظ ومش جاهز للـ Commit، وجاله اتصال إن فيه غلطة على main لازم تتصلح فوراً! ساعده يخبي شغله ويرجعله بعدين.',
    repoState: { branch: 'feature/cart', files: ['M Cart.jsx (WIP)'], remote: 'origin' },
    visual: { scene: 'stash', label: 'WIP Cart.jsx', target: 'Stashed & Popped ✓' },
    lessonRef: { number: 14, slug: 'git-stash', title: 'Git Stash' },
    steps: [
      {
        instructionAr: 'الخطوة 1: خبي التعديلات المؤقتة باسم "WIP cart".',
        acceptedAnswers: ['git stash push -m "WIP cart"', 'git stash'],
        hintAr: 'git stash push -m "WIP cart"',
        explanationAr: 'الشغل اتشال في الدرج بأمان.',
      },
      {
        instructionAr: 'الخطوة 2: اتنقل لبرانش main عشان تصلح المشكلة.',
        acceptedAnswers: ['git switch main', 'git checkout main'],
        hintAr: 'git switch main',
        explanationAr: 'اتنقلنا لـ main بنظافة.',
      },
      {
        instructionAr: 'الخطوة 3: بعد ما خلصت ورجعت feature/cart، استرجع شغلك وامسحه من الـ Stash.',
        acceptedAnswers: ['git stash pop'],
        hintAr: 'استخدم git stash pop.',
        explanationAr: 'شغل محمد رجع زي ما كان بالظبط!',
      },
    ],
  },
  {
    id: 'arena-25',
    code: '25',
    level: 4,
    title: "Kamal's Typo in Last Commit",
    storyAr:
      'كمال لسه عامل Commit محلي (ولسه ما عملش Push) بس كتب الرسالة غلط "Ad header". عايز يعدل رسالة آخر Commit من غير ما يعمل Commit جديد.',
    repoState: { branch: 'main', files: ['clean (local commit)'], remote: 'origin' },
    visual: { scene: 'undo', label: '"Ad header"', target: '"Add header" ✓' },
    lessonRef: { number: 13, slug: 'undoing-changes-and-fixing-mistakes', title: 'Undoing Changes & Fixing Mistakes' },
    steps: [
      {
        instructionAr: 'الخطوة 1: عدّل رسالة آخر Commit لـ "Add header".',
        acceptedAnswers: ['git commit --amend -m "Add header"'],
        hintAr: 'استخدم git commit --amend -m "Add header".',
        explanationAr: 'اتصلحت رسالة الكوميت الأخير في مكانه!',
      },
    ],
  },
  {
    id: 'arena-26',
    code: '26',
    level: 4,
    title: "The Midnight Production Revert",
    storyAr:
      'الساعة 12 بالليل، Commit برقم e4f8a10 اترفع على main بالفعل وبوظ صفحة الدفع! ممنوع نعيد كتابة التاريخ لأن الفريق كله سحب الكود. اعكس تأثير الكوميت بأمان.',
    repoState: { branch: 'main', files: ['pushed: e4f8a10'], remote: 'origin' },
    visual: { scene: 'undo', label: 'Bug e4f8a10', target: 'Safe Revert ✓' },
    lessonRef: { number: 13, slug: 'undoing-changes-and-fixing-mistakes', title: 'Undoing Changes & Fixing Mistakes' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اعمل Commit عكسي آمن يلغي تأثير e4f8a10.',
        acceptedAnswers: ['git revert e4f8a10'],
        hintAr: 'استخدم git revert e4f8a10.',
        explanationAr: 'git revert أنشأ Commit جديد يعكس الغلطة من غير ما يكسر تاريخ الفريق.',
      },
      {
        instructionAr: 'الخطوة 2: ارفع التعديل لـ origin main.',
        acceptedAnswers: ['git push origin main', 'git push'],
        hintAr: 'git push origin main',
        explanationAr: 'الإنتاج رجع يشتغل تاني بأمان!',
      },
    ],
  },
  {
    id: 'arena-27',
    code: '27',
    level: 4,
    title: "Nour's Detached HEAD Rescue",
    storyAr:
      'نور عملت checkout على رقم Commit قديم عشان تتفرج عليه، فGit قالها إنها في حالة "Detached HEAD"! ساعدها ترجع لبرانش main بأمان.',
    repoState: { branch: 'HEAD detached at 7c12a01', files: ['clean'], remote: 'origin' },
    visual: { scene: 'error', label: 'Detached HEAD (!)', target: 'Back on main ✓' },
    lessonRef: { number: 17, slug: 'common-git-errors-and-solutions', title: 'Common Git Errors & Solutions' },
    steps: [
      {
        instructionAr: 'الخطوة 1: ارجع لبرانش main.',
        acceptedAnswers: ['git switch main', 'git checkout main'],
        hintAr: 'git switch main',
        explanationAr: 'نور خرجت من Detached HEAD ورجعت بأمان لـ main.',
      },
    ],
  },
  {
    id: 'arena-28',
    code: '28',
    level: 4,
    title: "Sara's Rejected Non-Fast-Forward Push",
    storyAr:
      'سارة عملت git push origin main فاترُفض برسالة "failed to push some refs (non-fast-forward)" لأن كمال رفع قبلها بدقيقتين. حل المشكلة بأمان.',
    repoState: { branch: 'main', files: ['local ahead + remote ahead'], remote: 'origin' },
    visual: { scene: 'error', label: 'Push Rejected (!)', target: 'Pulled & Pushed ✓' },
    lessonRef: { number: 17, slug: 'common-git-errors-and-solutions', title: 'Common Git Errors & Solutions' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اسحب تحديثات كمال من origin main الأول.',
        acceptedAnswers: ['git pull origin main', 'git pull'],
        hintAr: 'git pull origin main',
        explanationAr: 'تم دمج تحديثات كمال مع شغل سارة.',
      },
      {
        instructionAr: 'الخطوة 2: دلوقتي ارفع شغلك لـ origin main.',
        acceptedAnswers: ['git push origin main', 'git push'],
        hintAr: 'git push origin main',
        explanationAr: 'الـ Push نجح من غير استخدام --force الخطير!',
      },
    ],
  },
  {
    id: 'arena-29',
    code: '29',
    level: 4,
    title: "Kamal's v1.0.0 Production Release",
    storyAr:
      'الفريق خلص أول نسخة مستقرة من GitCamp! كمال عايز يعمل Annotated Tag باسم v1.0.0 برسالة "First stable release" ويرفعه لـ GitHub.',
    repoState: { branch: 'main', files: ['release ready'], remote: 'origin' },
    visual: { scene: 'tag', label: 'v1.0.0', target: 'Tag Pushed ✓' },
    lessonRef: { number: 15, slug: 'git-tags-and-releases', title: 'Git Tags & Releases' },
    steps: [
      {
        instructionAr: 'الخطوة 1: أنشئ Annotated Tag باسم v1.0.0 برسالة "First stable release".',
        acceptedAnswers: ['git tag -a v1.0.0 -m "First stable release"'],
        hintAr: 'git tag -a v1.0.0 -m "First stable release"',
        explanationAr: 'تم إنشاء التاج بالتاريخ والرسالة.',
      },
      {
        instructionAr: 'الخطوة 2: ارفع التاج v1.0.0 لـ origin.',
        acceptedAnswers: ['git push origin v1.0.0', 'git push origin --tags'],
        hintAr: 'git push origin v1.0.0',
        explanationAr: 'التاج وصل GitHub وجاهز تنشر منه Release!',
      },
    ],
  },
  {
    id: 'arena-30',
    code: '30',
    level: 4,
    title: "The Complete Team Boss Challenge",
    storyAr:
      'التحدي الأخير! شغال مع الفريق على main: اسحب آخر تحديثات، افتح برانش feature/arena، احفظ تعديلاتك، وارفعه لفتح Pull Request!',
    repoState: { branch: 'main', files: ['ready for final boss'], remote: 'origin' },
    visual: { scene: 'workflow', label: 'pull -> branch -> PR', target: 'Git Master ✓' },
    lessonRef: { number: 18, slug: 'common-git-workflows', title: 'Common Git Workflows' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اسحب أحدث تعديلات main.',
        acceptedAnswers: ['git pull origin main', 'git pull'],
        hintAr: 'git pull origin main',
        explanationAr: 'بدأنا من أحدث نسخة.',
      },
      {
        instructionAr: 'الخطوة 2: أنشئ برانش feature/arena واتنقل ليه.',
        acceptedAnswers: ['git switch -c feature/arena', 'git checkout -b feature/arena'],
        pathKeywords: ['feature/arena'],
        hintAr: 'git switch -c feature/arena',
        explanationAr: 'فتحنا مسار الميزة الجديد.',
      },
      {
        instructionAr: 'الخطوة 3: جهّز كل الملفات للـ Commit.',
        acceptedAnswers: ['git add .', 'git add -A'],
        hintAr: 'git add .',
        explanationAr: 'كل التعديلات جاهزة.',
      },
      {
        instructionAr: 'الخطوة 4: احفظ Commit برسالة "Add GitArena" وارفع البرانش (اكتب أمر الـ Commit الأول).',
        acceptedAnswers: ['git commit -m "Add GitArena"'],
        hintAr: 'git commit -m "Add GitArena"',
        explanationAr: 'تم حفظ الكوميت!',
      },
      {
        instructionAr: 'الخطوة 5: ارفع feature/arena لـ origin مع -u.',
        acceptedAnswers: ['git push -u origin feature/arena'],
        pathKeywords: ['feature/arena'],
        hintAr: 'git push -u origin feature/arena',
        explanationAr: 'مبروك يا بطل! خلصت تحدي الفريق.',
      },
    ],
  },
  {
    id: 'arena-31',
    code: '31',
    level: 1,
    title: "Nour's Soft Reset Redo",
    storyAr:
      'نور عملت Commit محلي برسالة مش واضحة وعايزة تفك آخر Commit وترجع الملفات للـ Staging Area عشان تعيد صياغته من غير ما تمسح شغلها.',
    repoState: { branch: 'main', files: ['local commit'], remote: 'origin' },
    visual: { scene: 'undo', label: 'HEAD~1', target: 'Staged Again ✓' },
    lessonRef: { number: 13, slug: 'undoing-changes-and-fixing-mistakes', title: 'Undoing Changes & Fixing Mistakes' },
    steps: [
      {
        instructionAr: 'الخطوة 1: فك آخر Commit مع إبقاء التعديلات في الـ Staging Area (--soft).',
        acceptedAnswers: ['git reset --soft HEAD~1'],
        hintAr: 'git reset --soft HEAD~1',
        explanationAr: 'الـ Commit اتفك والملفات فضلت جاهزة في الـ Staging Area.',
      },
      {
        instructionAr: 'الخطوة 2: اعمل Commit جديد برسالة "Improve hero spacing".',
        acceptedAnswers: ['git commit -m "Improve hero spacing"'],
        hintAr: 'git commit -m "Improve hero spacing"',
        explanationAr: 'الكوميت اتسجل برسالة واضحة!',
      },
    ],
  },
  {
    id: 'arena-32',
    code: '32',
    level: 2,
    title: "Mohamed Discards Broken CSS",
    storyAr:
      'محمد جرب تعديل عشوائي في ملف styles.css وبوظ التصميم خالص (ولسه ما عملش git add). عايز يرجع الملف لآخر حالة نظيفة.',
    repoState: { branch: 'feature/ui', files: ['M styles.css'], remote: 'origin' },
    visual: { scene: 'undo', label: 'Dirty styles.css', target: 'Restored ✓' },
    lessonRef: { number: 13, slug: 'undoing-changes-and-fixing-mistakes', title: 'Undoing Changes & Fixing Mistakes' },
    steps: [
      {
        instructionAr: 'الخطوة 1: الغي التعديلات غير المتجهزة في styles.css.',
        acceptedAnswers: ['git restore styles.css', 'git checkout -- styles.css'],
        pathKeywords: ['styles.css'],
        hintAr: 'git restore styles.css',
        explanationAr: 'الملف رجع لآخر Commit نظيف فوراً!',
      },
    ],
  },
  {
    id: 'arena-33',
    code: '33',
    level: 3,
    title: "Kamal's Unrelated Histories Fix",
    storyAr:
      'كمال ربط مشروع محلي بريبو GitHub كان فيه README من الأول، فلما عمل pull رفض الدمج برسالة "refusing to merge unrelated histories". حلها.',
    repoState: { branch: 'main', files: ['unrelated histories'], remote: 'origin' },
    visual: { scene: 'error', label: 'Unrelated (!)', target: 'Merged ✓' },
    lessonRef: { number: 17, slug: 'common-git-errors-and-solutions', title: 'Common Git Errors & Solutions' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اسحب من origin main مع السماح بدمج التاريخين.',
        acceptedAnswers: ['git pull origin main --allow-unrelated-histories'],
        hintAr: 'ضيف --allow-unrelated-histories لأمر git pull origin main.',
        explanationAr: 'تم دمج التاريخين بنجاح!',
      },
    ],
  },
  {
    id: 'arena-34',
    code: '34',
    level: 3,
    title: "Sara's Stash List & Cleanup",
    storyAr:
      'سارة خزنت 3 Stashes قديمة ومش فاكرة جواهم إيه، وعايزة تعرض القائمة وبعدين تمسح آخر Stash مش محتاجاه.',
    repoState: { branch: 'main', files: ['3 stashes saved'], remote: 'origin' },
    visual: { scene: 'stash', label: 'stash@{0..2}', target: 'Cleaned ✓' },
    lessonRef: { number: 14, slug: 'git-stash', title: 'Git Stash' },
    steps: [
      {
        instructionAr: 'الخطوة 1: اعرض قائمة كل الـ Stashes المحفوظة.',
        acceptedAnswers: ['git stash list'],
        hintAr: 'git stash list',
        explanationAr: 'ظهرت قائمة الـ Stashes.',
      },
      {
        instructionAr: 'الخطوة 2: امسح آخر Stash من القائمة من غير ما تطبقه.',
        acceptedAnswers: ['git stash drop'],
        hintAr: 'git stash drop',
        explanationAr: 'اتمسح العنصر بنجاح.',
      },
    ],
  },
  {
    id: 'arena-35',
    code: '35',
    level: 4,
    title: "Omar's Minor v1.1.0 Update",
    storyAr:
      'عمر ضاف ميزة جديدة متوافقة مع الإصدار القديم. عايز يعمل Lightweight Tag باسم v1.1.0 ويرفع كل الـ Tags لـ origin.',
    repoState: { branch: 'main', files: ['new feature ready'], remote: 'origin' },
    visual: { scene: 'tag', label: 'v1.1.0', target: 'All Tags Pushed ✓' },
    lessonRef: { number: 15, slug: 'git-tags-and-releases', title: 'Git Tags & Releases' },
    steps: [
      {
        instructionAr: 'الخطوة 1: أنشئ Lightweight Tag باسم v1.1.0.',
        acceptedAnswers: ['git tag v1.1.0'],
        hintAr: 'git tag v1.1.0',
        explanationAr: 'تم إنشاء التاج محلياً.',
      },
      {
        instructionAr: 'الخطوة 2: ارفع كل الـ Tags لـ origin مرة واحدة.',
        acceptedAnswers: ['git push origin --tags', 'git push --tags'],
        hintAr: 'git push origin --tags',
        explanationAr: 'كل الـ Tags اترفعت لـ GitHub!',
      },
    ],
  },
  {
    id: 'arena-36',
    code: '36',
    level: 4,
    title: "Kamal's Interactive Squash Prep",
    storyAr:
      'كمال عمل 3 Commits صغيرة ("wip 1", "wip 2", "fix") على برانشه المحلي وعايز يفتح Interactive Rebase على آخر 3 Commits عشان يرتبهم.',
    repoState: { branch: 'feature/clean', files: ['3 local commits'], remote: 'origin' },
    visual: { scene: 'workflow', label: 'rebase -i HEAD~3', target: 'Clean History ✓' },
    lessonRef: { number: 6, slug: 'git-merge-and-conflict-basics', title: 'Git Merge & Conflict Basics' },
    steps: [
      {
        instructionAr: 'الخطوة 1: افتح Interactive Rebase لآخر 3 Commits محلية.',
        acceptedAnswers: ['git rebase -i HEAD~3'],
        hintAr: 'git rebase -i HEAD~3',
        explanationAr: 'الـ Interactive Rebase بيخليك تدمج وتنظم الكوميتات قبل الرفع!',
      },
    ],
  },
];
