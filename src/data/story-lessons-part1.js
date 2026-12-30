export const STORY_LESSONS_PART_1 = {
  'github-pull-requests': {
    storyTitleAr: 'حكاية كمال وسارة مع الـ Pull Request',
    storyParagraphs: [
      'كمال وسارة شغالين مع بعض في فريق على موقع واحد. كمال عمل فرع جانبي اسمه feature-login (نسخة منفصلة لشغله من غير ما يلمس النسخة الأساسية) وخلّص عليه صفحة تسجيل الدخول.',
      'بس كمال مش هيدمج شغله في main (الفرع الأساسي اللي شغال قدام الناس) على طول، لأنه ممكن يكون فيه Bug (غلطة أو عطل في الكود) تبوّظ الموقع.',
      'فكمال فتح Pull Request (طلب مراجعة ودمج على GitHub — واختصاره PR) وقال لسارة: "أنا خلصت، تعالي راجعي شغلي قبل ما يدخل main!".',
    ],
    compare: {
      titleAr: 'الفرق بين git pull و Pull Request',
      left: {
        icon: 'pull',
        label: '1. git pull',
        body: 'أمر في الـ Terminal (شاشة الأوامر) على جهازي. معناه: أنا بسحب أحدث نسخة من GitHub لجهازي.',
        exampleLabel: 'مثال:',
        example: 'الفريق عدّل main، فأنا أعمل git pull عشان أجيب تعديلاتهم عندي.',
      },
      right: {
        icon: 'pr',
        label: '2. Pull Request',
        body: 'مش أمر Git. دي صفحة على GitHub. معناها: أنا بطلب من الفريق يسحب شغلي من فرعي ويدمجه في main بعد ما يراجعوه.',
        exampleLabel: 'الخلاصة:',
        example: 'git pull أنا اللي بسحب، و Pull Request أنا بطلب منهم يسحبوا شغلي.',
      },
    },
    simTitleAr: 'محاكاة: خطوات الـ Pull Request من أول الكود لحد الدمج',
    simSubtitleAr: 'دوس التالي في كل خطوة وشوف مين عمل إيه وحالة الفرعين قبل وبعد.',
    leftBranchName: 'main',
    rightBranchName: 'feature-login',
    steps: [
      {
        pill: 'شغل معزول',
        actor: 'كمال',
        titleAr: 'الخطوة 1: main مستقر وكمال شغال لوحده على feature-login',
        whatAr:
          'الفرع الأساسي main شغال ومستقر قدام المستخدمين. كمال شغال لوحده في فرع جانبي feature-login عشان يبني صفحة تسجيل الدخول من غير ما يقرب لـ main.',
        visual: {
          kind: 'terminal',
          lines: ['$ git switch -c feature-login', '# كمال خلص صفحة تسجيل الدخول في login.jsx'],
        },
        before: {
          left: 'v1.0 — شغال ومستقر على GitHub',
          right: 'لسه ما اتبناش فيه الميزة الجديدة',
        },
        after: {
          left: 'v1.0 — مستقر زي ما هو (محدش لمسه)',
          right: 'عليه كود صفحة تسجيل الدخول على جهاز كمال بس',
          rightChanged: true,
        },
      },
      {
        pill: 'Commit + Push',
        actor: 'كمال',
        titleAr: 'الخطوة 2: كمال يحفظ الشغل ويرفعه على GitHub',
        whatAr:
          'كمال عمل commit (نقطة حفظ على جهازه) وبعدها شغّل git push -u origin feature-login (رفع الفرع لأول مرة من جهازه لموقع GitHub) عشان سارة تقدر تشوفه.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git add .',
            '$ git commit -m "Add login page"',
            '$ git push -u origin feature-login',
          ],
        },
        before: {
          left: 'v1.0 — مستقر على GitHub',
          right: 'موجود على جهاز كمال بس',
        },
        after: {
          left: 'v1.0 — لسه مستقر',
          right: 'اترفع على GitHub وفيه نقطة حفظ Add login page',
          rightChanged: true,
        },
      },
      {
        pill: 'فتح الـ PR',
        actor: 'GitHub وكمال',
        titleAr: 'الخطوة 3: زرار Compare & pull request يظهر وكمال يدوس عليه',
        whatAr:
          'على GitHub ظهر شريط فيه زرار Compare & pull request (قارن وافتح طلب مراجعة). كمال داس عليه، وكتب لسارة: "أنا خلصت، تعالي راجعي شغلي قبل ما يدخل main".',
        visual: {
          kind: 'github-action',
          stripText: 'feature-login had recent pushes less than a minute ago',
          buttonText: 'Compare & pull request',
          detail: 'PR #14 مفتوح: طلب دمج feature-login جوا main',
        },
        before: {
          left: 'v1.0 — شغال ومستقر',
          right: 'مرفوع على GitHub كفرع عادي من غير طلب دمج',
        },
        after: {
          left: 'v1.0 — لسه ما دخلوش كود جديد',
          right: 'مفتوح به طلب مراجعة PR #14 موجه إلى main',
          rightChanged: true,
        },
      },
      {
        pill: 'مقارنة Diff',
        actor: 'GitHub',
        titleAr: 'الخطوة 4: تظهر مقارنة Diff في تبويب Files changed',
        whatAr:
          'جوا تبويب Files changed، موقع GitHub بيعرض مقارنة Diff (مقارنة التعديلات سطر بسطر) عشان سارة تشوف كل تغيير عمله كمال: السطور الخضراء (+) كود اتضاف، والسطور الحمراء (-) كود اتشال.',
        visual: {
          kind: 'diff',
          fileName: 'src/pages/login.jsx',
          lines: [
            { type: 'context', text: '  function handleLogin(email, password) {' },
            { type: 'del', text: '-   return fetch("/api/old-auth");' },
            { type: 'add', text: '+   if (!password) return showError("اكتب الباسورد");' },
            { type: 'add', text: '+   return fetch("/api/login", { email, password });' },
            { type: 'context', text: '  }' },
          ],
        },
        before: {
          left: 'v1.0 — فيها old-auth القديمة',
          right: 'PR #14 مستني سارة تشوف التعديلات',
        },
        after: {
          left: 'v1.0 — زي ما هو',
          right: 'مقارنة السطور ظاهرة (+ أخضر / - أحمر)',
        },
      },
      {
        pill: 'Request Changes',
        actor: 'سارة',
        titleAr: 'الخطوة 5: سارة تراجع وتسيب Comment وتطلب تعديل من قائمة Review',
        whatAr:
          'سارة فتحت قائمة المراجعة (Review) وكتبت Comment (تعليق) على السطر ده مباشرة عشان كمال نسي يتأكد إن الإيميل مش فاضي، واختارت Request Changes (طلب تعديل قبل الدمج).',
        visual: {
          kind: 'comment',
          lineCode: '+   if (!password) return showError("اكتب الباسورد");',
          author: 'سارة',
          badge: 'Request Changes',
          text: 'عاش يا كمال، بس نسيت تتأكد إن الإيميل مش فاضي. زود شرط !email عشان ما يحصلش Bug.',
        },
        before: {
          left: 'v1.0 — محمي',
          right: 'PR #14 مستني نتيجة المراجعة',
        },
        after: {
          left: 'v1.0 — محمي (ممنوع الدمج لحد التعديل)',
          right: 'عليه تعليق سارة وحالته Request Changes',
          rightChanged: true,
        },
      },
      {
        pill: 'تحديث تلقائي',
        actor: 'كمال و GitHub',
        titleAr: 'الخطوة 6: كمال يعدّل ويرفع تاني والـ PR يتحدث لوحده',
        whatAr:
          'كمال عدّل نفس ملف login.jsx على نفس الفرع وعمل commit و push تاني. هنا استخدم git commit -am (الـ -a معناها جهز الملفات المتعدلة المتتبعة قبل كده تلقائياً بدل ما تكتب git add . — بس لو كان في ملف جديد لازم git add . الأول). وGitHub حدّث نفس الـ PR #14 لوحده من غير ما كمال يقفله.',
        visual: {
          kind: 'terminal',
          lines: [
            '# كمال زوّد التحقق من الإيميل في login.jsx',
            '$ git commit -am "Check empty email too"',
            '$ git push',
            '# النتيجة: نفس PR #14 اتحدّث تلقائياً!',
          ],
        },
        before: {
          left: 'v1.0 — محمي',
          right: 'PR #14 واقف على الكود القديم',
        },
        after: {
          left: 'v1.0 — مستني موافقة سارة',
          right: 'نفس PR #14 اتحدّث بالتعديل الجديد من غير ما يتقفل',
          rightChanged: true,
        },
      },
      {
        pill: 'Approve + Checks',
        actor: 'سارة و GitHub',
        titleAr: 'الخطوة 7: سارة توافق Approve والاختبارات تنجح',
        whatAr:
          'سارة شافت التعديل واتأكدت إنه سليم، فدست Approve (موافقة على الدمج). والاختبارات التلقائية Checks (فحوصات بتتأكد إن الكود شغال) نجحت هي كمان.',
        visual: {
          kind: 'status',
          items: [
            'سارة اختارت Approve (موافقة على الدمج)',
            'Checks Passed (كل الاختبارات التلقائية نجحت)',
          ],
        },
        before: {
          left: 'v1.0 — مستني الموافقة',
          right: 'PR #14 عليه التعديل الجديد ولسه ما خدش Approve',
        },
        after: {
          left: 'v1.0 — جاهز يستقبل الميزة',
          right: 'PR #14 واخد Approve وجاهز للدمج',
          rightChanged: true,
        },
      },
      {
        pill: 'Merge + Delete',
        actor: 'كمال و GitHub',
        titleAr: 'الخطوة 8: Merge pull request وبعدها Delete branch',
        whatAr:
          'عشان تتأكد: أمر git merge لوحده بيدمج محلياً على جهازك من غير مراجعة، أما الـ Pull Request فبيدمج بعد مراجعة الفريق على GitHub. كمال داس Merge pull request فشغله دخل main بأمان، وبعدين Delete branch عشان ينظف الريبو. (ولو غيرت رأيك ومش عايز تدمج أصلاً، بتضغط Close pull request من غير ما تدمجه).',
        visual: {
          kind: 'status',
          items: [
            'Merged: صفحة تسجيل الدخول دخلت main بنجاح',
            'Delete branch: فرع feature-login اتمسح بعد ما مهمته خلصت',
          ],
        },
        before: {
          left: 'v1.0 — من غير صفحة تسجيل الدخول',
          right: 'PR #14 جاهز للدمج وموجود على GitHub',
        },
        after: {
          left: 'v1.1 — بقى فيه صفحة تسجيل الدخول متراجعة وشغالة',
          right: 'اتدمج واتمسح بنضافة (Delete branch)',
          leftChanged: true,
          rightChanged: true,
        },
      },
    ],
    summaryLines: [
      'بتشتغل على فرع جانبي وترفعه بـ git push، وبعدين تفتح Pull Request على GitHub عشان فريقك يراجع قبل ما تدخل main.',
      'git pull أمر على جهازك بيسحب لك التحديثات، أما Pull Request فصفحة على GitHub بتطلب فيها من الفريق يسحب شغلك لـ main.',
      'لو اتطلب منك تعديل، بتصلح وتعمل commit و push على نفس الفرع والطلب بيتحدث لوحده لحد ما ياخد Approve ويندمج.',
    ],
    mistakes: [
      {
        title: 'فتح PR ضخم فيه 50 ملف مرة واحدة',
        description:
          'محدش يقدر يراجع 50 ملف بتركيز! قسّم شغلك لمهام صغيرة، كل Pull Request يركز على ميزة واحدة عشان يتراجع بسرعة ومن غير تعارضات.',
      },
      {
        title: 'قفل الـ PR وفتح واحد جديد عند طلب تعديل',
        description:
          'مش محتاج تقفله خالص! عدّل على نفس الفرع في جهازك واعمل commit و push تاني، ونفس الـ PR هيتحدث لوحده.',
      },
    ],
    quiz: [
      {
        id: 'pr-q1',
        questionAr:
          '١) سارة عدّلت حاجات على main وأنت عايز تجيبها لجهازك، وبعدين تخلص شغلك وتطلب منها تراجعه قبل ما يدخل main. تستخدم إيه؟',
        options: [
          'أستخدم git pull عشان أسحب شغلهم لجهازي، وأفتح Pull Request عشان أطلب منهم يراجعوا ويسحبوا شغلي.',
          'أفتح Pull Request عشان أسحب شغلهم، وأكتب git pull عشان سارة تراجع الكود.',
          'الاتنين بيعملوا نفس الوظيفة بالظبط ومفيش فرق بينهم.',
        ],
        correctIndex: 0,
        explainRightAr:
          'مظبوط! git pull أنا اللي بسحب بيه التحديثات لجهازي، أما Pull Request فأنا اللي بطلب منهم يراجعوا شغلي ويسحبوه لـ main.',
        explainWrongAr:
          'ركز في الاتجاه: بـ git pull أنت اللي بتسحب لجهازك، وبـ Pull Request بتطلب من الفريق يراجع ويسحب شغلك.',
      },
      {
        id: 'pr-q2',
        questionAr:
          '٢) سارة راجعت الـ PR بتاع كمال وطلبت تعديل (Request Changes). كمال المفروض يعمل إيه؟',
        options: [
          'يقفل الـ PR القديم ويفتح فرع جديد وPR جديد من الأول.',
          'يعدل على نفس الفرع في جهازه ويعمل commit و push تاني، والـ PR هيتحدث لوحده.',
          'يمسح فرع main عشان يدمج من غير مراجعة.',
        ],
        correctIndex: 1,
        explainRightAr:
          'صح! التعديل على نفس الفرع مع commit و push بيحدّث نفس الـ PR المفتوح لوحده من غير ما تقفله.',
        explainWrongAr:
          'إوعى تقفل الـ PR! بتعدل على نفس الفرع وترفع التعديل بـ commit و push، فـ GitHub بيحدث نفس الطلب تلقائياً.',
      },
    ],
  },

  'github-issues-and-discussions': {
    storyTitleAr: 'حكاية عمر ومريم مع الشغل المنظم: Issues و Discussions',
    storyParagraphs: [
      'المشروع كبر، وكل ما يظهر Bug (عطل في الموقع) أو حد ييجي في باله فكرة جديدة، عمر ومريم كانوا بيبعتوا لبعض على واتساب — وبعد أسبوع الرسائل ضاعت ومحدش بقى فاكر مين بيصلح إيه!',
      'الحل جوا GitHub نفسه: مكان اسمه Issues (تذاكر المهام والأعطال) عشان كل عطل يبقى ليه رقم ومسؤول، ومكان تاني اسمه Discussions (ساحة نقاش وأسئلة) للأفكار اللي لسه ما بقتش مهمة تنفيذ.',
      'ولما المهام زادت، رتبوها على لوحة اسمها GitHub Projects (لوحة متابعة بمراحل زي: مطلوب يتعمل / شغالين عليه / خلص).',
    ],
    compare: {
      titleAr: 'الفرق بين GitHub Issues و GitHub Discussions',
      left: {
        icon: 'issue',
        label: '1. GitHub Issues',
        body: 'مخصصة للأعطال (Bugs) والمهام الواضحة اللي ليها بداية ونهاية وتتقفل أول ما تخلص، وليها رقم مثل #15.',
        exampleLabel: 'مثال:',
        example: 'Issue #15: زرار الدفع مش شغال على الموبايل — المسؤول: عمر، التصنيف: bug.',
      },
      right: {
        icon: 'discussion',
        label: '2. GitHub Discussions',
        body: 'زي منتدى جوا المشروع للأسئلة المفتوحة والاقتراحات والنقاشات اللي ملهاش حالة "خلصت" حالياً.',
        exampleLabel: 'مثال:',
        example: '"إيه رأيكم نضيف الوضع الليلي (Dark Mode) في النسخة الجاية؟"',
      },
    },
    simTitleAr: 'محاكاة: دورة حياة عطل (Bug) من البلاغ لحد ما يتقفل لوحده',
    simSubtitleAr: 'تابع الخطوات وشوف إزاي Issues و Projects و PR بيشتغلوا سوا.',
    leftBranchName: 'Issues & Project Board',
    rightBranchName: 'الكود والـ PR',
    steps: [
      {
        pill: 'اقتراح فكرة',
        actor: 'مريم',
        titleAr: 'الخطوة 1: مريم تفتح نقاش في Discussions عن فكرة عامة',
        whatAr:
          'مريم حابة تسأل الفريق عن تجربة البحث في الموقع قبل ما تقرر تعدل حاجة، فكتبت بوست في Discussions (ساحة النقاش المفتوح) بدل ما تزحم قائمة المهام. وفي Discussions أي حد يقدر يصوّت للأفكار (Upvotes) أو يحدد أفضل رد كـ إجابة معتمدة (Marked as Answer).',
        visual: {
          kind: 'status',
          items: ['Discussions: موضوع جديد "إزاي نحسن سرعة البحث؟"', 'الوضع: نقاش مفتوح للآراء'],
        },
        before: {
          left: 'النقاشات كانت متبعترة في الشات',
          right: 'مفيش كود اتغير لسه',
        },
        after: {
          left: 'الأفكار والأسئلة مجمعة في Discussions',
          right: 'الكود سليم ومفيش مهام عشوائية',
          leftChanged: true,
        },
      },
      {
        pill: 'تسجيل Bug',
        actor: 'مريم',
        titleAr: 'الخطوة 2: ظهر عطل حقيقي — فتح Issue #15 بتفاصيل واضحة',
        whatAr:
          'أحد المستخدمين اشتكى إن زرار تسجيل الدخول واقف على الموبايل. مريم فتحت New issue (مهمة عطل جديدة)، خدت رقم #15، وكتبت خطوات تكرار العطل عشان عمر يعرف يشوفه.',
        visual: {
          kind: 'comment',
          lineCode: 'Issue #15: زرار الدخول لا يستجيب على شاشات الموبايل',
          author: 'مريم',
          badge: 'Steps to Reproduce',
          text: '1. افتح صفحة /login على موبايل بعرض 375px — 2. اضغط دخول — الزرار مش بيتداس.',
        },
        before: {
          left: 'مفيش تذكرة للعطل لسه',
          right: 'العطل موجود في الموقع بس محدش متكلف بيه',
        },
        after: {
          left: 'اتسجلت Issue #15 برقم واضح وخطوات تجربة',
          right: 'مستنية حد يبدأ يشتغل عليها',
          leftChanged: true,
        },
      },
      {
        pill: 'Label + Milestone',
        actor: 'مريم و GitHub',
        titleAr: 'الخطوة 3: تنظيم الـ Issue بـ Assignees و Label و Milestone',
        whatAr:
          'عشان الشغل ما يتوهش، بنرتب الـ Issue بـ 3 حاجات: (1) Label (تصنيف ملون) مثل bug أو enhancement، و(2) حقل Assignees (لتحديد المطور المسؤول عن الحل عشان ما يشتغلش اتنين على نفس المهمة بالغلط — عمر)، و(3) Milestones (أهداف الإصدار): ودي فائدتها إنها بتجمع كل الـ Issues المرتبطة بإصدار أو هدف واحد زي v1.0 Launch في مكان واحد بشريط تقدم يبينلكم إيه اللي خلص وإيه اللي فاضل.',
        visual: {
          kind: 'status',
          items: [
            'Assignee (المسؤول): عمر | Label (التصنيف): bug',
            'Milestone (الهدف): v1.0 Launch — بيجمع كل الـ Issues المطلوبة للإصدار الأول ونسبة إنجازها',
          ],
        },
        before: {
          left: 'Issue #15 من غير تصنيف أو مسؤول',
          right: 'لسه ما اتعملش فرع للحل',
        },
        after: {
          left: 'Issue #15 متصنفة (bug) ومربوطة بعمر وهدف v1.0',
          right: 'عمر عارف دلوقتي إنه مسؤول عنها',
          leftChanged: true,
        },
      },
      {
        pill: 'لوحة Projects',
        actor: 'عمر',
        titleAr: 'الخطوة 4: عمر ينقل المهمة في لوحة GitHub Projects لـ In Progress',
        whatAr:
          'عمر فتح لوحة GitHub Projects — ودي لوحة مهام Kanban Board مقسمة لأعمدة (Todo مطلوب يتعمل / In Progress شغالين عليه / Done خلص) — وحرك Issue #15 لخانة شغالين عليه وفتح فرع جديد.',
        visual: {
          kind: 'terminal',
          lines: ['# على لوحة Projects: Issue #15 -> In Progress', '$ git switch -c fix/mobile-login-btn'],
        },
        before: {
          left: 'Issue #15 في خانة Todo (مطلوب يتعمل)',
          right: 'عمر لسه على main',
        },
        after: {
          left: 'Issue #15 في خانة In Progress (الكل شايف إن عمر شغال عليها)',
          right: 'عمر شغال في فرع fix/mobile-login-btn',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'ربط الـ PR',
        actor: 'عمر',
        titleAr: 'الخطوة 5: عمر يفتح PR ويكتب Closes #15 في الوصف',
        whatAr:
          'عمر صلح العطل ورفع الفرع وفتح Pull Request (طلب مراجعة ودمج). وفي الوصف كتب جملة سحرية: Closes #15 عشان يربط الحل بالتذكرة.',
        visual: {
          kind: 'github-action',
          stripText: 'PR #19: إصلاح زرار الدخول على الموبايل',
          buttonText: 'Closes #15',
          detail: 'الربط بالوصف يخلي GitHub عارف إن الـ PR ده بيقفل Issue #15',
        },
        before: {
          left: 'Issue #15 لسه Open (مفتوحة)',
          right: 'الحل في فرع fix/mobile-login-btn لسه ما اتربطش بالتذكرة',
        },
        after: {
          left: 'Issue #15 مربوطة تلقائياً بـ PR #19',
          right: 'PR #19 جاهز للمراجعة مكتوب فيه Closes #15',
          rightChanged: true,
        },
      },
      {
        pill: 'تتقفل لوحدها',
        actor: 'GitHub',
        titleAr: 'الخطوة 6: بعد دمج الـ PR — التذكرة تتقفل وتتحرك لـ Done لوحدها',
        whatAr:
          'أول ما الـ PR اتدمج في main، موقع GitHub شاف كلمة Closes #15، فقفل Issue #15 أوتوماتيك ونقلها لعمود Done على لوحة Projects!',
        visual: {
          kind: 'status',
          items: [
            'Issue #15: اتحولت إلى Closed (اتحلت واتقفلت تلقائياً)',
            'لوحة Projects: اتنقلت أوتوماتيك إلى عمود Done',
          ],
        },
        before: {
          left: 'Issue #15 لسه Open في In Progress',
          right: 'PR #19 مستني الدمج',
        },
        after: {
          left: 'Issue #15 اتقفلت ووصلت Done من غير ما حد يقفلها بإيده',
          right: 'الحل اندمج في main',
          leftChanged: true,
          rightChanged: true,
        },
      },
    ],
    summaryLines: [
      'GitHub Issues للأعطال والمهام اللي ليها نهاية وتتقفل، أما Discussions فللأسئلة والنقاشات المفتوحة.',
      'بتنظم التذاكر بـ Labels (تصنيفات) و Assignee (المسؤول) و Milestone (هدف الإصدار) على لوحة GitHub Projects.',
      'لو كتبت Closes #15 في وصف أي Pull Request، التذكرة رقم 15 تتقفل أوتوماتيك أول ما الطلب يندمج.',
    ],
    mistakes: [
      {
        title: 'استخدام Issues للأسئلة العادية بدل Discussions',
        description:
          'قائمة الـ Issues لازم تفضل نظيفة للأعطال والمهام القابلة للتنفيذ. الأسئلة العامة والاقتراحات مكانها الصحيح هو Discussions.',
      },
      {
        title: 'كتابة عنوان مبهم زي "الموقع بايظ" من غير خطوات',
        description:
          'اكتب دايماً خطوات تكرار المشكلة (Steps to Reproduce) عشان المطور اللي هيحلها يعرف يظهر العطل عنده في ثواني.',
      },
    ],
    quiz: [
      {
        id: 'iss-q1',
        questionAr:
          '١) مستخدم عايز يسأل "إزاي أشغّل المشروع على جهازي؟"، ومستخدم تاني لقى خطأ في صفحة التسجيل. كل واحد يكتب فين؟',
        options: [
          'السؤال في GitHub Discussions، والخطأ البرمجي في GitHub Issues.',
          'الاتنين يتكتبوا في GitHub Issues عشان ياخدوا أرقام.',
          'السؤال في Issues، والخطأ في Settings.',
        ],
        correctIndex: 0,
        explainRightAr:
          'تمام! Discussions للأسئلة والنقاشات المفتوحة، و Issues للأعطال والمهام اللي هتتصلح وتتقفل.',
        explainWrongAr:
          'الصح إن الأسئلة المفتوحة تروح Discussions، أما الأعطال اللي ليها حل ونهاية فتروح Issues.',
      },
      {
        id: 'iss-q2',
        questionAr:
          '٢) عمر خلص حل العطل رقم #15 وبيكتب وصف الـ Pull Request. يكتب إيه عشان التذكرة تتقفل لوحدها عند الدمج؟',
        options: ['Delete #15', 'Closes #15', 'Mute #15'],
        correctIndex: 1,
        explainRightAr:
          'صح! كتابة Closes #15 (أو Fixes #15) بتربط الـ PR بالتذكرة وتقفلها أوتوماتيك وقت الدمج.',
        explainWrongAr:
          'الكلمة الصح هي Closes #15 (أو Fixes #15) جوا وصف الـ PR عشان GitHub يقفل التذكرة لوحده.',
      },
    ],
  },

  'readme-and-gitignore': {
    storyTitleAr: 'حكاية الملفين اللي لازم يتعملوا قبل أول سطر كود',
    storyParagraphs: [
      'علي عمل مشروع جديد ورفعه على GitHub وهو مبسوط، بس نور فتحت الريبو لقيت مصيبتين: أولاً، ملف .env (اللي فيه باسوردات الداتابيز ومفاتيح الـ API السرية) اترفع والناس كلها شايفاه! وكمان رفع 30 ألف ملف من فولدر node_modules خلى الرفع ياخد نص ساعة.',
      'ثانياً، نور مش عارفة المشروع بيعمل إيه ولا إزاي تشغله على جهازها لأن مفيش ملف يشرح الخطوات! وهنا بيجي دور README.md: ده واجهة المشروع اللي بتظهر لأي حد يفتح الريبو — تقدر تحط جواه وصف فكرة المشروع، أهم مميزاته، صور أو أمثلة لشكل الموقع، وكمان خطوات التثبيت والتشغيل بلغة بسيطة اسمها Markdown (تكتب # للعناوين، ``` للأوامر والكود، وقوائم وروابط بشكل مرتب).',
      'فعلمته فوراً قاعدة الصفر: قبل ما تعمل أي commit، تحط الحارس .gitignore (قائمة الملفات المخفية والممنوعة من الرفع)، والكتالوج README.md (واجهة المشروع وطريقة تشغيله).',
    ],
    storyResourceLink: {
      descAr: 'عايز تتعلم إزاي تكتب README.md احترافي بالتفصيل (عناوين، قوائم، جداول، صور، وأكواد بلغة Markdown)؟ ده المرجع الرسمي من GitHub:',
      labelAr: 'دليل GitHub لكتابة README (Markdown)',
      url: 'https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax',
    },
    compare: {
      titleAr: 'الفرق بين README.md و .gitignore',
      left: {
        icon: 'file',
        label: '1. ملف README.md',
        body: 'الكتالوج والواجهة اللي GitHub بيعرضها للناس تحت الملفات. مكتوب بلغة تنسيق سهلة اسمها Markdown (.md) بتخلي النص شكله منظم واحترافي.',
        exampleLabel: 'يتحط جواه:',
        example: 'وصف المشروع، المميزات، صور توضيحية، روابط، وأوامر التثبيت والتشغيل (npm install ثم npm run dev).',
      },
      right: {
        icon: 'shield',
        label: '2. ملف .gitignore',
        body: 'ملف مخفي (بيبدأ بنقطة) بيشتغل كحارس: أي ملف أو فولدر تكتبه جواه، Git بيتجاهله ومبيرفعهوش أبداً.',
        exampleLabel: 'يتحط جواه:',
        example: '.env (الأسرار والباسوردات)، node_modules/ (آلاف الحزم)، و dist/ (ملفات البناء).',
      },
    },
    simTitleAr: 'محاكاة: علي رفع .env بالغلط — إزاي نوقفه ونحمي المشروع؟',
    simSubtitleAr: 'دوس التالي وشوف ليه .gitignore لوحده مش كفاية لو الملف اترفع قبل كده.',
    leftBranchName: 'الملفات على جهاز علي',
    rightBranchName: 'تتبع Git و GitHub',
    steps: [
      {
        pill: 'الغلط حصل',
        actor: 'علي',
        titleAr: 'الخطوة 1: علي رفع ملف .env من غير ما يعمل .gitignore',
        whatAr:
          'علي نسي يعمل ملف .gitignore، وكتب git add . ثم commit. ملف .env (اللي فيه المفاتيح السرية) دخل ذاكرة Git وبقى متتبع.',
        visual: {
          kind: 'terminal',
          lines: ['$ git status', '# tracked: index.html, .env, node_modules/...'],
        },
        before: {
          left: 'ملف .env موجود على جهاز علي عادي',
          right: 'لسه ما فيش تتبع',
        },
        after: {
          left: 'ملف .env على الجهاز عادي',
          right: 'خطر: Git بيتتبع .env وهيترفع على GitHub!',
          rightChanged: true,
        },
      },
      {
        pill: 'إضافة .gitignore',
        actor: 'علي',
        titleAr: 'الخطوة 2: علي عمل .gitignore وكتب جواه .env — هل ده كفاية؟',
        whatAr:
          'علي أنشأ ملف .gitignore (بالنقطة في الأول، مش gitignore.txt!) وكتب جواه كل سطر حاجة يتجاهلها Git: .env (الأسرار مثل API Keys و Passwords)، و node_modules/، وفولدر البناء dist/، وملفات نظام macOS مثل .DS_Store. بس اتفاجئ إن Git لسه شايف تغييرات .env لأن .gitignore مش بيشتغل على ملف متتبع قبل كده!',
        visual: {
          kind: 'terminal',
          lines: ['# محتوى .gitignore:', '.env', 'node_modules/', 'dist/', '.DS_Store'],
        },
        before: {
          left: 'مفيش .gitignore',
          right: 'Git متابع .env بالفعل',
        },
        after: {
          left: 'بقينا عاملين .gitignore صح',
          right: 'لسه Git متابع .env لأنه كان محفوظ قبل كده!',
          leftChanged: true,
        },
      },
      {
        pill: 'فك التتبع --cached',
        actor: 'علي',
        titleAr: 'الخطوة 3: فك تتبع .env بأمر git rm --cached .env',
        whatAr:
          'نور قالتله الحل: اكتب git rm --cached .env. خيار --cached (من ذاكرة Git بس) بيشيل الملف من ذاكرة Git من غير ما يمسحه من على جهازك الحقيقي!',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git rm --cached .env',
            "rm '.env'  # اتشال من ذاكرة Git بس وموجود على جهازك!",
          ],
        },
        before: {
          left: 'ملف .env موجود على الجهاز',
          right: 'Git لسه متتبعه ورافض يتجاهله',
        },
        after: {
          left: 'ملف .env لسه موجود على جهاز علي سليم',
          right: 'اتشال من التتبع ودخل تحت حماية .gitignore!',
          rightChanged: true,
        },
      },
      {
        pill: 'ملف .env.example',
        actor: 'نور',
        titleAr: 'الخطوة 4: إنشاء .env.example عشان الفريق يعرف الأسماء بس',
        whatAr:
          'طيب نور هتعرف منين أسماء المتغيرات المطلوبة من غير ما تشوف القيم السرية؟ علي عمل ملف .env.example (مثال فاضي) فيه أسماء المفاتيح فاضية مثل API_KEY= ورفعه بأمان.',
        visual: {
          kind: 'diff',
          fileName: '.env.example',
          lines: [
            { type: 'add', text: '+ DATABASE_URL=' },
            { type: 'add', text: '+ API_SECRET_KEY=' },
          ],
        },
        before: {
          left: 'الفريق مش عارف إيه المفاتيح اللي المشروع محتاجها',
          right: 'مفيش ملف مثال مرفوع',
        },
        after: {
          left: 'ملف .env.example جاهز بأسماء فاضية فقط',
          right: 'آمن 100% يترفع على GitHub',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'كتابة README.md',
        actor: 'علي',
        titleAr: 'الخطوة 5: كتابة README.md بلغة Markdown لشرح المشروع وتشغيله',
        whatAr:
          'علي كتب ملف README.md بلغة Markdown: علامة # واحدة قبل الاسم للعنوان الرئيسي (H1)، علامتين ## للعناوين الفرعية (زي المميزات أو طريقة التشغيل)، ونقاط أو ``` لبلوك الكود عشان أوامر التشغيل تبقى جاهزة للنسخ.',
        visual: {
          kind: 'terminal',
          lines: [
            '# GitArena Store   <- # واحدة = عنوان رئيسي (H1)',
            'متجر بسيط لتعلم إدارة الطلبات والمنتجات.',
            '## طريقة التشغيل  <- ## = عنوان فرعي',
            '```bash',
            'npm install && npm run dev',
            '```',
          ],
        },
        before: {
          left: 'مفيش ملف شرح للمشروع',
          right: 'صفحة الريبو على GitHub فاضية تحت الملفات',
        },
        after: {
          left: 'ملف README.md جاهز بلغة Markdown',
          right: 'جاهز يتعرض كواجهة للمشروع على GitHub',
          leftChanged: true,
        },
      },
      {
        pill: 'حفظ نظيف',
        actor: 'علي و GitHub',
        titleAr: 'الخطوة 6: حفظ التغييرات ورفع المشروع وهو نضيف وآمن وبواجهة README',
        whatAr:
          'علي عمل commit و push. النتيجة: GitHub عارض واجهة README.md بشكل منظم فيها وصف المشروع وطريقة تشغيله وصوره، ملف .env.example موجود للفريق، وملف .env السري و node_modules مش مرفوعين خالص!',
        visual: {
          kind: 'status',
          items: [
            '.env محمي على جهاز علي فقط (مش مرفوع)',
            'README.md معروض في الصفحة الرئيسية للريبو (وصف + مميزات + تشغيل)',
          ],
        },
        resourceLink: {
          descAr: 'مرجع GitHub لتعلم كل رموز لغة Markdown عشان تكتب README احترافي:',
          labelAr: 'افتح شرح كتابة README على GitHub',
          url: 'https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax',
        },
        before: {
          left: 'تعديلات لسه مش مرفوعة',
          right: 'الريبو مش متأمن لسه',
        },
        after: {
          left: 'ملفات علي منظمة وآمنة',
          right: 'الريبو على GitHub نضيف، آمن، وليه واجهة README احترافية',
          rightChanged: true,
        },
      },
    ],
    summaryLines: [
      'README.md هو كتالوج المشروع وخطوات تشغيله اللي بيتعرض أوتوماتيك في واجهة الريبو على GitHub.',
      '.gitignore (بيبدأ بنقطة ومن غير .txt) بيحمي أسرارك مثل .env وملفات الزحمة مثل node_modules/ و dist/ من الرفع.',
      'لو رفعت .env بالغلط قبل ما تعمله ignore، فك تتبعه بـ git rm --cached .env من غير ما تمسحه من جهازك.',
    ],
    mistakes: [
      {
        title: 'كتابة .gitignore بعد ما عملت Commit لـ .env أو node_modules',
        description:
          'ملف .gitignore بيتجاهل الملفات الجديدة بس! أي ملف دخل Commit قبل كده لازم تشيله من التتبع الأول بأمر git rm --cached .env.',
      },
      {
        title: 'تسمية الملف gitignore.txt بدل .gitignore',
        description:
          'لازم اسمه يكون .gitignore بالظبط (بيبدأ بنقطة ومن غير .txt في الآخر)، وإلا Git مش هيقراه نهائياً.',
      },
    ],
    quiz: [
      {
        id: 'rg-q1',
        questionAr:
          '١) علي اكتشف إنه عمل Commit لملف .env بالغلط، وعايز يشيله من تتبع Git من غير ما يتمسح من جهازه. يكتب إيه؟',
        options: [
          'git rm --cached .env',
          'git delete --hard .env',
          'يكتبه في README.md بس',
        ],
        correctIndex: 0,
        explainRightAr:
          'صح! --cached بتفك تتبع الملف من ذاكرة Git وبتسيبه موجود عادي على جهازك.',
        explainWrongAr:
          'الحل الصح هو git rm --cached .env لأنه بيشيله من ذاكرة Git من غير ما يمسحه من على جهازك.',
      },
      {
        id: 'rg-q2',
        questionAr:
          '٢) إيه الملف الآمن اللي ترفعه على GitHub عشان زمايلك يعرفوا أسماء متغيرات البيئة المطلوبة من غير ما تكشف القيم السرية؟',
        options: [
          'ملف .env الحقيقي نفسه',
          'ملف .env.example بأسماء مفاتيح فاضية',
          'تحط الباسوردات جوا .gitignore',
        ],
        correctIndex: 1,
        explainRightAr:
          'مظبوط! .env.example بيعرّف التيم الأسماء المطلوبة من غير ما يسرّب أي باسورد أو مفتاح سري.',
        explainWrongAr:
          'الطريقة الصح هي رفع ملف .env.example فيه أسماء المتغيرات فاضية، بينما .env الحقيقي يفضل على جهازك متجاهل.',
      },
    ],
  },

  'undoing-changes-and-fixing-mistakes': {
    storyTitleAr: 'حكاية اليوم اللي خالد بوظ فيه كل حاجة... وأنقذه في دقيقة',
    storyParagraphs: [
      'ساعات بتحصل مواقف تخض: خالد عدّل ملف بالخطأ وعايز يرجعه، وبعدين ضاف ملف مؤقت بـ git add وعايز يطلعه، وبعدين كتب رسالة commit فيها غلطة إملائية، وفي الآخر رفع commit بايظ على GitHub!',
      'يوسف طمّنه: في Git مفيش غلطة ملهاش رجعة! بس السر كله تسأل نفسك سؤال واحد: "التعديل الغلط بتاعي وصل فين؟ لسه على جهازي ولا اترفع لـ GitHub؟".',
    ],
    compare: {
      titleAr: 'الخلاصة السريعة: restore ولا reset ولا revert؟',
      left: {
        icon: 'pull',
        label: '1. قبل الرفع (على جهازك بس)',
        body: 'بـ git restore بتتراجع عن تعديل ملف أو تخرّجه من Staging (--staged). وبـ git reset بتلغي آخر Commit محلي (مع --soft أو --mixed أو --hard).',
        exampleLabel: 'تعديل آخر Commit:',
        example: 'لو عايز تعدل رسالة آخر Commit محلي أو تضيفله ملف نسيته: استخدم git commit --amend.',
      },
      right: {
        icon: 'shield',
        label: '2. بعد الرفع لـ GitHub (على فرع الفريق)',
        body: 'ممنوع تستخدم reset على حاجة اترفعت واتشاركت مع الفريق! التراجع الآمن الوحيد هو git revert COMMIT_ID.',
        exampleLabel: 'الفرق:',
        example: 'reset بيمسح من التاريخ، أما revert بيعمل Commit جديد يعكس الغلطة بأمان.',
      },
    },
    guideSections: [
      {
        titleAr: 'الأول لازم تفهم: يعني إيه HEAD أصلاً؟',
        blocks: [
          {
            kind: 'p',
            text: 'كلمة HEAD معناها ببساطة "أنت واقف فين دلوقتي؟". هي عبارة عن مؤشر (Pointer) جوا Git بيشاور على آخر نقطة حفظ (Commit) على الفرع (Branch) اللي أنت شغال عليه حالياً.',
          },
          {
            kind: 'p',
            text: 'تخيل شغلك عبارة عن سُلّم، كل درجة فيه هي Commit (نقطة حفظ). الدرجة اللي رجليك واقفة عليها دلوقتي هي HEAD.',
          },
          {
            kind: 'code',
            lines: [
              'Commit A  <- أقدم نقطة حفظ      (HEAD~2)',
              'Commit B  <- اللي قبل الأخيرة    (HEAD~1)',
              'Commit C  <- آخر نقطة حفظ أنت عليها دلوقتي (HEAD)',
            ],
          },
          {
            kind: 'list',
            items: [
              'HEAD: آخر نقطة حفظ (Commit) أنت واقف عليها حالياً.',
              'HEAD~1: خطوة واحدة لورا (نقطة الحفظ اللي قبل الأخيرة مباشرة).',
              'HEAD~2: خطوتين لورا (نقطة الحفظ اللي قبلها بدرجتين) — وهكذا مع أي رقم.',
            ],
          },
          {
            kind: 'summary',
            text: 'كل ما تشوف HEAD في أمر Git (زي git reset --soft HEAD~1 أو git revert HEAD)، افتكر فوراً: HEAD = "المكان اللي أنا واقف فيه دلوقتي"، والرقم بعد ~ = "كام خطوة ارجع لورا".',
          },
        ],
      },
      {
        titleAr: 'الفرق بين git restore و git reset ببساطة',
        blocks: [
          {
            kind: 'heading',
            text: 'الأمر الأول: git restore (لإصلاح ملف)',
          },
          {
            kind: 'code',
            lines: ['git restore file.js'],
          },
          {
            kind: 'p',
            text: 'ده بيلغي التعديلات اللي عملتها في الملف ولسه ما عملتلهاش حفظ رسمي (Commit)، وبيرجّع الملف لآخر نسخة محفوظة.',
          },
          {
            kind: 'p',
            text: 'مثال: عدّلت في App.jsx وبوظت الدنيا، وعايز ترجّعه زي ما كان:',
          },
          {
            kind: 'code',
            lines: ['git restore App.jsx'],
          },
          {
            kind: 'p',
            text: 'ولو الملف دخل منطقة التحضير (Staging Area) بـ git add وعايز تخرّجه منها من غير ما تمسح تعديلاتك:',
          },
          {
            kind: 'code',
            lines: ['git restore --staged App.jsx'],
          },
          {
            kind: 'heading',
            text: 'الأمر الثاني: git reset (للرجوع لنقطة حفظ سابقة)',
          },
          {
            kind: 'code',
            lines: ['git reset'],
          },
          {
            kind: 'p',
            text: 'ده بيحرّك المشروع نفسه لورا لنقطة حفظ (Commit) قديمة، وبيأثر على تاريخ الحفظ، مش ملف واحد بس. أشهر 3 صور ليه:',
          },
          {
            kind: 'code',
            lines: ['git reset --soft HEAD~1'],
          },
          {
            kind: 'p',
            text: 'يرجع خطوة لورا (يلغي آخر Commit)، لكن يحتفظ بالتعديلات جوا منطقة التحضير (Staging) جاهزة للحفظ من جديد.',
          },
          {
            kind: 'code',
            lines: ['git reset --mixed HEAD~1'],
          },
          {
            kind: 'p',
            text: 'يرجع خطوة لورا ويحتفظ بالتعديلات في ملفاتك عادي، لكن يخرجها من منطقة التحضير (Staging). وده الاختيار الافتراضي لو كتبت git reset HEAD~1 من غير أي flag.',
          },
          {
            kind: 'code',
            lines: ['git reset --hard HEAD~1'],
          },
          {
            kind: 'p',
            text: 'يرجع خطوة لورا ويمسح التعديلات نهائياً من ملفاتك! ده أخطر واحد، فما تستخدموش إلا وأنت متأكد تماماً إنك مش محتاج التعديلات دي.',
          },
          {
            kind: 'summary',
            text: 'عايز تصلّح ملف؟ استخدم restore. عايز ترجع بالمشروع لنقطة حفظ سابقة؟ استخدم reset.',
          },
        ],
      },
      {
        titleAr: 'تعديل آخر Commit قبل الرفع (git commit --amend)',
        blocks: [
          {
            kind: 'p',
            text: 'لو عملت الحفظ (Commit) ولسه ما رفعتهوش لـ GitHub (لسه ما عملتش push)، وعايز تعدّل رسالته بس، اكتب:',
          },
          {
            kind: 'code',
            lines: ['git commit --amend -m "الرسالة الجديدة"'],
          },
          {
            kind: 'p',
            text: 'ولو عدّلت كود كمان (أو نسيت ملف) وعايز تضيفه لنفس الحفظ بدل ما تعمل حفظ جديد:',
          },
          {
            kind: 'code',
            lines: ['git add .', 'git commit --amend --no-edit'],
          },
          {
            kind: 'p',
            text: 'كلمة --no-edit معناها: سيب رسالة الحفظ زي ما هي ومتفتحش محرر نصوص عشان تغيّرها.',
          },
          {
            kind: 'summary',
            label: 'ملاحظة مهمة:',
            text: 'لازم تعمل amend قبل الرفع (push). لو رفعت الحفظ خلاص، التعديل هيغيّر رقمه التعريفي (Commit ID) وهيحتاج رفع بالقوة (force push)، فالأسهل والأأمن تعمل حفظ جديد.',
          },
        ],
      },
      {
        titleAr: 'التراجع الآمن بعد الرفع على GitHub (git revert)',
        blocks: [
          {
            kind: 'p',
            text: 'لو رفعت نقطة الحفظ (Commit) على GitHub وبعدين اكتشفت إنها غلط، الحل الآمن هو:',
          },
          {
            kind: 'code',
            lines: ['git revert COMMIT_ID'],
          },
          {
            kind: 'p',
            text: 'هنا COMMIT_ID هو الرقم التعريفي بتاع نقطة الحفظ الغلط، وتقدر تجيبه من الأمر ده:',
          },
          {
            kind: 'code',
            lines: ['git log --oneline'],
          },
          {
            kind: 'p',
            text: 'اللي هيحصل لما تنفذ git revert:',
          },
          {
            kind: 'list',
            items: [
              'Git مش هيمسح نقطة الحفظ الغلط من التاريخ.',
              'هيعمل نقطة حفظ جديدة عكسها، تلغي تأثيرها.',
              'بعد كده ترفع نقطة الحفظ الجديدة عادي بأمر git push.',
            ],
          },
          {
            kind: 'code',
            lines: ['git push'],
          },
          {
            kind: 'p',
            text: 'ولو الغلط في آخر نقطة حفظ رفعتها (يعني اللي HEAD واقف عليها)، تقدر تكتب:',
          },
          {
            kind: 'code',
            lines: ['git revert HEAD'],
          },
          {
            kind: 'summary',
            text: 'لو نقطة الحفظ لسه على جهازك، ممكن تستخدم reset. لو اترفعت على GitHub، استخدم revert لأنه آمن ومش بيبوظ تاريخ الشغل.',
          },
        ],
      },
      {
        titleAr: 'مسح الملفات الجديدة غير المتتبعة (git clean)',
        blocks: [
          {
            kind: 'p',
            text: 'لو عملت ملفات جديدة تجريبية على جهازك (زي temp.txt أو test.log) ولسه ما عملتلهاش git add أبداً — الملفات دي اسمها ملفات غير متتبعة (Untracked Files). أمر git restore مش هيلمسها لأن Git أصلاً ما يعرفهاش، هنا بيجي دور git clean.',
          },
          {
            kind: 'code',
            lines: [
              'git clean -n    # الخطوة 1 (معاينة بس): يعرضلك اللي هيتمسح من غير ما يمسحه',
              'git clean -f    # الخطوة 2 (تنفيذ المسح): يمسح الملفات غير المتتبعة نهائياً',
              'git clean -fd   # يمسح كمان الفولدرات الجديدة غير المتتبعة (d = directories)',
            ],
          },
          {
            kind: 'list',
            items: [
              '-n (اختصار dry-run): معاينة آمنة بتقولك Would remove temp.txt من غير ما تحذف حاجة.',
              '-f (اختصار force): بينفّذ المسح الفعلي للملفات.',
              '-d: بيشمل الفولدرات غير المتتبعة مش الملفات بس.',
            ],
          },
          {
            kind: 'summary',
            label: 'تحذير مهم:',
            text: 'الملفات اللي بتتمسح بـ git clean -f بتتمسح نهائياً من الهارد (مش بتروح سلة المهملات ومش هترجع بـ reflog). عشان كده دايماً اكتب git clean -n الأول قبل ما تكتب -f!',
          },
        ],
      },
    ],
    simTitleAr: 'محاكاة: 7 مواقف غلط ورا بعض — وإزاي تتراجع في كل موقف صح',
    simSubtitleAr: 'اتنقل خطوة بخطوة وشوف كل أمر بيعمل إيه في ملفاتك وفي التاريخ.',
    leftBranchName: 'ملفاتك ومنطقة التجهيز',
    rightBranchName: 'سجل الـ Commits و GitHub',
    steps: [
      {
        pill: 'restore ملف',
        actor: 'خالد',
        titleAr: 'الخطوة 1: عدلت ملف وعايز ترجعه قبل git add',
        whatAr:
          'خالد لخبط في ملف app.js ولسه ما عملش git add (يعني التعديل في ملفات الجهاز بس). بأمر git restore app.js، الملف بيرجع زي آخر Commit سليم.',
        visual: {
          kind: 'terminal',
          lines: ['$ git restore app.js', '# التعديلات غير المحفوظة في app.js اتلغت ورجع سليم'],
        },
        before: {
          left: 'app.js متلخبط ولسه مش في git add',
          right: 'آخر Commit سليم',
        },
        after: {
          left: 'app.js رجع نضيف زي آخر Commit',
          right: 'زي ما هو',
          leftChanged: true,
        },
      },
      {
        pill: 'restore --staged',
        actor: 'خالد',
        titleAr: 'الخطوة 2: عملت git add بالغلط وعايز تخرج الملف من غير ما يتمسح',
        whatAr:
          'خالد شغّل git add debug.log بالغلط وعايز يطلعه من منطقة التجهيز (Staging Area) من غير ما يضيع الكلام اللي جواه. فاستخدم git restore --staged debug.log (أو الأمر الأقدم git reset HEAD debug.log).',
        visual: {
          kind: 'terminal',
          lines: ['$ git restore --staged debug.log', '# أو بالصيغة القديمة: $ git reset HEAD debug.log'],
        },
        before: {
          left: 'debug.log محجوز جوا Staging (git add)',
          right: 'مفيش Commit اتعمل لسه',
        },
        after: {
          left: 'debug.log خرج من Staging بس كوده لسه موجود على جهازك',
          right: 'التاريخ زي ما هو',
          leftChanged: true,
        },
      },
      {
        pill: 'commit --amend',
        actor: 'خالد',
        titleAr: 'الخطوة 3: غلطت في رسالة آخر Commit أو نسيت ملف فيه',
        whatAr:
          'خالد عمل Commit برسالة ناقصة على جهازه (لسه ما عملش push). بأمر git commit --amend -m "Fix login validation" بيعدّل نفس آخر Commit بدل ما يزود واحد جديد. ولو عايز يضيف ملف نسيه من غير ما يغيّر الرسالة بيكتب git add . ثم git commit --amend --no-edit.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git commit --amend -m "Fix login validation"',
            '$ git add . && git commit --amend --no-edit  # لو ضفت كود بنفس الرسالة',
          ],
        },
        before: {
          left: 'نضيف',
          right: 'آخر Commit محلي اسمه "fixx lgin" (غلط)',
        },
        after: {
          left: 'نضيف',
          right: 'نفس آخر Commit اتصلحت رسالته إلى "Fix login validation"',
          rightChanged: true,
        },
      },
      {
        pill: 'reset --soft vs --mixed',
        actor: 'خالد',
        titleAr: 'الخطوة 4: إلغاء آخر Commit محلي مع الحفاظ على الكود (--soft / --mixed)',
        whatAr:
          'HEAD~1 معناها "رجعني خطوة واحدة قبل آخر Commit". git reset --soft HEAD~1 بيلغي الـ Commit ويسيب شغلك متجهز في Staging؛ أما --mixed (الافتراضي) فبيسيبه في ملفاتك بره Staging.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git reset --soft HEAD~1   # يلغي الـ Commit ويسيب الملفات في Staging',
            '$ git reset --mixed HEAD~1  # يلغي الـ Commit ويسيبها في ملفاتك عادي',
          ],
        },
        before: {
          left: 'نضيف',
          right: 'Commit #c3 اتعمل محلياً بدري عن وقته',
        },
        after: {
          left: 'كود خالد لسه موجود سليم في الملفات / Staging',
          right: 'Commit #c3 اتفك ورجعنا لـ #c2 على الجهاز بس',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'تحذير --hard',
        actor: 'خالد',
        titleAr: 'الخطوة 5: التحذير من git reset --hard HEAD~1',
        whatAr:
          'لو زودت --hard يعني: امسح آخر Commit وكمان امسح كل التعديلات اللي جواه من ملفات الجهاز! ده خطر ومش بتستخدمه غير لو متأكد 100% إنك عايز ترمي الشغل.',
        visual: {
          kind: 'terminal',
          lines: ['$ git reset --hard HEAD~1', '# تحذير: الـ Commit والتعديلات اتمسحوا من الملفات!'],
        },
        before: {
          left: 'فيه تعديلات تجريبية مش محتاجينها',
          right: 'فيه Commit تجريبي على الجهاز',
        },
        after: {
          left: 'التعديلات اتمسحت من ملفاتك تماماً',
          right: 'التاريخ رجع خطوة لورا',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'clean -n / -f',
        actor: 'خالد',
        titleAr: 'الخطوة 6: تنظيف الملفات الجديدة غير المتتبعة بـ git clean -n و -f',
        whatAr:
          'لو عندك ملفات جديدة زيادة (Untracked) عايز ترميها: دايماً اكتب git clean -n الأول عشان تشوف قائمة باللي هيتمسح (معاينة بس)، ولما تطمّن اكتب git clean -f عشان تمسحهم فعلاً.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git clean -n   # معاينة فقط: Would remove temp.txt',
            '$ git clean -f   # تنفيذ المسح الفعلي',
          ],
        },
        before: {
          left: 'فيه ملفات مؤقتة زي temp.txt لسه مش متتبعة',
          right: 'التاريخ زي ما هو',
        },
        after: {
          left: 'الملفات المؤقتة اتمسحت بعد ما عاینتها بـ -n',
          right: 'زي ما هو',
          leftChanged: true,
        },
      },
      {
        pill: 'revert بعد Push',
        actor: 'يوسف وخالد',
        titleAr: 'الخطوة 7: الكود اترفع على GitHub خلاص — الحل الآمن git revert',
        whatAr:
          'لو الـ Commit البايظ اترفع لـ GitHub على main، إوعى تعمل reset! هات رقم الـ Commit من git log --oneline وشغل git revert a1b2c3d (أو git revert HEAD لو هو آخر واحد)، وبعدين اعمل git push.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git log --oneline     # تجيب رقم COMMIT_ID',
            '$ git revert a1b2c3d    # أو git revert HEAD لو هو آخر Commit',
            '$ git push              # ارفع نقطة الحفظ العكسية الجديدة',
          ],
        },
        before: {
          left: 'فيها تأثير الغلطة المرفوعة',
          right: 'Commit بايظ (a1b2c3d) مرفوع على GitHub',
        },
        after: {
          left: 'تأثير الغلطة اختفى تماماً',
          right: 'Commit جديد اتضاف بيعكس a1b2c3d بأمان لكل التيم',
          leftChanged: true,
          rightChanged: true,
        },
      },
    ],
    summaryLines: [
      'قبل الـ Commit: استخدم git restore لملف متلخبط، أو git restore --staged عشان تخرّجه من git add من غير ما يضيع.',
      'بعد الـ Commit وقبل الرفع: استخدم --amend لتعديل الرسالة، و reset --soft / --mixed لفك الـ Commit مع بقاء كودك (واحذر --hard).',
      'بعد الرفع على GitHub: التراجع الآمن الوحيد هو git revert لأنه بيعمل Commit عكسي من غير ما يمسح تاريخ الفريق.',
    ],
    mistakes: [
      {
        title: 'استخدام git reset --hard وأنت لسه متردد',
        description:
          '--hard بيمسح تعديلاتك من الهارد! لو عايز تفك الـ Commit مع الحفاظ على الكود استخدم --soft أو --mixed.',
      },
      {
        title: 'عمل reset على برانش main بعد ما اترفع لـ GitHub',
        description:
          'تغيير التاريخ بعد الرفع بيعمل كوارث مع الفريق. أي حاجة اترفعت على فرع مشترك اتراجع عنها بـ git revert دايماً.',
      },
    ],
    quiz: [
      {
        id: 'und-q1',
        questionAr:
          '١) عملت git push لـ Commit فيه غلطة على فرع main اللي التيم كله شغال عليه. إيه الطريقة الآمنة للتراجع؟',
        options: [
          'git revert <commit-id>',
          'git reset --hard HEAD~1 ثم git push --force',
          'مسح فولدر .git',
        ],
        correctIndex: 0,
        explainRightAr:
          'ممتاز! git revert آمن تماماً بعد الرفع لأنه بيعمل Commit جديد يعكس التغيير من غير ما يكسر تاريخ التيم.',
        explainWrongAr:
          'الصح بعد الرفع على فرع مشترك هو git revert عشان ما تعيدش كتابة تاريخ التيم.',
      },
      {
        id: 'und-q2',
        questionAr:
          '٢) شغّلت git add secret.txt بالغلط قبل ما تعمل Commit. إزاي تطلعه من منطقة Staging من غير ما تمسح الملف؟',
        options: [
          'git restore --staged secret.txt',
          'git clean -f',
          'git reset --hard HEAD~1',
        ],
        correctIndex: 0,
        explainRightAr:
          'بالظبط! --staged بتسحب الملف بره منطقة git add وتسيبه سليم في ملفاتك.',
        explainWrongAr:
          'استخدم git restore --staged secret.txt عشان تفك التجهيز من غير ما تمسح الملف.',
      },
    ],
  },

  'git-stash': {
    storyTitleAr: 'حكاية المكالمة العاجلة اللي جات لتامر وهو في نص الشغل',
    storyParagraphs: [
      'تامر كان شغال على صفحة الدفع وفي نص الشغل — لسه ملفات كتير مفتوحة ومش جاهزة تتحفظ في Commit لأنها هتكسر الكود لو اتحفظت دلوقتي.',
      'فجأة سلمى اتصلت بيه: "تامر! الزبائن بتشتكي من مشكلة في الصفحة الرئيسية على main، تعالى صلحها حالاً!".',
      'لو تامر حاول ينقل لـ main، Git هيمنعه عشان في تعديلات مش محفوظة. الحل السحري: git stash (درج مؤقت تركن فيه شغلك النص خلصان، فالمكان ينضف في ثانية، ولما تخلص الطوارئ تطلع شغلك تاني زي ما سيبته).',
    ],
    compare: {
      titleAr: 'الفرق بين git stash pop و git stash apply',
      left: {
        icon: 'pull',
        label: '1. git stash pop',
        body: 'بيطلع آخر شغل ركنته من الدرج ويرجعه لملفاتك، ويمسحه من الدرج في نفس اللحظة.',
        exampleLabel: 'مناسب إمتى:',
        example: 'ده الأشهر في الاستخدام اليومي لما ترجع تكمل شغلك ومش محتاج النسخة اللي في الدرج خلاص.',
      },
      right: {
        icon: 'file',
        label: '2. git stash apply',
        body: 'بيرجع الشغل لملفاتك برضه، بس بيسيب نسخة احتياطية منه جوا الدرج ما بتتمسحش.',
        exampleLabel: 'مناسب إمتى:',
        example: 'لما تحب تطبق نفس التعديلات المؤقتة على أكتر من فرع أو تحتفظ بيها احتياطي.',
      },
    },
    guideSections: [
      {
        titleAr: '1. حفظ الشغل باسم واضح: الفرق بين git stash و git stash push -m / -u',
        blocks: [
          {
            kind: 'p',
            text: 'تخيل إنك شغال في ملفات كتير ومش عايز تعمل Commit لشغل نص خلصان. هنا عندك أكتر من صيغة للدرج المؤقت (Stash)، وكل واحدة بتتعمل بدال التانية مش بعدها:',
          },
          {
            kind: 'code',
            lines: [
              'git stash                                    # يخبي الملفات الـ tracked بس وباسم افتراضي',
              'git stash push -m "WIP: checkout form"       # بدال git stash — نفس الفكرة بس باسم واضح من عندك',
              'git stash push -u -m "WIP: new helper file"  # يخبي tracked + الملفات الجديدة (untracked) ومعاها اسم واضح',
            ],
          },
          {
            kind: 'list',
            items: [
              'git stash push -m "message" بتتعمل بدال git stash (مش بعدها) عشان تدي للـ stash اسم/وصف واضح بدل الاسم الافتراضي المبهم زي WIP on main.',
              'git stash لوحده بيشيل تعديلات الملفات المتتبعة (Tracked) بس، ويسيب الملفات الجديدة (Untracked) اللي لسه ما عملتلهاش git add بره الدرج.',
              'git stash push -u -m "msg": كلمة -u اختصار untracked، فبيشيل المتتبع + الجديد مع بعض جوا الدرج وباسم واضح عشان لما تعمل stashes كتير تعرف كل واحدة بتعمل إيه.',
            ],
          },
        ],
      },
      {
        titleAr: '2. قراءة قائمة الدرج (git stash list) وإزاي تتعامل مع stash معين',
        blocks: [
          {
            kind: 'p',
            text: 'لما تعمل أكتر من stash، اكتب git stash list عشان تشوف كل اللي جوا الدرج. Git بيرتبهم بنظام "الآخر يدخل، الأول يطلع" (Stack):',
          },
          {
            kind: 'code',
            lines: [
              '$ git stash list',
              'stash@{0}: On feature-checkout: WIP: new helper file   # ← أحدث واحد (رقم 0 دايماً)',
              'stash@{1}: On feature-checkout: WIP: checkout form     # ← اللي قبله',
              'stash@{2}: On main: header color test                  # ← أقدم واحد في القائمة',
            ],
          },
          {
            kind: 'p',
            text: 'الرقم جوا القوسين {n} هو رقم الـ stash في القائمة. كل ما تعمل stash جديد بياخد رقم {0}، والقديم بيتزق لتحت وياخد {1}، واللي قبله {2} وهكذا.',
          },
          {
            kind: 'heading',
            text: 'التعامل مع stash معين (Specific Stash) من القائمة:',
          },
          {
            kind: 'code',
            lines: [
              'git stash apply stash@{1}   # يطبق التعديلات من stash رقم 1 على ملفاتك ويسيبه محفوظ في القائمة',
              'git stash drop stash@{1}    # يمسح stash رقم 1 من القائمة بس من غير ما يطبقه على ملفاتك',
              'git stash drop              # يمسح أحدث stash (stash@{0}) من غير ما يطبقه على ملفاتك',
            ],
          },
        ],
      },
      {
        titleAr: '3. مسح كل الـ stashes مرة واحدة (git stash clear) والفرق بين الأوامر',
        blocks: [
          {
            kind: 'p',
            text: 'لو الدرج اتملى تجارب قديمة ومش محتاج منها أي حاجة خالص، أمر git stash clear بيمسح كل الـ stashes اللي في القائمة مرة واحدة وبشكل نهائي (خد بالك: مفيش تراجع بعدها!):',
          },
          {
            kind: 'code',
            lines: [
              'git stash clear   # تحذير: يمسح كل الـ stashes في الدرج دفعة واحدة نهائياً!',
            ],
          },
          {
            kind: 'heading',
            text: 'المقارنة السريعة بين apply و pop و drop و clear:',
          },
          {
            kind: 'list',
            items: [
              'git stash apply (أو apply stash@{n}): يطبق الشغل على ملفاتك، ويسيب نسخة منه جوا الدرج.',
              'git stash pop (أو pop stash@{n}): يطبق الشغل على ملفاتك، ويمسحه من الدرج في نفس الوقت.',
              'git stash drop (أو drop stash@{n}): يمسح stash واحد بس من الدرج من غير ما يطبقه على ملفاتك.',
              'git stash clear: يمسح كل الـ stashes اللي في الدرج مرة واحدة من غير ما يطبق أي واحد منهم.',
            ],
          },
          {
            kind: 'summary',
            text: 'قبل ما ترجع شغلك بـ git stash pop أو apply، تأكد إنك رجعت للفرع الصح الأول (مثلاً feature-checkout) عشان التعديلات تنزل في مكانها المظبوط.',
          },
        ],
      },
    ],
    simTitleAr: 'محاكاة: تامر يركن شغله في الدرج، يصلح الطوارئ، ويرجع شغله سليم',
    simSubtitleAr: 'تابع الخطوات وشوف الملفات وحالة الدرج (Stash) في كل خطوة.',
    leftBranchName: 'مساحة العمل الحالية',
    rightBranchName: 'الدرج المؤقت (Stash)',
    steps: [
      {
        pill: 'شغل نص خلصان',
        actor: 'تامر',
        titleAr: 'الخطوة 1: ملفات نص خلصانة ومكالمة طوارئ على main',
        whatAr:
          'تامر شغال على فرع feature-checkout وعمل تعديل نص خلصان في checkout.jsx، وكمان عمل ملف جديد اسمه helper.js. لو نقل لـ main دلوقتي، الدنيا هتتبهدل.',
        visual: {
          kind: 'terminal',
          lines: ['$ git status', '# modified: checkout.jsx', '# untracked (جديد): helper.js'],
        },
        before: {
          left: 'شغل نص خلصان على feature-checkout',
          right: 'الدرج فاضي',
        },
        after: {
          left: 'شغل غير جاهز للـ Commit ولسه مفتوح',
          right: 'لسه فاضي',
        },
      },
      {
        pill: 'stash -u -m',
        actor: 'تامر',
        titleAr: 'الخطوة 2: تخبية الشغل برسالة واضحة (بما فيه الملف الجديد -u)',
        whatAr:
          'تامر كتب git stash push -u -m "WIP checkout". الفلاج -u مهم جداً عشان يخبي الملف الجديد (untracked) كمان! و-m عشان يكتب وصف يفتكر بيه جوا الدرج إيه.',
        visual: {
          kind: 'terminal',
          lines: ['$ git stash push -u -m "WIP checkout"', 'Saved working directory WIP on feature-checkout'],
        },
        before: {
          left: 'ملفات مبهدلة على feature-checkout',
          right: 'الدرج فاضي',
        },
        after: {
          left: 'المكان نضف تماماً (Clean) وتقدر تتحرك لأي فرع!',
          right: 'اتخزن فيه stash@{0}: "WIP checkout" (ومعاه helper.js)',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'إصلاح main',
        actor: 'تامر',
        titleAr: 'الخطوة 3: التحويل لـ main وتصليح العطل العاجل بأمان',
        whatAr:
          'بما إن المكان بقى نضيف، تامر عمل switch لـ main، صلح الغلطة، وعمل commit و push من غير ما يضيع ولا حرف من شغله القديم.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git switch main',
            '# صلح ملف الهيدر الموجود ورفعه (-am تختصر add + commit للملفات المتتبعة قبل كده)',
            '$ git commit -am "Hotfix header" && git push',
          ],
        },
        before: {
          left: 'واقف على feature-checkout (نضيف)',
          right: 'WIP checkout محفوظ بأمان',
        },
        after: {
          left: 'اتنقل لـ main وصلح الطوارئ ورفعها',
          right: 'لسه محفوظ بأمان في stash@{0}',
          leftChanged: true,
        },
      },
      {
        pill: 'stash list',
        actor: 'تامر',
        titleAr: 'الخطوة 4: الرجوع للفرع وفحص الدرج بـ git stash list',
        whatAr:
          'تامر خلّص الطوارئ ورجع لفرعه feature-checkout، وكتب git stash list عشان يتأكد من رقم الحاجة اللي ركنها.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git switch feature-checkout',
            '$ git stash list',
            'stash@{0}: On feature-checkout: WIP checkout',
          ],
        },
        before: {
          left: 'على main',
          right: 'فيه stash@{0}',
        },
        after: {
          left: 'رجع على feature-checkout وشاف الدرج',
          right: 'stash@{0}: WIP checkout ظاهر وجاهز للاسترجاع',
          leftChanged: true,
        },
      },
      {
        pill: 'stash pop',
        actor: 'تامر',
        titleAr: 'الخطوة 5: استرجاع الشغل بـ git stash pop (أو apply)',
        whatAr:
          'تامر كتب git stash pop (رجّع الشغل وامسحه من الدرج). في ثانية، checkout.jsx و helper.js رجعوا بالظبط زي ما كانوا! (ولو كان عايز يسيب نسخة في الدرج، كان هيكتب apply).',
        visual: {
          kind: 'terminal',
          lines: ['$ git stash pop', '# تم استرجاع checkout.jsx و helper.js واتمسح من القائمة!'],
        },
        before: {
          left: 'feature-checkout نضيف من غير تعديلات',
          right: 'موجود جواه stash@{0}',
        },
        after: {
          left: 'كل تعديلات تامر رجعت لملفاته زي ما كانت بالمللي!',
          right: 'الدرج فضي ونضف تاني بعد pop',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'drop / clear',
        actor: 'تامر',
        titleAr: 'الخطوة 6: لو عندك Stashes قديمة ومش محتاجها (drop و clear)',
        whatAr:
          'لو كنت استخدمت apply وفضلت حاجة قديمة في الدرج، git stash drop بيمسح آخر واحدة بس، أما git stash clear فبيمسح الدرج كله نهائياً فخليك حذر معاه.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git stash drop   # يمسح آخر Stash بس',
            '$ git stash clear  # يمسح كل الـ Stashes نهائياً',
          ],
        },
        before: {
          left: 'تامر بيكمل شغله عادي',
          right: 'ممكن يتراكم فيه بواقي قديمة لو استخدمت apply',
        },
        after: {
          left: 'الشغل شغال طبيعي',
          right: 'الدرج نضيف ومنظم بالكامل',
        },
      },
    ],
    summaryLines: [
      'git stash بيركن تعديلاتك المؤقتة في درج عشان تنضف مساحة الشغل وتتنقل بين الفروع من غير ما تعمل Commit بايظ.',
      'لو عندك ملفات جديدة لسه ما اتعملهاش git add، زود -u يعني git stash -u (أو push -u -m "وصف").',
      'pop بيرجع الشغل ويمسحه من الدرج، أما apply فبيرجعه ويسيب منه نسخة في الدرج.',
    ],
    mistakes: [
      {
        title: 'نسيان الفلاج -u مع الملفات الجديدة',
        description:
          'الملفات الجديدة (Untracked) مش بتستخبى مع git stash لوحده! لازم تكتب git stash -u عشان تتشال هي كمان.',
      },
      {
        title: 'ترك عشرات الـ Stashes تتراكم من غير وصف',
        description:
          'استخدم git stash push -m "وصف" عشان تفتكر جواه إيه، وامسح اللي خلص بـ pop أو drop.',
      },
    ],
    quiz: [
      {
        id: 'st-q1',
        questionAr: '١) إيه الفرق الأساسي بين git stash apply و git stash pop؟',
        options: [
          'apply بيرجع التعديلات ويسيبها في قائمة الـ Stash، و pop بيرجعها ويمسحها من القائمة.',
          'pop بيمسح التعديلات من ملفاتك للأبد.',
          'apply بيمسح كل الـ Stashes المحفوظة.',
        ],
        correctIndex: 0,
        explainRightAr:
          'بالظبط! apply بيسيب نسخة في الدرج، إنما pop بيطلّعه ويفضّي الدرج.',
        explainWrongAr:
          'تذكر إن pop يعني "طلع وامسح من القائمة"، أما apply يعني "طبّق وسيب نسخة في القائمة".',
      },
      {
        id: 'st-q2',
        questionAr: '٢) إمتى تستخدم git stash clear؟',
        options: [
          'لما تحب تشوف قائمة الـ Stashes.',
          'لما تكون متأكد إنك عايز تمسح كل الـ Stashes المحفوظة نهائياً.',
          'لما تحب تسترجع آخر Stash.',
        ],
        correctIndex: 1,
        explainRightAr: 'صح! clear بيفضي الدرج كله نهائياً.',
        explainWrongAr: 'git stash clear بيمسح كل الـ Stashes المحفوظة، فاستخدمه بحذر!',
      },
    ],
  },

  'git-tags-and-releases': {
    storyTitleAr: 'حكاية إطلاق النسخة الأولى v1.0.0 للمستخدمين',
    storyParagraphs: [
      'أخيراً طارق وآية خلصوا أول نسخة جاهزة من التطبيق ورفعوها على main. آية قالتله: "مبروك! بس خد بالك، بكره هنكمّل شغل وهيبقى فيه Commits جديدة على main. إزاي هنعرف بعد شهرين أنهي نقطة بالظبط كانت نسخة اليوم اللي الناس نزلتها؟".',
      'الحل: الـ Tag (علامة تذكارية ثابتة بتدبسها على Commit معين باسم زي v1.0.0 وما بتتحركش أبداً). ولما نرفعها على GitHub نقدر نعمل منها Release (صفحة إصدار رسمية للمستخدمين يحمّلوا منها النسخة ويقرأوا الجديد).',
    ],
    compare: {
      titleAr: 'أنواع الـ Tag ونظام الترقيم العالمي (v1.0.0)',
      left: {
        icon: 'tag',
        label: '1. Lightweight vs Annotated Tag',
        body: 'الخفيف (git tag v1.0.0) مجرد اسم، أما المفصل (git tag -a v1.0.0 -m "رسالة") فبيحفظ اسمك والتاريخ والرسالة وهو المعتمد للإصدارات الرسمية.',
        exampleLabel: 'تنبيه الرفع:',
        example: 'git push العادي مش بيرفع الـ Tags! لازم git push origin v1.0.0 أو --tags.',
      },
      right: {
        icon: 'release',
        label: '2. الترقيم القياسي (MAJOR.MINOR.PATCH)',
        body: 'في رقم زي v2.1.3: الرقم الأول (2 MAJOR) لتغييرات كبيرة تكسر القديم، التاني (1 MINOR) لميزة جديدة متوافقة، والتالت (3 PATCH) لتصليح غلطة صغيرة.',
        exampleLabel: 'مثال سريع:',
        example: 'صلحت Bug صغيرة في v1.0.0 -> الإصدار الجديد يبقى v1.0.1.',
      },
    },
    guideSections: [
      {
        titleAr: 'إزاي تعمل Tag وترفعه على GitHub صح؟',
        blocks: [
          {
            kind: 'p',
            text: 'الفرق بين الـ Branch والـ Tag بسيط جداً: الـ Branch بيتحرك لقدام مع كل Commit جديد، أما الـ Tag فده مسمار ثابت متدبّس على Commit معين (زي نسخة الإطلاق v1.0.0) وما بيتحركش أبداً.',
          },
          {
            kind: 'code',
            lines: [
              'git tag -a v1.0.0 -m "First stable release"   # Tag مفصل (المعتمد للإصدارات)',
              'git tag                                        # يعرضلك كل الـ Tags عندك',
              'git show v1.0.0                                # يعرض تفاصيل الـ Tag والـ Commit بتاعه',
            ],
          },
          {
            kind: 'p',
            text: 'أكبر غلطة بيقع فيها المبتدئ: يعمل git push ويفتكر إن الـ Tag اترفع! في الحقيقة git push العادي مش بيرفع الـ Tags، لازم تحددها صراحة:',
          },
          {
            kind: 'code',
            lines: [
              'git push origin v1.0.0        # يرفع Tag معين فقط',
              'git push origin --tags        # يرفع كل الـ Tags اللي عندك مرة واحدة',
            ],
          },
          {
            kind: 'summary',
            text: 'الأرقام دايماً بتمشي بصيغة MAJOR.MINOR.PATCH (زي v1.0.0): غلطة صغيرة؟ زوّد آخر رقم (v1.0.1). ميزة جديدة؟ زوّد الرقم اللي في النص (v1.1.0). تغيير كبير يكسر القديم؟ زوّد أول رقم (v2.0.0).',
          },
        ],
      },
      {
        titleAr: 'إزاي تحط Tag على Commit قديم مش على آخر Commit (HEAD)؟',
        blocks: [
          {
            kind: 'p',
            text: 'أول خطوة: اعرض قائمة الـ Commits في سطر واحد عشان تختار الـ ID بتاع الـ Commit اللي عايزه:',
          },
          {
            kind: 'code',
            lines: ['git log --oneline'],
          },
          {
            kind: 'p',
            text: 'هيطلعلك شكل زي ده:',
          },
          {
            kind: 'code',
            lines: [
              'a1b2c3d Add login page',
              'e4f5g6h Fix navbar',
              'i7j8k9l First commit',
            ],
          },
          {
            kind: 'p',
            text: 'تاني خطوة: حط الـ Tag على الـ Commit ده بكتابة الـ ID بتاعه بعد اسم الـ Tag:',
          },
          {
            kind: 'code',
            lines: ['git tag v1.0 e4f5g6h'],
          },
          {
            kind: 'p',
            text: 'كده الـ Tag اللي اسمه v1.0 اتحط على الـ Commit اللي الـ ID بتاعه e4f5g6h، مش على HEAD. ولو عايزه Annotated Tag برسالة:',
          },
          {
            kind: 'code',
            lines: ['git tag -a v1.0 e4f5g6h -m "First release"'],
          },
          {
            kind: 'p',
            text: 'وآخر حاجة، لو عايز تبعته على GitHub:',
          },
          {
            kind: 'code',
            lines: ['git push origin v1.0'],
          },
          {
            kind: 'summary',
            label: 'الخلاصة في سطر:',
            text: 'اسم الـ Tag الأول، وبعده ID الـ Commit.',
          },
        ],
      },
    ],
    simTitleAr: 'محاكاة: من أول تدبيس v1.0.0 لحد نشر الـ Release على GitHub',
    simSubtitleAr: 'تابع الخطوات وشوف الفرق بين جهاز طارق و GitHub.',
    leftBranchName: 'جهاز طارق (Local)',
    rightBranchName: 'موقع GitHub (Remote)',
    steps: [
      {
        pill: 'فحص التاريخ',
        actor: 'طارق',
        titleAr: 'الخطوة 1: التأكد من الـ Commit الجاهز للإطلاق',
        whatAr:
          'طارق واقف على main واتأكد بـ git log --oneline إن آخر Commit هو النقطة المستقرة اللي هتطلع للناس كنسخة أولى.',
        visual: {
          kind: 'terminal',
          lines: ['$ git log --oneline -n 2', '9f3a120 Finish payment and UI (HEAD -> main)', '4c21011 Add user dashboard'],
        },
        before: {
          left: 'HEAD على 9f3a120 من غير أي Tag',
          right: 'مفيش Releases منشورة لسه',
        },
        after: {
          left: 'اتأكدنا إن 9f3a120 هو نقطة الإطلاق',
          right: 'مستني الـ Tag',
        },
      },
      {
        pill: 'git tag -a',
        actor: 'طارق',
        titleAr: 'الخطوة 2: عمل Annotated Tag رسمي باسم v1.0.0',
        whatAr:
          'طارق كتب git tag -a v1.0.0 -m "First stable release". حرف -a يعني Annotated (مفصل بالاسم والتاريخ)، و-m للرسالة.',
        visual: {
          kind: 'terminal',
          lines: ['$ git tag -a v1.0.0 -m "First stable release"', '$ git tag', 'v1.0.0'],
        },
        before: {
          left: 'مفيش Tags على الجهاز',
          right: 'مفيش Tags على GitHub',
        },
        after: {
          left: 'اتدبس Tag v1.0.0 على 9f3a120 على جهاز طارق',
          right: 'لسه مش ظاهر على GitHub!',
          leftChanged: true,
        },
      },
      {
        pill: 'تقدم الشغل',
        actor: 'آية',
        titleAr: 'الخطوة 3: main يتقدم لكن v1.0.0 ثابت مكانه',
        whatAr:
          'تاني يوم آية ضافت Commits جديدة على main. فرع main اتحرك لقدام، بس دبوس v1.0.0 فضل ثابت في مكانه عند 9f3a120 عشان لو احتجنا نرجع لنسخة الإطلاق في أي وقت.',
        visual: {
          kind: 'terminal',
          lines: ['9f3a120 (tag: v1.0.0) <-- ثابت هنا', 'b8d9012 (HEAD -> main) <-- الشغل الجديد كمل لقدام'],
        },
        before: {
          left: 'main و v1.0.0 على نفس النقطة',
          right: 'لسه',
        },
        after: {
          left: 'main اتحرك لقدام لكن v1.0.0 ثابت يشاور على يوم الإطلاق',
          right: 'لسه مستني رفع الـ Tag',
          leftChanged: true,
        },
      },
      {
        pill: 'رفع الـ Tag',
        actor: 'طارق',
        titleAr: 'الخطوة 4: رفع الـ Tag لـ GitHub بأمر git push origin v1.0.0',
        whatAr:
          'لأن git push العادي بيرفع الفروع بس، طارق كتب git push origin v1.0.0 (أو git push origin --tags عشان يرفع كل الـ Tags مرة واحدة).',
        visual: {
          kind: 'terminal',
          lines: ['$ git push origin v1.0.0', '* [new tag] v1.0.0 -> v1.0.0'],
        },
        before: {
          left: 'v1.0.0 موجود محلياً',
          right: 'GitHub مش شايف v1.0.0 لسه',
        },
        after: {
          left: 'v1.0.0 محفوظ',
          right: 'v1.0.0 وصل وظهر في تبويب Tags على GitHub!',
          rightChanged: true,
        },
      },
      {
        pill: 'GitHub Release',
        actor: 'آية و GitHub',
        titleAr: 'الخطوة 5: تحويل الـ Tag لـ Release رسمي للناس',
        whatAr:
          'آية فتحت Releases على GitHub واختارت v1.0.0، وكتبت قائمة المميزات، فـ GitHub جهز صفحة Release فيها ملفات zip/tar جاهزة للتحميل للناس.',
        visual: {
          kind: 'status',
          items: [
            'Release v1.0.0 منشور رسمياً للجمهور',
            'ملفات المصدر جاهزة للتحميل بضغطة زر',
          ],
        },
        before: {
          left: 'v1.0.0 على الجهاز',
          right: 'مجرد Tag من غير صفحة Release',
        },
        after: {
          left: 'سليم',
          right: 'اتحول إلى Release v1.0.0 منشور للناس!',
          rightChanged: true,
        },
      },
      {
        pill: 'حذف Tag غلط',
        actor: 'طارق',
        titleAr: 'الخطوة 6: لو عملت Tag بالاسم الغلط إزاي تمسحه؟',
        whatAr:
          'لو عملت Tag غلط على جهازك بتمسحه بأمر git tag -d v1.0.0. ولو كنت رفعته لـ GitHub كمان بتمسحه من هناك بـ git push origin --delete v1.0.0.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git tag -d v1.0.0                  # يمسح محلياً',
            '$ git push origin --delete v1.0.0    # يمسح من GitHub',
          ],
        },
        before: {
          left: 'فيه Tag زيادة غلط',
          right: 'لسه موجود على GitHub لو اترفع',
        },
        after: {
          left: 'اتمسح من الجهاز',
          right: 'اتمسح من GitHub كمان بنضافة',
          leftChanged: true,
          rightChanged: true,
        },
      },
    ],
    summaryLines: [
      'الـ Tag دبوس ثابت في التاريخ (زي v1.0.0) ما بيتحركش زي الـ Branch، والأفضل تستخدم Annotated Tag (-a و -m).',
      'أمر git push العادي مش بيرفع الـ Tags؛ لازم تكتب git push origin v1.0.0 أو git push origin --tags.',
      'ترقيم الإصدارات (MAJOR.MINOR.PATCH): الأول للتغيير الكبير، التاني لميزة جديدة، والتالت لتصليح Bug صغيرة.',
    ],
    mistakes: [
      {
        title: 'كتابة git push العادي وتستغرب ليه الـ Tag مش ظاهر على GitHub',
        description:
          'git push بيرفع الـ Branches فقط. لازم ترفع الـ Tag بالاسم git push origin v1.0.0 أو كلهم بـ --tags.',
      },
      {
        title: 'نسيان تحديث رقم الإصدار حسب نوع التعديل',
        description:
          'صلحت Bug صغيرة؟ زود التالت (v1.0.1). ضفت ميزة؟ زود التاني (v1.1.0). كسرت التوافق القديم؟ زود الأول (v2.0.0).',
      },
    ],
    quiz: [
      {
        id: 'tg-q1',
        questionAr: '١) في نظام Semantic Versioning (مثلاً v2.1.0)، الرقم الأول (2) بيعبر عن إيه؟',
        options: [
          'MAJOR — تغييرات كبيرة أو Breaking Changes',
          'PATCH — تصليح أخطاء صغيرة من غير تغيير الواجهة',
          'BUILD — عدد المرات اللي اشتغل فيها السيرفر بنجاح',
        ],
        correctIndex: 0,
        explainRightAr: 'مظبوط! الرقم الأول هو MAJOR للتغييرات الجذرية أو اللي بتكسر القديم.',
        explainWrongAr: 'التالت هو PATCH للتصليحات، والتاني MINOR للميزات، والأول MAJOR للتغييرات الكبيرة.',
      },
      {
        id: 'tg-q2',
        questionAr: '٢) عملت Tag v1.0.0 على جهازك وشغلت git push، لكنه ما ظهرش على GitHub. تعمل إيه؟',
        options: [
          'تعمل git init تاني.',
          'تكتب git push origin v1.0.0 أو git push origin --tags.',
          'تمسح المشروع وتنزله.',
        ],
        correctIndex: 1,
        explainRightAr: 'صح! الـ Tags لازم تترفع صراحةً بـ origin <tag> أو --tags.',
        explainWrongAr: 'استخدم git push origin v1.0.0 أو --tags لرفع العلامات لـ GitHub.',
      },
    ],
  },

  'github-authentication': {
    storyTitleAr: 'حكاية اللابتوب الجديد ورسالة رفض الباسورد',
    storyParagraphs: [
      'رامي اشترى لابتوب جديد وثبّت عليه Git، ولما جه يرفع مشروعه لقى GitHub طلب منه اسم المستخدم والباسورد. رامي كتب باسورد حسابه العادي بتاع الموقع، بس اتفاجئ إن GitHub رفضه تماماً!',
      'كريم شرحله السبب: GitHub قفل تسجيل الدخول بالباسورد العادي جوا شاشة الأوامر عشان الأمان، ولو حد سرق باسوردك ما يتحكمش في مشاريعك. عشان كده قدامك طريقتين رسميتين بس تربط بيهم جهازك بـ GitHub، وهنشرح الاتنين بالتفصيل الممل تحت.',
    ],
    compare: {
      titleAr: 'اختار طريقتك: التوكن ولا مفتاح SSH؟',
      left: {
        icon: 'key',
        label: '1. الطريقة الأولى: رمز أمان مؤقت (Token)',
        body: 'مخصصة لو رابط مشروعك على GitHub بيبدأ بحروف HTTPS. عبارة عن رمز أمان طويل بتطلعه من إعدادات حسابك وبتحدد له مدة صلاحية.',
        exampleLabel: 'مناسبة لـ:',
        example: 'المبتدئين أو لو بتستخدم جهاز مش جهازك بشكل مؤقت.',
      },
      right: {
        icon: 'shield',
        label: '2. الطريقة التانية: مفتاح SSH (الأفضل)',
        body: 'مخصصة لو رابط مشروعك بيبدأ بكلمة git@ على GitHub. بتعمل مفتاحين على جهازك: واحد سري يفضل عندك وواحد عام ترفعه لحسابك.',
        exampleLabel: 'مناسبة لـ:',
        example: 'جهازك الشخصي — بتظبطه مرة واحدة وبعدين ترفع من غير باسورد للأبد.',
      },
    },
    guideSections: [
      {
        titleAr: 'أولاً: يعني إيه Authentication؟',
        blocks: [
          {
            kind: 'p',
            text: 'يعني إثبات إنك صاحب الحساب. لما تعمل رفع لمشروعك على GitHub، الموقع لازم يتأكد إن اللي بيبعت الكود هو أنت فعلاً. والطريقتين المشهورين لكده هما: رمز الأمان المؤقت (PAT) ومفتاح SSH.',
          },
        ],
      },
      {
        titleAr: 'ثانياً: الفرق بين الطريقتين وتشبيه سريع',
        blocks: [
          {
            kind: 'list',
            items: [
              'الـ PAT (رمز أمان مؤقت): كود سري طويل GitHub بيولّدهولك، وبتستخدمه بدل الباسورد لما تبعت الكود عن طريق HTTPS. ليه صلاحيات وتاريخ انتهاء، ولو اتسرق تقدر تلغيه لوحده.',
              'الـ SSH: مفتاحين بيتولّدوا على جهازك. واحد Private بيقعد عندك ومبيطلعش بره جهازك أبدًا، وواحد Public بتحطه في حسابك على GitHub مرة واحدة. بعد كده كل رفع بيتم من غير باسورد ولا رمز.',
            ],
          },
          {
            kind: 'summary',
            label: 'تشبيه سريع:',
            text: 'الـ PAT زي باسورد مؤقت بتكتبه كل ما يطلبه، والـ SSH زي مفتاح بيتك: نسخة عندك ونسخة عند GitHub، وبتدخل على طول.',
          },
        ],
      },
      {
        titleAr: 'ثالثاً: إزاي تولّد PAT على GitHub خطوة بخطوة؟',
        blocks: [
          {
            kind: 'p',
            text: 'على ويندوز الحديث، أداة Git Credential Manager بتفتحلك المتصفح وتوفر عليك نسخ الرمز. ولو احتجت تعمله بنفسك من الموقع، امشي بالترتيب ده:',
          },
          {
            kind: 'list',
            items: [
              'افتح GitHub ودوس على صورتك فوق على اليمين، وبعدين اختار Settings.',
              'من القائمة على الشمال تحت خالص اختار Developer settings.',
              'افتح Personal access tokens وبعدها اختار Tokens (classic).',
              'دوس Generate new token واختار Generate new token (classic).',
              'اكتب اسم واضح في خانة Note، وحدد مدة في Expiration، وعلّم على صلاحية repo بس.',
              'دوس Generate token وانسخ الرمز فوراً، لأنه مش هيظهرلك تاني.',
            ],
          },
          {
            kind: 'code',
            lines: [
              'GitHub -> Profile Picture -> Settings',
              'Developer settings -> Personal access tokens -> Tokens (classic)',
              'Generate new token (classic) -> Note + Expiration + repo',
            ],
          },
          {
            kind: 'heading',
            text: 'طيب بعد ما نسخت الـ Token، بتحطه فين في التيرمينال؟',
          },
          {
            kind: 'list',
            items: [
              'اعمل رفع لمشروعك عادي على حسابك والريبو بتاعك بالأمر اللي تحت.',
              'التيرمينال هيطلب منك Username: اكتب اسم حسابك على GitHub ودوس Enter.',
              'بعدها هيطلب منك Password: هنا اعمل Paste للـ Token اللي نسخته من GitHub (مش باسورد حسابك!).',
              'مهم جداً ومتخافش: لما تعمل Paste للـ Token في التيرمينال مش هيظهر أي حاجة على الشاشة — لا حروف ولا نجوم ولا نقط! ده طبيعي جداً عشان الأمان. اعمل Paste مرة واحدة بس ودوس Enter على طول، وهيرفع معاك تمام.',
            ],
          },
          {
            kind: 'code',
            lines: [
              '$ git push origin main',
              "Username for 'https://github.com': your-username",
              "Password for 'https://your-username@github.com':   (اعمل Paste للـ Token هنا ودوس Enter حتى لو مش ظاهر!)",
            ],
          },
        ],
      },
      {
        titleAr: 'رابعاً: إزاي تولّد SSH Key وتربطه بـ GitHub؟',
        blocks: [
          {
            kind: 'p',
            text: 'افتح شاشة الأوامر واكتب الأمر ده مع استبدال الإيميل بإيميلك، وبعدين دوس Enter على الأسئلة اللي هتظهر:',
          },
          {
            kind: 'code',
            lines: ['ssh-keygen -t ed25519 -C "your-email@example.com"'],
          },
          {
            kind: 'p',
            text: 'بعد كده اعرض المفتاح العام فقط وانسخه كله:',
          },
          {
            kind: 'code',
            lines: ['cat ~/.ssh/id_ed25519.pub'],
          },
          {
            kind: 'list',
            items: [
              'افتح حسابك على GitHub وروح للإعدادات ثم قسم مفاتيح SSH.',
              'دوس إضافة مفتاح جديد، اكتب عنوان واضح لجهازك، الصق المفتاح العام في خانة Key، ودوس Add SSH key.',
            ],
          },
          {
            kind: 'code',
            lines: ['GitHub -> Settings -> SSH and GPG keys -> New SSH key'],
          },
          {
            kind: 'p',
            text: 'اختبر الاتصال بالأمر ده (الحرف T كابيتال معناه اختبار اتصال فقط):',
          },
          {
            kind: 'code',
            lines: ['ssh -T git@github.com'],
          },
        ],
      },
      {
        titleAr: 'خامساً: كل حتة في الأمر بتشير لإيه؟',
        blocks: [
          {
            kind: 'code',
            lines: ['ssh-keygen -t ed25519 -C "your-email@example.com"'],
          },
          {
            kind: 'list',
            items: [
              'ssh-keygen: الأداة اللي بتولّد زوج المفاتيح.',
              '-t (حرف t سمول): اختصار type، يعني نوع المفتاح.',
              'ed25519: اسم النوع — طريقة تشفير حديثة وسريعة وآمنة، والأرقام جزء من الاسم بس.',
              '-C (حرف C كابيتال): اختصار comment، تعليق أو علامة تفتكر بيها المفتاح بتاع مين، وعشان كده بنحط الإيميل.',
            ],
          },
          {
            kind: 'p',
            text: 'ولو لسه بيطلب باسورد بعد ما تربط المفتاح، اتأكد إن رابط المشروع على جهازك بيبدأ بصيغة SSH مش HTTPS:',
          },
          {
            kind: 'code',
            lines: [
              'git remote -v',
              'git remote set-url origin git@github.com:username/repo.git',
            ],
          },
        ],
      },
      {
        titleAr: 'سادساً: بتعمل إيه بيهم وبتخلي إيه فين؟',
        blocks: [
          {
            kind: 'list',
            items: [
              'الـ PAT: بيتحفظ عندك في مكان آمن، وبتحطه مكان الباسورد لما Git يطلبه وأنت بترفع برابط HTTPS.',
              'الـ Private Key (id_ed25519): بيقعد على جهازك في مجلد .ssh، ما يتبعتش لحد ولا يتحط في أي مكان.',
              'الـ Public Key (id_ed25519.pub): هو اللي بيتحط على GitHub، وده آمن إنك تشاركه.',
            ],
          },
          {
            kind: 'summary',
            label: 'الخلاصة:',
            text: 'لو عايز السريع والسهل في البداية، اعمل PAT. لو عايز الراحة على طول ومن غير كتابة كل مرة، اعمل SSH.',
          },
          {
            kind: 'p',
            text: 'ملاحظة لو طلعلك خطأ Permission denied رغم إضافة المفتاح: معناه إن برنامج حفظ المفاتيح في الذاكرة (ssh-agent) لسه ما حملش مفتاحك، فبتشغّله بالأمرين دول:',
          },
          {
            kind: 'code',
            lines: [
              'eval "$(ssh-agent -s)"',
              'ssh-add ~/.ssh/id_ed25519',
            ],
          },
        ],
      },
    ],
    simTitleAr: 'محاكاة: ربط جهاز رامي بـ GitHub عن طريق مفتاح SSH خطوة بخطوة',
    simSubtitleAr: 'شوف إزاي المفتاح السري والمفتاح العام بيشتغلوا مع GitHub.',
    leftBranchName: 'جهاز رامي (~/.ssh)',
    rightBranchName: 'حساب رامي على GitHub',
    steps: [
      {
        pill: 'رفض الباسورد',
        actor: 'GitHub',
        titleAr: 'الخطوة 1: GitHub يرفض باسورد الحساب العادي',
        whatAr:
          'لما رامي كتب باسورد موقعه في شاشة الأوامر، GitHub رفضه تماماً وطلب منه يستخدم رمز أمان مؤقت أو مفتاح SSH.',
        visual: {
          kind: 'terminal',
          lines: ['$ git push origin main', 'remote: Support for password authentication was removed.', 'fatal: Authentication failed'],
        },
        before: {
          left: 'الجهاز جديد ومفيش مفاتيح ولا رموز أمان',
          right: 'GitHub رافض الباسورد العادي',
        },
        after: {
          left: 'رامي عرف إنه محتاج Token أو SSH Key',
          right: 'مستني توثيق صحيح',
        },
      },
      {
        pill: 'ssh-keygen',
        actor: 'رامي',
        titleAr: 'الخطوة 2: توليد زوج مفاتيح SSH',
        whatAr:
          'رامي كتب أمر توليد المفتاح (بحرف t سمول للنوع وحرف C كابيتال للإيميل) وداس Enter. الأمر عمل ملفين جوا مجلد SSH: ملف سري على الجهاز بس، وملف عام آخره .pub.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ ssh-keygen -t ed25519 -C "rami@example.com"',
            '# اتعمل: id_ed25519 (خاص - سري) و id_ed25519.pub (عام)',
          ],
        },
        before: {
          left: 'مجلد المفاتيح فاضي',
          right: 'حساب GitHub مفيش فيه مفاتيح',
        },
        after: {
          left: 'اتولد id_ed25519 (خاص) و id_ed25519.pub (عام)',
          right: 'لسه ما اتضافش عليه المفتاح العام',
          leftChanged: true,
        },
      },
      {
        pill: 'نسخ العام فقط',
        actor: 'رامي',
        titleAr: 'الخطوة 3: نسخ محتوى المفتاح العام فقط',
        whatAr:
          'رامي عرض محتوى الملف العام اللي بينتهي بـ .pub ونسخ السطر اللي جواه بس، وساب الملف السري مكانه.',
        visual: {
          kind: 'terminal',
          lines: ['$ cat ~/.ssh/id_ed25519.pub', 'ssh-ed25519 AAAAC3NzaC1lZDI1... rami@example.com'],
        },
        before: {
          left: 'المفتاح العام متخزن على الهارد',
          right: 'لسه مش مربوط',
        },
        after: {
          left: 'المفتاح العام منسوخ في الحافظة',
          right: 'جاهز يستقبله',
        },
      },
      {
        pill: 'إضافة لـ GitHub',
        actor: 'رامي و GitHub',
        titleAr: 'الخطوة 4: لصق المفتاح العام في إعدادات الحساب',
        whatAr:
          'رامي دخل على إعدادات المفاتيح في حسابه على GitHub ولصق المفتاح العام وحفظه باسم واضح للجهاز.',
        visual: {
          kind: 'status',
          items: [
            'Settings -> SSH and GPG keys -> New SSH key',
            'تم إضافة المفتاح العام باسم My Laptop بنجاح',
          ],
        },
        before: {
          left: 'المفتاح الخاص على جهاز رامي',
          right: 'GitHub ما يعرفش الجهاز ده',
        },
        after: {
          left: 'المفتاح الخاص على جهاز رامي',
          right: 'GitHub سجل المفتاح العام وبقى عارف جهاز رامي',
          rightChanged: true,
        },
      },
      {
        pill: 'اختبار الاتصال',
        actor: 'رامي و GitHub',
        titleAr: 'الخطوة 5: اختبار التوصيل بحرف T كابيتال',
        whatAr:
          'رامي اختبر الاتصال بأمر الفحص، فرد عليه GitHub برسالة ترحيب وتأكيد إن التوثيق نجح.',
        visual: {
          kind: 'terminal',
          lines: ['$ ssh -T git@github.com', "Hi rami! You've successfully authenticated, but GitHub does not provide shell access."],
        },
        before: {
          left: 'لسه ما اتأكدناش من الاتصال',
          right: 'المفتاح متضاف ومستني التجربة',
        },
        after: {
          left: 'الاتصال متأكد وشغال 100%',
          right: 'تم التوثيق بنجاح',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'تحويل الرابط',
        actor: 'رامي',
        titleAr: 'الخطوة 6: تحويل رابط المشروع عشان يستخدم SSH',
        whatAr:
          'لو رابط الريموت في مشروعك لسه بيبدأ بـ https://، لازم تحوله لصيغة git@ عشان Git يستخدم المفتاح وما يطلبش باسورد تاني.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git remote set-url origin git@github.com:rami/store.git',
            '$ git push origin main   # يرفع فوراً من غير باسورد!',
          ],
        },
        before: {
          left: 'الرابط القديم كان HTTPS',
          right: 'كان بيطلب باسورد / Token',
        },
        after: {
          left: 'الرابط اتحول لصيغة SSH',
          right: 'أي رفع أو سحب بيشتغل مباشرة بالمفتاح!',
          leftChanged: true,
          rightChanged: true,
        },
      },
    ],
    summaryLines: [
      'GitHub لغى الباسورد العادي في شاشة الأوامر؛ لازم تستخدم رمز أمان مؤقت (Token) أو مفتاح SSH.',
      'في SSH عندك مفتاحين: الخاص يفضل سري على جهازك، والعام (.pub) هو اللي بترفعه في حسابك.',
      'انتبه لحالة الحروف في الأوامر: t سمول للنوع، C كابيتال للإيميل، و T كابيتال لاختبار الاتصال.',
    ],
    mistakes: [
      {
        title: 'كتابة الحرف c سمول بدل C كابيتال أو نسخ الملف السري',
        description:
          'في أمر إنشاء المفتاح لازم تكتب C كابيتال قبل الإيميل، والملف اللي بتنسخه وترفعه على GitHub هو اللي آخره .pub بس.',
      },
      {
        title: 'ترك رابط المشروع بصيغة HTTPS بعد تظبيط SSH',
        description:
          'طول ما الرابط في المشروع بيبدأ بحروف HTTPS، Git مش هيستعمل مفتاح SSH. بدّله لصيغة git@ بأمر set-url الموضح فوق.',
      },
    ],
    quiz: [
      {
        id: 'au-q1',
        questionAr:
          '١) لو رابط الريموت عندك بيبدأ بحروف HTTPS، هل هيستخدم مفتاح الـ SSH بتاعك؟',
        options: [
          'لأ، لازم تغير الرابط لصيغة git@ بأمر set-url.',
          'آه هيستخدم مفتاح الـ SSH أوتوماتيك طالما المفتاح متخزن جوه جهازك.',
          'لازم تمسح المشروع كله من الهارد وتعيد تنزيله من الأول.',
        ],
        correctIndex: 0,
        explainRightAr:
          'مظبوط! روابط HTTPS بتطلب Token أو تسجيل دخول بالمتصفح، أما روابط git@ هي اللي بتستعمل SSH.',
        explainWrongAr: 'عشان مفتاح SSH يشتغل، لازم رابط الريموت يبدأ بصيغة git@github.com:.',
      },
      {
        id: 'au-q2',
        questionAr:
          '٢) لما يطلعلك خطأ publickey وأنت بتعمل رفع عبر SSH، إيه السبب الغالب؟',
        options: [
          'مساحة الهارد ديسك في جهازك ممتلئة.',
          'مفتاح SSH مش متضاف في حسابك على GitHub أو مش شغال في ssh-agent.',
          'ملف .gitignore مفقود من المشروع.',
        ],
        correctIndex: 1,
        explainRightAr:
          'صح! GitHub مش عارف يطابق المفتاح اللي جهازك بعته مع أي مفتاح عام في حسابك.',
        explainWrongAr:
          'رسالة publickey دايماً معناها مشكلة في مفتاح SSH — يا إما مش متضاف على GitHub أو مش محمّل في ssh-agent.',
      },
    ],
  },
};
