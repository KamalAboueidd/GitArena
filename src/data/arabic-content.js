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
      'هنا هتتعلم إزاي تتعامل مع أي مشروع موجود على GitHub: تنزله لأول مرة على جهازك بـ git clone، وتتابع تحديثات فريقك بـ fetch و pull، وترفع شغلك بـ push بخطوات واضحة للمبتدئين.',
    whyUseAr:
      'عشان Git لوحده على جهازك، لكن الشغل الحقيقي بيحصل على GitHub! لما تربط جهازك بـ GitHub، تقدر تفتح مشروعك من أي لابتوب، وتحمي كودك لو الهارد اتحرق، وتشتغل مع فريقك في نفس المشروع.',
    conceptAr:
      'احكيها كأنها قصة بسيطة:\nعندك نسخة من المشروع مرفوعة على السحابة (GitHub)، وأنت قاعد قدام جهازك عايز تشتغل عليها.\n\n١) git clone <url> (تنزيل لأول مرة):\nلو المشروع ده مش على جهازك أصلاً، بتنسخ رابطه من زرار Code الأخضر على GitHub وتعمله Clone. Git بينزلك المشروع كله (الملفات + تاريخ الـ Commits كلها) جوا فولدر جديد باسم المشروع.\n\n٢) الفرق بين git fetch و git pull:\n• git fetch: عامل زي ما تبص من الشباك وتشوف زمايلك رفعوا إيه جديد على GitHub — بيجيبلك أخبار التحديثات بس من غير ما يغير أي حرف في ملفاتك.\n• git pull: بينزل التحديثات الجديدة ويدمجها فوراً في ملفاتك الحالية (يعني git pull = git fetch + git merge).\n\n٣) git push origin main (رفع شغلك):\nبعد ما تعدل ملفاتك وتعمل git add ثم git commit محلياً، الـ Commit ده لسه على جهازك بس! لما تكتب git push، بتبعته لـ GitHub عشان الكل يشوفه.',
    practicalAr:
      'انسخ رابط الريبو من زرار Code على GitHub (HTTPS أو SSH)، شغل git clone في الـ Terminal، ومتنساش خطوة cd اسم_الفولدر عشان تدخل جواه قبل ما تبدأ تكتب أي أمر تاني.',
    practicalStepsAr: [
      'افتح صفحة الريبو على GitHub، اضغط على زرار Code الأخضر وانسخ الرابط، وبعدين اكتب git clone <url>.',
      'أمر clone عمل فولدر جديد! ادخل جواه فوراً بأمر cd repo-name (بدّل repo-name باسم المشروع).',
      'قبل ما تبدأ تعدل في أي ملف، اسحب آخر تحديثات زمايلك بأمر git pull origin main.',
      'بعد ما تخلص تعديل وتعمل git add . ثم git commit -m "رسالة واضحة"، ارفع شغلك بـ git push origin main.',
    ],
    commandDescriptionsAr: {
      'git clone <repository-url>': 'بينزل المشروع كامل بكل تاريخه من GitHub جوا فولدر جديد على جهازك لأول مرة.',
      'git push origin main': 'بيرفع الـ Commits اللي عملتها محلياً لفرع main على السيرفر المسمى origin (GitHub).',
      'git pull origin main': 'بينزل آخر تعديلات من فرع main على GitHub ويدمجها فوراً جوا فرعك الحالي.',
      'git fetch': 'بيشيك هل فيه تعديلات جديدة على GitHub وينزل معلوماتها من غير ما يعدل ملفاتك.',
    },
    mistakesAr: [
      {
        title: 'نسيان الدخول جوا الفولدر بعد git clone',
        description:
          'أكتر غلطة بتقابل المبتدئين! أمر git clone بيعمل فولدر جديد على جهازك، ولو كتبت git status بره الفولدر هيقولك "not a git repository". لازم تكتب cd اسم_الفولدر الأول.',
      },
      {
        title: 'الافتراض إن git commit بيرفع الكود على GitHub لوحده',
        description:
          'أمر git commit بيحفظ الشغل على جهازك أنت بس. لازم تعمل git push بعدها عشان الكود يوصل لـ GitHub.',
      },
    ],
    proTipAr:
      'خليها عادة ثابتة: أول ما تفتح جهازك الصبح قبل ما تكتب سطر كود واحد، اكتب git pull origin main عشان ما تشتغلش على نسخة قديمة وتقع في Merge Conflicts.',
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
      'git merge --abort': 'لو ظهرلك Merge Conflict وأنت بتعمل merge واتلخبطت وعايز تلغي عملية الدمج وترجع زي ما كنت قبل ما تبدأ، شغّل الأمر ده فوراً.',
      'git rebase --abort': 'نفس الفكرة بس لو كنت شغال بـ git rebase وحصل Conflict وعايز تلغي الـ Rebase وترجع زي ما كنت قبل ما تبدأ (مخصص لحالة الـ rebase فقط).',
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
          'الـ Conflict مش Error! ده مجرد سؤال من Git عشان تختار الكود الصح. ولو اتلخبطت وعايز تلغي وترجع قبل البداية: استخدم git merge --abort لو كنت بتعمل merge، أو git rebase --abort لو كنت بتعمل rebase.',
      },
    ],
    proTipAr:
      'لو ظهرلك Merge Conflict واتلخبطت وعايز تلغي وترجع زي ما كنت قبل ما تبدأ: لو شغال بـ git merge اكتب git merge --abort، ولو شغال بـ git rebase اكتب git rebase --abort. الاتنين هيرجعوك بأمان كأن محصلش حاجة!',
  },
  'working-with-remote-repositories': {
    introAr:
      'إيه أصلاً كلمة Remote وإيه origin اللي بنكتبها في كل أمر؟ في الدرس ده هتفهم ببساطة إزاي جهازك بيتعرف على رابط GitHub، وإزاي تربط أو تعدل أو تفصل الرابط ده من غير ما تبوظ كودك.',
    whyUseAr:
      'عشان في الحقيقة رابط GitHub طويل ومعقد زي https://github.com/user/project.git، ومش معقول تكتبه بإيدك كل مرة تعمل Push أو Pull! فـ Git بيخليك تحفظ الرابط ده جوا اسم مختصر زي origin، وتقدر تغيره لو غيرت اسم الريبو أو حولت من HTTPS لـ SSH من غير ما تبدأ من الصفر.',
    conceptAr:
      'تخيل الـ Remote كأنه "جهة اتصال" مسجلة على موبايلك:\nبدل ما تحفظ رقم تليفون صاحبك كل مرة، بتسجل الرقم باسم "أحمد". نفس الفكرة في Git بالظبط!\n• الـ Remote هو عبارة عن الاسم المستعار اللي جواه عنوان الريبو على الإنترنت (GitHub).\n• لما تعمل git clone، Git تلقائياً بيسجل رابط GitHub الأصلي تحت اسم افتراضي اسمه origin (يعني "المصدر" أو السيرفر).\n• ولو بدأت مشروع محلي من الصفر بأمر git init، مبيكونش فيه أي Remote متسجل، فأنت اللي بتربطه بإيدك بأمر git remote add origin <url>.\n• تقدر تغير الرابط أو تشوفه أو تمسحه في أي وقت، وده مش بيمسح ولا بيغير سطر واحد من ملفات مشروعك — هو بس بيغير "عنوان السحابة" اللي Git بيبعتله الكود.\n\nالفرق بين git fetch origin main و git pull origin main:\nالفرق الأساسي بينهم هو إن git fetch بيجيب التحديثات من غير ما يلمس كودك الحالي، بينما git pull بيجيب التحديثات ويدمجها في كودك فوراً (يعني git pull بيعمل أمرين مع بعض: git fetch وبعدين git merge مباشرة).\n(ملاحظة مهمة: الصيغة الصحيحة هي git fetch origin main، حيث origin هو اسم السيرفر).\n\nإمتى تستخدم كل واحد؟\n• استخدم git fetch: لما تحب تشوف إيه التحديثات اللي فريقك ضافها الأول (باستخدام git log أو git diff) وتراجعها قبل ما تقرر تدمجها في شغلك — ومفيش أي احتمال لـ Merge Conflict وأنت بتعمل fetch!\n• استخدم git pull: لما تكون متأكد إنك عايز تحدث نسختك بأحدث كود موجود على السيرفر فوراً (بس خد بالك ممكن يحصل Merge Conflict لو أنت وفريقك عدلتوا نفس السطور).',
    practicalAr:
      'دايماً ابدأ بأمر git remote -v عشان تشوف المشروع مربوط بأي رابط، ولو احتجت تعدله (مثلاً من HTTPS لـ SSH) استخدم git remote set-url origin <new-url> بدل ما تمسح المشروع وتنزله تاني.',
    practicalStepsAr: [
      'شغّل git remote -v (حرف -v اختصار verbose يعني بالتفصيل) عشان تشوف اسم الـ Remote والرابط المتوصل بيه للرفع (push) والسحب (fetch).',
      'لو لسه بادئ مشروع جديد بأمر git init وعايز تربطه بريبو فاضي على GitHub، اكتب: git remote add origin <url>.',
      'لو الرابط اتغير أو حولت من HTTPS لـ SSH، عدل الرابط في مكانه بأمر: git remote set-url origin <new-url>.',
      'لو أول مرة ترفع فرع، اكتب git push -u origin main (علامة -u بتحفظ الربط بين فرعك المحلي وorigin/main)، وبعدها اكتب git push بس!',
    ],
    commandDescriptionsAr: {
      'git remote -v': 'بيعرض قائمة بكل الـ Remotes المتصلة وروابطها الكاملة (سواء للرفع أو السحب).',
      'git remote add origin <url>': 'بيربط مشروعك المحلي لأول مرة برابط GitHub جديد ويسميه origin.',
      'git remote set-url origin <url>': 'بيبدل رابط origin القديم برابط جديد (ممتاز عند التحويل من HTTPS لـ SSH أو تغيير اسم الريبو).',
      'git remote remove origin': 'بيفصل ربط origin عن مشروعك المحلي (ملفاتك والكوميتات بتفضل سليمة على جهازك).',
      'git fetch origin': 'بيسأل GitHub: "إيه الجديد عندك؟" وينزل أخبار التحديثات من غير ما يغير ملفاتك.',
      'git pull origin main': 'بينزل أحدث التحديثات من فرع main على origin ويدمجها فوراً في ملفاتك.',
      'git push origin main': 'بيرفع الـ Commits المحلية لفرع main على السيرفر المسمى origin.',
    },
    mistakesAr: [
      {
        title: 'كتابة git remote add origin مرتين فيظهر "remote origin already exists"',
        description:
          'أمر add معناه إضافة اسم جديد لأول مرة. لو الاسم origin موجود بالفعل وعايز تغير الرابط، استخدم git remote set-url origin <new-url>.',
      },
      {
        title: 'الخوف من أمر git remote remove origin',
        description:
          'الأمر ده مش بيمسح الريبو من على GitHub ولا بيمسح ملفاتك من الجهاز؛ هو بس بيمسح الاختصار المسجل محلياً.',
      },
    ],
    proTipAr:
      'في أول مرة ترفع فيها أي Branch جديد، اكتب git push -u origin <branch-name>؛ حرف -u اختصار لـ --set-upstream، وده بيعرّف Git إن الفرع المحلي مربوط بالفرع ده على GitHub، فبعدها تقدر تكتب git push و git pull بس من غير ما تكمل الجملة!',
  },
  'github-collaboration-and-forking': {
    introAr:
      'نفترض لقيت مشروع Open Source على GitHub وحابب تصلح فيه Bug أو تضيف ميزة، لكن مالكش صلاحية ترفع عليه مباشرة. هنا هتفهم بالترتيب المنطقي وبمثال عملي إزاي تشتغل بـ Fork و origin و upstream، وإزاي تتعامل لو أصحاب المشروع عدلوا في الكود وأنت شغال!',
    whyUseAr:
      'لأن أصحاب المشاريع المفتوحة مش بيقدروا يدوا صلاحية الكتابة لأي حد على كودهم مباشرة. نظام الـ Fork بيخليك تاخد نسخة خاصة بيك على حسابك تعدّل فيها بأمان، وبعدين تبعتلهم التعديلات يراجعوها في Pull Request.',
    conceptAr:
      'خلينا نفهمها بمثال واقعي بسيط: تخيل إنك اسمك "أحمد" وعايز تصلح خطأ في مشروع مشهور اسمه `awesome-app` بتاع شركة تانية (رابطه `github.com/company/awesome-app`).\n\nعندنا 3 أماكن بالظبط لازم تفرق بينهم:\n١) الريبو الأصلي (`upstream`): ده المشروع الأساسي بتاع الشركة (`github.com/company/awesome-app`). تقدر تقرأه وتسحب تحديثاته، لكن لو حاولت تعمل عليه `git push` هيقولك ممنوع.\n٢) نسختك على GitHub (`origin` / Fork): أول ما تفتح صفحة المشروع الأصلي وتدوس زرار **Fork** فوق على اليمين، GitHub بينسخ المشروع كله لحسابك أنت ويبقى له رابط جديد باسمك (`github.com/ahmed/awesome-app`). النسخة دي ملكك 100% وتقدر ترفع عليها براحتك.\n٣) جهازك المحلي (Local / Clone): بتنسخ رابط نسختك أنت (`github.com/ahmed/awesome-app`) من زرار Code الأخضر وتنزله على جهازك بـ `git clone` (زي ما اتعلمنا في الدرس اللي فات، الأمر ده بينزّل المشروع كامل من GitHub لجهازك) — هنا Git تلقائياً بيسمي نسختك على GitHub باسم **`origin`**. بعدين بتدخل الفولدر وتعرّف جهازك على رابط الشركة الأصلي باسم **`upstream`** بأمر `git remote add upstream https://github.com/company/awesome-app.git`.\n\nطيب سؤال مهم جداً: افرض الشركة (أصحاب `upstream`) نزلوا تحديثات جديدة وأنا شغال على تعديلي، إيه اللي هيحصل؟\n• عشان كده القاعدة الذهبية: **أوعى تعدّل على فرع `main` أبداً!** سيبه نضيف عشان يفضل مراية للمشروع الأصلي، وافتح فرع جديد لشغلك بأي اسم يعبر عن تعديلك (مثلاً هنسميه `fix-navbar` كمثال) بأمر `git switch -c fix-navbar`.\n• لما الشركة تنزل تحديثات جديدة، عندك طريقتين لتحديث نسختك: (أ) أسهل طريقة على موقع GitHub نفسه: افتح صفحة الـ Fork بتاعك واضغط على زرار **Sync fork** -> **Update branch** وهيحدثلك فرع `main` على GitHub بضغطة واحدة! أو (ب) من الـ Terminal: تقف على `main` (`git switch main`) وتجيب تحديثاتهم بأمر `git fetch upstream` (بينزل الأخبار في الخلفية من غير ما يلمس ملفاتك) وبعدين تدمجها في `main` بأمر `git merge upstream/main` — وهنا الدمج بيتم بسلاسة 100% من غير أي Conflict لأنك ما عدّلتش سطر واحد في `main`!\n• الخطوة اللي بعدها: بترجع لفرع شغلك (`git switch fix-navbar`) وتدمج فيه آخر تحديثات `main` بأمر `git merge main` عشان فرعك يبقى محدث بأحدث كود.\n• **طب افرض تعديل الشركة الجديد اتعارض مع نفس السطر اللي أنت عدلته في `fix-navbar`؟** هنا بيحصل **Merge Conflict** طبيعي جداً: بتفتح الملف في VS Code، تختار الكود الصح، تمسح علامات `<<<<<<<` و `=======` و `>>>>>>>`، وتعمل `git add .` ثم `git commit -m "Resolve conflict with upstream"`. بعدها بترفع فرعك على حسابك أنت (`git push -u origin fix-navbar`) وتدوس على زرار **Compare & pull request** على GitHub عشان تبعت تعديلك للشركة نضيف وسليم وجاهز للمراجعة!',
    practicalAr:
      'احفظ التسلسل ده زي اسمك: Fork على GitHub -> Clone من حسابك أنت (origin) -> اربط الأصلي كـ upstream -> افتح Branch جديد لشغلك وسيب main نضيف -> حدّث من upstream قبل ما تفتح Pull Request.',
    practicalStepsAr: [
      'افتح المشروع الأصلي على GitHub (مثلاً company/awesome-app) واضغط زرار Fork فوق على اليمين عشان يتنسخ لحسابك (ahmed/awesome-app).',
      'من صفحتك أنت (ahmed/awesome-app)، اضغط زرار Code الأخضر وانسخ الرابط، وشغّل في الـ Terminal: git clone <your-fork-url> ثم ادخل الفولدر بأمر cd awesome-app.',
      'تأكد إن origin متوصل بحسابك بأمر git remote -v، وبعدين ضيف رابط المشروع الأصلي كـ upstream بأمر: git remote add upstream <original-repo-url>.',
      'سيب فرع main نضيف، وافتح فرع جديد للتعديل بتاعك بأي اسم واضح (مثلاً fix-navbar كمثال لاسم البرانش) بأمر: git switch -c fix-navbar، عدّل الكود واحفظه بـ git add . و git commit -m "Fix navbar".',
      'عشان تتابع تحديثات المشروع الأصلي قبل الرفع: ارجع لـ main (git switch main)، نفّذ git fetch upstream ثم git merge upstream/main. بعدين ارجع لفرعك (git switch fix-navbar) ونفّذ git merge main (ولو ظهر Conflict حله بـ add و commit).',
      'أخيراً ارفع فرعك لحسابك أنت بـ: git push -u origin fix-navbar، وافتح حسابك على GitHub واضغط Compare & pull request عشان تبعت تعديلاتك للمشروع الأصلي!',
    ],
    commandDescriptionsAr: {
      'git remote add upstream <original-url>': 'بيسجل رابط المشروع الأصلي (بتاع أصحابه) تحت اسم upstream عشان تقدر تسحب منه أحدث التحديثات.',
      'git fetch upstream': 'بيسحب أحدث الـ Commits من المشروع الأصلي في الخلفية من غير ما يغير ولا سطر في ملفاتك الحالية.',
      'git merge upstream/main': 'بيدمج التحديثات اللي نزلت من فرع main الأصلي جوا فرع main عندك عشان نسختك تفضل محدثة دايماً.',
    },
    mistakesAr: [
      {
        title: 'تعديل الكود مباشرة على main في الـ Fork بتاعك',
        description:
          'لو عدلت على main، أول ما تسحب تحديثات upstream هيحصل Conflicts وتلخبط بين شغلك وشغلهم! خلي main نضيف دايماً واشتغل في Branch جديد لكل تعديل.',
      },
      {
        title: 'محاولة عمل git push مباشرة على upstream',
        description:
          'المشروع الأصلي مالكش صلاحية الكتابة فيه، هيرفضه بـ Permission Denied. دايماً اعمل push لـ origin (حسابك) وبعدين افتح Pull Request للأصلي.',
      },
      {
        title: 'نسخ رابط المشروع الأصلي بدل رابط الـ Fork بتاعك عند git clone',
        description:
          'لو عملت clone من رابط المشروع الأصلي مباشرة، هيكون origin بيشاور على الأصلي ومش هتعرف تعمل push! اتأكد إن الرابط فيه اسم حسابك أنت على GitHub.',
      },
    ],
    proTipAr:
      'تقدر تحدث فرع main في الـ Fork بتاعك بضغطة واحدة من زرار Sync fork على صفحة GitHub! ولو شغال مع فريقك في مشروع خاص (مش Open Source)، مفيش داعي للـ Fork؛ ضيفهم من Settings -> Collaborators في الريبو وهما هيقدروا يعملوا Clone ويرفعوا Branches مباشرة.',
  },
  'github-pull-requests': {
    introAr:
      'الـ Pull Request (اختصاره PR) هو أهم أداة للشغل الجماعي على GitHub: بدل ما ترمي كودك في main فجأة، بتفتح "طلب مراجعة" عشان زمايلك يشوفوا الكود، يعلقوا على السطور، ويوافقوا عليه قبل ما يندمج.',
    whyUseAr:
      'عشان يضمن جودة الكود في المشروع، ويمنع أي Bug يخش main بالصدفة، وكمان بيخلي التيم كله فاهم إيه التعديلات اللي دخلت وإزاي اتكتبت (Code Review).',
    conceptAr:
      'ناس كتير بتتلخبط بين git merge وبين Pull Request:\n• git merge ده أمر بتكتبه على جهازك أنت لدمج فرعين فوراً من غير استئذان حد.\n• الـ Pull Request مش أمر في Git! ده ميزة جوا موقع GitHub بتقول فيها للفريق: "يا جماعة أنا خلصت تعديلاتي على برانش feature-login، تعالوا راجعوها الأول، ولو تمام ندوس Merge!".\n\nجوا صفحة الـ PR، GitHub بيعرضلك كل سطر اتضاف (بالأخضر) وكل سطر اتمسح (بالأحمر)، والـ GitHub Actions بتشغل الاختبارات تلقائياً، وزمايلك يقدروا يسيبوا تعليق على سطر معين لو محتاج تعديل. لما ترفع Commit جديد على نفس البرانش، الـ PR بيتحدث أوتوماتيك!',
    practicalAr:
      'ارفع البرانش بتاعك على GitHub بأمر git push -u origin <branch-name>، افتح صفحة الريبو هتلاقي شريط أصفر ظاهرلك فيه Compare & pull request — اضغط عليه واكتب وصف واضح.',
    practicalStepsAr: [
      'تأكد إنك واقف على فرع الميزة وعملت Commit لشغلك، وبعدين ارفعه بـ: git push -u origin feature-login.',
      'افتح صفحة المشروع على GitHub، هتلاقي زرار أخضر اسمه Compare & pull request — اضغط عليه.',
      'اتأكد من الأسهم فوق (base: main <- compare: feature-login)، واكتب عنوان ووصف يشرح أنت عملت إيه وليه.',
      'اختار Reviewers من زمايلك واضغط Create pull request. لو طلبوا تعديل، عدّل على جهازك واعمل push تاني والـ PR هيتحدث لوحده.',
      'أول ما تاخد Approve والاختبارات تنجح، اضغط Merge pull request وبعدها Delete branch عشان الريبو يفضل نضيف.',
    ],
    commandDescriptionsAr: {
      'git push -u origin feature-login': 'بيرفع فرع feature-login لأول مرة لـ GitHub عشان تقدر تفتح منه Pull Request.',
    },
    mistakesAr: [
      {
        title: 'فتح Pull Request ضخم فيه 50 ملف ومئات السطور مرة واحدة',
        description:
          'مفيش مبرمج بيقدر يراجع 1000 سطر بتركيز! قسّم شغلك لمهام صغيرة؛ كل PR يعمل حاجة واحدة محددة عشان يتراجع بسرعة ومن غير Merge Conflicts.',
      },
      {
        title: 'إغلاق الـ PR وفتح واحد جديد كل ما زميلك يطلب تعديل',
        description:
          'مش محتاج تقفله! مجرد ما تعمل commit و push جديدة على نفس البرانش على جهازك، الـ PR المفتوح بيتحدث تلقائياً.',
      },
    ],
    proTipAr:
      'خدعة احترافية: لو كتبت جوا وصف الـ Pull Request جملة زي Closes #12 أو Fixes #12، GitHub هيقفل Issue رقم 12 تلقائياً في اللحظة اللي الـ PR يندمج فيها!',
  },
  'github-issues-and-discussions': {
    introAr:
      'بدل ما تكتبوا المهام والأعطال على واتساب وتوهوا فيها، GitHub بيديك مكانين منظمين: Issues لتتبع الـ Bugs والمهام القابلة للتنفيذ، و Discussions للأسئلة والأفكار المفتوحة.',
    whyUseAr:
      'عشان كل عطل أو ميزة جديدة يبقى ليها رقم مرجعي (#12)، ومشروعك يبقى مترتب بعقلية الشركات المحترفة: مين شغال على إيه، وإيه اللي خلص، وإيه اللي لسه.',
    conceptAr:
      'تخيل شركتك فيها بورد مهام وأرشيف:\n١) GitHub Issues (تذاكر المهام والأعطال):\nكل Bug يظهر أو ميزة مطلوبة بتعملها Issue برقم خاص (مثلاً #15). تقدر تحطلها:\n• Labels (ملصقات ملونة): زي bug (أحمر) أو enhancement (أزرق) أو good first issue للمبتدئين.\n• Assignee: الشخص المسؤول عن حلها.\n• Milestone: تجميعة مهام لإصدار معين (زي v1.0).\n• وكمان تقدر تربطها بلوحة GitHub Projects (Todo / In Progress / Done).\n\n٢) GitHub Discussions (ساحة النقاش):\nدي مش مهام بتتقفل! دي زي منتدى جوا الريبو: حد يسأل "إزاي أشغل المشروع؟"، أو يقترح فكرة كبيرة لسه محتاجة تصويت ونقاش قبل ما تتحول لـ Issue.',
    practicalAr:
      'لما تلاقي Bug في الكود، افتح Issue جديدة، اكتب الخطوات اللي بتطلع الخطأ، حط Screenshot لو متاح، وحدد Label و Assignee، واربطها بالـ Pull Request اللي هيحلها.',
    practicalStepsAr: [
      'افتح تبويب Issues في صفحة الريبو على GitHub واضغط New issue.',
      'اكتب عنوان واضح ومختصر (مثلاً: "زر تسجيل الدخول لا يعمل على الموبايل")، وفي الوصف اكتب خطوات تكرار المشكلة.',
      'من القائمة اليمين، اختار Assignee (المسؤول) و Labels المناسبة (مثل bug).',
      'لما تبدأ تشتغل عليها وتفتح PR، اكتب Fixes #رقم_الـIssue عشان تتقفل أوتوماتيك عند الدمج.',
    ],
    mistakesAr: [
      {
        title: 'فتح Issues لأسئلة الاستخدام العادية أو النقاشات المفتوحة',
        description:
          'الـ Issues مخصصة للأعطال والمهام اللي ليها نهاية واضحة وتتقفل. الأسئلة العامة والاقتراحات مكانها الصحيح هو Discussions.',
      },
      {
        title: 'كتابة Issue بعنوان غامض زي "الموقع بايظ" من غير تفاصيل',
        description:
          'اكتب إيه المتصفح، إيه اللي عملته، وإيه رسالة الخطأ اللي ظهرت عشان اللي هيصلحها يفهمها في دقيقة.',
      },
    ],
    proTipAr:
      'تقدر تعمل ملفات Issue Templates جوا فولدر .github/ISSUE_TEMPLATE/ عشان أي مستخدم يجي يبلغ عن Bug يلاقي فورمة جاهزة بتطلب منه كل التفاصيل المهمة.',
  },
  'readme-and-gitignore': {
    introAr:
      'أول ملفين لازم تعملهم في أي مشروع برمجي: README.md (الكتالوج والواجهة اللي بتشرح مشروعك للناس) و .gitignore (الحارس اللي بيمنع رفع الأسرار والملفات التقيلة على GitHub).',
    whyUseAr:
      'عشان من غير README محدش هيعرف مشروعك بيعمل إيه أو يشتغل إزاي، ومن غير .gitignore ممكن ترفع ملف .env فيه باسوردات الداتابيز وAPI Keys يشوفها العالم كله أو ترفع آلاف ملفات node_modules اللي بتخنق الريبو!',
    conceptAr:
      '١) ملف README.md (واجهة المشروع):\nامتداد .md معناه Markdown (لغة تنسيق بسيطة بتحط فيها # للعناوين و ``` للكود). GitHub أول ما يلاقي ملف README.md في المشروع بيعرضه فوراً في الصفحة الرئيسية تحت الملفات عشان يشرح الفكرة، صور للموقع، وخطوات التشغيل.\n\n٢) ملف .gitignore (قائمة التجاهل):\nالـ دوت (.) في الأول معناها ملف مخفي. بتكتب جواه كل سطر اسم ملف أو فولدر عايز Git يعمل نفسه مش شايفه نهائياً:\n• node_modules/ (عشان فيه آلاف الملفات اللي أي حد يقدر ينزلها بـ npm install).\n• .env (عشان فيه مفاتيح السرية والباسوردات).\n• dist/ أو .next/ (عشان دي ملفات build بتتولد لوحدها).\n\nملحوظة مهمة جداً: .gitignore بيشتغل بس على الملفات الجديدة! لو رفعت .env قبل كده، Git هيفضل متابعه حتى لو ضيفته في .gitignore، ولازم تشيله من التتبع الأول بـ git rm --cached .env.',
    practicalAr:
      'اعمل ملف .gitignore في ثانية الصفر قبل ما تعمل أول git add . في حياتك في المشروع، وتأكد دايماً بأمر git status قبل الـ Commit إن مفيش ملفات سرية ظاهرة.',
    practicalStepsAr: [
      'أنشئ ملف في جذر المشروع اسمه .gitignore (بالنقطة في الأول، من غير اسم قبله).',
      'اكتب جواه السطور الأساسية: node_modules/ و .env و dist/ و .DS_Store واحفظه.',
      'أنشئ ملف README.md واكتب فيه اسم المشروع، نبذة عنه، والأوامر المطلوبة لتشغيله (زي npm install ثم npm run dev).',
      'لو كنت عملت commit لملف .env بالغلط قبل ما تضيفه في .gitignore، شيله من التتبع بـ git rm --cached .env من غير ما يتمسح من جهازك.',
    ],
    commandDescriptionsAr: {
      'git rm --cached .env': 'بيمسح ملف .env من تتبع Git (Staging/Repo) من غير ما يمسحه من على جهازك الحقيقي، عشان .gitignore يبدأ يشتغل عليه.',
    },
    mistakesAr: [
      {
        title: 'كتابة .gitignore بعد ما عملت Commit لـ node_modules أو .env',
        description:
          'Git مش هيتجاهل ملف هو أصلاً متتبعه! لازم تفكه الأول بأمر git rm -r --cached node_modules (أو .env) وبعدين تعمل Commit جديد.',
      },
      {
        title: 'تسمية الملف gitignore.txt بدل .gitignore',
        description:
          'لازم الاسم يكون .gitignore بالظبط من غير .txt في الآخر، وإلا Git مش هيقراه أصلاً.',
      },
    ],
    proTipAr:
      'دايماً اعمل ملف تاني اسمه .env.example وارفع فيه أسماء المتغيرات فاضية (مثلاً API_KEY=) من غير القيم الحقيقية؛ كده بتحمي أسرارك وفي نفس الوقت زميلك بيعرف إيه المتغيرات المطلوبة لتشغيل المشروع!',
  },
  'undoing-changes-and-fixing-mistakes': {
    introAr:
      'غلطت ومسحت سطر مهم؟ ضفت ملف للـ Staging بالغلط؟ كتبت رسالة Commit فيها غلطة إملائية؟ أو رفعت Commit بايظ على GitHub؟ في الدرس ده هتعرف التراجع الصح والأمن لكل حالة من غير ما تضيع شغلك.',
    whyUseAr:
      'عشان أكبر سر لقوة Git هو إنك مش هتخاف تجرب وتعدل، لأن دايماً فيه "زر رجوع" (Undo) ذكي، بس لازم تعرف أنهي أمر ينفع قبل الـ Push وأنهي أمر لازم تستخدمه بعد الـ Push.',
    conceptAr:
      'عشان تختار الأمر الصح، اسأل نفسك سؤال واحد: التعديل بتاعي وصل فين دلوقتي؟\n\n١) لسه ما عملتش git add (في جهازك بس):\nاستخدم git restore filename -> هيرجع الملف لآخر Commit نضيف ويمسح شخابيطك الأخيرة.\n\n٢) عملت git add وعايز ترجعه قبل الـ Commit:\nاستخدم git restore --staged filename -> ده بيطلع الملف من منطقة التجهيز (Staging) من غير ما يمسح ولا حرف من تعديلاتك!\n\n٣) عملت Commit على جهازك ولسه ما رفعتهوش على GitHub:\n• عايز تعدل رسالة آخر Commit أو تضيف عليه ملف نسيته: استخدم git commit --amend.\n• عايز تلغي آخر Commit خالص (HEAD~1 معناها ارجع خطوة قبل HEAD اللي هو آخر Commit):\n  - git reset --soft HEAD~1 : بيلغي الـ Commit ويسيب التعديلات متجهزة في git add.\n  - git reset --mixed HEAD~1 : بيلغي الـ Commit ويسيب التعديلات في ملفاتك عادي (ده الوضع الافتراضي).\n  - git reset --hard HEAD~1 : خطير! بيلغي الـ Commit ويمسح التعديلات كلها من ملفاتك للأبد.\n\n٤) خلاص عملت git push والـ Commit وصل لـ GitHub:\nأوعى تستخدم reset! استخدم git revert <commit-id> -> ده بيعمل Commit جديد بيعكس التعديل الغلط بأمان من غير ما يمسح التاريخ ويبوظ الدنيا عند زمايلك.',
    practicalAr:
      'احفظ القاعدة الذهبية: على جهازك قبل الـ Push تقدر تستخدم reset و --amend بحرية؛ أما بعد ما ترفع لـ GitHub على برانش مشترك، التراجع الآمن الوحيد هو git revert.',
    practicalStepsAr: [
      'لتجربة إلغاء تعديلات ملف قبل ما تعمل add: شغّل git restore filename.',
      'لو ضفت ملف بالغلط بـ git add وعايز تخرجه من Staging: شغّل git restore --staged filename.',
      'لو نسيت ملف أو غلطت في رسالة آخر Commit محلي: شغّل git commit --amend.',
      'لو عايز تفك آخر Commit محلي وتفضل تعديلاتك في الملفات: شغّل git reset --mixed HEAD~1.',
      'لو الـ Commit اترفع على GitHub خلاص وعايز تلغي أثره بأمان: هات رقمه من git log --oneline وشغّل git revert <commit-id>.',
    ],
    commandDescriptionsAr: {
      'git restore filename': 'بيلغي التعديلات غير المحفوظة في الملف ويرجعه زي ما كان في آخر Commit.',
      'git restore --staged filename': 'بيسحب الملف بره منطقة git add (Staging) من غير ما يمسح أي كود كتبته.',
      'git commit --amend': 'بيدمج تعديلاتك الجديدة أو بيعدل رسالة آخر Commit محلي بدل ما تعمل Commit جديد.',
      'git revert <commit-id>': 'بيعمل Commit جديد عكس Commit قديم لإلغاء تأثيره بأمان على الفروع المشتركة (المرفوعة).',
      'git reset --soft HEAD~1': 'بيرجع خطوة (يلغي آخر Commit) ويسيب التعديلات جاهزة للـ Commit (Staged).',
      'git reset --mixed HEAD~1': 'بيرجع خطوة (يلغي آخر Commit) ويسيب التعديلات في ملفاتك بس بره Staging.',
      'git reset --hard HEAD~1': 'تحذير: بيرجع خطوة ويمسح آخر Commit بكل تعديلاته نهائياً من الجهاز.',
    },
    mistakesAr: [
      {
        title: 'استخدام git reset --hard وأنت لسه متردد',
        description:
          'خيار --hard بيمسح تعديلات الملفات من على الهارد! استخدم --soft أو --mixed إلا لو متأكد 100% إنك عايز ترمي الشغل.',
      },
      {
        title: 'عمل reset و --force push على برانش main بعد ما الفريق سحبه',
        description:
          'ده بيغير تاريخ المشروع وبيكسر الشغل عند باقي الفريق. على main استخدم git revert دايماً.',
      },
    ],
    proTipAr:
      'تذكر إن HEAD معناه "أنت واقف فين دلوقتي"، و ~1 معناها "رجعني 1 Commit لورا" (و ~2 يعني اتنين لورا). ولو استخدمت reset --hard بالغلط وندمت، افتكر إن git reflog يقدر ينقذك!',
  },
  'git-stash': {
    introAr:
      'كنت شغال في ميزة نص خلصانة وملفاتك كلها مبهدلة، وفجأة مديرك قالك: "سيب اللي في إيدك وتعالى صلح Bug على main حالاً!". مينفعش تتنقل لبرانش تاني وملفاتك لسه مش محفوظة، ومينفعش تعمل Commit لكود نص بايظ! الحل السحري هنا هو git stash.',
    whyUseAr:
      'عشان يركنلك تعديلاتك المؤقتة على جنب في "درج سري"، وينضفلك مساحة الشغل في ثانية عشان تروح تصلح المشكلة التانية، ولما ترجع تطلع شغلك زي ما سيبته بالمللي!',
    conceptAr:
      'تخيل مكتبك عليه ورق ومشاريع نص خلصانة، وجالك شغل طارئ محتاج مساحة فاضية:\n• git stash: بتشيل الورق ده كله وتحطه جوا درج مؤقت (Stack)، فالمكتب قدامك بيرجع نضيف (Clean Working Directory) زي آخر Commit، وتقدر تعمل switch لأي برانش تاني فوراً!\n• git stash list: بتبص جوا الدرج وتشوف كام حاجة ركنتها قبل كده (مترقمين stash@{0}، stash@{1}...).\n• git stash pop vs git stash apply:\n  - pop: بيطلعلك آخر شغل من الدرج ويرجعه لملفاتك، **ويمسحه** من الدرج.\n  - apply: بيطلع الشغل يرجعه لملفاتك، **ويسيب نسخة منه** في الدرج احتياطي.\n\nمعلومة مهمة للمبتدئين: git stash العادي بيخبي الملفات المتعدلة فقط! لو عملت ملف جديد خالص لسه ما اتعملوش git add، لازم تكتب git stash -u (u = untracked) عشان يستخبى هو كمان.',
    practicalAr:
      'لما تيجي تركن شغلك مؤقتاً، سميه برسالة واضحة بـ git stash push -m "وصف" عشان ما تنساش جواه إيه، ولو عندك ملفات جديدة استخدم -u.',
    practicalStepsAr: [
      'وأنت على برانشك والشغل نص خلصان، خبيه بـ: git stash push -u -m "WIP login" (الفلاج -u عشان يشمل الملفات الجديدة).',
      'اتأكد بأمر git status إن مساحة العمل بقت نضيفة، وبعدين روح للبرانش التاني بـ git switch main وخلص الطوارئ.',
      'بعد ما تخلص وترجع لبرانشك، استعرض المخزن بـ git stash list.',
      'رجع شغلك تاني بـ git stash pop (أو git stash apply لو عايز تسيب نسخة احتياطية في الـ Stash).',
    ],
    commandDescriptionsAr: {
      'git stash': 'بياخد التعديلات المؤقتة على الملفات المتتبعة ويخبيها مؤقتاً وينظف الـ Working Directory.',
      'git stash push -m "WIP navbar"': 'بيعمل Stash باسم/وصف واضح عشان تفتكر جواه إيه بعدين.',
      'git stash list': 'بيعرض قائمة بكل الـ Stashes المحفوظة بأرقامها (stash@{0}, stash@{1}...).',
      'git stash apply': 'بيطبق آخر Stash على ملفاتك الحالية مع الإبقاء عليه محفوظ في القائمة.',
      'git stash pop': 'بيطبق آخر Stash على ملفاتك ويمسحه فوراً من قائمة الـ Stash (الأكثر استخداماً).',
      'git stash drop': 'بيمسح آخر Stash من القائمة من غير ما يرجع تعديلاته.',
      'git stash clear': 'تحذير: بيفضي الدرج كله ويمسح كل الـ Stashes المحفوظة نهائياً.',
    },
    mistakesAr: [
      {
        title: 'إنشاء ملف جديد والظن إنه اتخزن مع git stash العادي',
        description:
          'الملفات الجديدة (Untracked) اللي عمرها ما شافت git add مش بتتخزن في git stash لوحده! لازم تزود -u يعني git stash -u.',
      },
      {
        title: 'نسيان محتوى كل stash@{0} و stash@{1} بعد ما يتراكموا',
        description:
          'دايماً استخدم git stash push -m "رسالة واضحة" وامسح الـ Stash بـ pop أو drop أول ما تخلص منه.',
      },
    ],
    proTipAr:
      'لو كنت شغال بالخطأ على برانش main وحبيت تنقل تعديلاتك لبرانش جديد، شغّل git stash، اعمل git switch -c new-branch، وبعدين git stash pop — حركة إنقاذ يومية!',
  },
  'git-tags-and-releases': {
    introAr:
      'لما مشروعك يوصل لمرحلة جاهزة تنزل للناس — زي النسخة الأولى v1.0.0 — بتحتاج "علامة تذكارية" تفضل ثابتة على النقطة دي للأبد عشان تقدر ترجعلها في أي وقت. العلامة دي في Git اسمها Tag، ولما تنشرها على GitHub بتتحول لـ Release!',
    whyUseAr:
      'عشان الـ Branch بيتحرك لقدام كل يوم مع كل Commit جديد، لكن الـ Tag عبارة عن دبوس ثابت في التاريخ ما بيتحركش أبداً! ده بيخليك تعرف بالظبط أنهي كود كان شغال عند المستخدمين في نسخة v1.0.0 لو ظهر عطل، وتنزل للمستخدمين ملفات جاهزة للتحميل (Releases).',
    conceptAr:
      'تخيل الكود ماشي في نهر، وأنت بتحط عند المحطات المهمة لافتة مكتوب عليها: v1.0.0، v1.1.0، v2.0.0:\n• Lightweight Tag (علامة خفيفة): git tag v1.0.0 — مجرد اسم بيشاور على Commit معين.\n• Annotated Tag (علامة مفصلة — ودي الأفضل للإصدارات الرسمية): git tag -a v1.0.0 -m "وصف" — بتسجل اسمك، إيميلك، التاريخ، ورسالة الإصدار.\n\nإزاي بنرقم الإصدارات عالمياً (Semantic Versioning - MAJOR.MINOR.PATCH)؟\n• الرقم الأول (MAJOR - زي 2.0.0): تغيير ضخم ممكن يكسر التوافق مع القديم.\n• الرقم التاني (MINOR - زي 1.2.0): إضافة ميزة جديدة من غير ما تكسر القديم.\n• الرقم التالت (PATCH - زي 1.2.1): تصليح خطأ صغير (Bug fix).\n\nمهم جداً: أمر git push العادي مش بيرفع الـ Tags لـ GitHub! لازم ترفعهم بإيدك.',
    practicalAr:
      'استخدم دايماً Annotated Tags (-a و -m) للإصدارات الرسمية، وافتكر ترفعهم لـ GitHub بأمر git push origin v1.0.0 أو git push origin --tags.',
    practicalStepsAr: [
      'اقف على الـ Commit اللي عايز تعلّمه كإصدار جديد (تأكد بـ git log --oneline).',
      'اعمل Annotated Tag رسمي بأمر: git tag -a v1.0.0 -m "First stable release".',
      'تأكد من وجوده بأمر git tag، وبعدين ارفعه لـ GitHub بأمر git push origin v1.0.0 (أو --tags لرفع الكل).',
      'افتح صفحة الريبو على GitHub -> Releases -> Draft a new release، اختار الـ Tag اللي رفعته واكتب المميزات الجديدة.',
    ],
    commandDescriptionsAr: {
      'git tag': 'بيعرض قائمة بكل الـ Tags المسجلة في المشروع.',
      'git tag v1.0.0': 'بينشئ علامة خفيفة (Lightweight Tag) على الـ Commit الحالي.',
      'git tag -a v1.0.0 -m "Release v1.0.0"': 'بينشئ علامة رسمية مفصلة (Annotated Tag) بالاسم والتاريخ ورسالة الإصدار.',
      'git tag -d v1.0.0': 'بيمسح الـ Tag من جهازك المحلي (لو عايز تمسحه من GitHub كمان: git push origin --delete v1.0.0).',
      'git push origin v1.0.0': 'بيرفع Tag معين بالاسم لـ GitHub.',
      'git push origin --tags': 'بيرفع كل الـ Tags اللي عملتها محلياً مرة واحدة لـ GitHub.',
    },
    mistakesAr: [
      {
        title: 'كتابة git push العادي وتستغرب ليه الـ Tag ما ظهرش على GitHub',
        description:
          'أمر git push بيرفع الـ Branches بس! عشان الـ Tag يظهر على GitHub وتعمل منه Release لازم تكتب git push origin v1.0.0 أو git push origin --tags.',
      },
    ],
    proTipAr:
      'لو عايز تفتكر الـ Tag في المستقبل، اكتب git show v1.0.0 عشان يعرضلك تفاصيل الـ Tag والـ Commit اللي واقف عليه.',
  },
  'github-authentication': {
    introAr:
      'جربت قبل كده ترفع كود على GitHub في الـ Terminal وطلعلك خطأ "Authentication failed" أو طلب منك باسورد ورفض باسورد حسابك؟ ده طبيعي! هنا هتفهم ليه ده بيحصل وإزاي تربط جهازك بـ GitHub بأمان وببلاش عن طريق Token أو SSH Key.',
    whyUseAr:
      'لأن GitHub لغى تماماً تسجيل الدخول بالباسورد العادي من الـ Terminal لأسباب أمنية! فبقيت محتاج إما Personal Access Token (مع روابط HTTPS) أو مفتاح SSH (مع روابط git@github.com) عشان ترفع وتسحب كودك من غير ما يرفضك أو يطلب باسورد كل 5 دقايق.',
    conceptAr:
      'عندك طريقتين رسميتين عشان تثبت لـ GitHub إنك صاحب الحساب من جوا الـ Terminal:\n\n١) Personal Access Token (PAT) — للروابط اللي بتبدأ بـ https://\nده عبارة عن "كلمة سر مؤقتة مخصوصة للكود" بتطلعها من إعدادات GitHub بصلاحيات محددة (زي repo) ومدة انتهاء. أول ما Git يطلب منك Password في الـ Terminal، بتحط الـ Token ده بدل باسورد حسابك، والويندوز/الماك بيحفظه.\n\n٢) SSH Keys (الطريقة الأسرع والأشهر للمحترفين) — للروابط اللي بتبدأ بـ git@github.com:\nبتعمل زوج مفاتيح على جهازك بأمر ssh-keygen:\n• مفتاح خاص (Private Key اسمه id_ed25519): ده مفتاح سري بيفضل جوا جهازك وأوعى تديه لأي مخلوق!\n• مفتاح عام (Public Key اسمه id_ed25519.pub): ده القفل اللي بترفعه في حسابك على GitHub.\nبعدها كل ما تكتب git push، جهازك بيفتح القفل أوتوماتيك من غير أي باسورد أو Token!',
    practicalAr:
      'لراحة بالك على المدى الطويل، ظبّط مفتاح SSH مرة واحدة على جهازك، واتأكد إن رابط الـ Remote في مشاريعك بيبدأ بـ git@github.com: مش https:// عشان يستخدم المفتاح أوتوماتيك.',
    practicalStepsAr: [
      'افتح الـ Terminal وولد مفتاح SSH حديث بأمر: ssh-keygen -t ed25519 -C "your@email.com" (اضغط Enter على كل الأسئلة للافتراضي).',
      'اعرض محتوى المفتاح العام وانسخه (على ويندوز: cat ~/.ssh/id_ed25519.pub، على ماك تقدر تنسخه بـ pbcopy).',
      'افتح حسابك على GitHub -> Settings -> SSH and GPG keys -> New SSH key -> الصق المحتوى واضغط Add.',
      'اختبر التوصيل بأمر: ssh -T git@github.com — لو قالك "Hi username! You\'ve successfully authenticated" يبقى مبروك!',
    ],
    commandDescriptionsAr: {
      'ssh-keygen -t ed25519 -C "your@email.com"': 'بينشئ زوج مفاتيح SSH (خاص وعام) مشفرين بأحدث خوارزمية أمان على جهازك.',
      'ssh -T git@github.com': 'بيختبر الاتصال بـ GitHub وبيأكد إن مفتاح الـ SSH بتاعك متسجل وشغال.',
    },
    mistakesAr: [
      {
        title: 'نسخ ملف المفتاح الخاص (id_ed25519) بدل الملف العام (.pub)',
        description:
          'الملف اللي بيترفع على GitHub هو اللي آخره .pub بس! ملف id_ed25519 بدون امتداد ده سري خاص بجهازك فقط.',
      },
      {
        title: 'تظبيط SSH وبعدين استغراب إن Git لسه بيطلب باسورد!',
        description:
          'ده بيحصل لما رابط الريبو في git remote -v يكون لسه بادئ بـ https://! حوله لـ SSH بأمر: git remote set-url origin git@github.com:user/repo.git.',
      },
    ],
    proTipAr:
      'لو تستخدم رابط HTTPS على ويندوز مع Git حديث، أداة Git Credential Manager بتفتحلك نافذة متصفح تسجل بيها دخول على GitHub بضغطة زر وتتحفظ تلقائياً من غير ما تنسخ Tokens بإيدك!',
  },
  'common-git-errors-and-solutions': {
    introAr:
      'لكل مبرمج لحظة بيطلعله فيها كلام أحمر كتير في الـ Terminal ويحس إن الدنيا باظت! الخبر الحلو إن 95% من أخطاء Git بتتكرر بنفس الأسباب البسيطة. هنا دليلك الهادئ لأشهر الأخطاء وليه بتحصل وحل كل واحد.',
    whyUseAr:
      'عشان بدل ما تخاف أو تمسح الفولدر وتنزل المشروع من الأول كل ما يطلعلك Error، تفهم Git بيحاول يقولك إيه وتحل المشكلة في 10 ثواني بثقة.',
    conceptAr:
      'أغلب رسائل الخطأ الحمراء في Git هي في الحقيقة "تنبيهات حماية" من Git عشان يحمي شغلك:\n١) Rejected / non-fast-forward (رفض الرفع):\nمعناها إن GitHub عليه Commits جديدة أنت لسه ما سحبتهاش عندك! الحل: اسحب الأول (git pull) وبعدين ارفع (git push).\n\n٢) Detached HEAD (الرأس المنفصل):\nمعناها إنك تنقلت لـ Commit قديم برقمه بدل ما تقف على Branch بالاسم. لو عملت شغل هنا ممكن يضيع لما تتنقل! الحل: ارجع لـ main بـ git switch main أو احفظ شغلك في برانش جديد بـ git switch -c saved-work.\n\n٣) Refusing to merge unrelated histories (تاريخين مختلفين):\nبتحصل لما تعمل مشروع محلي وتعمل ريبو على GitHub فيه README.md جاهز؛ Git بيشوف تاريخين منفصلين تماماً. الحل: ضيف الفلاج --allow-unrelated-histories.',
    practicalAr:
      'الهدوء هو المفتاح! اقرأ أول سطر في الخطأ وبعدين انظر دايماً على السطور اللي Git بيكتب فيها كلمة hint: لأن فيها الحل الجاهز في أغلب الأوقات.',
    practicalStepsAr: [
      'لو ظهرلك Rejected Push (failed to push some refs): اعمل git pull origin main عشان تدمج الجديد الأول، وبعدها اكتب git push.',
      'لو ظهرلك You are in detached HEAD state: ارجع بأمان بـ git switch main (أو اعمل برانش للشغل اللي عملته بـ git switch -c new-branch).',
      'لو ظهرلك refusing to merge unrelated histories: اكتب git pull origin main --allow-unrelated-histories.',
      'لو ظهرلك Please tell me who you are: عرف Git باسمك وإيميلك بـ git config --global user.name و user.email.',
    ],
    commandDescriptionsAr: {
      'git pull origin main --allow-unrelated-histories':
        'بيسمح لـ Git يدمج مشروعين بدأوا بتواريخ منفصلة (زي مشروع محلي جديد + ريبو GitHub فيه README جاهز).',
      'git switch main': 'بيخرجك فوراً من حالة Detached HEAD ويرجعك لبرانش main.',
    },
    mistakesAr: [
      {
        title: 'استخدام git push --force بمجرد ما الـ Push يترفض',
        description:
          'أمر --force بيمسح كل الشغل اللي زمايلك رفعوه على GitHub ويبدله باللي عندك! اوعى تستخدمه على main أبداً — اعمل pull الأول.',
      },
      {
        title: 'مسح فولدر .git لحل المشاكل',
        description:
          'فولدر .git هو اللي فيه تاريخ المشروع كله! مسحه بيضيع كل الـ Commits والـ Branches، استخدم الجدول اللي هنا بدل ما تمسحه.',
      },
    ],
    proTipAr:
      'بجد، اقرأ سطور الـ hint: الرمادية اللي Git بيطبعها تحت أي رسالة خطأ؛ غالباً Git بيكون كاتبلك الأمر اللي محتاج تنسخه وتشغله بالحرف!',
  },
  'common-git-workflows': {
    introAr:
      'جمّعنا كل الأوامر اللي اتعلمتها في الدروس اللي فاتت وحطيناها في خطط عمل يومية جاهزة (Workflows): ترفع مشروع جديد من الصفر، تشتغل كل يوم لوحدك، أو تشتغل مع فريق احترافي.',
    whyUseAr:
      'عشان المبتدئ ساعات بيكون حافظ كل أمر لوحده بس مش عارف يرتبهم إزاي وهو شغال في مشروع حقيقي من الصبح لبليل. هنا هتشوف التسلسل الكامل عملياً.',
    conceptAr:
      'الشغل في أي شركة أو مشروع شخصي بيمشي وفق 3 وصفات ثابتة:\n\n١) وصفة رفع مشروع موجود على جهازك لـ GitHub لأول مرة:\ninit -> .gitignore -> add . -> commit -> branch -M main -> remote add origin -> push -u origin main.\n\n٢) وصفة الشغل اليومي الفردي (Solo Workflow):\nأول ما تصحى: pull -> تعدل في الكود -> تتأكد بـ status -> add . -> commit -> push.\n\n٣) وصفة الشغل الجماعي في الشركات (Feature Branch + PR Workflow):\nتقف على main وتعمل pull عشان تبدأ من أحدث نسخة -> تفتح Branch جديد بـ switch -c feature/name -> تشتغل وتعمل Commits -> ترفع البرانش بـ push -u origin feature/name -> تفتح Pull Request على GitHub -> زمايلك يراجعوه ويدمجوه -> ترجع لـ main وتمسح البرانش القديم!',
    practicalAr:
      'اختار الوصفة المناسبة لحالتك من القوالب اللي تحت وامشي معاها بالترتيب، ومع الوقت إيدك هتحفظها تلقائياً من غير تفكير.',
    practicalStepsAr: [
      'أول خطوة دايماً قبل أي شغل جديد في التيم: روح لـ main بـ git switch main واسحب آخر تحديثات بـ git pull origin main.',
      'افتح برانش نضيف للميزة الجديدة: git switch -c feature/my-feature.',
      'اشتغل، راجع تغييراتك بـ git status و git diff، واحفظ بـ git add . ثم git commit -m "وصف واضح".',
      'ارفع برانشك بـ git push -u origin feature/my-feature وافتح Pull Request للمراجعة على GitHub.',
    ],
    commandDescriptionsAr: {
      'git switch -c feature/my-feature': 'بينشئ برانش جديد نضيف باسم feature/my-feature وينقلك ليه فوراً عشان تبدأ ميزة جديدة.',
      'git push -u origin feature/my-feature': 'بيرفع البرانش الجديد لـ GitHub ويحفظ ربطه عشان تفتح Pull Request.',
    },
    mistakesAr: [
      {
        title: 'إنشاء Branch جديد وأنت واقف على برانش قديم أو قبل ما تعمل pull لـ main',
        description:
          'البرانش الجديد بياخد نسخة من المكان اللي أنت واقف فيه! دايماً ارجع لـ main واعمل git pull origin main قبل ما تكتب git switch -c.',
      },
      {
        title: 'ترك 10 ميزات يتراكموا من غير Commit أو Push طول الأسبوع',
        description:
          'اعمل Commits صغيرة واضحة كل ما تخلص خطوة منطقية، واعمل Push في نهاية يومك عشان تحمي شغلك على السحابة.',
      },
    ],
    proTipAr:
      'خليها قاعدة ذهبية في يومك: الصبح أول ما تبدأ شغل اكتب git pull origin main، وبالليل قبل ما تقفل اللابتوب اتأكد إن شغلك معموله commit و push!',
  },
  ...ARABIC_CONTENT_PART_4,
};

