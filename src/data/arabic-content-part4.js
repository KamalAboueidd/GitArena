export const ARABIC_CONTENT_PART_4 = {
  'git-rebase-and-interactive-rebase': {
    whyTitleAr: 'ليه بنحتاج Rebase وإمتى نستخدمه بدل Merge؟',
    introAr:
      'أمر git rebase بيخليك تاخد الـ Commits اللي عملتها على فرعك وتنقلها فوق أحدث نقطة في main، وكأنك لسه بادئ شغلك من اللحظة دي بالظبط.',
    whyUseAr:
      'عشان يخلي تاريخ المشروع (Git History) خط مستقيم ونضيف من غير عقد merge كتير، وكمان يخليك تدمج أو تعدل رسايل الـ Commits العشوائية قبل ما تفتح Pull Request.',
    conceptAr:
      'تخيل إنك بتبني دور تاني على عمارة، وفي نفس الوقت المهندس التاني بنى دور جديد في الأساس (main). لو استخدمت git merge، Git هيعمل كوبري يربط الدورين ببعض (Merge Commit). أما لو استخدمت git rebase، Git بيشيل شغلك مؤقتاً، يحدث الأساس لآخر نسخة من main، وبعدين يركب شغلك فوقيه كأنه مبني عليه من الأول!\n\nأما Interactive Rebase (git rebase -i HEAD~3) فده أداة تنظيف خرافية: لو عملت 4 commits اسمهم "wip" و"fix" و"oops"، تقدر تدمجهم (squash) في Commit واحد شيك وواضح قبل ما زمايلك يراجعوا الـ PR. بس فيه قاعدة ذهبية في جوجل وأي شركة: أوعى تعمل rebase على فرع مشترك زي main عشان بتغير أرقام الـ Commits (Hashes)!',
    practicalAr:
      'الخطوات العملية لتحديث فرعك أو تنظيفه بـ rebase من غير مشاكل:',
    practicalStepsAr: [
      'ادخل على فرعك الشخصي بـ git switch feature/auth وهات آخر تحديثات من السيرفر بـ git fetch origin.',
      'نفّذ git rebase origin/main عشان تنقل تعديلاتك فوق أحدث نسخة.',
      'لو حصل تعارض (Conflict)، حل الملف واعمل git add وبعدها git rebase --continue (أو git rebase --abort لو حبيت تلغي).',
      'لو عايز تدمج آخر 3 commits في commit واحد نظيف، استخدم git rebase -i HEAD~3 وغير الكلمة لـ squash.',
    ],
    commandDescriptionsAr: {
      'git rebase main': 'ينقل تعديلات فرعك الحالي فوق أحدث Commit في main.',
      'git rebase -i HEAD~3': 'يفتح محرر تفاعلي لتعديل أو دمج أو حذف آخر 3 Commits.',
      'git rebase --continue': 'يكمل عملية الـ Rebase بعد ما تحل التعارض وتعمل git add.',
      'git rebase --abort': 'يلغي الـ Rebase تماماً ويرجع الفرع زي ما كان قبل ما تبدأ.',
    },
    mistakesAr: [
      {
        title: 'عمل Rebase على فرع مشترك (زي main)',
        description:
          'الـ Rebase بيعيد كتابة أرقام الـ Commits، فلو زمايلك ساحبين الفرع ده هتحصل لخبطة كبيرة عندهم. اعمل Rebase على فرعك الشخصي بس.',
      },
      {
        title: 'استخدام git push --force بدل --force-with-lease',
        description:
          'لو رفعت فرعك وبعدين عملتله rebase، استخدم --force-with-lease عشان ما تمسحش أي commit زميلك رفعه بالصدفة.',
      },
    ],
    proTipAr:
      'قبل ما تفتح أي Pull Request، بص على git log --oneline؛ لو لقيت رسايل زي "fix typo" أو "test"، نضفها في ثانية بـ git rebase -i!',
  },

  'git-cherry-pick-and-reflog': {
    whyTitleAr: 'إزاي تنقذ كود ضاع أو تنقل تعديل واحد بالظبط؟',
    introAr:
      'أمر cherry-pick بينقلك Commit واحد محدد زي المقص من أي فرع لفرعك الحالي، وأمر reflog هو الصندوق الأسود اللي بيرجعلك أي شغل افتكرته اتمسح للأبد.',
    whyUseAr:
      'عشان أحياناً بتحتاج تصلح Bug في الإنتاج بسرعة بتعديل واحد بس موجود على فرع تاني من غير ما تدمج الفرع كله، وأحياناً تانية بتغلط وتعمل reset --hard أو تمسح branch فبتحتاج ترجعه في ثواني.',
    conceptAr:
      'تخيل إن عندك طبق فيه 10 كرزات (Commits) على فرع feature/payments، بس أنت محتاج كرزة واحدة بس منهم دلوقتي (مثلاً تعديل خطأ في الدفع) تحطها على main. بدل ما تدمج الفرع كله وتبوظ الدنيا، بتقول لـ Git: git cherry-pick <hash> فيقطف الـ Commit ده لوحده وينسخه على main!\n\nأما git reflog فده بقى السحر الحقيقي: ناس كتير بتفتكر إن git reset --hard مسحت كودهم للأبد، بس الحقيقة إن Git عنده كاميرا مراقبة محلية اسمها Reflog بتسجل كل حركة عملتها لـ HEAD ولمدة 90 يوم. تقدر تفتح git reflog وتاخد رقم الـ Commit قبل الغلطة وترجع شغلك بالكامل كأن محصلش حاجة!',
    practicalAr:
      'خطوات قطف Commit واحد وإنقاذ الشغل الضائع:',
    practicalStepsAr: [
      'شوف أرقام الـ Commits في الفرع التاني بأمر git log --oneline feature/payments.',
      'انقل نفسك للفرع المستهدف (مثلاً main) ونفذ git cherry-pick <hash>.',
      'لو مسحت branch أو عملت reset --hard بالغلط، اكتب git reflog فوراً.',
      'دور على السطر اللي قبل الغلطة، واعمل فرع إنقاذ جديد عليه بـ git switch -c rescue <hash>.',
    ],
    commandDescriptionsAr: {
      'git cherry-pick <commit-hash>': 'ينسخ Commit محدد من أي فرع ويطبقه على فرعك الحالي.',
      'git cherry-pick --abort': 'يلغي عملية الـ cherry-pick لو حصل تعارض وعايز ترجع.',
      'git reflog': 'يعرض سجل كل تحركات HEAD والفروع على جهازك لاسترجاع أي شغل ضائع.',
    },
    mistakesAr: [
      {
        title: 'الهلع بعد git reset --hard أو حذف فرع',
        description:
          'الـ Commits مش بتتمسح من الديسك فوراً. افتح git reflog وهتلاقي كل نقطة حفظ قديمة موجودة بأمان.',
      },
    ],
    proTipAr:
      'لما تنقذ كود من reflog، الأحسن تعمله في فرع جديد بـ git switch -c rescue <hash> عشان تتأكد منه براحتك قبل ما تدمجه في main.',
  },

  'github-actions-and-cicd': {
    whyTitleAr: 'ليه نخلي GitHub يختبر ويرفع الكود لوحده؟',
    introAr:
      'GitHub Actions هو روبوت ذكي جوه مشروعك على GitHub: أول ما تعمل push أو تفتح Pull Request، الروبوت يصحى لوحده، يشغّل الاختبارات، يتأكد إن الـ Build سليم، ويرفع الموقع كمان!',
    whyUseAr:
      'عشان يضمن إن مفيش كود بايظ يدخل main أبداً، ويوفر عليك وقت الاختبار والرفع اليدوي في كل مرة تعدل فيها سطر كود.',
    conceptAr:
      'تخيل إنك فاتح مطعم، وعندك مفتش جودة واقف على الباب: أي طبق يطلع من المطبخ (Pull Request)، المفتش بيدوقه ويتأكد إنه سليم قبل ما يتقدم للزبون (main). ده بالظبط مفهوم Continuous Integration (CI)!\n\nعلى GitHub، بتكتب ملف تعليمات بسيط بصيغة YAML جوه فولدر .github/workflows/ci.yml. الملف ده فيه 3 حاجات أساسية: (1) إمتى يشتغل (on: push أو pull_request)، (2) يشتغل على جهاز إيه (runs-on: ubuntu-latest)، و(3) الخطوات اللي هيعملها بالترتيب (steps) زي سحب الكود بـ actions/checkout@v4 وبعدها npm ci و npm test.',
    practicalAr:
      'إزاي تعمل أول Pipeline أوتوماتيك لمشروعك في 4 خطوات:',
    practicalStepsAr: [
      'اعمل فولدر .github/workflows في جذر المشروع.',
      'أنشئ ملف ci.yml وحدد فيه الـ triggers زي on: [push, pull_request].',
      'حط خطوة actions/checkout@v4 في الأول عشان السيرفر يسحب كودك، وبعدها خطوات التثبيت والـ test.',
      'اعمل commit و push للملف على GitHub، وافتح تاب Actions عشان تتفرج عليه وهو شغال لايف!',
    ],
    commandDescriptionsAr: {
      'mkdir -p .github/workflows': 'ينشئ المسار القياسي اللي GitHub Actions بيدور فيه على ملفات الأتمتة.',
      'git add .github/workflows/ci.yml': 'يجهز ملف الـ Workflow عشان يترفع على GitHub ويشتغل تلقائياً.',
    },
    mistakesAr: [
      {
        title: 'كتابة الـ API Keys أو الباسوردات جوه ملف YAML',
        description:
          'أوعى تحط أي Token جوه الكود! احفظه في GitHub Settings -> Secrets وناديه بـ ${{ secrets.MY_KEY }}.',
      },
      {
        title: 'نسيان خطوة actions/checkout@v4',
        description:
          'سيرفر GitHub بيبدأ فاضي تماماً؛ من غير checkout مش هيلاقي ملفات مشروعك أصلاً.',
      },
    ],
    proTipAr:
      'اربط GitHub Actions مع Branch Protection Rules (قاعدة بتحمي الفرع الأساسي وتمنع الدمج إلا لما الشروط تتحقق) على main عشان GitHub يمنع أي Merge فعلاً لو الاختبارات فاشلة.',
  },

  'git-debugging-bisect-and-blame': {
    whyTitleAr: 'إزاي تصطاد الـ Bug وتعرف اتعمل إمتى في ثواني؟',
    introAr:
      'لما الكود يضرب فجأة بعد 100 تعديل، بدل ما تلف في الملفات بالبركة، Git بيديك أدوات تحقيق احترافية: git blame و git bisect و git log -S.',
    whyUseAr:
      'عشان توصل للـ Commit اللي سبب المشكلة في ثواني بالبحث الثنائي (Binary Search)، وتعرف مين عدّل كل سطر وإمتى وليه.',
    conceptAr:
      'تخيل إن عندك كتاب فيه 100 صفحة (100 Commits)، وفيه غلطة مطبعية ظهرت ومش عارف في أي صفحة. لو فتشت صفحة صفحة هتاخد وقت طويل! لكن git bisect بيعمل حركة أذكى بكتير (Binary Search): بيفتح صفحة 50 ويسألك "الكود شغال هنا؟". لو قلتله "لأ بايظ" (bad)، بيرمي النصف التاني كله ويبص على صفحة 25! وهكذا في 7 خطوات بس يصطادلك الصفحة الغلط بالظبط من وسط 100 صفحة!\n\nوكمان git blame مش معناه إنك تلوم حد، لأ ده بيعرضلك جنب كل سطر في الملف رقم الـ Commit واسم اللي كتبه عشان تسأله وتفهم الكود اتكتب كده ليه.',
    practicalAr:
      'خطوات التحقيق وصيد الـ Bugs بـ Git:',
    practicalStepsAr: [
      'لمعرفة تاريخ سطور ملف معين: استخدم git blame -L 10,35 src/auth.js.',
      'للبحث عن اسم دالة أو متغير إمتى اتضاف أو اتمسح: استخدم git log -S "calculateTax" --oneline.',
      'لصيد Bug بـ Binary Search: ابدأ بـ git bisect start، حدد البايظ بـ git bisect bad HEAD والسليم بـ git bisect good v1.0.0.',
      'اختبر كل نقطة Git يوقفك عندها بـ good أو bad، ولما تخلص ارجع لوضعك الطبيعي بأمر git bisect reset.',
    ],
    commandDescriptionsAr: {
      'git blame <file>': 'يعرضلك اسم المؤلف ورقم الـ Commit وتاريخ آخر تعديل لكل سطر في الملف.',
      'git bisect start': 'يبدأ جلسة البحث الثنائي لاكتشاف الـ Commit اللي دخل فيه الـ Bug.',
      'git bisect reset': 'ينهي جلسة الـ bisect ويرجعك للفرع الأصلي بأمان.',
      'git log -S "<text>"': 'يدور في التاريخ كله على أي Commit ضاف أو مسح كلمة معينة في الكود.',
    },
    mistakesAr: [
      {
        title: 'نسيان أمر git bisect reset بعد ما تلاقي المشكلة',
        description:
          'أثناء الـ bisect أنت بتبقى واقف في حالة Detached HEAD. لازم تقفل الجلسة بأمر git bisect reset قبل ما تكمل شغل.',
      },
    ],
    proTipAr:
      'لو عندك سكريبت تست بيختبر المشكلة، تقدر تشغل git bisect run npm test وGit هيدور ويختبر لوحده ويطلعلك الـ Commit السبب من غير ما تلمس الكيبورد!',
  },

  'git-hooks-and-conventional-commits': {
    whyTitleAr: 'إزاي تخلي Git يرفض الكود البايظ والرسايل العشوائية لوحده؟',
    introAr:
      'Git Hooks هي سكريبتات صغيرة بتشتغل تلقائياً قبل أو بعد أوامر Git (زي pre-commit)، وConventional Commits هي طريقة قياسية لكتابة رسايل commit مفهومة واحترافية.',
    whyUseAr:
      'عشان بدل ما تكتشف إنك نسيت سيمي كولون أو كسرت التستات بعد ما رفعت الكود، الـ Hook يوقفك على جهازك ويصلحلك الدنيا قبل الـ Commit أصلاً!',
    conceptAr:
      'تخيل إن في حارس ذكي واقف جوه جهازك عند باب الـ Commit: كل ما تكتب git commit، الحارس يوقفك ثانية ويقولك "استنى أشغّل الـ linter والـ tests الأول!". لو كل تمام يعديك، ولو فيه غلطة يرجعك تصلحها! ده اسمه pre-commit hook.\n\nأما Conventional Commits فده اتفاق عالمي بين المبرمجين إن رسالة الـ Commit تبدأ بنوع التعديل: feat: لميزة جديدة، fix: لتصليح خطأ، docs: للتوثيق، refactor: لتحسين الكود. بالطريقة دي أي حد يقرأ التاريخ يفهم فوراً، وكمان أدوات الإطلاق تقدر تطلع Changelog وإصدارات v1.1.0 أوتوماتيك!',
    practicalAr:
      'إزاي تطبق الرسايل القياسية والـ Hooks في مشروعك:',
    practicalStepsAr: [
      'اكتب رسايلك دايماً بصيغة Conventional Commits زي: feat(auth): add OTP login أو fix(ui): mobile scroll.',
      'حط سكريبت الفحص في .git/hooks/pre-commit (أو استخدم أداة زي Husky عشان يتشارك مع التيم).',
      'خلي السكريبت يرجع exit 1 لو التستات فشلت عشان Git يوقف الـ Commit تلقائياً.',
      'في الطوارئ فقط تقدر تتخطى الـ Hook بـ --no-verify.',
    ],
    commandDescriptionsAr: {
      'git commit -m "feat: add feature"': 'يسجل Commit جديد بصيغة Conventional Commits القياسية.',
      'git commit --no-verify -m "..."': 'يتخطى فحوصات الـ pre-commit و commit-msg مؤقتاً في حالات الطوارئ.',
    },
    mistakesAr: [
      {
        title: 'توقع إن ملفات .git/hooks/ هتترفع مع المشروع على GitHub',
        description:
          'فولدر .git محلي ومش بيترفع. لمشاركة الـ Hooks مع الفريق، استخدم مكتبة زي Husky بتخزنها في فولدر .husky متتبع في Git.',
      },
    ],
    proTipAr:
      'خلي الـ pre-commit hook سريع جداً (أقل من 5 ثواني للـ lint والملفات المعدلة فقط)، وسيب الاختبارات التقيلة لـ GitHub Actions.',
  },

  'git-worktrees-and-submodules': {
    whyTitleAr: 'إزاي تشتغل على فرعين في نفس اللحظة أو تربط مشروع جوه مشروع؟',
    introAr:
      'أمر git worktree بيفتحلك أكتر من فرع في فولدرات مختلفة في نفس الوقت من غير stash، وأمر git submodule بيخليك تحط مستودع Git كامل جوه مشروعك.',
    whyUseAr:
      'عشان لما تكون شغال في ميزة كبيرة وفجأة يجيلك Bug مستعجل على main، بدل ما تبهدل شغلك وتعمل stash، تفتح فولدر تاني في ثانية على main وتصلح وترفع!',
    conceptAr:
      'عادةً المشروع بيبقى فيه فولدر واحد، يعني ما تقدرش تفتح فرع main وفرع feature في نافذتين VS Code في نفس الوقت! لكن git worktree add ../hotfix main بيعمل حركة عبقرية: بينشئ فولدر تاني جنبه على الهارد مربوط بنفس قاعدة بيانات .git! فتفضل شغال في فرعك في نافذة، وتصلح الـ Hotfix في نافذة تانية في نفس اللحظة!\n\nأما git submodule ففكرته إنك لو عندك مكتبة أو UI مشترك في Repo مستقل وعايز تحطه جوه مشروعك وتثبته على إصدار معين، بتربطه كـ Submodule. ولما حد يعمل clone لمشروعك بيستخدم --recurse-submodules عشان يسحب المشروع باللي جواه.',
    practicalAr:
      'الاستخدام اليومي لـ Worktrees و Submodules:',
    practicalStepsAr: [
      'لفتح فرع تاني في فولدر جديد جنبك: نفذ git worktree add ../hotfix main.',
      'ادخل الفولدر الجديد، صلح الكود وارفع، وبعد ما تخلص امسحه بنضافة بـ git worktree remove ../hotfix.',
      'لإضافة Repo خارجي كـ Submodule: استخدم git submodule add <url> <path>.',
      'لما تعمل clone لمشروع فيه Submodules: استخدم git clone --recurse-submodules أو شغّل git submodule update --init --recursive.',
    ],
    commandDescriptionsAr: {
      'git worktree add <path> <branch>': 'يفتح فرع تاني في فولدر منفصل مربوط بنفس مستودع .git.',
      'git worktree list': 'يعرض قائمة بكل فولدرات الـ worktree المفتوحة حالياً.',
      'git worktree remove <path>': 'يمسح فولدر الـ worktree الإضافي بعد ما تخلص شغل عليه.',
      'git submodule update --init --recursive': 'يسحب ويفعل كل الـ Submodules المتداخلة بعد عمل clone.',
    },
    mistakesAr: [
      {
        title: 'عمل git clone عادي لمشروع فيه Submodules من غير --recurse-submodules',
        description:
          'لو نسيت الفلاج ده، فولدر الـ Submodule هينزل فاضي! وقتها شغّل git submodule update --init --recursive.',
      },
    ],
    proTipAr:
      'الـ Worktrees ممتازة جداً لما تكون عايز تشغل تستات تقيلة في فولدر وتكمل كتابة كود في فولدر تاني من غير ما تعطل نفسك!',
  },
};
