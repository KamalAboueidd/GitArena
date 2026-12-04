export const MINI_PRACTICE = {
  'introduction-to-git-and-github': {
    title: 'Mini Practice — فكّر صح في Git و GitHub',
    scenario: 'أنت لسه بادئ مشروع Portfolio جديد على جهازك، والنت فصل عندك في البيت.',
    tasks: [
      'حدد هل تقدر تسجل Commits على جهازك من غير إنترنت؟',
      'حدد إيه الأداة اللي بتشتغل محلياً وإيه المنصة اللي بترفع عليها الشغل.',
    ],
    question: 'أي عبارة صح لو النت فاصل؟',
    options: [
      'أقدر أستخدم Git محلياً وأعمل Commits عادي، ولما النت يرجع أرفع على GitHub.',
      'مش هقدر أستخدم Git خالص لأن Git محتاج إنترنت.',
    ],
    correctIndex: 0,
    solutionCommands: 'git --version\ngit status',
    explanationAr: 'Git أداة Local بتشتغل 100% Offline على جهازك؛ GitHub هو المنصة السحابية اللي بنرفع عليها لما يكون فيه إنترنت.',
  },
  'git-installation-and-setup': {
    title: 'Mini Practice — جهّز هويتك في Git',
    scenario: 'ثبت Git على جهاز جديد وعايز تضبط اسمك وإيميلك والبرانش الافتراضي main.',
    tasks: [
      'اتأكد من نسخة Git المتثبتة.',
      'اضبط الـ user.name والـ user.email بشكل Global.',
      'خلي البرانش الافتراضي main وتأكد من الإعدادات.',
    ],
    solutionCommands: 'git --version\ngit config --global user.name "Kamal Eid"\ngit config --global user.email "kamal@example.com"\ngit config --global init.defaultBranch main\ngit config --list',
    explanationAr: 'إعدادات --global بتتعمل مرة واحدة في الجهاز، وinit.defaultBranch main بيخلي أي ريبو جديد يبدأ ببرانش main.',
  },
  'creating-and-initializing-repositories': {
    title: 'Mini Practice — ابدأ مشروع React جديد',
    scenario: 'عندك فولدر مشروع اسمه my-react-app على جهازك وعايز تحوله لـ Git Repository وتربطه بـ GitHub.',
    tasks: [
      'حوّل الفولدر لـ Git Repository.',
      'اربطه برابط GitHub كـ origin.',
      'اتأكد إن الرابط اتربط صح.',
    ],
    solutionCommands: 'cd my-react-app\ngit init\ngit remote add origin https://github.com/user/my-react-app.git\ngit remote -v',
    explanationAr: 'git init بينشئ فولدر .git المخفي، و git remote add origin بيربطه بالسيرفر، و git remote -v بيتأكد من الرابط.',
  },
  'basic-git-commands': {
    title: 'Mini Practice — احفظ أول تعديلاتك في App.jsx',
    scenario: 'أنت عدّلت ملف src/App.jsx في مشروع React وعايز تراجع التعديل وتحفظه في التاريخ.',
    tasks: [
      'شوف حالة الملفات المتعدلة.',
      'ضيف ملف src/App.jsx للـ Staging Area.',
      'اعمل Commit برسالة واضحة.',
    ],
    solutionCommands: 'git status\ngit add src/App.jsx\ngit commit -m "Update application homepage"',
    explanationAr: 'git status بيوريك الملفات المتعدلة، git add بينقلها للـ Staging Area، و git commit بيسجلها في تاريخ المشروع.',
  },
  'git-branches': {
    title: 'Mini Practice — اعمل Feature Branch للـ Navbar',
    scenario: 'عايز تبني Navbar جديد في موقع Astro من غير ما تلمس برانش main.',
    tasks: [
      'أنشئ برانش جديد باسم feature/navbar واتنقل ليه في أمر واحد.',
      'بعد ما تخلص، ارجع لـ main وادمج البرانش الجديد.',
      'امسح برانش feature/navbar بعد الدمج.',
    ],
    solutionCommands: 'git switch -c feature/navbar\ngit switch main\ngit merge feature/navbar\ngit branch -d feature/navbar',
    explanationAr: 'git switch -c بينشئ وينقلك في خطوة واحدة، وبعد الدمج في main بنمسح البرانش بأمر git branch -d.',
  },
  'git-merge-and-conflict-basics': {
    title: 'Mini Practice — حل Merge Conflict بأمان',
    scenario: 'وأنت بتدمج feature-ui في main ظهرلك Conflict في ملف Header.jsx.',
    tasks: [
      'اعرف أنهي ملفات فيها تعارض.',
      'بعد ما تمسح علامات <<<<<<< و ======= و >>>>>>> وتختار الكود الصح، كمل الدمج.',
    ],
    solutionCommands: 'git status\n# Edit Header.jsx & remove conflict markers\ngit add .\ngit commit -m "Resolve merge conflict in Header"',
    explanationAr: 'بعد تعديل الملف ومسح علامات التعارض، لازم تعمل git add . عشان تبلغ Git إن الملف اتحل، وبعدين git commit.',
  },
  'working-with-remote-repositories': {
    title: 'Mini Practice — شيك على تحديثات الفريق قبل الرفع',
    scenario: 'زمايلك رفعوا تعديلات على GitHub وأنت عايز تشوفها الأول من غير ما تدمجها فوراً في ملفاتك.',
    tasks: [
      'اسحب أخبار التحديثات من origin بدون دمج.',
      'ادمج التحديثات في main وارفع شغلك.',
    ],
    solutionCommands: 'git fetch origin\ngit pull origin main\ngit push origin main',
    explanationAr: 'git fetch بينزل التحديثات للمعاينة بدون لمس ملفاتك، أما git pull فبينزل ويدمج، وبعدها git push بيرفع شغلك.',
  },
  'working-with-github-repositories': {
    title: 'Mini Practice — نزل مشروع Open Source وشوف تاريخه',
    scenario: 'لقيت ريبو موقع Portfolio عجبك على GitHub وعايز تنزله على جهازك.',
    tasks: [
      'اعمل Clone للريبو على جهازك.',
      'ادخل جوا فولدر المشروع واعرض آخر 5 Commits.',
    ],
    solutionCommands: 'git clone https://github.com/user/portfolio.git\ncd portfolio\ngit log --oneline -n 5',
    explanationAr: 'git clone بينزل الريبو كامل، ومتنساش تدخل جوا الفولدر بأمر cd قبل تشغيل أي أمر Git.',
  },
  'github-collaboration-and-forking': {
    title: 'Mini Practice — حدّث الـ Fork بتاعك من المشروع الأصلي',
    scenario: 'عملت Fork لمشروع Open Source، والمشروع الأصلي نزله تحديثات جديدة.',
    tasks: [
      'اربط المشروع الأصلي باسم upstream.',
      'اسحب تحديثات upstream وادمجها في main عندك.',
    ],
    solutionCommands: 'git remote add upstream https://github.com/org/original-repo.git\ngit fetch upstream\ngit switch main\ngit merge upstream/main',
    explanationAr: 'origin دايماً بيشاور على نسختك (الـ Fork)، و upstream بيشاور على المشروع الأصلي عشان تفضل محدث.',
  },
  'github-pull-requests': {
    title: 'Mini Practice — جهّز برانش لفتح Pull Request',
    scenario: 'خلصت ميزة البحث في برانش feature/search وعايز تفتح Pull Request على GitHub.',
    tasks: [
      'احفظ تعديلاتك في Commit.',
      'ارفع البرانش لـ GitHub عشان يظهرلك زرار Compare & pull request.',
    ],
    solutionCommands: 'git add .\ngit commit -m "Add instant search modal"\ngit push -u origin feature/search',
    explanationAr: 'أمر git push -u origin feature/search بيرفع البرانش لأول مرة وبيفتحلك إمكانية إنشاء Pull Request على GitHub.',
  },
  'github-issues-and-discussions': {
    title: 'Mini Practice — اربط الـ Commit أو الـ PR بـ Issue',
    scenario: 'عندك Bug متسجل في GitHub Issue رقم #18 وخلصت حله في الـ PR.',
    question: 'إيه الجملة اللي تكتبها في وصف الـ Pull Request عشان يقفل Issue #18 أوتوماتيك لما يتدمج؟',
    options: [
      'Closes #18',
      'Delete #18',
    ],
    correctIndex: 0,
    solutionCommands: 'git commit -m "Fix mobile menu overflow (Closes #18)"',
    explanationAr: 'كلمات زي Closes #18 أو Fixes #18 في وصف الـ PR بتربط الـ PR بالـ Issue وتقفله أوتوماتيك وقت الدمج.',
  },
  'readme-and-gitignore': {
    title: 'Mini Practice — احمي ملف .env لو اترفع بالغلط',
    scenario: 'عملت Commit لملف .env بالغلط قبل ما تضيفه في .gitignore.',
    tasks: [
      'وقف تتبع ملف .env في Git من غير ما يتمسح من جهازك.',
      'ضيف .env جوا .gitignore واحفظ Commit.',
    ],
    solutionCommands: 'git rm --cached .env\n# Add .env to .gitignore\ngit add .gitignore\ngit commit -m "Stop tracking .env and ignore it"',
    explanationAr: 'خيار --cached بيشيل الملف من ذاكرة Git بس ويسيبه موجود على جهازك، وبعدها .gitignore بيحميه من التتبع.',
  },
  'undoing-changes-and-fixing-mistakes': {
    title: 'Mini Practice — تراجع عن تعديل محلي أو آخر Commit',
    scenario: 'عملت git add لملف غلط وعايز تطلعه من الـ Staging Area من غير ما تضيع تعديلاتك جواه.',
    tasks: [
      'طلع ملف src/styles.css من الـ Staging Area.',
      'اتأكد إن تعديلاتك لسه موجودة في الـ Working Directory.',
    ],
    solutionCommands: 'git restore --staged src/styles.css\ngit status',
    explanationAr: 'git restore --staged بيفك الـ Staging Area بس ومش بيمسح شغلك من الملف.',
  },
  'git-stash': {
    title: 'Mini Practice — خبّي شغلك مؤقتاً وارجعله',
    scenario: 'شغال في صفحة About ولسه ما خلصتش، ومحتاج تروح main تصلح غلطة بسرعة.',
    tasks: [
      'خزن تعديلاتك المؤقتة باسم واضح.',
      'بعد ما تخلص وترجع للبرانش، رجع التعديلات وامسحها من الـ Stash.',
    ],
    solutionCommands: 'git stash push -m "WIP about page"\n# switch, fix, and switch back\ngit stash pop',
    explanationAr: 'git stash push -m بيحفظ الشغل باسم واضح، و git stash pop بيرجعه ويفضي الـ Stash.',
  },
  'git-tags-and-releases': {
    title: 'Mini Practice — أطلق أول نسخة v1.0.0 من مشروعك',
    scenario: 'خلصت النسخة الأولى من مشروعك وعايز تعلمها بـ Annotated Tag وترفعها لـ GitHub.',
    tasks: [
      'أنشئ Annotated Tag باسم v1.0.0.',
      'ارفع الـ Tag لـ GitHub.',
    ],
    solutionCommands: 'git tag -a v1.0.0 -m "First stable release"\ngit push origin v1.0.0',
    explanationAr: 'الـ Annotated Tag (-a) بيحفظ رسالة وتاريخ الإصدار، و git push origin v1.0.0 بيرفعه عشان تعمل منه Release.',
  },
  'github-authentication': {
    title: 'Mini Practice — اختبر اتصال الـ SSH مع GitHub',
    scenario: 'عملت مفتاح SSH جديد وضفت الـ .pub في حسابك على GitHub.',
    tasks: [
      'اختبر الاتصال مع GitHub من الـ Terminal.',
      'حوّل رابط origin في مشروعك من HTTPS إلى SSH.',
    ],
    solutionCommands: 'ssh -T git@github.com\ngit remote set-url origin git@github.com:user/repo.git',
    explanationAr: 'ssh -T بيتأكد إن المفتاح مقبول، و remote set-url بيحول المشروع لاستخدام SSH بدون باسورد.',
  },
  'common-git-errors-and-solutions': {
    title: 'Mini Practice — حل رفض الـ Push (Non-Fast-Forward)',
    scenario: 'حاولت تعمل git push origin main وظهرلك خطأ failed to push some refs لأن GitHub عليه Commits أحدث.',
    tasks: [
      'اسحب التحديثات الجديدة وادمجها في جهازك.',
      'ارفع التعديلات تاني.',
    ],
    solutionCommands: 'git pull origin main\ngit push origin main',
    explanationAr: 'الخطأ ده بيحصل لما السيرفر يكون سابك بـ Commits؛ الحل الطبيعي تسحبها بـ git pull وبعدين تعمل git push.',
  },
  'common-git-workflows': {
    title: 'Mini Practice — دورة عمل كاملة من الصفر للـ PR',
    scenario: 'هتبدأ ميزة جديدة في مشروع شغال عليه مع فريقك.',
    tasks: [
      'حدث main لآخر نسخة.',
      'افتح برانش feature/footer، اعمل Commit، وارفعه للـ PR.',
    ],
    solutionCommands: 'git switch main\ngit pull origin main\ngit switch -c feature/footer\ngit add .\ngit commit -m "Add responsive footer"\ngit push -u origin feature/footer',
    explanationAr: 'دي الدورة القياسية لأي فريق: تسحب أحدث main -> تفتح برانش -> تعدل وتحفظ -> ترفع وتفتح Pull Request.',
  },
};
