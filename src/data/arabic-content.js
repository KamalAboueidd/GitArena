import { ARABIC_CONTENT_PART_4 } from './arabic-content-part4.js';

export const ARABIC_CONTENT = {
  'introduction-to-git-and-github': {
    whyTitleAr: 'إيه المشكلة اللي Git بيحلها؟',
    introAr:
      'يعني إيه Version Control وليه Git مهم؟ ببساطة، هو إنك تتابع تغييرات مشروعك وتقدر ترجع لأي نسخة سابقة بسهولة، وكأنك ماسك تاريخ المشروع كله.',
    whyUseAr:
      'لأنه بيحافظ على شغلك من الضياع، وبيساعدك تراجع أي تغيير عملته لو حصل خطأ، وكمان بيخلي الشغل مع فريق أسهل من غير ما حد يمسح شغل التاني.',
    conceptAr:
      'تخيل إنك بتكتب كود في مشروع كبير، ومع الوقت بتعمل تعديلات كتير. لو مفيش Version Control هتضطر تعمل فولدرات زي project_final و project_final2 وتوه في النص! نظام الـ Version Control بيحل ده إنه بيحفظ تاريخ المشروع كله في مكان واحد: كل تعديل بتعمله بيتسجل كـ Commit (نقطة حفظ بتاريخها واسمك)، وتقدر ترجع لأي نقطة في ثانية. النسخة اللي على جهازك اسمها Local Repository وبتشتغل 100% Offline، أما GitHub فهو الموقع السحابي اللي بترفع عليه الـ Remote Repository عشان تحفظه وتشاركه مع فريقك بأمان.',
    practicalAr:
      'دورة عمل التعديلات في Git قبل الرفع بتمشي بالترتيب ده: Working Directory (تعديل الملفات) -> Staging Area (تجهيزها بـ git add) -> Repository (حفظها كـ Commit بـ git commit). وعشان تتأكد إن Git متثبت على جهازك، بتستخدم أمر git --version.',
    practicalStepsAr: [
      'عدّل ملفات المشروع عادي في الـ Working Directory على جهازك.',
      'جهّز الملفات اللي عايز تحفظها في الـ Staging Area بأمر git add.',
      'احفظ اللقطة في الـ Local Repository كـ Commit بأمر git commit.',
      'لما يكون فيه إنترنت، ارفع الـ Commits للـ Remote Repository على GitHub بأمر git push.',
    ],
    commandDescriptionsAr: {
      'git --version': 'يتأكد إن Git متثبت على جهازك ويعرض رقمه.',
    },
    mistakesAr: [
      {
        title: 'الخلط بين Git و GitHub',
        description:
          'Git أداة بتشتغل على جهازك Offline، أما GitHub فهو منصة أونلاين بتستضيف المشاريع. تقدر تستخدم Git لوحده من غير نت عادي.',
      },
    ],
    proTipAr:
      'فكر في كل Commit كأنه Save Point في لعبة! اعمل Commits صغيرة ومنظمة عشان لو حصلت مشكلة ترجع لأقرب نقطة بسهولة.',
  },
  'git-installation-and-setup': {
    whyTitleAr: 'ليه بنعمل الإعدادات دي قبل ما نبدأ؟',
    introAr:
      'أول خطوة قبل ما تبدأ تشتغل بـ Git هي إنك تثبته على جهازك وتعرفه باسمك وإيميلك عشان كل Commit يتسجل باسمك.',
    whyUseAr:
      'عشان من غير ما تضبط الـ user.name والـ user.email، Git مش هيرضى يسجل أي Commit، وكمان ربط الإيميل بنفس إيميل GitHub بيخلي شغلك يظهر في البروفايل بتاعك.',
    conceptAr:
      'لما بتثبت Git لأول مرة على Windows أو macOS أو Linux، بتعمل إعدادات Global مرة واحدة بس في الجهاز. أهم 3 إعدادات هما: اسمك، إيميلك، واسم الـ Default Branch (مسار العمل الرئيسي في مشروعك — وهنتعرف على الفروع بالتفصيل في درس 05) اللي يفضل تخليه main عشان يطابق GitHub.',
    practicalAr:
      'افتح الـ Terminal أو Git Bash ونفذ أوامر الـ config بالترتيب، وبعدها تأكد إن كل حاجة اتسجلت صح بأمر git config --list.',
    practicalStepsAr: [
      'ثبت Git حسب نظام التشغيل بتاعك وتأكد بأمر git --version.',
      'سجل اسمك بـ git config --global user.name.',
      'سجل إيميلك (نفس إيميل GitHub) بـ git config --global user.email.',
      'خلي مسار العمل الرئيسي (Default Branch) اسمه main بأمر git config --global init.defaultBranch main (هنفهم الفروع بالتفصيل قدام).',
    ],
    commandDescriptionsAr: {
      'git --version': 'يعرض رقم نسخة Git المتثبتة على جهازك.',
      'git config --global user.name "Your Name"': 'بيحدد اسمك اللي هيظهر على كل الـ Commits.',
      'git config --global user.email "your@email.com"': 'بيحدد إيميلك المرتبط بحساب GitHub.',
      'git config --global init.defaultBranch main': 'بيخلي اسم المسار الرئيسي الافتراضي (Default Branch) هو main بدل master.',
      'git config --list': 'بيعرض كل إعدادات Git المحفوظة حالياً.',
    },
    mistakesAr: [
      {
        title: 'استخدام إيميل مختلف عن حساب GitHub',
        description:
          'لو الإيميل مختلف، الـ Commits هتترفع عادي بس مش هتتربط بحسابك ومش هتظهر في الـ Contribution Graph.',
      },
    ],
    proTipAr:
      'لو عندك مشروع للشغل ومشروع شخصي، تقدر تغير الإيميل جوا فولدر المشروع بس لما تشيل كلمة --global من الأمر.',
  },
  'creating-and-initializing-repositories': {
    whyTitleAr: 'إزاي بنحوّل فولدر عادي لمشروع متوصل بـ GitHub؟',
    introAr:
      'عندك مشروع موبايل أبليكيشن أو موقع ويب في فولدر عادي على جهازك وعايز ترفعه على GitHub؟ هنا هتفهم كل خطوة بالتفصيل ومن غير حفظ.',
    whyUseAr:
      'لأن أي فولدر عادي على الكمبيوتر Git ما يعرفش عنه حاجة لسه. لازم الأول تهيّأه بـ git init، وتجهز ملفاتك بـ git add، وتحفظ أول نقطة بتاريخ المشروع بـ git commit، وبعدين تربطه بـ GitHub عن طريق remote.',
    conceptAr:
      'تخيل إنك خلصت شغل على مشروع جديد (مثلاً موبايل أبليكيشن أو موقع ويب) وموجود في فولدر عادي على جهازك، وعايز تبدأ ترفعه على GitHub وتشتغل عليه باحترافية. الموضوع بيمشي بالترتيب المنطقي ده:\n\n1) الأول بتفتح GitHub وتعمل Create Repository فاضي (من غير README أو ملفات جاهزة)، وبتاخد الرابط بتاعه.\n\n2) بعد كده تفتح الـ Terminal جوا فولدر مشروعك وتكتب git init. الأمر ده بيعمل فولدر مخفي اسمه .git — وده "مخ المشروع" اللي بيحوّل الفولدر العادي لـ Git Repository يقدر يراقب كل حرف بيتغير، وبيسجل كل الـ Commits والـ Branches. (أوعى تمسحه إلا لو عايز تمسح تاريخ Git كله!).\n\n3) دلوقتي Git شايف ملفاتك بس لسه ما دخلتش الحفظ. بتكتب git add: لو أول مرة أو عايز ترفع كل الملفات والتعديلات اللي عملتها مرة واحدة بتكتب git add . (النقطة معناها كل الملفات)، ولو عايز ملف واحد بس بعد تعديل معين بتكتب git add اسم_الملف. كده بتضمن إن كل التعديلات اللي اخترتها بقت جاهزة للدفع.\n\n4) بعدها بتكتب git commit -m "Initial commit" عشان تقفل اللقطة دي وتثبتها في سجل التاريخ على جهازك.\n\n5) أخيراً، كلمة remote معناها "المخزن البعيد على الإنترنت". بأمر git remote add origin <الرابط> إنت بتعرّف مشروعك إن الرابط ده على GitHub اسمه المختصر origin، وبعدها git push -u origin main بيرفع شغلك كله أونلاين (حرف -u اختصار لـ --set-upstream عشان Git يحفظ الربط ده والمرات الجاية تكتب git push بس)!',
    practicalAr:
      'شوف الترتيب العملي الكامل من أول ما يكون عندك فولدر عادي لحد ما يظهر الكود على GitHub:',
    practicalStepsAr: [
      'ادخل جوا فولدر مشروعك في الـ Terminal بأمر cd.',
      'شغل git init عشان تنشئ فولدر .git.',
      'اعمل أول Commit لملفاتك، وبعدين اربطه برابط GitHub بأمر git remote add origin.',
    ],
    commandDescriptionsAr: {
      'git init': 'بيحوّل الفولدر الحالي لـ Git Repository جديد بإنشاء فولدر مخفي اسمه .git/ يراقب كل التغييرات.',
      'git status': 'بيعرض حالة الملفات الحالية (إيه اللي اتعدل بالأحمر، وإيه اللي جاهز للحفظ بالأخضر).',
      'git remote add origin <repository-url>':
        'كلمة remote معناها مخزن بعيد على الإنترنت (GitHub)، وorigin هو الاسم المختصر الافتراضي للرابط عشان ما تكتبش الرابط الطويل كل مرة.',
      'git remote -v':
        'حرف -v اختصار لـ verbose (بالتفصيل) — بيعرضلك روابط الـ Remote المتوصلة بالمشروع للرفع (push) والسحب (fetch).',
    },
    mistakesAr: [
      {
        title: 'تشغيل git init جوا الـ Desktop أو فولدر الـ User',
        description:
          'اتأكد دايماً إنك جوا فولدر المشروع نفسه قبل ما تشغل git init عشان ما تتبعش ملفات النظام كلها بالغلط.',
      },
    ],
    proTipAr:
      'لما ترفع مشروع موجود أصلاً على جهازك، اعمل الريبو على GitHub فاضي تماماً (من غير README أو .gitignore) عشان تتجنب تعارض التاريخ في أول Push.',
  },
  'basic-git-commands': {
    whyTitleAr: 'ليه الأوامر دي هي أساس شغلك كل يوم؟',
    introAr:
      'دي الأوامر اليومية اللي هتستخدمها كل ساعة وأنت شغال: تشوف إيه اتغير، تجهز الملفات، تحفظ Commit، وتراجع التاريخ.',
    whyUseAr:
      'لأن 80% من شغلك اليومي بـ Git بيعتمد على الأوامر الأساسية دي: status و add و commit و log و diff.',
    conceptAr:
      'الدرس ده هو القلب العملي لشغلك اليومي بـ Git؛ هتفهم فيه كل الأوامر اللي بتستخدمها من أول ما تعدل ملف لحد ما تحفظه وتراجع تاريخه — وكل الأوامر دي بتكتبها وتشوف نتيجتها جوه نافذة سطر الأوامر (Terminal / Command Line Window). الفكرة كلها بتدور حوالين 3 مناطق: (1) الـ Working Directory ودي ملفات مشروعك العادية اللي بتعدل فيها، (2) الـ Staging Area ودي منطقة التجهيز اللي بتختار فيها إيه الملفات اللي جاهزة تتحفظ، و(3) الـ Local Repository وده التاريخ الدائم للـ Commits.\n\nأول ما تعدل ملفاتك، بتشغل git status في الـ Terminal عشان تشوف إيه الملفات الجديدة أو المتعدلة. ولو عايز تشوف إيه السطور اللي اتغيرت بالظبط قبل التجهيز اكتب git diff، ولو بعد ما جهزتها في الـ Staging Area اكتب git diff --staged. بعدها بتجهز كل الملفات بأمر git add . أو تحدد ملف أو أكتر في نفس السطر زي git add app.jsx index.jsx، وبعدين تحفظ اللقطة برسالة واضحة بأمر git commit -m "وصف التعديل".\n\nولما تحب تراجع التاريخ: أمر git log بيعرضلك كل الـ Commits بالتفصيل (المؤلف والتاريخ والرسالة)، وأمر git log --oneline بيختصرهم في سطر واحد لكل Commit عشان تقرأهم بسرعة، وأمر git show بيعرضلك تفاصيل وتغييرات آخر Commit بالكامل. أما لو حبيت ترجع أو تعدل ملفات: أمر git restore filename بيلغي تعديلاتك غير المحفوظة ويرجع الملف لآخر Commit، وأمر git reset HEAD filename بيطلع الملف من الـ Staging Area من غير ما يمسح تعديلاتك، وأمر git rm filename بيمسح الملف من المشروع ومن Git مع بعض، وأمر git mv old-name new-name بيغير اسم الملف أو ينقله مع الحفاظ على تاريخه.',
    practicalAr:
      'اتعود دايماً تشغل git status قبل وبعد كل خطوة، واستخدم git diff لو عايز تشوف السطور اللي اتغيرت بالظبط قبل ما تعمل Commit.',
    practicalStepsAr: [
      'شغل git status عشان تشوف الملفات المتعدلة والجديدة.',
      'ضيف الملفات بالـ git add . أو لملف معين git add filename.',
      'احفظ التغييرات بـ git commit -m "وصف التعديل".',
      'راجع التاريخ المختصر بأمر git log --oneline.',
    ],
    commandDescriptionsAr: {
      'git status': 'بيعرض الملفات المتعدلة واللي في الـ Staging Area والملفات الجديدة.',
      'git add .': 'النقطة (.) معناها كل الملفات اللي اتعدلت أو اتضافت في الفولدر الحالي دفعة واحدة لمنطقة التجهيز (Staging).',
      'git add filename': 'بيضيف ملف واحد بس محدد للـ Staging Area بدل ما يضيف كل الملفات، وكمان تقدر تكتب كذا ملف في نفس السطر بمسافة بينهم زي: git add app.jsx index.jsx.',
      'git commit -m "Initial commit"': 'حرف -m اختصار لـ message (رسالة)، بتكتب بعدها وصف التغيير بين علامات تنصيص عشان يتحفظ في تاريخ المشروع.',
      'git log': 'بيعرض تاريخ الـ Commits بالتفصيل.',
      'git log --oneline': 'بيعرض تاريخ الـ Commits بشكل مختصر سطر لكل Commit.',
      'git diff': 'بيوريك السطور اللي اتعدلت قبل ما تعمل add.',
      'git diff --staged': 'بيوريك التعديلات اللي اتعملها add ومستنية الـ Commit.',
      'git show': 'بيعرض تفاصيل وتغييرات آخر Commit.',
      'git restore filename': 'بيلغي التعديلات غير المحفوظة في ملف ويرجعه لآخر Commit.',
      'git reset HEAD filename': 'بيشيل الملف من الـ Staging Area من غير ما يمسح تعديلاتك.',
      'git rm filename': 'بيمسح ملف متتبع من المشروع ومن الـ Git Staging في خطوة واحدة.',
      'git mv old-name new-name': 'بيغير اسم الملف أو ينقله مع الحفاظ على تاريخه في Git.',
    },
    mistakesAr: [
      {
        title: 'كتابة رسائل Commit مبهمة زي "fix" أو "update"',
        description:
          'اكتب رسالة واضحة بتوصف التغيير زي "Fix navbar alignment on mobile" عشان لما ترجع للتاريخ بعد شهر تفهم عملت إيه.',
      },
    ],
    proTipAr:
      'استخدم git log --oneline دايماً لما تحب تاخد نظرة سريعة على آخر التعديلات وتجيب الـ Commit ID بسهولة.',
  },
  'working-with-github-repositories': {
    introAr:
      'اتعلم إزاي تنزل أي مشروع من GitHub لجهازك بـ git clone، وإزاي ترفع وتنزل التعديلات بـ push و pull و fetch.',
    whyUseAr:
      'عشان تقدر تشتغل على مشاريعك من أي جهاز، أو تنزل مشاريع Open Source وتشارك في تطويرها مع فريق.',
    conceptAr:
      'الـ Clone بينزل نسخة كاملة من الريبو اللي على GitHub لجهازك لأول مرة. بعد كده: git push بيرفع الـ Commits بتاعتك لـ GitHub، و git fetch بيشيك لو فيه جديد من غير ما يعدل ملفاتك، و git pull بينزل الجديد ويدمجه مع شغلك.',
    practicalAr:
      'انسخ رابط الريبو من زرار Code على GitHub (HTTPS أو SSH)، وشغل git clone في الـ Terminal، ومتنساش تدخل جوا الفولدر بأمر cd.',
    practicalStepsAr: [
      'انسخ رابط الريبو من GitHub وشغل git clone <url>.',
      'ادخل جوا الفولدر الجديد بأمر cd repo-name.',
      'قبل ما تبدأ شغل، اسحب آخر تحديثات بـ git pull origin main.',
      'بعد ما تخلص تعديلاتك وتعمل Commit، ارفعها بـ git push origin main.',
    ],
    commandDescriptionsAr: {
      'git clone <repository-url>': 'بينزل الريبو كامل من GitHub في فولدر جديد على جهازك.',
      'git push origin main': 'بيرفع الـ Commits المحلية لفرع main على GitHub.',
      'git pull origin main': 'بينزل أحدث تعديلات من GitHub ويدمجها في جهازك.',
      'git fetch': 'بيجيب أخبار التحديثات من GitHub من غير ما يلمس ملفاتك.',
    },
    mistakesAr: [
      {
        title: 'نسيان الدخول جوا الفولدر بعد git clone',
        description:
          'أمر clone بيعمل فولدر جديد باسم المشروع. لازم تكتب cd اسم_الفولدر قبل ما تشغل أي أمر Git تاني.',
      },
    ],
    proTipAr:
      'اعمل git pull origin main قبل ما تبدأ تكتب كود كل يوم، عشان تتأكد إنك شغال على أحدث نسخة من المشروع.',
  },
  'git-branches': {
    whyTitleAr: 'ليه بنعمل Branches بدل ما نعدل في الأساسي؟',
    introAr:
      'الـ Branch هو مسار تطوير منفصل بيسمحلك تبني ميزة جديدة أو تصلح مشكلة من غير ما تبوظ الكود الأساسي في main.',
    whyUseAr:
      'عشان الكود اللي في main يفضل دايماً شغال ومستقر، وأي تجربة أو ميزة نص خلصانة تفضل معزولة في Branch لوحدها.',
    conceptAr:
      'تخيل إن main هو الطريق السريع الأساسي اللي عليه النسخة الشغالة من الموقع. لما تحب تضيف ميزة جديدة (مثلاً صفحة Login) أو تجرب فكرة، بدل ما تعدل على الطريق الرئيسي وتعرضه للعطل، بتفتح حارة جانبية مستقلة (Branch) تاخد نسخة من الكود وتشتغل فيها براحتك. لو غلطت، main سليم 100%! ولما تخلص وتختبر شغلك، بتدمجه (Merge) تاني في main وتمسح الحارة الجانبية. الميزة في Git إن الـ Branch خفيف جداً وبيتعمل في جزء من الثانية لأنه مجرد مؤشر (Pointer) بيشاور على آخر Commit.',
    practicalAr:
      'استخدم git switch -c <branch-name> (واستبدل <branch-name> باسم الميزة اللي بتشتغل عليها، زي feature-login) عشان تعمل Branch جديد وتتنقل ليه في خطوة واحدة، ولما تخلص ارجع لـ main واعمل git merge.',
    practicalStepsAr: [
      'اعمل Branch جديد واتنقل ليه فوراً: git switch -c feature-login (حيث feature-login هو اسم الميزة أو البرانش، تقدر تغيره لأي اسم يناسب شغلك).',
      'اشتغل واعمل Commits عادي جوا البرانش الجديد.',
      'لما تخلص، ارجع للـ main بأمر git switch main.',
      'ادمج شغلك في main بأمر git merge feature-login وامسح البرانش بأمر git branch -d feature-login.',
    ],
    commandDescriptionsAr: {
      'git branch': 'بيعرض كل الـ Branches الموجودة وبيعلم على البرانش الحالي.',
      'git branch feature-login': 'بينشئ Branch جديد باسم feature-login (مثال لاسم الميزة) من غير ما ينقلك ليه.',
      'git switch feature-login': 'بينقلك لـ Branch موجود بالفعل اسمه feature-login (الأمر الحديث).',
      'git checkout feature-login': 'الأمر الكلاسيكي للتنقل لـ Branch اسمه feature-login (أو checkout -b للإنشاء).',
      'git switch -c feature-login': 'بينشئ Branch جديد باسم feature-login (مثال لاسم الميزة) وينقلك ليه في أمر واحد.',
      'git branch -m new-name': 'بيغير اسم البرانش الحالي للاسم الجديد new-name.',
      'git branch -d feature-login': 'بيمسح Branch اسمه feature-login بعد ما يكون اتدمج خلاص.',
      'git merge feature-login': 'بيدمج تعديلات برانش feature-login جوا البرانش الحالي.',
      'git cherry-pick <commit-id>': 'بينقل Commit واحد محدد من برانش تاني للبرانش الحالي.',
    },
    mistakesAr: [
      {
        title: 'محاولة مسح البرانش وأنت واقف جواه',
        description:
          'Git مش هيسمحلك تمسح البرانش اللي أنت شغال عليه حالياً. لازم ترجع لـ main الأول بـ git switch main وبعدين تمسحه.',
      },
    ],
    proTipAr:
      'سمي الـ Branches بأسماء واضحة زي feature/login أو fix/header عشان تعرف وظيفة كل برانش من اسمه.',
  },
  'git-merge-and-conflict-basics': {
    introAr:
      'تخيل إنك خلصت شغلك على برانش جانبي وعايز تجمعه مع الشغل الرئيسي. هنا هتفهم بهدوء إزاي Git بيدمج البرانشات، وإمتى بيحصل التعارض (Conflict)، وإزاي تحله خطوة بخطوة من غير قلق.',
    whyUseAr:
      'في أي مشروع حقيقي، أنت وزميلك بتشتغلوا في نفس الوقت على برانشات مختلفة. الـ Merge هو الطريقة اللي بتجمع بيها شغل الفريق كله في نسخة واحدة شغالة، وفهم الـ Conflict بيخليك تحل أي تعارض في ثواني بدل ما تخاف منه.',
    conceptAr:
      'احكيها لنفسك كأنها قصة بسيطة:\nأنت عملت برانش جديد اسمه feature-login عشان تبني صفحة تسجيل الدخول، وزميلك شغال في نفس الوقت على main.\n\n١) الدمج السريع (Fast-Forward Merge):\nلو زميلك ما عملش أي Commits جديدة على main وأنت خلصت شغلك، هنا الطريق فاضي! Git ببساطة بيحرك مؤشر main لقدام عشان يقف على آخر Commit عندك. مفيش أي تعارض ولا مجهود.\n\n٢) الدمج الثلاثي (Three-Way Merge):\nلو زميلك عمل Commits جديدة على main في نفس الوقت اللي أنت كنت شغال فيه على feature-login، كده بقى فيه طريقين مختلفين. Git بيجمع آخر نسخة في main مع آخر نسخة في feature-login ويعمل Commit جديد يربطهم ببعض.\n\n٣) إمتى بيحصل الـ Merge Conflict (التعارض)؟\nلو أنت عدّلت سطر رقم 10 في ملف app.js، وزميلك برضه عدّل نفس سطر رقم 10 في نفس الملف app.js! هنا Git بيقف ويسألك: "أنا مش عارف أختار تعديلك ولا تعديله، اختار أنت بنفسك!".\n\nجوا الملف هتلاقي Git حطلك 3 علامات:\n• <<<<<<< HEAD : ده الكود بتاعك اللي في البرانش الحالي.\n• ======= : خط فاصل بين الكودين.\n• >>>>>>> feature-login : ده الكود اللي جاي من البرانش التاني.',
    practicalAr:
      'لما يظهر Conflict ما تتخضش! افتح الملف، اختار الكود الصح (بتاعك أو بتاع زميلك أو الاتنين)، امسح علامات <<<<<<< و ======= و >>>>>>>، وبعدين احفظ الملف واعمل git add . ثم git commit.',
    practicalStepsAr: [
      'ارجع للبرانش الرئيسي (git switch main) وشغّل git merge feature-login عشان تبدأ الدمج.',
      'لو ظهرلك CONFLICT، شغّل git status عشان تشوف اسم الملف اللي فيه التعارض (هتلاقي جنبه both modified).',
      'افتح الملف في VS Code: هتلاقي الكودين محطوطين فوق بعض. اختار الكود اللي محتاجه وامسح سطور <<<<<<< و ======= و >>>>>>> تماماً.',
      'احفظ الملف، وبعدين بلّغ Git إنك حليت المشكلة بأمر git add . ثم اقفل الدمج بأمر git commit -m "Resolve merge conflict".',
    ],
    commandDescriptionsAr: {
      'git merge branch-name': 'بيدمج البرانش اللي اسمه branch-name (مثلاً feature-login) جوا البرانش اللي أنت واقف عليه دلوقتي.',
      'git status': 'بيوريك حالة الدمج دلوقتي، ولو فيه تعارض بيكتبلك اسم الملف وجنبه both modified.',
      'git add .': 'بعد ما تمسح علامات التعارض وتظبط الملف، الأمر ده بيقول لـ Git: "أنا خلاص صلحت الملف ده".',
      'git commit -m "Resolve merge conflict"': 'بيقفل عملية الدمج بشكل رسمي ويسجلها في تاريخ المشروع.',
      'git rebase main': 'تخيل إنك بدل ما تدمج شغلك في main وتعمل نقطة دمج، بتشيل الـ Commits بتاعتك وتحطها فوق آخر تحديث في main في خط واحد نضيف ومستقيم (معلومة إضافية للمستوى المتوسط).',
    },
    mistakesAr: [
      {
        title: 'نسيان مسح علامات <<<<<<< أو ======= أو >>>>>>> من الكود',
        description:
          'لو سبت العلامات دي جوا الملف وعملت Commit، الكود هيبوظ ويعمل Syntax Error. اتأكد إنك مسحتهم كلهم قبل ما تحفظ.',
      },
      {
        title: 'الذعر ومحاولة مسح الريبو لما يظهر Conflict',
        description:
          'الـ Conflict مش Error! ده مجرد سؤال من Git عشان تختار الكود الصح. ولو حاسس إنك اتلخبطت، اكتب git merge --abort وهترجع زي ما كنت قبل الدمج فوراً.',
      },
    ],
    proTipAr:
      'لو حسيت إن الـ Merge اتلخبط منك وعايز تلغيه وترجع زي ما كنت قبل ما تبدأ، شغل git merge --abort وهيرجعك فوراً بأمان.',
  },
  'working-with-remote-repositories': {
    introAr:
      'اتعلم تدير روابط الـ Remote زي origin، وتغير الرابط من HTTPS لـ SSH، وتحدث مشروعك بأمان.',
    whyUseAr:
      'عشان ساعات بتحتاج تربط مشروعك بريبو جديد، أو تغير رابط GitHub من HTTPS لـ SSH من غير ما تعيد المشروع من الأول.',
    conceptAr:
      'الـ Remote هو مجرد اسم مختصر لرابط الريبو على GitHub، والاسم الافتراضي دايماً هو origin. تقدر تشوف الروابط أو تعدلها أو تمسحها في أي وقت من غير ما تأثر على ملفاتك المحلية.',
    practicalAr:
      'استخدم git remote -v للمراجعة، و git remote set-url لو عايز تغير الرابط، و git fetch لو عايز تشوف التحديثات قبل ما تدمجها.',
    practicalStepsAr: [
      'تأكد من الروابط المتوصلة بأمر git remote -v.',
      'لتغيير الرابط استخدم git remote set-url origin <new-url>.',
      'اسحب التحديثات بأمر git pull origin main أو شيك عليها الأول بـ git fetch origin.',
    ],
    commandDescriptionsAr: {
      'git remote -v': 'بيعرض أسماء وروابط الـ Remotes المتصلة بالمشروع.',
      'git remote add origin <url>': 'بيربط الريبو المحلي برابط GitHub جديد.',
      'git remote set-url origin <url>': 'بيعدل رابط origin الحالي (ممتاز للتحويل لـ SSH).',
      'git remote remove origin': 'بيفصل رابط origin من المشروع المحلي.',
      'git fetch origin': 'بينزل معلومات التحديثات الجديدة من غير دمج.',
      'git pull origin main': 'بينزل التحديثات ويدمجها في فرع main.',
      'git push origin main': 'بيرفع التعديلات المحلية لفرع main على GitHub.',
    },
    mistakesAr: [
      {
        title: 'كتابة git remote add origin مرتين',
        description:
          'لو ظهرلك "remote origin already exists"، استخدم git remote set-url origin بدل add.',
      },
    ],
    proTipAr:
      'في أول مرة ترفع فيها برانش، اكتب git push -u origin main؛ حرف -u اختصار لـ --set-upstream (بيحفظ الربط بين الفرع المحلي والفرع على GitHub)، فبعد كده تقدر تكتب git push و git pull بس من غير باقي الأمر.',
  },
  'github-collaboration-and-forking': {
    introAr:
      'إزاي تشتغل مع فريق أو تساهم في مشاريع Open Source على GitHub باستخدام Fork و Upstream ودعوة الـ Collaborators.',
    whyUseAr:
      'لأن في مشاريع الـ Open Source مش معاك صلاحية ترفع مباشرة على ريبو غيرك؛ فبتاخد نسخة (Fork) في حسابك، تعدل براحتك، وبعدين تبعت Pull Request.',
    conceptAr:
      'الفرق بين Fork و Clone بسيط: الـ Fork بيعمل نسخة من الريبو جوا حسابك على GitHub، أما الـ Clone فبينزل الريبو من GitHub لجهازك. ولما تعمل Fork، بنضيف رابط الريبو الأصلي باسم upstream عشان نفضل نسحب منه أحدث التحديثات.',
    practicalAr:
      'اضغط Fork على GitHub، اعمل Clone لنسختك، ضيف الـ upstream بـ git remote add upstream، واشتغل دايماً على Feature Branch.',
    practicalStepsAr: [
      'اعمل Fork للريبو على GitHub، وبعدين git clone لنسختك على جهازك.',
      'اربط الريبو الأصلي كـ upstream بأمر git remote add upstream <original-url>.',
      'اسحب تحديثات الريبو الأصلي بأمر git fetch upstream && git merge upstream/main.',
      'ارفع تعديلاتك على حسابك (origin) وافتح Pull Request للريبو الأصلي.',
    ],
    commandDescriptionsAr: {
      'git remote add upstream <original-url>': 'بيربط الريبو الأصلي باسم upstream عشان تحدث نسختك منه.',
      'git fetch upstream': 'بيجيب أحدث الـ Commits من الريبو الأصلي.',
      'git merge upstream/main': 'بيدمج تحديثات الريبو الأصلي في برانش main عندك.',
    },
    mistakesAr: [
      {
        title: 'الشغل مباشرة على main في الريبو المعمول له Fork',
        description:
          'اعمل Branch جديد لكل تعديل في الـ Fork بتاعك عشان تفضل نسخة main نظيفة وسهلة التحديث من upstream.',
      },
    ],
    proTipAr:
      'لو شغال مع فريقك في مشروع خاص، ضيفهم من Settings -> Collaborators عشان يقدروا يرفعوا Branches مباشرة من غير Fork.',
  },
  'github-pull-requests': {
    introAr:
      'الـ Pull Request (PR) هو قلب الشغل الجماعي على GitHub: بتعرض فيه تعديلاتك عشان زمايلك يراجعوها قبل ما تندمج في main.',
    whyUseAr:
      'عشان بيمنع دخول أخطاء مباشرة على الكود الأساسي، وبيدي فرصة لمراجعة الكود (Code Review) والمناقشة قبل الدمج.',
    conceptAr:
      'الفرق بين git merge والـ Pull Request إن merge ده أمر محلي على جهازك، أما الـ PR فهو ميزة على GitHub بتضيف خطوة المراجعة، والتعليقات على السطور، والموافقة (Approve) قبل ما الكود يندمج في main.',
    practicalAr:
      'ارفع البرانش بتاعك على GitHub، افتح صفحة الريبو، واضغط Compare & pull request عشان تفتح طلب المراجعة.',
    practicalStepsAr: [
      'ارفع البرانش الجديد: git push -u origin feature-login.',
      'افتح الريبو على GitHub واضغط Compare & pull request.',
      'اكتب عنوان ووصف واضح للتغييرات واطلب مراجعة زمايلك.',
      'بعد الموافقة (Approve)، اضغط Merge pull request.',
    ],
    commandDescriptionsAr: {
      'git push -u origin feature-login': 'بيرفع البرانش الجديد لـ GitHub عشان تفتح منه Pull Request.',
    },
    mistakesAr: [
      {
        title: 'فتح Pull Request ضخم فيه 50 ملف متغير',
        description:
          'الـ PRs الصغيرة اللي بتركز على ميزة واحدة بتتراجع أسرع وبتقلل جداً من احتمالية الـ Merge Conflicts.',
      },
    ],
    proTipAr:
      'لو كتبت "Closes #12" جوا وصف الـ Pull Request، GitHub هيقفل Issue رقم 12 أوتوماتيك أول ما الـ PR يندمج!',
  },
  'github-issues-and-discussions': {
    introAr:
      'نظم شغلك ومشاكل المشروع على GitHub باستخدام Issues للمهام والـ Bugs، و Discussions للأسئلة والأفكار المفتوحة.',
    whyUseAr:
      'عشان بدل ما المهام والشكاوى تضيع في الشات، كل Bug أو Feature بيبقى له رقم وتاريخ ومسؤول محدد.',
    conceptAr:
      'GitHub Issues معمولة للمهام القابلة للتنفيذ والتقفيل (زي Bug أو ميزة جديدة)، وبتتنظم بـ Labels و Milestones. تقدر كمان تربطها بـ GitHub Projects عشان تديرها على لوحة Kanban (Todo / In Progress / Done). أما Discussions فهي ساحة نقاش وأسئلة عامة.',
    practicalAr:
      'لما تلاقي Bug، افتح Issue جديدة، اكتب خطوات تكرار المشكلة، وحطلها Label زي bug، وحدد Milestone للإصدار الجاي.',
    practicalStepsAr: [
      'افتح تبويب Issues واضغط New Issue.',
      'اكتب عنوان واضح وتفاصيل المشكلة أو الميزة المطلوبة.',
      'حدد Assignee (الشخص المسؤول) و Labels (زي bug أو enhancement).',
      'اقفل الـ Issue لما تتحل أو اربطها بـ Pull Request.',
    ],
    mistakesAr: [
      {
        title: 'استخدام Issues لأسئلة الدعم العام',
        description:
          'خلي الـ Issues للمشاكل والمهام الحقيقية، واستخدم Discussions لأي أسئلة أو اقتراحات عامة.',
      },
    ],
    proTipAr:
      'تقدر تعمل Issue Templates جاهزة في المشروع عشان أي حد يبلغ عن Bug يلتزم بكتابة التفاصيل المهمة.',
  },
  'readme-and-gitignore': {
    introAr:
      'ملف README.md هو واجهة مشروعك على GitHub، وملف .gitignore هو الحارس اللي بيمنع رفع الملفات السرية والتقيلة.',
    whyUseAr:
      'عشان أي حد يفتح مشروعك يفهم بيشتغل إزاي من الـ README، وعشان ما ترفعش كلمات السر (.env) أو node_modules بالغلط.',
    conceptAr:
      'ملف README.md بيتكتب بلغة Markdown وبيظهر أوتوماتيك في الصفحة الرئيسية للريبو. أما .gitignore فبتكتب فيه أسماء الملفات والفولدرات اللي Git يتجاهلها تماماً زي node_modules/ و .env و dist/.',
    practicalAr:
      'اعمل ملف .gitignore في بداية أي مشروع قبل أول Commit، وحط فيه .env و node_modules/ عشان تحمي مفاتيح الـ API بتاعتك.',
    practicalStepsAr: [
      'أنشئ ملف باسم .gitignore في جذر المشروع.',
      'اكتب جواه الفولدرات التقيلة والملفات السرية (node_modules/, .env, dist/).',
      'أنشئ ملف README.md يشرح فكرة المشروع وخطوات تشغيله.',
    ],
    commandDescriptionsAr: {
      'git rm --cached .env': 'بيوقف تتبع ملف .env لو كنت رفعته بالغلط من غير ما يمسحه من جهازك.',
    },
    mistakesAr: [
      {
        title: 'إضافة .gitignore بعد ما تكون عملت Commit لـ .env أو node_modules',
        description:
          'ملف .gitignore بيتجاهل الملفات الجديدة بس. لو الملف اتعمله Commit قبل كده، لازم تشيله الأول بأمر git rm --cached.',
      },
    ],
    proTipAr:
      'اعمل ملف .env.example وارفع فيه أسماء المتغيرات فاضية (من غير القيم السرية) عشان زمايلك يعرفوا إيه المطلوب لتشغيل المشروع.',
  },
  'undoing-changes-and-fixing-mistakes': {
    introAr:
      'غلطت في تعديل أو عملت Commit بدري؟ هنا هتتعلم ترجع خطوة لورا بأمان سواء قبل الـ Commit أو بعده.',
    whyUseAr:
      'عشان أكبر ميزة في Git إنك تقدر تصلح غلطاتك من غير ما تضيع شغلك، بس لازم تختار الأمر الصح حسب المرحلة.',
    conceptAr:
      'لو التعديل لسه على جهازك: git restore بيرجع الملف. لو في الـ Staging Area: git restore --staged بيشيله. لو عملت Commit ولسه ما رفعتهوش: git reset أو git commit --amend. لو رفعته على GitHub خلاص: استخدم git revert عشان تعكس التغيير بأمان.',
    practicalAr:
      'افتكر القاعدة الذهبية: استعمل reset في شغلك المحلي قبل الـ Push، واستعمل revert لأي Commit اترفع خلاص عشان ما تبوظش تاريخ الفريق.',
    practicalStepsAr: [
      'لإلغاء تعديل في ملف قبل git add: استخدم git restore filename.',
      'لإخراج ملف من الـ Staging Area: استخدم git restore --staged filename.',
      'لتعديل رسالة آخر Commit محلي: استخدم git commit --amend.',
      'لعكس Commit اترفع على GitHub: استخدم git revert <commit-id>.',
    ],
    commandDescriptionsAr: {
      'git restore filename': 'بيلغي تعديلاتك في الملف ويرجعه لآخر Commit.',
      'git restore --staged filename': 'بيطلع الملف من الـ Staging Area من غير ما يمسح شغلك.',
      'git commit --amend': 'بيعدل رسالة أو محتوى آخر Commit محلي.',
      'git revert <commit-id>': 'بيعمل Commit جديد يعكس تأثير Commit قديم بأمان.',
      'git reset --soft HEAD~1': 'بيلغي آخر Commit وبيسيب التغييرات جاهزة في الـ Staging Area.',
      'git reset --mixed HEAD~1': 'بيلغي آخر Commit وبيسيب التغييرات في ملفاتك عادي.',
      'git reset --hard HEAD~1': 'تحذير: بيمسح آخر Commit وكل التغييرات نهائياً من جهازك.',
    },
    mistakesAr: [
      {
        title: 'استخدام git reset --hard بتسرع',
        description:
          'خيار --hard بيمسح تعديلاتك نهائياً من الجهاز. استخدم --soft أو --mixed إلا لو متأكد 100% إنك مش عايز الكود.',
      },
    ],
    proTipAr:
      'استخدم git revert دايماً على الـ Branches المشتركة زي main عشان ما تسببش تعارض مع زمايلك.',
  },
  'git-stash': {
    introAr:
      'شغال في ميزة نص خلصانة ومحتاج تتنقل لبرانش تاني بسرعة؟ git stash بيشيل تعديلاتك على الرف مؤقتاً وترجع تلاقيها زي ما هي.',
    whyUseAr:
      'عشان بدل ما تضطر تعمل Commit لكود مش شغال أو ناقص، تقدر تخبيه مؤقتاً وتنظف مساحة شغلك في ثانية.',
    conceptAr:
      'تخيل الـ Stash كأنه درج مكتب مؤقت: بتحط فيه الورق اللي لسه ما خلصش بـ git stash، وتقفل شغلك على برانش تاني، ولما ترجع بتطلع الورق تاني بـ git stash pop.',
    practicalAr:
      'اعمل git stash قبل ما تغير البرانش، ولما ترجع شغل git stash pop عشان ترجع تعديلاتك وتمسحها من قائمة الـ Stash.',
    practicalStepsAr: [
      'خبي التعديلات المؤقتة بأمر git stash.',
      'اتنقل للبرانش التاني، خلص شغلك، وارجع لبرانشك الأصلي.',
      'رجع تعديلاتك بأمر git stash pop (أو git stash apply لو عايز تحتفظ بنسخة في الـ Stash).',
    ],
    commandDescriptionsAr: {
      'git stash': 'بيخبي التعديلات المؤقتة وينظف الـ Working Directory.',
      'git stash push -m "WIP navbar"': 'بيخزن Stash باسم واضح أو لملف معين بس.',
      'git stash list': 'بيعرض كل الحاجات المخزنة في الـ Stash.',
      'git stash apply': 'بيرجع آخر Stash ويسيبه محفوظ في القائمة.',
      'git stash pop': 'بيرجع آخر Stash ويمسحه من القائمة.',
      'git stash drop': 'بيمسح آخر Stash من غير ما يطبقه.',
      'git stash clear': 'تحذير: بيمسح كل الـ Stashes المحفوظة مرة واحدة نهائياً.',
    },
    mistakesAr: [
      {
        title: 'نسيان إن الملفات الجديدة (Untracked) مش بتتخزن تلقائياً',
        description:
          'الملفات الجديدة اللي عمرها ما اتعملها git add مش بتدخل في git stash العادي. استخدم git stash -u عشان تشملها.',
      },
    ],
    proTipAr:
      'سمي الـ Stash بتاعك بأمر git stash push -m "navbar wip" عشان تفتكر جواه إيه لما تفتح git stash list.',
  },
  'git-tags-and-releases': {
    introAr:
      'علّم الإصدارات المهمة في مشروعك زي v1.0.0 باستخدام Git Tags، وانشرها كـ Releases جاهزة للتحميل على GitHub.',
    whyUseAr:
      'عشان تقدر ترجع لأي نسخة أطلقتها للمستخدمين في أي وقت وتنشر ملاحظات الإصدار (Changelog) بشكل منظم.',
    conceptAr:
      'الـ Tag هو علامة ثابتة بتتحط على Commit معين (زي v1.0.0) ومش بتتحرك مع الوقت زي الـ Branch. الـ Tags بتتعمل محلياً الأول ومحتاجة أمر Push مخصوص عشان توصل لـ GitHub وتعمل منها Release.',
    practicalAr:
      'اعمل Tag برقم الإصدار بأمر git tag v1.0.0، وارفعه لـ GitHub بأمر git push origin v1.0.0.',
    practicalStepsAr: [
      'اقف على الـ Commit المستهدف واكتب git tag v1.0.0.',
      'ارفع الـ Tag لـ GitHub بأمر git push origin v1.0.0.',
      'على GitHub افتح قسم Releases واعمل Draft a new release بالـ Tag ده.',
    ],
    commandDescriptionsAr: {
      'git tag': 'بيعرض كل الـ Tags الموجودة في المشروع.',
      'git tag v1.0.0': 'بينشئ Lightweight Tag سريع على الـ Commit الحالي.',
      'git tag -a v1.0.0 -m "Release v1.0.0"': 'بينشئ Annotated Tag كامل باسم المؤلف والتاريخ ورسالة الإصدار.',
      'git tag -d v1.0.0': 'بيمسح Tag من جهازك المحلي.',
      'git push origin v1.0.0': 'بيرفع Tag معين لـ GitHub.',
      'git push origin --tags': 'بيرفع كل الـ Tags المحلية مرة واحدة لـ GitHub.',
    },
    mistakesAr: [
      {
        title: 'الاعتماد على git push العادي لرفع الـ Tags',
        description:
          'أمر git push مش بيرفع الـ Tags تلقائياً؛ لازم تكتب git push origin --tags أو ترفع اسم الـ Tag.',
      },
    ],
    proTipAr:
      'اتبع نظام Semantic Versioning (MAJOR.MINOR.PATCH) زي v1.2.0 عشان ترتيب الإصدارات يكون واضح للجميع.',
  },
  'github-authentication': {
    introAr:
      'اربط جهازك بحساب GitHub بأمان باستخدام Personal Access Token (HTTPS) أو مفتاح SSH من غير ما تكتب باسورد كل شوية.',
    whyUseAr:
      'عشان GitHub وقف تسجيل الدخول بكلمة سر الحساب العادية في الـ Terminal، ولازم تستخدم Token أو SSH Key.',
    conceptAr:
      'عندك طريقتين للربط: HTTPS مع Personal Access Token (سهل وسريع وبيتحفظ في Credential Manager)، أو SSH Keys (مفتاح عام بترفعوا على GitHub ومفتاح خاص بيفضل على جهازك وبيدخلك أوتوماتيك).',
    practicalAr:
      'لو هتستخدم SSH، اعمل مفتاح جديد بأمر ssh-keygen، ضيف ملف الـ .pub في إعدادات GitHub، واختبر الاتصال بأمر ssh -T git@github.com.',
    practicalStepsAr: [
      'ولد مفتاح SSH بأمر ssh-keygen -t ed25519 -C "your@email.com".',
      'انسخ محتوى ملف المفتاح العام (id_ed25519.pub).',
      'ضيفه في GitHub -> Settings -> SSH and GPG keys.',
      'اختبر الاتصال بأمر ssh -T git@github.com.',
    ],
    commandDescriptionsAr: {
      'ssh-keygen -t ed25519 -C "your@email.com"': 'بينشئ مفتاح SSH حديث وآمن على جهازك.',
      'ssh -T git@github.com': 'بيختبر إن GitHub اتعرف على مفتاح الـ SSH بتاعك بنجاح.',
    },
    mistakesAr: [
      {
        title: 'مشاركة المفتاح الخاص أو الـ Token مع أي حد',
        description:
          'المفتاح اللي بترفعوا على GitHub هو الـ .pub بس! أوعى تشارك ملف id_ed25519 أو تكتب الـ Token جوا الكود.',
      },
    ],
    proTipAr:
      'بعد ما تظبط الـ SSH، اتأكد إن رابط الريبو بيبدأ بـ git@github.com:... مش https:// عشان يشتغل بالمفتاح أوتوماتيك.',
  },
  'common-git-errors-and-solutions': {
    introAr:
      'تجميعة لأشهر 10 رسائل خطأ بتقابل المبتدئين في Git و GitHub، وليه بتحصل، والحل المباشر لكل واحدة.',
    whyUseAr:
      'عشان بدل ما تضيع وقت في البحث كل مرة يطلعلك Error أحمر في الـ Terminal، تلاقي السبب والحل في ثانية هنا.',
    conceptAr:
      'معظم أخطاء Git سببها بسيط: يا إما رابط غلط (Repository not found)، يا إما صلاحيات (Permission denied)، يا إما GitHub عنده تعديلات جديدة لسه ما عملتلهاش pull قبل الـ push (Rejected push).',
    practicalAr:
      'اقرأ رسالة الخطأ في الجدول اللي تحت، وشوف الأمر المقابل ليها ونفذه بالهدوء. دايماً اقرأ سطر الـ hint اللي Git بيكتبه تحت الخطأ.',
    practicalStepsAr: [
      'لو ظهر Rejected Push: اعمل git pull origin main الأول وبعدها git push.',
      'لو ظهر Detached HEAD: ارجع لبرانشك بأمر git switch main.',
      'لو ظهر Unrelated Histories: شغل git pull origin main --allow-unrelated-histories.',
    ],
    commandDescriptionsAr: {
      'git pull origin main --allow-unrelated-histories':
        'بيدمج تاريخين مختلفين لما تربط مشروع محلي بريبو فيه ملفات على GitHub.',
      'git switch main': 'بيخرجك من حالة Detached HEAD ويرجعك للبرانش الأساسي.',
    },
    mistakesAr: [
      {
        title: 'استخدام git push --force لحل رفض الـ Push',
        description:
          'أمر --force بيمسح تاريخ GitHub وبيكتب مكانه، وده ممكن يضيع شغل زمايلك. اعمل pull الأول دايماً.',
      },
    ],
    proTipAr:
      'اقرأ سطر الـ "hint:" اللي Git بيطبعه تحت أي Error—غالباً بيكتبلك الأمر الصحيح بالظبط!',
  },
  'common-git-workflows': {
    introAr:
      'وصفات عملية جاهزة من الألف للياء: تبدأ مشروع جديد، ترفع مشروع موجود، أو تشتغل مع فريق بـ Branches و Pull Requests.',
    whyUseAr:
      'عشان تربط كل الأوامر اللي اتعلمتها في خطوات حقيقية تطبقها في مشاريعك من أول يوم.',
    conceptAr:
      'الشغل الاحترافي بيمشي بنمط ثابت: لوحدك بتعمل init -> add -> commit -> push. ومع فريق بتسحب آخر تحديث من main، تفتح Branch جديد، تشتغل وترفع، وتفتح Pull Request.',
    practicalAr:
      'انسخ أي Workflow من الوصفات اللي تحت وطبقها خطوة بخطوة في مشروعك الجاي.',
    practicalStepsAr: [
      'لرفع مشروع جديد: init -> add . -> commit -> remote add -> push -u origin main.',
      'للشغل اليومي: pull -> edit -> add . -> commit -> push.',
      'للشغل مع فريق: switch main -> pull -> switch -c feature -> commit -> push -> PR.',
    ],
    commandDescriptionsAr: {
      'git switch -c feature/my-feature': 'بيبدأ برانش نظيف لميزة جديدة من أحدث نسخة.',
      'git push -u origin feature/my-feature': 'بيرفع البرانش لـ GitHub عشان تفتح Pull Request.',
    },
    mistakesAr: [
      {
        title: 'إنشاء Branch جديد من نسخة قديمة من main',
        description:
          'دايماً اعمل git switch main و git pull origin main قبل ما تفتح أي Branch جديد عشان تبدأ على نضيف.',
      },
    ],
    proTipAr:
      'خليها عادة يومية: أول أمر تكتبه الصبح قبل أي كود هو git pull origin main!',
  },
  ...ARABIC_CONTENT_PART_4,
};

