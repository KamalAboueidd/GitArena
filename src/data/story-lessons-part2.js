export const STORY_LESSONS_PART_2 = {
  'common-git-errors-and-solutions': {
    storyTitleAr: 'حكاية الشاشة الحمراء اللي خوّفت عمر... وطلعت بسيطة',
    storyParagraphs: [
      'أول ما عمر شاف سطور حمراء كتير مكتوب فيها fatal: و error: في الـ Terminal (شاشة الأوامر)، افتكر إن الكود بتاعه ضاع للأبد وكان هيمسح الفولدر ويعيد المشروع من الصفر!',
      'سارة وقفته وقالتله: "أغلب رسائل Git الحمراء مش كوارث — دي رسائل حماية بتقولك استنى، فيه خطوة ناقصة!". هنا هتمشي مع عمر على أشهر 5 أخطاء بتتكرر وحل كل واحد في 10 ثواني.',
    ],
    compare: {
      titleAr: 'أشهر خطأين في الرفع والدمج: non-fast-forward vs unrelated histories',
      left: {
        icon: 'pull',
        label: '1. failed to push / non-fast-forward',
        body: 'معناها إن GitHub عليه Commits أحدث من سارة لسه ما سحبتهاش عندك. الحل: اسحب الأول بـ git pull origin main وبعدين ارفع بـ git push.',
        exampleLabel: 'تحذير:',
        example: 'اوعى تعمل git push --force على main وإلا هتمسح شغل سارة!',
      },
      right: {
        icon: 'branch',
        label: '2. refusing to merge unrelated histories',
        body: 'بتحصل لما تعمل مشروع محلي جديد وتربطه بريبو على GitHub فيه README.md جاهز، فكل واحد فيهم بدأ بتاريخ منفصل.',
        exampleLabel: 'الحل:',
        example: 'استخدم git pull origin main --allow-unrelated-histories مرة واحدة.',
      },
    },
    guideSections: [
      {
        titleAr: 'جدول الإنقاذ السريع لأشهر أخطاء Git',
        blocks: [
          {
            kind: 'p',
            text: 'الرسالة الحمراء في Git مش معناها إن شغلك ضاع — اقرأ أول سطر فيها وطبّق الحل المناسب من الأوامر دي:',
          },
          {
            kind: 'code',
            lines: [
              '# 1) Please tell me who you are (لسه معرفتش اسمك وإيميلك)',
              'git config --global user.name "Your Name"',
              'git config --global user.email "you@example.com"',
              '',
              '# 2) non-fast-forward (في شغل جديد على GitHub اسحبه الأول)',
              'git pull origin main && git push',
              '',
              '# 3) unrelated histories (تاريخين مختلفين أول مرة تربط الريبو)',
              'git pull origin main --allow-unrelated-histories',
              '',
              '# 4) detached HEAD (واقف على Commit قديم مش على فرع)',
              'git switch main    # أو اعمل فرع جديد من هنا: git switch -c save-work',
            ],
          },
          {
            kind: 'summary',
            text: 'لما تشوف رسالة خطأ، Git نفسه غالباً بيكتبلك جواها الأمر اللي يحل المشكلة في سطر hint: — اقراها بهدوء قبل ما تنفذ أي أمر.',
          },
        ],
      },
    ],
    simTitleAr: 'محاكاة: عمر يقابل أشهر 6 رسائل خطأ في Git ويحلها خطوة بخطوة',
    simSubtitleAr: 'دوس التالي وشوف الرسالة، سببها، والأمر اللي بيحلها.',
    leftBranchName: 'المشكلة (الرسالة)',
    rightBranchName: 'حالة المشروع بعد الحل',
    steps: [
      {
        pill: 'غير معرف',
        actor: 'عمر و Git',
        titleAr: 'الخطوة 1: خطأ Please tell me who you are',
        whatAr:
          'أول ما عمر جه يعمل Commit على جهاز جديد، Git قاله "أنا ما أعرفش اسمك وإيميلك". الحل: عرفه باسمك وإيميلك مرة واحدة بأمر git config --global.',
        visual: {
          kind: 'terminal',
          lines: [
            '# الخطأ: *** Please tell me who you are',
            '$ git config --global user.name "Omar"',
            '$ git config --global user.email "omar@example.com"',
          ],
        },
        before: {
          left: 'Git رافض يعمل Commit من غير اسم وإيميل',
          right: 'الـ Commit متوقف',
        },
        after: {
          left: 'الاسم والإيميل اتسجلوا في الجهاز',
          right: 'الـ Commit اشتغل تمام!',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'origin موجود',
        actor: 'عمر و Git',
        titleAr: 'الخطوة 2: خطأ remote origin already exists',
        whatAr:
          'عمر كتب git remote add origin مرتين، فـ Git قاله origin مربوط بالفعل! لو عايز تغير الرابط، ما تضيفوش تاني — عدله بأمر git remote set-url origin.',
        visual: {
          kind: 'terminal',
          lines: [
            '# الخطأ: error: remote origin already exists',
            '$ git remote set-url origin https://github.com/omar/new-repo.git',
          ],
        },
        before: {
          left: 'origin متسجل من قبل كده',
          right: 'مش عارف تغير الرابط بـ add',
        },
        after: {
          left: 'origin اتحدّث للرابط الجديد بـ set-url',
          right: 'المشروع مربوط بالرابط الصح',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'تاريخين منفصلين',
        actor: 'عمر و Git',
        titleAr: 'الخطوة 3: خطأ refusing to merge unrelated histories',
        whatAr:
          'عمر عمل مشروع على جهازه وعمل ريبو على GitHub جواه README جاهز، فـ Git شاف تاريخين ملهمش علاقة ببعض. الفلاج --allow-unrelated-histories (اسمح بدمج تاريخين منفصلين) بيحلها فوراً.',
        visual: {
          kind: 'terminal',
          lines: ['$ git pull origin main --allow-unrelated-histories', '$ git push -u origin main'],
        },
        before: {
          left: 'جهاز عمر و GitHub كل واحد له بداية مختلفة',
          right: 'Git رافض يدمجهم',
        },
        after: {
          left: 'التاريخين اتدمجوا مع بعض',
          right: 'أول Push نجح بسلام',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'رفض Push',
        actor: 'سارة وعمر',
        titleAr: 'الخطوة 4: خطأ failed to push some refs / non-fast-forward',
        whatAr:
          'سارة رفعت تعديل على GitHub، وعمر حاول يرفع من غير ما يسحبه. Git حما شغل سارة ورفض الرفع! الحل: اسحب الأول بـ git pull origin main وبعدين ارفع.',
        visual: {
          kind: 'terminal',
          lines: ['$ git pull origin main', '$ git push origin main'],
        },
        before: {
          left: 'GitHub سابق جهاز عمر بـ Commit من سارة',
          right: 'git push اترفض حمايةً للشغل',
        },
        after: {
          left: 'عمر سحب شغل سارة ودمجه',
          right: 'الرفع نجح من غير ما يضيع شغل حد',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'Detached HEAD',
        actor: 'عمر و Git',
        titleAr: 'الخطوة 5: تنبيه You are in detached HEAD state',
        whatAr:
          'عمر اتنقل لرقم Commit قديم فبقى واقف بره أي فرع (Detached HEAD — واقف في الهوا مش على فرع). عشان ترجع بأمان اكتب git switch main (أو لو عملت شغل هنا احفظه في فرع جديد بـ git switch -c saved-work).',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git switch main             # رجوع آمن للفرع الرئيسي',
            '# أو لحفظ تعديل عملته هناك: git switch -c saved-work',
          ],
        },
        before: {
          left: 'واقف على رقم Commit قديم من غير فرع',
          right: 'أي شغل جديد هنا ممكن يتوه',
        },
        after: {
          left: 'رجع يقف على فرع main بأمان',
          right: 'مسار الشغل بقى سليم ومتأمن',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'Repo not found & status',
        actor: 'عمر',
        titleAr: 'الخطوة 6: خطأ Repository not found + رسائل طبيعية في git status',
        whatAr:
          'لو طلعلك Repository not found يبقى الرابط غلط أو الريبو Private ومش معاك صلاحية. أما في git status فخلي بالك فيه رسالتين طبيعيتين مش أخطاء: (1) Untracked files معناها ملفات جديدة لسه ما اتعملهاش git add، و(2) nothing to commit, working tree clean معناها ممتاز — مفيش أي تغييرات محتاجة حفظ!',
        visual: {
          kind: 'status',
          items: [
            'Repository not found -> راجع الرابط أو الصلاحيات',
            'Untracked files -> ملفات جديدة مستنية git add | nothing to commit, working tree clean -> مشروعك نضيف ومستقر (مش خطأ!)',
          ],
        },
        before: {
          left: 'رابط غلط أو حساب بدون صلاحية',
          right: 'GitHub رافض الوصول',
        },
        after: {
          left: 'الرابط متصحح والصلاحية موجودة',
          right: 'الريبو فتح وتم الاتصال!',
          leftChanged: true,
          rightChanged: true,
        },
      },
    ],
    summaryLines: [
      'رسائل الخطأ الحمراء في Git غالباً رسائل حماية — اقرأ السطر الأول وسطور hint: قبل ما تعمل أي حاجة.',
      'لو الـ Push اترفض بـ non-fast-forward اعمل git pull الأول وبعدها git push، وإوعى تستسهل --force.',
      'لو دخلت Detached HEAD ارجع فوراً بـ git switch main أو احفظ شغلك في فرع جديد بـ git switch -c.',
    ],
    mistakes: [
      {
        title: 'كتابة git push --force بمجرد ما الـ Push يترفض',
        description:
          'أمر --force بيمسح شغل زمايلك اللي على السيرفر! دايماً اسحب الجديد بـ git pull الأول.',
      },
      {
        title: 'مسح فولدر .git لحل أي مشكلة',
        description:
          'مسح .git بيمسح تاريخ المشروع والـ Branches كلها! كل خطأ هنا ليه حل في سطر واحد.',
      },
    ],
    quiz: [
      {
        id: 'er-q1',
        questionAr:
          '١) ظهرلك خطأ "failed to push some refs" أو "non-fast-forward" وأنت بتعمل git push. السبب والحل الصح إيه؟',
        options: [
          'GitHub عليه Commits أحدث مش عندك؛ اعمل git pull الأول وبعدها git push.',
          'استخدم git push --force فوراً عشان تمسح شغل فريقك اللي على السيرفر.',
          'امسح فولدر .git المخفي وابدأ الريبو من الصفر بأمر git init.',
        ],
        correctIndex: 0,
        explainRightAr: 'ممتاز! git pull بيجيب التعديلات الجديدة ويدمجها وبعدين بتعمل push بأمان.',
        explainWrongAr: 'الحل الصح والآمن دايماً هو git pull الأول ثم git push.',
      },
      {
        id: 'er-q2',
        questionAr:
          '٢) لو شغّلت git checkout على رقم Commit قديم ودخلت في حالة Detached HEAD، إزاي ترجع تقف على فرع main بأمان؟',
        options: ['git init', 'git switch main', 'git rm --cached'],
        correctIndex: 1,
        explainRightAr: 'صح! git switch main بيرجعك فوراً لفرع main.',
        explainWrongAr: 'استخدم git switch main عشان ترجع تقف على فرعك الأساسي.',
      },
    ],
  },

  'common-git-workflows': {
    storyTitleAr: 'حكاية أول أسبوع شغل حقيقي لعلي في الشركة',
    storyParagraphs: [
      'علي بقى حافظ أوامر كتير، بس أول يوم شغل في الشركة مع مريم اتلخبط: "أبدأ الصبح بإيه؟ أعمل switch إمتى؟ وأعمل pull قبل ولا بعد؟".',
      'مريم كتبتله روشتة الشغل اليومي على ورقة صغيرة: سواء كنت شغال لوحدك على مشروع شخصي من الصفر، أو شغال جوا فريق بنظام الفروع (Feature Branch Workflow — لكل ميزة فرع مستقل)، الموضوع كله ماشي على خطوات ثابتة كل يوم.',
    ],
    compare: {
      titleAr: 'وصفتين الشغل: مشروع جديد من الصفر vs الشغل اليومي في فريق',
      left: {
        icon: 'file',
        label: '1. رفع مشروع موجود لأول مرة',
        body: 'لما يكون عندك فولدر على جهازك وعايز تطلعه لأول مرة على ريبو فاضي على GitHub.',
        exampleLabel: 'الترتيب:',
        example: 'git init -> git add . -> git commit -> git remote add origin -> git push -u origin main',
      },
      right: {
        icon: 'branch',
        label: '2. شغل الفريق اليومي (Feature Branch)',
        body: 'لما تبدأ ميزة جديدة مع تيم: تسحب أحدث نسخة من main الأول، تفتح فرع باسم الميزة، وترفعه لـ PR.',
        exampleLabel: 'الترتيب:',
        example: 'pull main -> switch -c feature/my-feature -> commit -> push -u -> Pull Request',
      },
    },
    guideSections: [
      {
        titleAr: 'روشتة الشغل اليومي بالترتيب (أنسخها واحفظها)',
        blocks: [
          {
            kind: 'heading',
            text: 'أولاً: لو عندك مشروع جديد على جهازك وعايز ترفعه لأول مرة',
          },
          {
            kind: 'code',
            lines: [
              'git init',
              'git add .',
              'git commit -m "Initial commit"',
              'git branch -M main',
              'git remote add origin https://github.com/user/repo.git',
              'git push -u origin main',
            ],
          },
          {
            kind: 'heading',
            text: 'ثانياً: الروتين اليومي في أي شركة (Feature Branch Workflow)',
          },
          {
            kind: 'list',
            items: [
              'ابدأ الصبح على main واسحب أحدث شغل الفريق بأمر git pull origin main.',
              'افتح فرع جديد لمهمتك بأمر git switch -c feature/task-name.',
              'اعمل تعديلاتك واحفظها بـ git add . ثم git commit -m "وصف واضح".',
              'ارفع فرعك بأمر git push -u origin feature/task-name وافتح Pull Request على GitHub.',
            ],
          },
          {
            kind: 'summary',
            text: 'القاعدة الذهبية في أي فريق: main دايماً يكون نضيف وشغال، وأي شغل جديد أو تصليح بيحصل جوا فرع لوحده ويدخل main عن طريق Pull Request بعد المراجعة.',
          },
        ],
      },
    ],
    simTitleAr: 'محاكاة: يوم شغل كامل لعلي من الصبح لبليل مع التيم',
    simSubtitleAr: 'امشي مع علي خطوة بخطوة في روتين الشغل الاحترافي.',
    leftBranchName: 'جهاز علي',
    rightBranchName: 'التيم و GitHub',
    steps: [
      {
        pill: 'تحديث الصبح',
        actor: 'علي',
        titleAr: 'الخطوة 1: الصبح على main — نسحب أحدث شغل التيم الأول',
        whatAr:
          'أول ما علي يفتح اللابتوب، يتأكد إنه على main ويشغّل git pull origin main عشان ما يبدأش شغله الجديد على نسخة قديمة.',
        visual: {
          kind: 'terminal',
          lines: ['$ git switch main', '$ git pull origin main'],
        },
        before: {
          left: 'نسخة امبارح على جهاز علي',
          right: 'مريم رفعت تحديثات بالليل على main',
        },
        after: {
          left: 'جهاز علي بقى متطابق مع أحدث main',
          right: 'متزامن 100%',
          leftChanged: true,
        },
      },
      {
        pill: 'فتح فرع جديد',
        actor: 'علي',
        titleAr: 'الخطوة 2: فتح فرع نضيف باسم الميزة الجديدة',
        whatAr:
          'علي كتب git switch -c feature/my-feature (أو بالأمر الأقدم git checkout -b feature/my-feature) عشان يبدأ ميزة جديدة من أحدث نقطة في main. ولما كل مطور يشتغل على ملفاته في فرع مستقل (Branch منفصل)، الدمج في main بيتم من غير Merge Conflicts!',
        visual: {
          kind: 'terminal',
          lines: ['$ git switch -c feature/my-feature', "Switched to a new branch 'feature/my-feature'"],
        },
        before: {
          left: 'واقف على main',
          right: 'main متحدث',
        },
        after: {
          left: 'واقف على فرع جديد feature/my-feature',
          right: 'main لسه نضيف محدش قربله',
          leftChanged: true,
        },
      },
      {
        pill: 'فحص وحفظ',
        actor: 'علي',
        titleAr: 'الخطوة 3: شغل، مراجعة بـ status و diff، ثم commit',
        whatAr:
          'بعد ما علي كتب الكود، راجع نفسه بأمر git status و git diff عشان يتأكد مفيش ملفات سرية أو غلطات، وبعدين عمل git add . و git commit -m "Add contact form".',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git status',
            '$ git add .',
            '$ git commit -m "Add contact form"',
          ],
        },
        before: {
          left: 'تعديلات لسه مش محفوظة',
          right: 'لسه ما اترفعتش',
        },
        after: {
          left: 'محفوظة في Commit واضح على جهاز علي',
          right: 'جاهزة للرفع',
          leftChanged: true,
        },
      },
      {
        pill: 'رفع الفرع',
        actor: 'علي',
        titleAr: 'الخطوة 4: رفع الفرع بـ git push -u origin feature/my-feature',
        whatAr:
          'علي رفع فرعه الجديد لـ GitHub. علامة -u بتخلي Git يفتكر اسم الفرع عشان المرة الجاية يكتب git push بس.',
        visual: {
          kind: 'terminal',
          lines: ['$ git push -u origin feature/my-feature'],
        },
        before: {
          left: 'الفرع على جهاز علي فقط',
          right: 'GitHub لسه مش شايف feature/my-feature',
        },
        after: {
          left: 'الفرع مربوط بـ origin',
          right: 'feature/my-feature اترفع وظهر على GitHub',
          rightChanged: true,
        },
      },
      {
        pill: 'PR ومراجعة',
        actor: 'علي ومريم',
        titleAr: 'الخطوة 5: فتح Pull Request ومراجعة مريم والدمج في main',
        whatAr:
          'علي فتح Pull Request على GitHub، مريم راجعت الكود ووافقت (Approve)، والفرع اندمج في main واتمسح من على GitHub بـ Delete branch.',
        visual: {
          kind: 'status',
          items: [
            'PR اتراجع واخد Approve من مريم',
            'اتدمج في main والفرع الجانبي اتمسح من GitHub',
          ],
        },
        before: {
          left: 'لسه واقف على فرع الميزة',
          right: 'PR مفتوح مستني المراجعة',
        },
        after: {
          left: 'مستعد يرجع لـ main',
          right: 'الميزة دخلت main على GitHub',
          rightChanged: true,
        },
      },
      {
        pill: 'تنظيف الجهاز',
        actor: 'علي',
        titleAr: 'الخطوة 6: الرجوع لـ main وسحب الجديد ومسح الفرع المحلي',
        whatAr:
          'آخر خطوة عشان علي يبدأ الميزة الجاية على نضافة: يرجع لـ main، يعمل git pull عشان ياخد الميزة المدمجة، ويمسح الفرع القديم من جهازه بـ git branch -d feature/my-feature.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git switch main',
            '$ git pull origin main',
            '$ git branch -d feature/my-feature',
          ],
        },
        before: {
          left: 'لسه واقف على فرع قديم خلص',
          right: 'main متحدث على GitHub',
        },
        after: {
          left: 'واقف على main محدث وجاهز للميزة الجاية',
          right: 'المشروع نضيف ومنظم بالكامل',
          leftChanged: true,
        },
      },
    ],
    summaryLines: [
      'لرفع مشروع موجود لأول مرة: init -> add . -> commit -> remote add origin -> push -u origin main.',
      'في الفريق: تبدأ الصبح على main بـ git pull، وبعدين تفتح فرع جديد للميزة بـ git switch -c.',
      'بعد ما الـ PR يندمج، ترجع لـ main، تسحب التحديث، وتمسح الفرع القديم بـ git branch -d.',
    ],
    mistakes: [
      {
        title: 'فتح Branch جديد قبل ما تعمل git pull لـ main',
        description:
          'الفرع الجديد بياخد صورة من المكان اللي أنت واقف فيه! دايماً اسحب أحدث main الأول قبل ما تكتب switch -c.',
      },
      {
        title: 'التعديل والشغل أيام من غير Commit ولا Push',
        description:
          'اعمل Commits صغيرة كل ما تخلص خطوة واضحة، وارفع شغلك آخر اليوم عشان يكون محفوظ على السحابة.',
      },
    ],
    quiz: [
      {
        id: 'wf-q1',
        questionAr: '١) إيه الترتيب الصح لرفع مشروع محلي موجود لأول مرة على ريبو GitHub فاضي؟',
        options: [
          'git push -u origin main -> git init -> git add . -> git commit',
          'git clone <url> -> git init -> git stash -> git merge main',
          'git init -> git add . -> git commit -> git remote add origin -> git push -u origin main',
        ],
        correctIndex: 2,
        explainRightAr: 'صح! تهيئة ثم تجهيز وحفظ ثم ربط بالريموت ثم الرفع لأول مرة.',
        explainWrongAr: 'ما ينفعش ترفع قبل ما تعمل init و add و commit وتربط الريموت بـ remote add origin.',
      },
      {
        id: 'wf-q2',
        questionAr: '٢) إيه أول خطوة تعملها لما تبدأ شغل على مشروع موجود أصلاً على GitHub عند زميلك؟',
        options: [
          'git clone <repository-url> وبعدين تدخل للفولدر.',
          'git init جوا فولدر فاضي وبعدها تكتب الكود من جديد.',
          'git tag v1.0.0 لعمل نسخة أولية.',
        ],
        correctIndex: 0,
        explainRightAr: 'مظبوط! git clone بينزل المشروع بتاريخه وروابطه على جهازك فوراً.',
        explainWrongAr: 'لما المشروع موجود على GitHub، بتنزله بأمر git clone <repository-url>.',
      },
    ],
  },

  'git-rebase-and-interactive-rebase': {
    storyTitleAr: 'حكاية التاريخ النضيف: لما خالد حب يرتّب خطواته قبل المراجعة',
    storyParagraphs: [
      'خالد كان شغال على فرع feature/auth وعمل 3 نقط حفظ متلخبطة: "wip" و "fix typo" و "almost done". وفي نفس الوقت نور رفعت تعديل جديد على main.',
      'خالد عنده حلّين عشان ياخد شغل نور ويرتب تاريخه قبل ما يفتح PR: إما git merge (اللي بيعمل عقدة دمج إضافية)، أو git rebase (اللي بيرفع شغل خالد ويركّبه في خط مستقيم فوق آخر نقطة في main كأنه لسه بادئ شغله دلوقتي!).',
      'وكمان يقدر يستخدم Interactive Rebase (git rebase -i HEAD~3 — إعادة ترتيب تفاعلية) عشان يدمج الـ 3 commits العشوائيين في Commit واحد شيك ومفهوم.',
    ],
    compare: {
      titleAr: 'الفرق بين git merge و git rebase',
      left: {
        icon: 'branch',
        label: '1. git merge',
        body: 'بياخد شغل الفرعين ويربطهم بـ Merge Commit جديد، فالتاريخ بيفضل محتفظ بالتفرع والعقد زي ما حصل بالظبط.',
        exampleLabel: 'أمانه:',
        example: 'آمن جداً وممتاز على الفروع المشتركة زي main.',
      },
      right: {
        icon: 'pr',
        label: '2. git rebase',
        body: 'بياخد الـ Commits بتاعتك ويركبها فوق أحدث نقطة في main في خط مستقيم نضيف من غير Merge Commit.',
        exampleLabel: 'القاعدة الذهبية:',
        example: 'اعمله على فرعك الشخصي بس! ممنوع تعمله على main لأنه بيغير أرقام الـ Commits.',
      },
    },
    guideSections: [
      {
        titleAr: 'أولاً: شرح git rebase خطوة بخطوة (ومعنى كلمة origin)',
        blocks: [
          {
            kind: 'p',
            text: 'كلمة origin هي ببساطة الاسم الافتراضي لريبو GitHub على الإنترنت. لما بتعمل fetch أنت بتجيب آخر أخبار السيرفر من غير ما تلمس ملفاتك، وبعدين rebase بياخد الـ Commits بتاعتك ويركّبها في خط مستقيم بعد آخر نقطة موجودة في main على GitHub.',
          },
          {
            kind: 'code',
            lines: [
              'git switch feature/auth          # اتأكد إنك على فرعك الشخصي (مش main)',
              'git fetch origin                 # جيب أحدث أخبار السيرفر من غير ما تدمج',
              'git rebase origin/main           # ركب شغلك في خط مستقيم فوق آخر main',
            ],
          },
        ],
      },
      {
        titleAr: 'ثانياً: لو حصل تعارض أثناء rebase — معنى --continue و --abort و --skip',
        blocks: [
          {
            kind: 'p',
            text: 'لو أنت وزميلك عدّلتوا نفس السطر في نفس الملف، أمر rebase هيقف في النص ويطلب منك تحل التعارض الأول. هنا عندك 3 أوامر لازم تعرفهم بالترتيب:',
          },
          {
            kind: 'list',
            items: [
              'صلّح التعارض جوا الملف (امسح علامات التعارض وخلي الكود الصح).',
              'سجّل الملف بعد ما صلّحته بأمر git add.',
              'شغّل git rebase --continue عشان Git يكمّل تركيب باقي الـ Commits اللي عليه الدور.',
            ],
          },
          {
            kind: 'code',
            lines: [
              'git add .                        # 1) بعد ما تحل التعارض في الملف',
              'git rebase --continue            # 2) كمّل الـ rebase لباقي الـ Commits',
            ],
          },
          {
            kind: 'heading',
            text: 'وإيه الفرق بين --continue و --abort و --skip؟',
          },
          {
            kind: 'list',
            items: [
              '--continue: استخدمه بعد ما تحل التعارض وتعمل git add عشان الـ rebase يكمّل من مكان ما وقف.',
              '--abort: استخدمه لو اتلخبطت أو خفت — بيلغي الـ rebase كله ويرجع فرعك بالظبط زي ما كان قبل ما تبدأ.',
              '--skip: بيتجاهل الـ Commit الحالي المتعارض خالص ويرميه (نادراً ما بتحتاجه إلا لو متأكد إن التعديل مش لازم).',
            ],
          },
          {
            kind: 'code',
            lines: [
              'git rebase --abort               # إلغاء العملية كلها والرجوع بأمان',
              'git rebase --skip                # تخطي الـ Commit المتعارض الحالي',
            ],
          },
        ],
      },
      {
        titleAr: 'ثالثاً: تنظيف آخر 3 Commits بـ Interactive Rebase',
        blocks: [
          {
            kind: 'p',
            text: 'لو عملت كذا Commit عشوائيين (زي wip و fix typo و test)، تقدر ترتبهم وتدمجهم في Commit واحد شيك قبل ما تفتح Pull Request. الحرف -i اختصار interactive (تفاعلي)، و HEAD~3 معناها آخر 3 Commits قبل مكانك الحالي.',
          },
          {
            kind: 'code',
            lines: ['git rebase -i HEAD~3'],
          },
          {
            kind: 'p',
            text: 'هيفتحلك ملف فيه آخر 3 Commits، غيّر الكلمة اللي قبل كل سطر حسب اللي عايزه:',
          },
          {
            kind: 'list',
            items: [
              'pick: سيب الـ Commit ده زي ما هو.',
              'reword: عدّل رسالة الـ Commit بس من غير ما تغيّر الكود.',
              'squash: ادمج الـ Commit ده مع اللي فوقه عشان يبقوا Commit واحد نضيف.',
              'drop: امسح الـ Commit ده تماماً.',
            ],
          },
        ],
      },
      {
        titleAr: 'رابعاً: الرفع بعد rebase — الفرق بين --force (الخطر) و --force-with-lease (الآمن)',
        blocks: [
          {
            kind: 'p',
            text: 'لو فرعك الشخصي كان مرفوع على GitHub قبل ما تعمل rebase، فالـ push العادي هيترفض لأن أرقام الـ Commits اتجددت. هنا لازم ترفع بقوة، بس إياك تتلخبط بين الأمرين دول:',
          },
          {
            kind: 'code',
            lines: [
              'git push --force origin feature/auth               # خطر: بيمسح شغل زميلك لو رفع قبلك',
              'git push --force-with-lease origin feature/auth    # آمن: بيتأكد الأول إن محدش رفع حاجة جديدة',
            ],
          },
          {
            kind: 'list',
            items: [
              'git push --force (الخطر): بيكتب تاريخك الجديد فوق الفرع اللي على GitHub فوراً من غير ما يسأل! لو زميلك كان رفع Commit جديد على نفس الفرع وأنت مش واخد بالك، شغله هيتمسح تماماً.',
              'git push --force-with-lease (الآمن): قبل ما يرفع، بيبص على GitHub الأول. لو لقى الفرع زي ما سبته يرفع تاريخك الجديد بأمان. ولو لقى زميلك رفع حاجة جديدة، بيرفض يرفع ويحذرك عشان ما تمسحش شغله.',
            ],
          },
          {
            kind: 'summary',
            label: 'القاعدة البسيطة:',
            text: 'دايماً استخدم git push --force-with-lease وانسى --force العادي خالص. وطبعاً ده على فرعك الشخصي بس — ممنوع على main!',
          },
        ],
      },
      {
        titleAr: 'خامساً: بالرسمة والأمثلة — الفرق بين git merge و git rebase في التاريخ والتواريخ',
        blocks: [
          {
            kind: 'p',
            text: 'بص على الرسمة دي كويس عشان تفهم الفرق في ثانية: نفترض نور رفعت Commit اسمه C3 الساعة 11:00 على main، وخالد كان عامل F1 (10:30) و F2 (10:45) على فرعه feature.',
          },
          {
            kind: 'svg',
            variant: 'merge-vs-rebase',
          },
          {
            kind: 'heading',
            text: 'الفرق في الـ Commits والتواريخ (git log --oneline)',
          },
          {
            kind: 'code',
            lines: [
              '# بعد git merge (يحافظ على التاريخ والتواريخ الحقيقية + عقدة دمج M):',
              '*   m9d1111 (11:15) Merge branch feature into main',
              '|\\',
              '| * f2b0002 (10:45) F2 - خالد (نفس الـ ID الأصلي)',
              '| * f1a0001 (10:30) F1 - خالد (نفس الـ ID الأصلي)',
              '* | c3e9999 (11:00) C3 - نور',
              '|/',
              '* c2d8888 (10:15) C2',
              '',
              '# بعد git rebase (خط مستقيم نضيف — لكن IDs وتواريخ Committer جديدة!):',
              '* 9x8y222 (11:15) F2\' - خالد (ID جديد وتاريخ إعادة تطبيق جديد)',
              '* 7v6w111 (11:15) F1\' - خالد (ID جديد وتاريخ إعادة تطبيق جديد)',
              '* c3e9999 (11:00) C3 - نور',
              '* c2d8888 (10:15) C2',
            ],
          },
          {
            kind: 'heading',
            text: 'لو زميلك شغال معاك: إمتى تستخدم merge وإمتى rebase؟',
          },
          {
            kind: 'list',
            items: [
              'استخدم git merge لو الفرع مشترك بينك وبين زميلك (زي main أو dev أو أي فرع تاني ناس سحباه على أجهزتها) — لأنه مش بيغيّر أرقام الـ Commits ومش بيبوظ الشغل عند زميلك.',
              'استخدم git rebase على فرعك الشخصي فقط (قبل ما تفتح PR أو قبل ما حد تاني يسحبه) عشان تخلي تاريخك خط مستقيم نضيف وتنضف Commits الـ wip.',
              'المصيبة بتحصل إمتى؟ لو عملت rebase على فرع زميلك سحبه وشغال عليه! وقتها git rebase بيغيّر أرقام F1 و F2 إلى F1\' و F2\'، فلما زميلك يعمل pull أو push هيظهرله تعارض ضخم وتكرار للـ Commits.',
            ],
          },
          {
            kind: 'summary',
            label: 'القاعدة الذهبية:',
            text: 'فرعك لوحدك ولسه محدش شاركك فيه؟ rebase اختيار ممتاز لتنظيف التاريخ. فرع مشترك مع زميلك أو main؟ استخدم merge دايماً ولا تقرب من rebase!',
          },
        ],
      },
    ],
    simTitleAr: 'محاكاة: تنظيف آخر 3 Commits وتركيبهم فوق main بأمان',
    simSubtitleAr: 'شوف إزاي rebase بيشتغل وبيتعامل لو حصل تعارض أو احتاج رفع.',
    leftBranchName: 'فرع main',
    rightBranchName: 'فرع خالد (feature/auth)',
    steps: [
      {
        pill: 'تاريخ متفرع',
        actor: 'خالد ونور',
        titleAr: 'الخطوة 1: نور سبقت في main وخالد عنده 3 Commits غير مرتبة',
        whatAr:
          'نور رفعت تعديل C3 على main. خالد على فرعه الشخصي عنده 3 commits صغيرة اسمهم wip و fix و test. الأول خالد يسحب أخبار السيرفر بـ git fetch origin.',
        visual: {
          kind: 'terminal',
          lines: ['$ git switch feature/auth', '$ git fetch origin'],
        },
        before: {
          left: 'main عليه C3 الجديدة من نور',
          right: 'feature/auth طالع من C1 وعليه 3 commits عشوائية',
        },
        after: {
          left: 'جهاز خالد بقى شايف origin/main (C3)',
          right: 'جاهز نركّب شغله فوق C3',
          leftChanged: true,
        },
      },
      {
        pill: 'git rebase',
        actor: 'خالد و Git',
        titleAr: 'الخطوة 2: تشغيل git rebase main (أو origin/main)',
        whatAr:
          'خالد كتب git rebase origin/main. Git شال شغل خالد مؤقتاً، حط C3 بتاعة نور في القاعدة، وبعدين ركّب Commits خالد فوقيها في خط مستقيم!',
        visual: {
          kind: 'terminal',
          lines: ['$ git rebase origin/main', '# تم نقل شغلك فوق أحدث نقطة في main في خط مستقيم!'],
        },
        before: {
          left: 'C1 -> C3',
          right: 'طالع من C1 القديمة',
        },
        after: {
          left: 'C1 -> C3',
          right: 'بقى راكب فوق C3 مباشرة (خط واحد نضيف)',
          rightChanged: true,
        },
      },
      {
        pill: 'تعارض rebase',
        actor: 'خالد',
        titleAr: 'الخطوة 3: لو حصل تعارض (Conflict) في النص نعمل إيه؟',
        whatAr:
          'لو نور وخالد عدلوا نفس السطر، الـ rebase هيقف ويطلب منك تحل التعارض. تحله في الملف، وبعدين تكتب git add . ثم git rebase --continue (ولو حسيت إنك اتلخبطت تقدر تلغي وترجع كل حاجة زي ما كانت بأمر git rebase --abort).',
        visual: {
          kind: 'terminal',
          lines: [
            '# بعد حل التعارض في الملف:',
            '$ git add .',
            '$ git rebase --continue',
            '# ولو عايز تتراجع وتلغي الـ rebase خالص: git rebase --abort',
          ],
        },
        before: {
          left: 'C3 سليمة',
          right: 'rebase متوقف مستني حل التعارض',
        },
        after: {
          left: 'C3 سليمة',
          right: 'الـ rebase كمل بنجاح (أو اتلغى بأمان بـ --abort)',
          rightChanged: true,
        },
      },
      {
        pill: 'Interactive -i',
        actor: 'خالد',
        titleAr: 'الخطوة 4: تنظيف آخر 3 Commits بأمر git rebase -i HEAD~3',
        whatAr:
          'دلوقتي خالد عايز يلم الـ 3 commits الصغيرين في واحد نظيف. فكتب git rebase -i HEAD~3 (التفاعلي لآخر 3 commits).',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git rebase -i HEAD~3',
            'pick  a11 wip',
            'squash b22 fix typo',
            'squash c33 test',
          ],
        },
        before: {
          left: 'C3',
          right: '3 commits عشوائية (wip / fix typo / test)',
        },
        after: {
          left: 'C3',
          right: 'ملف الإعداد مفتوح لتحديد مين يتدمج (squash)',
          rightChanged: true,
        },
      },
      {
        pill: 'squash و reword',
        actor: 'خالد و Git',
        titleAr: 'الخطوة 5: دمجهم في Commit واحد برسالة شيك',
        whatAr:
          'كلمة pick يعني سيب ده الأول، وكلمة squash يعني ادمج اللي بعده جواه. خالد حفظ وكتب رسالة نظيفة: "Add login validation".',
        visual: {
          kind: 'status',
          items: [
            'pick: يبقي الـ Commit الأساسي',
            'squash: يدمج الـ Commits الصغيرة جواه في Commit واحد مرتب',
          ],
        },
        before: {
          left: 'C3',
          right: '3 commits متفرقة',
        },
        after: {
          left: 'C3',
          right: 'Commit واحد نضيف: Add login validation',
          rightChanged: true,
        },
      },
      {
        pill: 'رفع آمن',
        actor: 'خالد',
        titleAr: 'الخطوة 6: الرفع بـ --force-with-lease لو الفرع كان مرفوع قبل كده',
        whatAr:
          'لو الفرع ده كان اترفع لـ GitHub قبل ما تعمل rebase، فالـ push العادي هيترفض لأن أرقام الـ Commits اتجددت. الحل الآمن مش --force، لأ: git push --force-with-lease (بيرفع بس لو محدش غيرك رفع حاجة على نفس الفرع).',
        visual: {
          kind: 'terminal',
          lines: ['$ git push --force-with-lease origin feature/auth'],
        },
        before: {
          left: 'C3',
          right: 'التاريخ الجديد على جهاز خالد فقط',
        },
        after: {
          left: 'C3',
          right: 'اترفع بأمان لـ GitHub وجاهز للـ PR!',
          rightChanged: true,
        },
      },
    ],
    summaryLines: [
      'git rebase بينقل الـ Commits بتاعتك فوق أحدث نقطة في main عشان التاريخ يفضل خط مستقيم ونضيف.',
      'لو وقف تعارض في الـ rebase، حله واعمل git add ثم git rebase --continue، أو الغه بـ git rebase --abort.',
      'استخدم git rebase -i HEAD~3 عشان تدمج (squash) الرسايل العشوائية قبل ما تفتح PR، وارفع بـ --force-with-lease.',
    ],
    mistakes: [
      {
        title: 'عمل git rebase على فرع مشترك زي main',
        description:
          'الـ rebase بيغيّر أرقام الـ Commits القديمة ويبوظ الشغل عند باقي الفريق. اعمله على فرعك الشخصي فقط.',
      },
      {
        title: 'الغلط: git push --force — الصح: git push --force-with-lease',
        description:
          'الأمر العادي --force بيكتب فوق GitHub من غير ما يبص وممكن يمسح شغل زميلك. الصح دايماً هو --force-with-lease لأنه بيتأكد الأول إن محدش رفع تعديل جديد قبلك.',
      },
    ],
    quiz: [
      {
        id: 'rb-q1',
        questionAr: '١) بعد ما تعمل rebase لفرعك الشخصي اللي اترفع قبل كده، إيه أأمن طريقة لرفعه على GitHub؟',
        options: [
          'git push --delete origin HEAD',
          'git push --force-with-lease',
          'git push --mirror --force-all',
        ],
        correctIndex: 1,
        explainRightAr: 'صح! --force-with-lease بيرفع التاريخ المعدل بأمان من غير ما يمسح شغل غيرك.',
        explainWrongAr: 'الأمر الآمن للرفع بعد rebase فرع شخصي هو git push --force-with-lease.',
      },
      {
        id: 'rb-q2',
        questionAr: '٢) لو حصل تعارض (Conflict) أثناء git rebase وعايز تلغي الـ rebase كله وترجع زي ما كنت، تكتب إيه؟',
        options: ['git rebase --abort', 'git rebase --force', 'git reset --hard main'],
        correctIndex: 0,
        explainRightAr: 'مظبوط! git rebase --abort بيلغي العملية ويرجع الفرع لحالته قبل ما تبدأ.',
        explainWrongAr: 'أمر git rebase --abort هو اللي بيلغي الـ rebase بأمان لو حصل تعارض.',
      },
    ],
  },

  'git-cherry-pick-and-reflog': {
    storyTitleAr: 'حكاية المقص الذكي وآلة الزمن اللي أنقذت يوسف',
    storyParagraphs: [
      'موقفين بيحصلوا في أي شركة: أولاً، يوسف عمل 10 تعديلات على فرع feature/payments، بس سلمى محتاجة تعديل واحد محدد بس منهم (تصليح خطأ في الضرائب) يطلع على main حالاً من غير ما تاخد باقي الفرع النص خلصان.',
      'ثانياً، بعد الضهر يوسف غلط وكتب git reset --hard وافتكر إنه مسح شغل يوم كامل للأبد!',
      'الحل للموقف الأول: git cherry-pick (اقطف Commit واحد بس زي الكرزة وانسخه لفرعك). وللموقف التاني: git reflog (الصندوق الأسود وآلة الزمن اللي مسجلة كل حركات جهازك لمدة 90 يوم!).',
    ],
    compare: {
      titleAr: 'الفرق بين git cherry-pick و git reflog',
      left: {
        icon: 'pr',
        label: '1. git cherry-pick <hash>',
        body: 'بينسخ Commit واحد محدد بس من أي فرع تاني ويطبقه فوق فرعك الحالي برقم Hash جديد من غير ما تدمج الفرع كله.',
        exampleLabel: 'لو حصل تعارض:',
        example: 'تحله وتكمل، أو تلغيه بأمر git cherry-pick --abort.',
      },
      right: {
        icon: 'history',
        label: '2. git reflog',
        body: 'سجل محلي على جهازك (مش على GitHub) بيفتكر كل حركة لـ HEAD حتى لو عملت reset --hard أو مسحت فرع، فترجع شغلك في ثانية.',
        exampleLabel: 'ميزة الإنقاذ:',
        example: 'اعمل فرع جديد من النقطة القديمة بـ git switch -c rescue <hash>.',
      },
    },
    guideSections: [
      {
        titleAr: 'إزاي تستخدم cherry-pick و reflog خطوة بخطوة',
        blocks: [
          {
            kind: 'heading',
            text: 'أولاً: git cherry-pick (نسخ Commit واحد محدد)',
          },
          {
            kind: 'code',
            lines: [
              'git log --oneline feature/payments   # اعرف رقم (Hash) الـ Commit المطلوب',
              'git switch main                      # روح للفرع اللي عايز تنسخ إليه',
              'git cherry-pick f4a91b2              # انسخ الـ Commit ده فقط',
            ],
          },
          {
            kind: 'p',
            text: 'لو حصل تعارض (Conflict) وأنت بتقطف الـ Commit: حل التعارض واعمل git cherry-pick --continue، أو لو عايز تلغي العملية كلها اكتب git cherry-pick --abort.',
          },
          {
            kind: 'heading',
            text: 'ثانياً: git reflog (آلة الزمن لإنقاذ أي شغل ضايع)',
          },
          {
            kind: 'code',
            lines: [
              'git reflog                           # اعرض سجل كل حركات HEAD على جهازك',
              'git switch -c rescue a7c3e10         # انقذ الـ Commit القديم في فرع جديد آمن',
            ],
          },
          {
            kind: 'summary',
            text: 'طول ما الشغل اتعمله Commit مرة واحدة على الأقل على جهازك، git reflog يقدر يرجعهولك حتى لو عملت reset --hard أو مسحت الفرع بالغلط.',
          },
        ],
      },
    ],
    simTitleAr: 'محاكاة: قطف Commit واحد ثم إنقاذ شغل ضائع بـ reflog',
    simSubtitleAr: 'تابع الموقفين خطوة بخطوة وشوف كل أمر بيعمل إيه.',
    leftBranchName: 'main',
    rightBranchName: 'فرع الميزة / الصندوق الأسود',
    steps: [
      {
        pill: 'تحديد الـ Hash',
        actor: 'سلمى',
        titleAr: 'الخطوة 1: البحث عن رقم الـ Commit المطلوب في الفرع التاني',
        whatAr:
          'سلمى محتاجة تصليح الضرائب بس من فرع feature/payments. فكتبت git log --oneline feature/payments ولقيت رقمه (Hash) هو f4a91b2.',
        visual: {
          kind: 'terminal',
          lines: ['$ git log --oneline feature/payments', 'f4a91b2 Fix tax rounding bug  <-- عايزين ده بس!', '8a120c1 WIP new checkout UI'],
        },
        before: {
          left: 'main لسه فيه عطل الضرائب',
          right: 'feature/payments فيه f4a91b2 ولسه مش جاهز كله',
        },
        after: {
          left: 'سلمى عرفت رقم الـ Commit المطلوب (f4a91b2)',
          right: 'feature/payments زي ما هو',
        },
      },
      {
        pill: 'cherry-pick',
        actor: 'سلمى و Git',
        titleAr: 'الخطوة 2: قطف الـ Commit بـ git cherry-pick f4a91b2 على main',
        whatAr:
          'سلمى وقفت على main وشغلت git cherry-pick f4a91b2. التعديل اتنسخ على main وأخد Hash جديد خاص بـ main (وما سحبناش باقي الفرع!). ولو حصل تعارض ممكن نلغي بـ git cherry-pick --abort.',
        visual: {
          kind: 'terminal',
          lines: ['$ git switch main', '$ git cherry-pick f4a91b2', '[main 9d33e10] Fix tax rounding bug'],
        },
        before: {
          left: 'main من غير تصليح الضرائب',
          right: 'التصليح محبوس في feature/payments',
        },
        after: {
          left: 'main اتصلح وخد نسخة بـ Hash جديد (9d33e10)',
          right: 'feature/payments لسه سليم زي ما هو',
          leftChanged: true,
        },
      },
      {
        pill: 'كارثة reset',
        actor: 'يوسف',
        titleAr: 'الخطوة 3: يوسف غلط وعمل git reset --hard HEAD~2',
        whatAr:
          'في نفس الوقت، يوسف اتلخبط وعمل git reset --hard HEAD~2 على فرعه، ولما كتب git log لقى آخر تعديلاته اختفت! يوسف اتخض افتكر الكود ضاع.',
        visual: {
          kind: 'terminal',
          lines: ['$ git reset --hard HEAD~2', '$ git log --oneline', '# يا لهوي! آخر 2 Commits اختفوا من git log!'],
        },
        before: {
          left: 'main تمام',
          right: 'فرع يوسف كان فيه C4 و C5',
        },
        after: {
          left: 'main تمام',
          right: 'C4 و C5 اختفوا من git log العادي!',
          rightChanged: true,
        },
      },
      {
        pill: 'فتح reflog',
        actor: 'يوسف و Git',
        titleAr: 'الخطوة 4: فتح آلة الزمن بأمر git reflog',
        whatAr:
          'سلمى قالتله افتح الصندوق الأسود بـ git reflog! git log بيوريك تاريخ الفرع الحالي بس، أما reflog فبيسجل كل خطوة عملتها على جهازك — وهناك لقى يوسف الـ Hash بتاع C5 (e77c201) لسه حي!',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git reflog',
            'b102a00 HEAD@{0}: reset: moving to HEAD~2',
            'e77c201 HEAD@{1}: commit: Finish login validation <-- لسه موجود!',
          ],
        },
        before: {
          left: 'main تمام',
          right: 'git log مش شايف الشغل الضائع',
        },
        after: {
          left: 'main تمام',
          right: 'لقينا عنوان الشغل الضائع (e77c201) جوا git reflog!',
          rightChanged: true,
        },
      },
      {
        pill: 'فرع إنقاذ',
        actor: 'يوسف',
        titleAr: 'الخطوة 5: عمل فرع إنقاذ على الـ Hash القديم',
        whatAr:
          'يوسف أنشأ فرع إنقاذ جديد مباشرة على النقطة القديمة بـ git switch -c rescue e77c201 — فكل الشغل اللي افتكره ضاع رجع بالمللي!',
        visual: {
          kind: 'terminal',
          lines: ['$ git switch -c rescue e77c201', '# مبروك! كل الكود رجع في فرع rescue سليم 100%!'],
        },
        before: {
          left: 'main تمام',
          right: 'الشغل مستخبي في reflog',
        },
        after: {
          left: 'main تمام',
          right: 'كل الشغل رجع في فرع rescue بسلام!',
          rightChanged: true,
        },
      },
      {
        pill: 'قاعدة مهمة',
        actor: 'سلمى',
        titleAr: 'الخطوة 6: متى ينقذك reflog ومتى لأ؟',
        whatAr:
          'تذكّر حاجة مهمة: reflog بينقذ أي شغل عملتله commit قبل الغلطة حتى لو مسحته بـ reset --hard (لمدة ~90 يوم محلياً). لكن شغل كتبته وما عملتلوش commit ولا add خالص، Git لسه ما سجلهوش.',
        visual: {
          kind: 'status',
          items: [
            'شغل معمول له commit ثم اتمسح بـ reset --hard -> git reflog ينقذه فوراً',
            'حفظك للـ commits الصغيرة أول بأول بيضمن إن مفيش شغل يضيع أبداً',
          ],
        },
        before: {
          left: 'main',
          right: 'rescue شغال',
        },
        after: {
          left: 'شغل التيم مستقر',
          right: 'يوسف بقى مطمئن إن معاه خطة إنقاذ دايماً',
        },
      },
    ],
    summaryLines: [
      'git cherry-pick <hash> بينسخ Commit واحد محدد من فرع تاني لفرعك الحالي (مع Hash جديد) من غير ما تدمج الفرع كله.',
      'git reflog هو الصندوق الأسود المحلي اللي بيسجل كل حركات HEAD على جهازك، فبينقذك حتى بعد git reset --hard أو حذف فرع.',
      'لما تلاقي نقطتك الضائعة في git reflog، افتح عليها فرع جديد بـ git switch -c rescue <hash> عشان تسترد شغلك بأمان.',
    ],
    mistakes: [
      {
        title: 'الهلع بعد git reset --hard أو حذف فرع محلي',
        description:
          'الـ Commits مش بتتمسح من القرص فوراً! شغل git reflog فوراً وهتلاقي أرقام النقط القديمة وترجعها في ثواني.',
      },
      {
        title: 'نسيان git cherry-pick --abort لو حصل تعارض ومش عايز تكمل',
        description:
          'لو وقفت في نص cherry-pick بسبب تعارض وحبيت تتراجع، اكتب git cherry-pick --abort.',
      },
    ],
    quiz: [
      {
        id: 'cp-q1',
        questionAr: '١) إمتى بتستخدم git cherry-pick؟',
        options: [
          'لما تحتاج تنسخ Commit واحد محدد لفرعك من غير ما تدمج الفرع كله',
          'لما تحتاج تمسح الـ Remote Repository وتعيد ربط المشروع من الأول',
          'لما تحتاج تفتح Pull Request على GitHub من جوه الـ Terminal مباشرة',
        ],
        correctIndex: 0,
        explainRightAr: 'مظبوط! cherry-pick بتقطف تعديل واحد بالظبط وتطبقه في فرعك.',
        explainWrongAr: 'cherry-pick معناها قطف Commit واحد محدد من أي فرع تاني.',
      },
      {
        id: 'cp-q2',
        questionAr:
          '٢) لو نفذت git cherry-pick لـ commit على main، هل هيتحطله Commit Hash جديد على main؟',
        options: [
          'لأ، بيفضل محتفظ بنفس الـ Hash القديم من الفرع التاني',
          'أيوه، هياخد Hash جديد لأنه اتطبق فوق تاريخ main',
          'هيتحذف الـ commit من الفرع القديم أوتوماتيك',
        ],
        correctIndex: 1,
        explainRightAr: 'صح! لأن مكانه في التاريخ اتغير، فـ Git بيديه Hash جديد على main.',
        explainWrongAr: 'بما إن الـ Commit اتنسخ لمسار وتاريخ جديد (main)، بياخد رقم Hash جديد.',
      },
    ],
  },

  'github-actions-and-cicd': {
    storyTitleAr: 'رفعت كود، نسيت تجرّبه، والموقع وقع قدام الناس؟',
    storyParagraphs: [
      'حصلت معاك قبل كده؟ الدرس ده عن الروبوت اللي بيجرّب الكود مكانك كل مرة ترفع فيها تعديل، عشان الغلطة ما توصلش للناس أصلاً.',
      'يوم الخميس كريم صلّح غلطة صغيرة في الكود ورفع التعديل بسرعة. بس هو نسي يشغّل الاختبارات (npm test) على جهازه الأول. والاختبارات دي عبارة عن كود صغير مكتوب عشان يتأكد إن الكود الأساسي شغال صح.',
      'التعديل البايظ وصل للموقع الحقيقي، وفيه صفحة بدأت تطلّع Error قدام المستخدمين. كريم ما عرفش من نفسه — عرف من شكوى مستخدم بعت يقول إن الموقع واقع!',
      'آية قعدت معاه وقالتله: "المشكلة مش إنك وحش، المشكلة إن البني آدم بينسى. الحل إننا ما نعتمدش على ذاكرة البني آدم. هنركّب حارس آلي جوه GitHub: كل ما حد يرفع كود جديد، الحارس يصحى لوحده، يجرّب الكود، ولو فيه غلطة يوقف ويقولنا. ولو الكود سليم وكاتبله خطوة نشر، ينشر الموقع لوحده كمان."',
      'الحارس الآلي ده اسمه GitHub Actions، والفكرة كلها اسمها CI/CD. تعالى نفكّك الكلمتين دول حرف حرف.',
    ],
    compare: {
      titleAr: 'قبل وبعد: الفرق بين الشغل من غير GitHub Actions ومعاه',
      left: {
        icon: 'history',
        label: '1. من غير GitHub Actions',
        body: 'كريم لازم يفتكر يشغّل الاختبارات بنفسه كل مرة قبل ما يرفع. نسي مرة واحدة، فكود بايظ وصل للناس والموقع وقع.',
        exampleLabel: 'النتيجة:',
        example: 'عرف بالمشكلة متأخر من شكوى مستخدم.',
      },
      right: {
        icon: 'shield',
        label: '2. مع GitHub Actions',
        body: 'كريم يعمل push، والروبوت يصحى لوحده ويشغّل الاختبارات. لو فيه غلطة يطلّع علامة X حمراء، ولو سليم يطلّع علامة ✓ خضراء.',
        exampleLabel: 'النتيجة:',
        example: 'الغلطة بتتكشف قبل ما توصل للناس، ولو مفعّل نشر تلقائي الموقع بيتنشر بعد النجاح.',
      },
    },
    guideSections: [
      {
        titleAr: 'يعني إيه CI و CD حرف حرف؟',
        blocks: [
          {
            kind: 'heading',
            text: 'أولاً: CI = Continuous Integration',
          },
          {
            kind: 'list',
            items: [
              'Integration (دمج): دمج الكود الجديد بتاعك مع باقي كود المشروع.',
              'Continuous (مستمر): بيحصل كل مرة تلقائياً، مش مرة واحدة.',
            ],
          },
          {
            kind: 'p',
            text: 'يعني ببساطة: كل ما ترفع كود جديد، بيندمج ويتجرّب تلقائياً على طول، عشان لو كودك كسر حاجة نعرف في نفس اللحظة مش بعد ما يوصل للناس.',
          },
          {
            kind: 'p',
            text: 'تشبيه سريع: زي ما تكون بتسلّم شغلك لمراجع صاحي ما بينامش، بيراجعه في نفس الثانية اللي تسلّمه فيها.',
          },
          {
            kind: 'heading',
            text: 'ثانياً: CD = Continuous Deployment (أو أحياناً Delivery)',
          },
          {
            kind: 'list',
            items: [
              'Deployment (نشر): رفع الموقع للناس على الإنترنت.',
              'Continuous (مستمر): بيحصل تلقائياً لوحده من غير ما حد يدوس أي زرار — بس بشرط تكون كاتب خطوة نشر في الملف.',
            ],
          },
          {
            kind: 'summary',
            label: 'الفرق في سطر تحفظه:',
            text: 'CI بيجرّب ويتأكد إن الكود سليم، وCD بينشر الكود السليم للناس. CI الأول، وCD بعده بس لو CI نجح (لو CI فشل مفيش نشر).',
          },
        ],
      },
      {
        titleAr: 'يعني إيه Workflow؟ (سير الشغل)',
        blocks: [
          {
            kind: 'p',
            text: 'كلمة workflow معناها بالعربي سير الشغل أو خطوات الشغل بالترتيب.',
          },
          {
            kind: 'p',
            text: 'تخيلها زي وصفة طبخ مكتوبة: أول ما يحصل حدث معين، اعمل الخطوة دي، بعدين دي، بعدين دي، بالترتيب، كل مرة بنفس الطريقة.',
          },
          {
            kind: 'p',
            text: 'الـ Workflow هو ملف صغير بتكتبه مرة واحدة، بتقول فيه لـ GitHub: إمتى تشتغل، وعلى جهاز شكله إيه، وإيه الخطوات اللي تنفّذها بالترتيب. بعد كده GitHub بينفّذه لوحده كل مرة من غير ما تتدخل.',
          },
        ],
      },
      {
        titleAr: 'يعني إيه YAML؟ (وليه الملف شكله كده)',
        blocks: [
          {
            kind: 'p',
            text: 'YAML مش لغة برمجة. دي طريقة بسيطة لكتابة الإعدادات والتعليمات بشكل مقروء للبني آدم، وملفها بينتهي بـ .yml (أو .yaml، الاتنين نفس الحاجة).',
          },
          {
            kind: 'p',
            text: 'تخيلها زي قائمة منظمة: عنوان، وتحته حاجات تابعة له مزاحة لجوه بمسافات.',
          },
          {
            kind: 'p',
            text: 'القاعدة الوحيدة المهمة في YAML: المسافات في أول السطر (indentation) هي اللي بتقول مين تابع لمين. لو المسافات غلط، الملف بيبوظ وGitHub مش هيفهمه.',
          },
          {
            kind: 'code',
            lines: [
              'name: Karim',
              'job: Developer',
              'skills:',
              '  - Git',
              '  - JavaScript',
            ],
          },
          {
            kind: 'p',
            text: 'بص على المثال ده: name و job على نفس المستوى، و Git و JavaScript مزاحين لجوه بمسافتين، فهما تابعين لـ skills.',
          },
        ],
      },
      {
        titleAr: 'الملف ده مكانه فين بالظبط؟',
        blocks: [
          {
            kind: 'code',
            lines: ['.github/workflows/ci.yml'],
          },
          {
            kind: 'list',
            items: [
              '.github: فولدر مخفي في أول المشروع نفسه.',
              'workflows: فولدر جوه .github.',
              'ci.yml: ملف الـ YAML. اسم الملف نفسه حر (ci.yml أو test.yml)، المهم ينتهي بـ .yml.',
            ],
          },
          {
            kind: 'summary',
            label: 'فخ مشهور للمبتدئين:',
            text: 'لو حطيت الملف في أي مكان تاني غير .github/workflows/، GitHub مش هيشوفه أصلاً ومفيش حاجة هتشتغل.',
          },
        ],
      },
      {
        titleAr: 'ملف ci.yml سطر بسطر',
        blocks: [
          {
            kind: 'p',
            text: 'ده أبسط ملف Workflow كامل لاختبار مشروعك، وتعالى نفهم كل سطر فيه بالترتيب:',
          },
          {
            kind: 'code',
            lines: [
              'name: CI',
              'on: [push, pull_request]',
              'jobs:',
              '  test:',
              '    runs-on: ubuntu-latest',
              '    steps:',
              '      - uses: actions/checkout@v4',
              '      - run: npm install',
              '      - run: npm test',
            ],
          },
          {
            kind: 'list',
            items: [
              'name: CI — اسم الـ Workflow اللي هيظهر في تبويب Actions على GitHub. اسم اختياري للعرض بس.',
              'on: [push, pull_request] — أهم كلمة! معناها "إمتى الروبوت يصحى؟" هنا بيصحى في حالتين: لما حد يعمل push (يرفع كود)، ولما حد يفتح Pull Request (يطلب دمج كود). من غير on مش هيشتغل.',
              'jobs: — المهام اللي الروبوت هينفّذها. ممكن مهمة واحدة أو أكتر (واحدة للاختبار وواحدة للنشر).',
              'test: — اسم المهمة دي، إحنا اللي اخترناه. سمّيها أي اسم يوصفها.',
              'runs-on: ubuntu-latest — يعني "اشتغل على جهاز شكله إيه؟" GitHub بيديك جهاز سحابي جاهز على الإنترنت عليه نظام Ubuntu (نوع من Linux)، و latest يعني أحدث إصدار.',
              'steps: — الخطوات اللي هتتنفّذ بالترتيب واحدة ورا التانية. كل خطوة بتبدأ بشرطة -.',
              'uses: actions/checkout@v4 — uses معناها "استخدم أداة جاهزة حد عملها قبلك". checkout بتنزل كود مشروعك على الجهاز السحابي لأن الجهاز بيبدأ فاضي تماماً. و @v4 يعني الإصدار الرابع.',
              'run: npm install — run معناها "نفّذ الأمر ده بنفسك زي الـ Terminal". هنا بيثبّت المكتبات اللي المشروع محتاجها.',
              'run: npm test — بيشغّل الاختبارات. لو نجحت كلها الخطوة تنجح، ولو اختبار واحد وقع الخطوة تفشل.',
            ],
          },
          {
            kind: 'p',
            text: 'الفرق المهم بين uses و run: uses بتستعير أداة جاهزة، أما run فبتكتب أمر Terminal تنفّذه بنفسك.',
          },
          {
            kind: 'p',
            text: 'النتيجة بتشوفها في تبويب Actions في صفحة المشروع على GitHub وجنب كل Pull Request: لو خطوة فشلت الروبوت يوقف ويظهر علامة X حمراء (تحذير إن الكود فيه مشكلة، ولو مفعّل Branch Protection الدمج بيتمنع فعلاً). ولو كله نجح تظهر علامة ✓ خضراء.',
          },
        ],
      },
      {
        titleAr: 'يعني إيه Runner (الجهاز السحابي) فعلياً؟',
        blocks: [
          {
            kind: 'p',
            text: 'كلمة Runner اللي بتشوفها على GitHub هي الجهاز السحابي نفسه اللي بينفّذ الخطوات.',
          },
          {
            kind: 'p',
            text: 'GitHub بيجهّزلك جهاز جديد نضيف من الصفر وقت تشغيل الـ Workflow بس، وبعد ما يخلص بيتمسح.',
          },
          {
            kind: 'p',
            text: 'سطر runs-on هو اللي بيختار نوع الـ Runner، وعشان كل مرة بيبدأ فاضي تماماً، لازم أول خطوة تكون checkout عشان تنزّل كود المشروع عليه.',
          },
        ],
      },
      {
        titleAr: 'Secrets — ليه موجودة وإزاي بنحمي المفاتيح السرية؟',
        blocks: [
          {
            kind: 'p',
            text: 'ساعات الـ Workflow بيحتاج كلمة سر أو مفتاح (API Key أو Token) عشان ينشر الموقع أو يكلم خدمة خارجية.',
          },
          {
            kind: 'p',
            text: 'لو كتبت المفتاح صراحة جوه ملف ci.yml، فالملف مرفوع في المشروع وأي حد يشوف المشروع هيشوف مفتاحك ويستخدمه.',
          },
          {
            kind: 'p',
            text: 'الحل: GitHub Secrets. دي خزنة مقفولة جوه إعدادات المشروع بتحط فيها المفاتيح، وGitHub بيخفيها ومحدش يقدر يقراها بعد ما تتحط، حتى انت.',
          },
          {
            kind: 'code',
            lines: [
              'Settings -> Secrets and variables -> Actions',
              'DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}',
            ],
          },
          {
            kind: 'p',
            text: 'كلمة NAME في ${{ secrets.NAME }} هي الاسم اللي إنت سمّيت بيه المفتاح في الإعدادات. GitHub بيبدّله بالقيمة الحقيقية وقت التشغيل من غير ما يظهر في الملف أو في السجلات (logs).',
          },
          {
            kind: 'summary',
            label: 'القاعدة اللي تحفظها:',
            text: 'المفتاح ما يتكتبش في الملف أبداً — يتحط في الخزنة ويتنادى باسمه.',
          },
        ],
      },
    ],
    simTitleAr: 'محاكاة: Pull Request كريم من لحظة الرفع لحد العلامة الخضراء',
    simSubtitleAr: 'تابع خطوة بخطوة وشوف الروبوت وهو بيمسك الغلطة قبل ما توصل للناس.',
    leftBranchName: 'الـ Pull Request والكود',
    rightBranchName: 'الروبوت (Runner)',
    steps: [
      {
        pill: 'إنشاء الملف',
        actor: 'آية',
        titleAr: 'الخطوة 1: آية تنشئ ملف .github/workflows/ci.yml',
        whatAr:
          'آية عملت الفولدر المطلوب وحطت جواه ملف ci.yml ورفعته على GitHub. كلمة -p في mkdir معناها: أنشئ الفولدرات اللي في الطريق كمان لو مش موجودة.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ mkdir -p .github/workflows',
            '# أنشأنا ملف: .github/workflows/ci.yml',
          ],
        },
        before: {
          left: 'المشروع مفيش فيه ملف Workflow',
          right: 'الروبوت مطفي',
        },
        after: {
          left: 'ملف ci.yml موجود في مكانه الصح',
          right: 'مستني حدث من اللي كتبناهم في on:',
          leftChanged: true,
        },
      },
      {
        pill: 'فتح PR',
        actor: 'كريم',
        titleAr: 'الخطوة 2: كريم يفتح Pull Request — الروبوت يصحى',
        whatAr:
          'كريم رفع تعديله وفتح Pull Request. الروبوت صحي لوحده لأن الحدث اللي كتبناه في on: (وهو pull_request) حصل فعلاً.',
        visual: {
          kind: 'status',
          items: [
            'تم فتح Pull Request من كريم',
            'GitHub شاف pull_request في on: فبدأ الـ Workflow',
          ],
        },
        before: {
          left: 'التعديل على فرع كريم فقط',
          right: 'الروبوت نايم',
        },
        after: {
          left: 'الـ PR مفتوح ومستني نتيجة الفحص',
          right: 'الروبوت صحي وبدأ يجهز الجهاز السحابي',
          rightChanged: true,
        },
      },
      {
        pill: 'checkout',
        actor: 'الروبوت',
        titleAr: 'الخطوة 3: تجهيز Runner فاضي وتنزيل الكود بـ checkout',
        whatAr:
          'GitHub فتح Runner (جهاز سحابي) جديد فاضي تماماً. أول خطوة actions/checkout@v4 اشتغلت ونزّلت كود المشروع عليه عشان باقي الخطوات تلاقي الملفات.',
        visual: {
          kind: 'terminal',
          lines: ['uses: actions/checkout@v4'],
        },
        before: {
          left: 'الكود على GitHub',
          right: 'جهاز سحابي فاضي تماماً',
        },
        after: {
          left: 'الكود على GitHub',
          right: 'الكود وصل للجهاز السحابي',
          rightChanged: true,
        },
      },
      {
        pill: 'تشغيل الاختبار',
        actor: 'الروبوت',
        titleAr: 'الخطوة 4: تثبيت المكتبات وتشغيل الاختبارات بالترتيب',
        whatAr:
          'الروبوت نفّذ npm install لتثبيت المكتبات، وبعدها بدأ يشغّل npm test عشان يتأكد إن كل حاجة شغالة صح.',
        visual: {
          kind: 'terminal',
          lines: [
            'run: npm install',
            'run: npm test',
          ],
        },
        before: {
          left: 'مستني النتيجة',
          right: 'الكود موجود بس المكتبات لسه',
        },
        after: {
          left: 'مستني النتيجة',
          right: 'المكتبات اتثبتت وnpm test شغال',
          rightChanged: true,
        },
      },
      {
        pill: 'اكتشاف عطل',
        actor: 'الروبوت',
        titleAr: 'الخطوة 5: اختبار وقع — علامة X حمراء على الـ PR',
        whatAr:
          'فيه اختبار واحد فشل! الروبوت وقف فوراً وGitHub حط علامة X حمراء جنب الـ PR تحذّر الفريق (ولو مفعّل Branch Protection الدمج بيتمنع فعلاً). كريم فتح تبويب Actions وشاف أنهي اختبار بالظبط اللي وقع.',
        visual: {
          kind: 'status',
          items: [
            'npm test فشل — علامة X حمراء على الـ PR',
            'تفاصيل الغلطة ظاهرة في تبويب Actions',
          ],
        },
        before: {
          left: 'كود كريم فيه غلطة',
          right: 'الاختبارات شغالة',
        },
        after: {
          left: 'الـ PR عليه تحذير X حمراء',
          right: 'الروبوت مسك الغلطة قبل ما توصل للناس',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'نجاح ونشر',
        actor: 'كريم والروبوت',
        titleAr: 'الخطوة 6: كريم يصلّح ويرفع تاني — علامة ✓ خضراء',
        whatAr:
          'كريم صلّح الغلطة ورفع التعديل، فالروبوت اشتغل من الأول لوحده. المرة دي كل الاختبارات نجحت وظهرت علامة ✓ خضراء، والدمج بقى مسموح. ولو ده فرع main وكاتب خطوة نشر، CD ينشر الموقع لوحده.',
        visual: {
          kind: 'status',
          items: [
            'npm test نجح — علامة ✓ خضراء على الـ PR',
            'الدمج مسموح، وCD ينشر لو كاتب خطوة نشر',
          ],
        },
        before: {
          left: 'علامة X حمراء',
          right: 'مستني التعديل الجديد',
        },
        after: {
          left: 'علامة ✓ خضراء وجاهز للدمج',
          right: 'الكود سليم وتم الفحص تلقائياً',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'حماية Secrets',
        actor: 'آية',
        titleAr: 'الخطوة 7: حفظ المفاتيح السرية في GitHub Secrets',
        whatAr:
          'لو فيه خطوة نشر محتاجة Token سري، آية بتحطه جوه إعدادات GitHub مش جوه ci.yml، وتناديه باسمه بس وقت التشغيل.',
        visual: {
          kind: 'terminal',
          lines: [
            'Settings -> Secrets and variables -> Actions',
            'env:',
            '  DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}',
          ],
        },
        before: {
          left: 'مفيش أي سر مكتوب في ci.yml',
          right: 'خطوة النشر محتاجة مفتاح',
        },
        after: {
          left: 'الملف نضيف وآمن',
          right: 'GitHub بدّل ${{ secrets.DEPLOY_TOKEN }} وقت التشغيل بدون كشفه',
          rightChanged: true,
        },
      },
    ],
    summaryLines: [
      'CI بيجرّب كودك تلقائياً كل ما ترفع، وCD بينشره لو نجح (وكاتب خطوة نشر) — عشان الغلطة ما توصلش للناس.',
      'التعليمات بتتكتب مرة واحدة في ملف YAML في .github/workflows/، وأول خطوة دايماً checkout عشان الجهاز السحابي بيبدأ فاضي.',
      'المفاتيح السرية تتحط في GitHub Secrets وتتنادى بـ ${{ secrets.NAME }}، وما تتكتبش في الملف أبداً.',
    ],
    mistakes: [
      {
        title: 'نسيان actions/checkout@v4 أو غلطة في المسافات ومكان الملف',
        description:
          'لو نسيت checkout@v4، الـ Runner الفاضي مش هيلاقي الكود. ولو المسافات (indentation) غلط أو الملف بره .github/workflows/، GitHub مش هيشغّل حاجة أصلاً. الحل: راجع المسافات والمسار وحط checkout أول خطوة.',
      },
      {
        title: 'كتابة API Key أو Token صراحة جوه ملف YAML',
        description:
          'اللي بيحصل: أي حد يشوف المشروع يسرق المفتاح. السبب: الملف مرفوع في الريبو. الحل: حطه في GitHub Secrets وناديه بـ ${{ secrets.NAME }}.',
      },
    ],
    quiz: [
      {
        id: 'ci-q1',
        questionAr: '١) ليه بنحط uses: actions/checkout@v4 كأول خطوة؟',
        options: [
          'عشان يمسح ملفات المشروع القديمة على GitHub',
          'عشان الجهاز السحابي بيبدأ فاضي ولازم ينزّل كود المشروع الأول',
          'عشان يغيّر اسم الفرع من main لـ master',
        ],
        correctIndex: 1,
        explainRightAr: 'مظبوط! الـ Runner بيبدأ فاضي تماماً، وcheckout بتنزل كود المشروع عليه.',
        explainWrongAr: 'السبب إن الجهاز السحابي بيبدأ فاضي تماماً، فلازم checkout تنزّل كود المشروع الأول.',
      },
      {
        id: 'ci-q2',
        questionAr: '٢) كلمة on: في ملف الـ Workflow بتحدد إيه؟',
        options: [
          'إصدار نظام التشغيل اللي هيشتغل عليه الجهاز السحابي',
          'الاسم اللي هيظهر في تبويب Actions',
          'الحدث اللي هيشغّل الـ Workflow (زي push أو pull_request)',
        ],
        correctIndex: 2,
        explainRightAr: 'صح! on: بتقول للروبوت إمتى يصحى ويشتغل.',
        explainWrongAr: 'كلمة on: بتحدد الحدث اللي هيشغّل الـ Workflow زي push أو pull_request.',
      },
    ],
  },

  'git-debugging-bisect-and-blame': {
    storyTitleAr: 'حكاية التحقيق الذكي: إزاي تصطاد الـ Bug في ثواني من وسط 100 Commit؟',
    storyParagraphs: [
      'المشروع كبر وبقى فيه أكتر من 100 Commit. وفجأة العميل اتصل قال: "حسبة الخصم بقت غلط!". طارق ورامي متأكدين إنها كانت شغالة في نسخة v1.0.0 من أسبوعين، بس مين اللي عدّلها وإمتى؟',
      'بدل ما تفتح 100 Commit واحد ورا التاني وتضيع اليوم كله، Git عنده 3 أدوات تحقيق جبارة: git blame (مين كتب السطر ده وإمتى)، و git bisect (البحث الثنائي السريع اللي يصطاد الغلطة في 7 خطوات بس)، و git log -S (تدور على كلمة اختفت أو اتضافت في التاريخ).',
    ],
    compare: {
      titleAr: 'الفرق بين git blame و git bisect و git log -S',
      left: {
        icon: 'history',
        label: '1. git blame و git log -S',
        body: 'git blame <file> (ومع -L 10,35 يحدد سطور معينة) بيعرضلك جنب كل سطر اسم الكاتب والـ Commit. أما git log -S "word" فبيدور إمتى الكلمة دي اتضافت أو اتمسحت في التاريخ.',
        exampleLabel: 'ملاحظة:',
        example: 'blame مش للوم حد، ده عشان تفهم السطر اتكتب ليه وتسأل صاحبه.',
      },
      right: {
        icon: 'search',
        label: '2. git bisect (البحث الثنائي)',
        body: 'زي ما تفتح قاموس من النص: تديله نقطة سليمة (good) ونقطة بايظة (bad)، وهو يقف في النص بالظبط ويرمي النص السليم كل مرة لحد ما يمسك الـ Commit المذنب في ثواني!',
        exampleLabel: 'في الآخر:',
        example: 'ممنوع تنسى git bisect reset عشان تخرج من جلسة البحث.',
      },
    },
    guideSections: [
      {
        titleAr: 'الـ 3 أدوات الأساسية للبحث عن أي Bug في التاريخ',
        blocks: [
          {
            kind: 'code',
            lines: [
              '# 1) مين عدّل السطور من 10 لـ 35 وإمتى؟',
              'git blame -L 10,35 src/price.js',
              '',
              '# 2) إمتى كلمة discount اتضافت أو اتمسحت في التاريخ؟',
              'git log -S "discount" --oneline',
              '',
              '# 3) البحث الثنائي السريع عن أول Commit كسر الكود',
              'git bisect start',
              'git bisect bad                # النقطة الحالية بايظة',
              'git bisect good v1.0.0        # النقطة دي كانت سليمة',
              '# جرّب الكود واكتب good أو bad لحد ما يمسك المذنب، وفي الآخر:',
              'git bisect reset              # مهم جداً عشان ترجع لفرعك العادي!',
            ],
          },
          {
            kind: 'summary',
            text: 'دايماً اختم جلسة البحث بأمر git bisect reset عشان ما تفضلش واقف في وضع detached HEAD.',
          },
        ],
      },
    ],
    simTitleAr: 'محاكاة: صيد الـ Commit اللي بوظ حسبة الخصم خطوة بخطوة',
    simSubtitleAr: 'شوف المحقق طارق وهو بيستخدم blame و log -S و bisect.',
    leftBranchName: 'ملف السطور / الكود',
    rightBranchName: 'رحلة البحث في التاريخ',
    steps: [
      {
        pill: 'git blame -L',
        actor: 'طارق و Git',
        titleAr: 'الخطوة 1: فحص سطور معينة بـ git blame -L 10,35',
        whatAr:
          'طارق فتح ملف price.js وعايز يعرف مين عدّل الدالة اللي بين سطر 10 وسطر 35 بالظبط. فشغّل git blame -L 10,35 src/price.js وظهرله رقم الـ Commit واسم الكاتب جنب كل سطر.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git blame -L 10,35 src/price.js',
            '7e4a12 (Rami 2026-12-01) 14: const discount = total * 0.1;',
          ],
        },
        before: {
          left: 'مش عارفين السطر اتغير إمتى ولا ليه',
          right: '100 Commit في التاريخ',
        },
        after: {
          left: 'بان إن سطر 14 اتعدل يوم 12-01 في 7e4a12',
          right: 'بدأنا نقرب من السبب',
          leftChanged: true,
        },
      },
      {
        pill: 'git log -S',
        actor: 'طارق و Git',
        titleAr: 'الخطوة 2: البحث في التاريخ عن دالة بـ git log -S "calcDiscount"',
        whatAr:
          'طب لو الدالة كلها اختفت أو اتغير اسمها؟ أمر git log -S "calcDiscount" --oneline (بيسموه Pickaxe search) بيدور في كل الـ Commits عشان يطلعلك مين ضاف أو مسح الكلمة دي.',
        visual: {
          kind: 'terminal',
          lines: ['$ git log -S "calcDiscount" --oneline', '41f8c22 Refactor pricing helper'],
        },
        before: {
          left: 'كلمة calcDiscount اختفت ومش لاقيينها',
          right: 'التاريخ طويل',
        },
        after: {
          left: 'لقينا Commit 41f8c22 هو اللي لمس الكلمة دي!',
          right: 'حصرنا الشك',
          leftChanged: true,
        },
      },
      {
        pill: 'bisect start',
        actor: 'رامي و Git',
        titleAr: 'الخطوة 3: بدء البحث الثنائي بـ git bisect start وتحديد good و bad',
        whatAr:
          'رامي قرر يصطاد المشكلة بالـ Binary Search (البحث بالنص): بدأ بـ git bisect start، وقاله الوضع الحالي بايظ (git bisect bad HEAD) وإصدار v1.0.0 سليم (git bisect good v1.0.0). الميزة إن كل خطوة بترمي نص التاريخ، فحتى لو عندك 128 Commit هتحتاج حوالي 7 خطوات بس عشان توصل للمذنب!',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git bisect start',
            '$ git bisect bad HEAD',
            '$ git bisect good v1.0.0',
            'Bisecting: 50 revisions left to test after this (roughly 6 steps)',
          ],
        },
        before: {
          left: 'متحيرين وسط 100 Commit',
          right: 'واقفين على HEAD',
        },
        after: {
          left: 'Git قفز لنص المسافة (Commit #50) بالظبط!',
          right: 'من أصل 100 Commit، فاضل 6 خطوات بس!',
          rightChanged: true,
        },
      },
      {
        pill: 'good أو bad',
        actor: 'رامي و Git',
        titleAr: 'الخطوة 4: اختبار نقطة النص والرد بـ good أو bad',
        whatAr:
          'رامي جرب الكود عند Commit #50 ولقيه لسه بايظ، فكتب git bisect bad. فوراً Git رمى النصف الأحدث كله ونط عند Commit #25! (ولو عايز توفر على نفسك تقدر تخليه يختبر تلقائي بـ git bisect run npm test!).',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git bisect bad   # لسه بايظ هنا، فابحث في النص الأقدم',
            'Bisecting: 25 revisions left to test (roughly 5 steps)',
          ],
        },
        before: {
          left: 'Commit #50 تحت الاختبار',
          right: 'نطاق البحث 50..100',
        },
        after: {
          left: 'اتأكدنا إنه بايظ في #50',
          right: 'نطاق البحث صغر للنص! نطينا عند #25',
          rightChanged: true,
        },
      },
      {
        pill: 'صيد المذنب',
        actor: 'Git',
        titleAr: 'الخطوة 5: بعد خطوات قليلة — Git يمسك الـ Commit السبب بالظبط!',
        whatAr:
          'بعد 6 خطوات سريعة، Git طبع بالاسم والرقم: "c88b01a is the first bad commit" — ده أول لحظة العطل دخل فيها المشروع!',
        visual: {
          kind: 'status',
          items: [
            'c88b01a is the first bad commit',
            'Author: Tarek | Message: Update discount formula',
          ],
        },
        before: {
          left: 'آخر خطوتين في البحث',
          right: 'قربنا نوصل',
        },
        after: {
          left: 'عرفنا إن c88b01a هو سبب المشكلة',
          right: 'انتهى البحث بدقة 100%',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'bisect reset',
        actor: 'رامي',
        titleAr: 'الخطوة 6: إنهاء الجلسة بأمر git bisect reset',
        whatAr:
          'أوعى تنسى آخر وأهم خطوة! طول فترة الـ bisect أنت واقف في Detached HEAD (بره الفروع). لازم تكتب git bisect reset عشان تقفل التحقيق وترجع لفرعك main بأمان.',
        visual: {
          kind: 'terminal',
          lines: ['$ git bisect reset', 'Switched back to branch main'],
        },
        before: {
          left: 'واقفين على c88b01a (Detached HEAD)',
          right: 'جلسة bisect لسه مفتوحة',
        },
        after: {
          left: 'رجعنا لفرع main ونصلح العطل فوراً',
          right: 'جلسة bisect اتقفلت بنضافة',
          leftChanged: true,
          rightChanged: true,
        },
      },
    ],
    summaryLines: [
      'git blame -L 10,35 <file> بيعرض تاريخ ومؤلف سطور محددة عشان تفهم الكود اتغير إمتى وليه.',
      'git log -S "<word>" بيدور في التاريخ كله على اللحظة اللي الكلمة أو الدالة اتضافت أو اتمسحت فيها.',
      'git bisect بيصطاد الـ Commit اللي بوظ الكود بالبحث الثنائي (good / bad)، ولازم تختمه بأمر git bisect reset.',
    ],
    mistakes: [
      {
        title: 'نسيان أمر git bisect reset بعد ما تلاقي المشكلة',
        description:
          'أثناء الـ bisect بتبقى واقف في Detached HEAD! لازم ترجع لوضعك الطبيعي بأمر git bisect reset.',
      },
      {
        title: 'التفتيش بالبركة في 50 Commit بدل استخدام bisect أو log -S',
        description:
          'مع 1000 Commit، البحث اليدوي بياخد ساعات، بينما bisect بيوصل للسبب في ~10 خطوات بس.',
      },
    ],
    quiz: [
      {
        id: 'dbg-q1',
        questionAr: '١) إيه فايدة فلاج -L 10,35 مع أمر git blame؟',
        options: [
          'يمسح السطور من 10 لـ 35 نهائياً من آخر commit اتعمل',
          'يعرض تاريخ السطور من سطر 10 لسطر 35 بس بدل الملف كله',
          'يرجع حالة الملف لـ 10 commits ورا',
        ],
        correctIndex: 1,
        explainRightAr: 'مظبوط! -L بتحدد نطاق السطور اللي عايز تركز عليها بدل ما يعرض الملف كله.',
        explainWrongAr: 'فلاج -L 10,35 مع blame معناه: اعرض تاريخ السطور من 10 لـ 35 فقط.',
      },
      {
        id: 'dbg-q2',
        questionAr: '٢) بعد ما تخلص بحث بـ git bisect وتلاقي الـ Commit السبب، لازم تكتب إيه عشان ترجع لفرعك الأصلي؟',
        options: ['git bisect reset', 'git bisect kill', 'git blame HEAD'],
        correctIndex: 0,
        explainRightAr: 'صح! git bisect reset بينهي الجلسة ويرجعك لفرعك الأصلي بأمان.',
        explainWrongAr: 'الأمر المطلوب لإغلاق جلسة البحث والرجوع لفرعك هو git bisect reset.',
      },
    ],
  },

  'git-hooks-and-conventional-commits': {
    storyTitleAr: 'حكاية الحارس الذكي على باب الـ Commit ورسايل التاريخ المرتبة',
    storyParagraphs: [
      'أحياناً علي يستعجل ويكتب رسالة commit مبهمة زي "fixed stuff" أو "done" وينسى إن فيها غلطة في التنسيق بتوقع الاختبارات على GitHub!',
      'فاتفقت معاه تامر على نظامين حلوين جداً: الأول اسمه Git Hooks (حارس أوتوماتيك على جهازك بيشتغل قبل الحفظ — لو الكود فيه غلطة يرجعك تصلحها قبل ما تتسجل أصلاً).',
      'والتاني نظام كتابة رسايل واضح اسمه Conventional Commits (اتفاق إن كل رسالة تبدأ بنوعها: feat: لميزة جديدة، fix: لتصليح غلطة، docs: للتوثيق).',
    ],
    compare: {
      titleAr: 'الفرق بين Git Hooks و Conventional Commits',
      left: {
        icon: 'shield',
        label: '1. Git Hooks (مثل pre-commit)',
        body: 'سكريبت بيشتغل تلقائياً على جهازك قبل أو بعد أوامر Git. أشهرهم pre-commit hook: بيفحص التنسيق والاختبارات قبل الحفظ، ولو رجع exit 1 (فشل)، الـ Commit بيتلغي فوراً!',
        exampleLabel: 'مشاركة التيم:',
        example: 'فولدر .git/hooks مش بيترفع؛ بنستخدم أداة Husky (فولدر .husky) عشان يروح للتيم كله.',
      },
      right: {
        icon: 'file',
        label: '2. Conventional Commits',
        body: 'شكل قياسي لرسالة الحفظ: feat: ميزة جديدة، fix: تصليح، docs: توثيق، refactor: إعادة تنظيم، ويمكن تحط النطاق مثل feat(auth): add OTP.',
        exampleLabel: 'مثال واضح:',
        example: 'feat(auth): add email OTP login — أي حد يقرأها يفهمها في ثانية.',
      },
    },
    guideSections: [
      {
        titleAr: 'أشهر أنواع Conventional Commits وأدوات التيم',
        blocks: [
          {
            kind: 'list',
            items: [
              'feat: ميزة جديدة (مثلاً feat(auth): add OTP login).',
              'fix: تصليح غلطة أو Bug (مثلاً fix(cart): prevent negative quantity).',
              'docs: تعديل في الشرح أو README.md فقط.',
              'refactor: إعادة تنظيم الكود من غير تغيير الوظيفة.',
            ],
          },
          {
            kind: 'p',
            text: 'فولدر .git/hooks محلي على جهازك ومش بيترفع على GitHub. عشان التيم كله يشترك في نفس الحارس (pre-commit hook)، بنستخدم أداة Husky اللي بتحفظ الـ hooks جوا فولدر .husky في المشروع.',
          },
          {
            kind: 'summary',
            text: 'أي pre-commit hook لو رجّع خطأ (exit 1)، أمر git commit بيتوقف فوراً والكود البايظ مش بيتسجل.',
          },
        ],
      },
    ],
    simTitleAr: 'محاكاة: الحارس (Hook) بيمنع كود بايظ ورسالة عشوائية قبل الحفظ',
    simSubtitleAr: 'شوف إيه اللي بيحصل لحظة ما علي يكتب git commit.',
    leftBranchName: 'محاولة الحفظ (Commit)',
    rightBranchName: 'الحارس المحلي (Git Hooks)',
    steps: [
      {
        pill: 'رسالة مبهمة',
        actor: 'علي',
        titleAr: 'الخطوة 1: مقارنة بين رسالة عشوائية و Conventional Commit',
        whatAr:
          'رسائل زي "updated today" أو "final fix 2" محدش بيفهم منها حاجة بعد شهر. أما feat(auth): add email OTP login فبتقول فوراً: دي ميزة جديدة (feat) في جزء تسجيل الدخول (auth).',
        visual: {
          kind: 'diff',
          fileName: 'Commit Message',
          lines: [
            { type: 'del', text: '- updated stuff today' },
            { type: 'add', text: '+ feat(auth): add email OTP login' },
          ],
        },
        before: {
          left: 'رسالة عشوائية صعبة التتبع',
          right: 'لسه ما ركبناش حارس',
        },
        after: {
          left: 'عرفنا القاعدة: type(scope): description',
          right: 'جاهزين نحط الحارس',
          leftChanged: true,
        },
      },
      {
        pill: 'فحص pre-commit',
        actor: 'الحارس (Git Hook)',
        titleAr: 'الخطوة 2: تشغيل pre-commit hook قبل ما الـ Commit يتسجل',
        whatAr:
          'لما علي كتب git commit، الحارس pre-commit صحي قبل الحفظ وشغّل فحص الكود (Lint / Tests) على الملفات المتعدلة.',
        visual: {
          kind: 'terminal',
          lines: ['$ git commit -m "feat(ui): update button"', '[pre-commit] Running lint & tests...'],
        },
        before: {
          left: 'علي داس Enter لحفظ الـ Commit',
          right: 'الحارس مستني',
        },
        after: {
          left: 'الـ Commit واقف ثانية مستني نتيجة الفحص',
          right: 'pre-commit شغال بيفحص الكود',
          rightChanged: true,
        },
      },
      {
        pill: 'رفض الحفظ exit 1',
        actor: 'الحارس (Git Hook)',
        titleAr: 'الخطوة 3: السكريبت رجع exit 1 — الحارس لغى الـ Commit!',
        whatAr:
          'الحارس لقى خطأ في الكود فالسكريبت رجّع exit 1 (إشارة فشل). فوراً أمر git commit اتلغى ومش هيتسجل غير لما علي يصلح المشكلة!',
        visual: {
          kind: 'status',
          items: [
            'Error in login.jsx (exit 1)',
            'النتيجة: الـ Commit اتلغى تلقائياً عشان الكود البايظ ما يدخلش التاريخ!',
          ],
        },
        before: {
          left: 'كود فيه غلطة كان هيدخل التاريخ',
          right: 'pre-commit لقى خطأ ورجع exit 1',
        },
        after: {
          left: 'الـ Commit اتوقف وما تسجلش',
          right: 'تم حماية التاريخ المحلي',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'رسالة commit-msg',
        actor: 'الحارس (Git Hook)',
        titleAr: 'الخطوة 4: حارس commit-msg بيتأكد من صيغة الرسالة',
        whatAr:
          'فيه Hook تاني اسمه commit-msg: بيبص على رسالتك، لو ما بدأتش بـ feat: أو fix: أو نوع قياسي يرفضها لحد ما تكتبها بشكل مفهوم.',
        visual: {
          kind: 'terminal',
          lines: [
            '# رسالة غلط: "wip" -> مرفوضة من commit-msg!',
            '# رسالة صح: "fix(cart): prevent negative quantity" -> مقبولة!',
          ],
        },
        before: {
          left: 'رسالة غير قياسية',
          right: 'commit-msg بيفحص النص',
        },
        after: {
          left: 'الرسالة اتعدلت لصيغة Conventional Commits',
          right: 'عدت بنجاح!',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'نجاح الحفظ',
        actor: 'علي والحارس',
        titleAr: 'الخطوة 5: تصليح الكود وحفظ الـ Commit النظيف بنجاح',
        whatAr:
          'علي صلح الغلطة وكتب رسالة واضحة. الفحصين عدّوا بنجاح (exit 0) والـ Commit اتسجل نضيف 100%.',
        visual: {
          kind: 'status',
          items: [
            'pre-commit -> نجح | commit-msg -> نجح',
            'Commit Saved: fix(cart): prevent negative quantity',
          ],
        },
        before: {
          left: 'الـ Commit كان مرفوض',
          right: 'مستني التعديل',
        },
        after: {
          left: 'الـ Commit اتسجل نضيف ومختبر',
          right: 'الحارس وافق!',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'طوارئ و Husky',
        actor: 'تامر',
        titleAr: 'الخطوة 6: مشاركة الـ Hooks مع الفريق (Husky) + فلاج --no-verify للطوارئ',
        whatAr:
          'افتكر حاجتين: أولاً، ملف السكريبت المحلي جوا .git/hooks/pre-commit مش بيترفع لـ GitHub لأن فولدر .git خاص بجهازك بس، فعشان تشارك الحارس مع تامر بنستخدم أداة Husky (تحفظه في .husky). ثانياً، في حالات الطوارئ القصوى بس تقدر تتخطى الفحص مؤقتاً بـ --no-verify.',
        visual: {
          kind: 'terminal',
          lines: [
            '# في الطوارئ فقط لتخطي الفحص مؤقتاً:',
            '$ git commit --no-verify -m "hotfix: urgent temp patch"',
          ],
        },
        before: {
          left: 'الـ Hooks كانت محلية بس جوا .git/hooks',
          right: 'تامر ما كانتش شايفاها',
        },
        after: {
          left: 'مع .husky (Husky) التيم كله عنده نفس الحارس',
          right: 'والطوارئ معروفة بـ --no-verify',
          rightChanged: true,
        },
      },
    ],
    summaryLines: [
      'Git Hooks (زي pre-commit و commit-msg) بتشتغل قبل الحفظ، ولو رجعت exit 1 بتمنع الـ Commit الغلط يتسجل.',
      'Conventional Commits بتبدأ بنوع التعديل (feat:, fix:, docs:, refactor:) عشان تاريخ المشروع يكون مفهوم وقابل للأتمتة.',
      'فولدر .git/hooks ما بيترفعش على GitHub؛ شاركه مع فريقك بأداة Husky، وفي الطوارئ بس تقدر تتخطاه بـ --no-verify.',
    ],
    mistakes: [
      {
        title: 'توقع إن ملفات .git/hooks/ هتترفع مع المشروع على GitHub',
        description:
          'أي حاجة جوا .git محلية بس! لمشاركة الـ Hooks مع التيم استخدم مكتبة زي Husky جوا فولدر .husky.',
      },
      {
        title: 'الاستسهال بكتابة --no-verify كل يوم',
        description:
          'استخدام --no-verify بيهرب من الحارس ويرفع كود غير مفحوص؛ خليه للطوارئ القصوى بس.',
      },
    ],
    quiz: [
      {
        id: 'hk-q1',
        questionAr: '١) لو سكريبت pre-commit رجع exit 1، إيه اللي هيحصل لأمر git commit؟',
        options: [
          'الـ commit هيتسجل عادي بس بتظهر رسالة تحذير صفراء',
          'الـ commit هيتلغي ومش هيتسجل غير لما تصلح المشكلة',
          'الفرع الحالي هيتمسح من المستودع المحلي فوراً',
        ],
        correctIndex: 1,
        explainRightAr: 'مظبوط! exit 1 معناها فشل الفحص، فـ Git بيوقف الحفظ فوراً.',
        explainWrongAr: 'عندما يرجع pre-commit قيمة exit 1، بيلغي الـ Commit قبل ما يتسجل.',
      },
      {
        id: 'hk-q2',
        questionAr: '٢) أنهي رسالة مطابقة لنظام Conventional Commits؟',
        options: [
          'updated login stuff and fixed bugs today',
          'final changes before deployment version 2',
          'feat(auth): add email OTP login',
        ],
        correctIndex: 2,
        explainRightAr: 'صح! تبدأ بالنوع (feat) ثم النطاق (auth) ثم الوصف الواضح.',
        explainWrongAr: 'Conventional Commits بتبدأ بنوع واضح مثل feat: أو fix: أو feat(scope):.',
      },
    ],
  },

  'git-worktrees-and-submodules': {
    storyTitleAr: 'حكاية فتح فرعين في نفس اللحظة وربط مشروع جوا مشروع',
    storyParagraphs: [
      'عمر كان شغال على ميزة ضخمة في فرع feature/ui وعنده سيرفر محلي شغال وملفات مفتوحة، وفجأة خالد طلبت منه يفتح main فوراً يصلح عطل طارئ!',
      'بس عمر مش عايز يقفل شغله ويعمل stash ولا عايز ينزل المشروع من الأول في مكان تاني! الحل العبقري: git worktree (يفتحلك فرع تاني في فولدر جديد جنبك مربوط بنفس الـ .git، فتشتغل على الفرعين في نفس الثانية!).',
      'كمان لو عندكم مكتبة أزرار مشتركة في Repo لوحدها وعايزين تدخلوها جوا المشروع ده ومربوطة بـ Commit ثابت، بتستخدموا git submodule (مستودع خارجي مضمن جوا فولدر فرعي في مشروعك).',
    ],
    compare: {
      titleAr: 'الفرق بين git worktree و git submodule',
      left: {
        icon: 'branch',
        label: '1. git worktree',
        body: 'بيفتحلك فرع تاني من نفس مشروعك جوا فولدر جديد على الهارد جنبك، مربوطين بنفس قاعدة بيانات .git. فتفتح الفرعين في نافذتين في نفس الوقت من غير stash.',
        exampleLabel: 'الإنشاء والحذف:',
        example: 'git worktree add ../hotfix main وبعد ما تخلص: git worktree remove ../hotfix.',
      },
      right: {
        icon: 'folder',
        label: '2. git submodule',
        body: 'عبارة عن مشروع Git مستقل (Repo خارجي) بتضمه جوا فولدر فرعي في مشروعك ومربوط بـ Commit محدد ثابت.',
        exampleLabel: 'عند التنزيل:',
        example: 'لو عملت clone لمشروع فيه submodules استخدم --recurse-submodules أو update --init --recursive.',
      },
    },
    guideSections: [
      {
        titleAr: 'أهم أوامر git worktree و git submodule',
        blocks: [
          {
            kind: 'heading',
            text: 'أولاً: git worktree (تشتغل على فرعين في فولدرين بنفس اللحظة)',
          },
          {
            kind: 'code',
            lines: [
              'git worktree add ../hotfix main   # افتح فرع main في فولدر ../hotfix',
              'git worktree list                 # اعرض كل الفولدرات المربوطة بالريبو',
              'git worktree remove ../hotfix     # احذف الفولدر الإضافي لما تخلص',
            ],
          },
          {
            kind: 'heading',
            text: 'ثانياً: git submodule (مشروع خارجي جوا مشروعك)',
          },
          {
            kind: 'code',
            lines: [
              'git clone --recurse-submodules <repo-url>       # نزّل المشروع ومعاه الـ submodules',
              'git submodule update --init --recursive         # لو نزلت المشروع من غير الفلاج',
            ],
          },
          {
            kind: 'summary',
            text: 'استخدم worktree لما تحتاج تفتح فرعين من نفس المشروع في نفس الوقت من غير stash. واستخدم submodule لما تضم Repo خارجي مستقل جوا مشروعك.',
          },
        ],
      },
    ],
    simTitleAr: 'محاكاة: فتح فولدر طوارئ بـ worktree والتعامل مع submodule',
    simSubtitleAr: 'شوف الفولدرات بتتفتح وتتمسح إزاي من غير ما شغلك يتأثر.',
    leftBranchName: 'فولدر الشغل الأساسي (/project)',
    rightBranchName: 'الفولدر الإضافي / الـ Submodule',
    steps: [
      {
        pill: 'شغل مفتوح',
        actor: 'عمر',
        titleAr: 'الخطوة 1: شغال في /project على feature/ui وجت مكالمة طوارئ',
        whatAr:
          'عمر فاتح نافذة المحرر على /project وشغال في feature/ui وعنده تعديلات مفتوحة وسيرفر شغال، ومش عايز يبوظ تركيزه.',
        visual: {
          kind: 'terminal',
          lines: ['# أنت جوه /project على فرع feature/ui والملفات مفتوحة'],
        },
        before: {
          left: '/project فاتح feature/ui وسيرفر شغال',
          right: 'مفيش فولدرات تانية',
        },
        after: {
          left: 'لسه مفتوح وسليم زي ما هو',
          right: 'مستنيين نفتح فولدر لطوارئ main',
        },
      },
      {
        pill: 'worktree add',
        actor: 'عمر و Git',
        titleAr: 'الخطوة 2: فتح فرع main في فولدر جنبه بـ git worktree add',
        whatAr:
          'عمر كتب git worktree add ../hotfix main. في ثانية واحدة، Git عمل فولدر جديد جنبه اسمه ../hotfix فاتح فرع main ومربوط بنفس ذاكرة الـ .git، وبكده تقدر تفتح الفرعين في نافذتين VS Code في نفس الوقت من غير ما تعمل stash!',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git worktree add ../hotfix main',
            '$ git worktree list',
            '/project  [feature/ui]',
            '/hotfix   [main]',
          ],
        },
        before: {
          left: '/project (feature/ui)',
          right: '../hotfix مش موجود',
        },
        after: {
          left: '/project لسه فاتح feature/ui من غير لمسة واحدة!',
          right: 'اتفتح فولدر ../hotfix على فرع main في نفس اللحظة!',
          rightChanged: true,
        },
      },
      {
        pill: 'تصليح الطوارئ',
        actor: 'عمر',
        titleAr: 'الخطوة 3: تصليح main جوا ../hotfix ورفع الحل',
        whatAr:
          'عمر فتح ../hotfix، صلح العطل على main وعمل commit و push — وفي نفس اللحظة نافذة feature/ui الأصلية مفتوحة وملفاتها زي ما هي!',
        visual: {
          kind: 'terminal',
          lines: [
            '$ cd ../hotfix',
            '# -am تحفظ تعديلات الملفات المتتبعة في خطوة واحدة ثم ترفع',
            '$ git commit -am "Fix urgent header" && git push',
          ],
        },
        before: {
          left: 'feature/ui مفتوح وشغال',
          right: '../hotfix مستني التصليح',
        },
        after: {
          left: 'feature/ui لسه زي ما هو بالمللي',
          right: 'الـ Hotfix اتصلح واترفع على GitHub!',
          rightChanged: true,
        },
      },
      {
        pill: 'worktree remove',
        actor: 'عمر',
        titleAr: 'الخطوة 4: إزالة فولدر الطوارئ بنضافة بـ git worktree remove',
        whatAr:
          'بعد ما عمر خلص الطوارئ، شال الفولدر المؤقت بأمر git worktree remove ../hotfix ورجع يكمل شغله في feature/ui كأن حاجة ما حصلت.',
        visual: {
          kind: 'terminal',
          lines: ['$ cd ../project', '$ git worktree remove ../hotfix'],
        },
        before: {
          left: 'feature/ui شغال',
          right: '../hotfix مفتوح',
        },
        after: {
          left: 'عمر بيكمل شغله على feature/ui عادي',
          right: '../hotfix اتشال بنضافة من الهارد ومن قائمة Git',
          rightChanged: true,
        },
      },
      {
        pill: 'إضافة Submodule',
        actor: 'خالد',
        titleAr: 'الخطوة 5: تضمين مستودع خارجي كـ Git Submodule',
        whatAr:
          'عشان التيم يشارك مكتبة تصميم خارجية جوا مشروعنا، خالد شغلت git submodule add <url> packages/ui. ده بيربط المكتبة جوا فولدر فرعي وعلى رقم Commit محدد عشان الكود ما يتغيرش فجأة.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git submodule add https://github.com/team/ui-kit.git packages/ui',
            '# اتعمل ملف .gitmodules وفولدر packages/ui مربوط بـ Commit ثابت',
          ],
        },
        before: {
          left: 'المشروع لوحده',
          right: 'مكتبة ui-kit بره المشروع',
        },
        after: {
          left: 'المشروع بقى متضمن مكتبة ui-kit في packages/ui',
          right: 'مربوطة على Commit ثابت ومضمون',
          leftChanged: true,
          rightChanged: true,
        },
      },
      {
        pill: 'تنزيل Submodule',
        actor: 'عمر',
        titleAr: 'الخطوة 6: تنزيل مشروع فيه Submodules من غير ما فولدراتها تنزل فاضية',
        whatAr:
          'لو عملت git clone عادي لمشروع فيه Submodule، فولدر packages/ui هينزل فاضي! الحل: يا تعمل git clone --recurse-submodules من الأول، يا تشغّل بعده git submodule update --init --recursive.',
        visual: {
          kind: 'terminal',
          lines: [
            '$ git clone --recurse-submodules https://github.com/team/app.git',
            '# أو لو كنت عملت clone عادي قبل كده:',
            '$ git submodule update --init --recursive',
          ],
        },
        before: {
          left: 'فولدر المشروع نزل',
          right: 'فولدر packages/ui نزل فاضي!',
        },
        after: {
          left: 'المشروع كامل',
          right: 'فولدر الـ Submodule اتملأ وجاب النسخة الصحيحة!',
          rightChanged: true,
        },
      },
    ],
    summaryLines: [
      'git worktree add ../hotfix main بيفتحلك فرع تاني في فولدر جديد جنبك فتشتغل على فرعين في نفس اللحظة، وتمسحه بـ worktree remove.',
      'git submodule بيضمن مستودع Git خارجي جوا فولدر فرعي في مشروعك ومربوط بـ Commit ثابت.',
      'لو عملت clone لمشروع فيه Submodules ونزل الفولدر فاضي، شغّل git submodule update --init --recursive.',
    ],
    mistakes: [
      {
        title: 'عمل git clone عادي لمشروع فيه Submodules ونسيان تحديثها',
        description:
          'الفولدر الفرعي هينزل فاضي! استخدم --recurse-submodules وقت الـ clone أو شغل git submodule update --init --recursive.',
      },
      {
        title: 'حذف فولدر worktree يدوياً من غير git worktree remove',
        description:
          'استخدم git worktree remove <path> عشان Git ينضف سجل الفولدر جوا .git كمان وما يسيبش بواقي.',
      },
    ],
    quiz: [
      {
        id: 'wt-q1',
        questionAr: '١) إيه هو الـ Git Submodule؟',
        options: [
          'ملف .gitignore إضافي بيشتغل بس جوه الفولدرات الفرعية',
          'مستودع Git خارجي مضمن جوه فولدر فرعي في مشروعك ومربوط بـ Commit محدد',
          'أمر مخصص لحذف الفروع المدمجة تلقائياً',
        ],
        correctIndex: 1,
        explainRightAr: 'مظبوط! الـ Submodule هو Repo جوا Repo ومربوط بنقطة Commit ثابتة.',
        explainWrongAr: 'Git Submodule معناه مستودع Git خارجي جوا فولدر فرعي من مشروعك.',
      },
      {
        id: 'wt-q2',
        questionAr:
          '٢) عملت git clone عادي لمشروع فيه Submodules فلقيت فولدراتها فاضية. تحلها بإيه؟',
        options: [
          'git submodule update --init --recursive',
          'git worktree list',
          'git stash pop',
        ],
        correctIndex: 0,
        explainRightAr: 'صح! الأمر ده بيفعّل ويسحب كل الـ Submodules جوا المشروع.',
        explainWrongAr: 'استخدم git submodule update --init --recursive لسحب وتفعيل الـ Submodules.',
      },
    ],
  },
};
