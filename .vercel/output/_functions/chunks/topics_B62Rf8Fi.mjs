// src/data/arabic-content.js
var ARABIC_CONTENT = {
	"introduction-to-git-and-github": {
		whyTitleAr: "إيه المشكلة اللي Git بيحلها؟",
		introAr: "يعني إيه Version Control وليه Git مهم؟ ببساطة، هو إنك تتابع تغييرات مشروعك وتقدر ترجع لأي نسخة سابقة بسهولة، وكأنك ماسك تاريخ المشروع كله.",
		whyUseAr: "لأنه بيحافظ على شغلك من الضياع، وبيساعدك تراجع أي تغيير عملته لو حصل خطأ، وكمان بيخلي الشغل مع فريق أسهل من غير ما حد يمسح شغل التاني.",
		conceptAr: "تخيل إنك بتكتب كود في مشروع كبير، ومع الوقت بتعمل تعديلات كتير. لو مفيش Version Control هتضطر تعمل فولدرات زي project_final و project_final2 وتوه في النص! نظام الـ Version Control بيحل ده إنه بيحفظ تاريخ المشروع كله في مكان واحد: كل تعديل بتعمله بيتسجل كـ Commit (نقطة حفظ بتاريخها واسمك)، وتقدر ترجع لأي نقطة في ثانية. النسخة اللي على جهازك اسمها Local Repository وبتشتغل 100% Offline، أما GitHub فهو الموقع السحابي اللي بترفع عليه الـ Remote Repository عشان تحفظه وتشاركه مع فريقك بأمان.",
		practicalAr: "دورة عمل التعديلات في Git قبل الرفع بتمشي بالترتيب ده: Working Directory (تعديل الملفات) -> Staging Area (تجهيزها بـ git add) -> Repository (حفظها كـ Commit بـ git commit). وعشان تتأكد إن Git متثبت على جهازك، بتستخدم أمر git --version.",
		practicalStepsAr: [
			"عدّل ملفات المشروع عادي في الـ Working Directory على جهازك.",
			"جهّز الملفات اللي عايز تحفظها في الـ Staging Area بأمر git add.",
			"احفظ اللقطة في الـ Local Repository كـ Commit بأمر git commit.",
			"لما يكون فيه إنترنت، ارفع الـ Commits للـ Remote Repository على GitHub بأمر git push."
		],
		commandDescriptionsAr: { "git --version": "يتأكد إن Git متثبت على جهازك ويعرض رقمه." },
		mistakesAr: [{
			title: "الخلط بين Git و GitHub",
			description: "Git أداة بتشتغل على جهازك Offline، أما GitHub فهو منصة أونلاين بتستضيف المشاريع. تقدر تستخدم Git لوحده من غير نت عادي."
		}],
		proTipAr: "فكر في كل Commit كأنه Save Point في لعبة! اعمل Commits صغيرة ومنظمة عشان لو حصلت مشكلة ترجع لأقرب نقطة بسهولة."
	},
	"git-installation-and-setup": {
		whyTitleAr: "ليه بنعمل الإعدادات دي قبل ما نبدأ؟",
		introAr: "أول خطوة قبل ما تبدأ تشتغل بـ Git هي إنك تثبته على جهازك وتعرفه باسمك وإيميلك عشان كل Commit يتسجل باسمك.",
		whyUseAr: "عشان من غير ما تضبط الـ user.name والـ user.email، Git مش هيرضى يسجل أي Commit، وكمان ربط الإيميل بنفس إيميل GitHub بيخلي شغلك يظهر في البروفايل بتاعك.",
		conceptAr: "لما بتثبت Git لأول مرة على Windows أو macOS أو Linux، بتعمل إعدادات Global مرة واحدة بس في الجهاز. أهم 3 إعدادات هما: اسمك، إيميلك، واسم الـ Default Branch (مسار العمل الرئيسي في مشروعك — وهنتعرف على الفروع بالتفصيل في درس 05) اللي يفضل تخليه main عشان يطابق GitHub.",
		practicalAr: "افتح الـ Terminal أو Git Bash ونفذ أوامر الـ config بالترتيب، وبعدها تأكد إن كل حاجة اتسجلت صح بأمر git config --list.",
		practicalStepsAr: [
			"ثبت Git حسب نظام التشغيل بتاعك وتأكد بأمر git --version.",
			"سجل اسمك بـ git config --global user.name.",
			"سجل إيميلك (نفس إيميل GitHub) بـ git config --global user.email.",
			"خلي مسار العمل الرئيسي (Default Branch) اسمه main بأمر git config --global init.defaultBranch main (هنفهم الفروع بالتفصيل قدام)."
		],
		commandDescriptionsAr: {
			"git --version": "يعرض رقم نسخة Git المتثبتة على جهازك.",
			"git config --global user.name \"Your Name\"": "بيحدد اسمك اللي هيظهر على كل الـ Commits.",
			"git config --global user.email \"your@email.com\"": "بيحدد إيميلك المرتبط بحساب GitHub.",
			"git config --global init.defaultBranch main": "بيخلي اسم المسار الرئيسي الافتراضي (Default Branch) هو main بدل master.",
			"git config --list": "بيعرض كل إعدادات Git المحفوظة حالياً."
		},
		mistakesAr: [{
			title: "استخدام إيميل مختلف عن حساب GitHub",
			description: "لو الإيميل مختلف، الـ Commits هتترفع عادي بس مش هتتربط بحسابك ومش هتظهر في الـ Contribution Graph."
		}],
		proTipAr: "لو عندك مشروع للشغل ومشروع شخصي، تقدر تغير الإيميل جوا فولدر المشروع بس لما تشيل كلمة --global من الأمر."
	},
	"creating-and-initializing-repositories": {
		whyTitleAr: "إزاي بنحوّل فولدر عادي لمشروع متوصل بـ GitHub؟",
		introAr: "عندك مشروع موبايل أبليكيشن أو موقع ويب في فولدر عادي على جهازك وعايز ترفعه على GitHub؟ هنا هتفهم كل خطوة بالتفصيل ومن غير حفظ.",
		whyUseAr: "لأن أي فولدر عادي على الكمبيوتر Git ما يعرفش عنه حاجة لسه. لازم الأول تهيّأه بـ git init، وتجهز ملفاتك بـ git add، وتحفظ أول نقطة بتاريخ المشروع بـ git commit، وبعدين تربطه بـ GitHub عن طريق remote.",
		conceptAr: "تخيل إنك خلصت شغل على مشروع جديد (مثلاً موبايل أبليكيشن أو موقع ويب) وموجود في فولدر عادي على جهازك، وعايز تبدأ ترفعه على GitHub وتشتغل عليه باحترافية. الموضوع بيمشي بالترتيب المنطقي ده:\n\n1) الأول بتفتح GitHub وتعمل Create Repository فاضي (من غير README أو ملفات جاهزة)، وبتاخد الرابط بتاعه.\n\n2) بعد كده تفتح الـ Terminal جوا فولدر مشروعك وتكتب git init. الأمر ده بيعمل فولدر مخفي اسمه .git — وده \"مخ المشروع\" اللي بيحوّل الفولدر العادي لـ Git Repository يقدر يراقب كل حرف بيتغير، وبيسجل كل الـ Commits والـ Branches. (أوعى تمسحه إلا لو عايز تمسح تاريخ Git كله!).\n\n3) دلوقتي Git شايف ملفاتك بس لسه ما دخلتش الحفظ. بتكتب git add: لو أول مرة أو عايز ترفع كل الملفات والتعديلات اللي عملتها مرة واحدة بتكتب git add . (النقطة معناها كل الملفات)، ولو عايز ملف واحد بس بعد تعديل معين بتكتب git add اسم_الملف. كده بتضمن إن كل التعديلات اللي اخترتها بقت جاهزة للدفع.\n\n4) بعدها بتكتب git commit -m \"Initial commit\" عشان تقفل اللقطة دي وتثبتها في سجل التاريخ على جهازك.\n\n5) أخيراً، كلمة remote معناها \"المخزن البعيد على الإنترنت\". بأمر git remote add origin <الرابط> إنت بتعرّف مشروعك إن الرابط ده على GitHub اسمه المختصر origin، وبعدها git push -u origin main بيرفع شغلك كله أونلاين (حرف -u اختصار لـ --set-upstream عشان Git يحفظ الربط ده والمرات الجاية تكتب git push بس)!",
		practicalAr: "شوف الترتيب العملي الكامل من أول ما يكون عندك فولدر عادي لحد ما يظهر الكود على GitHub:",
		practicalStepsAr: [
			"ادخل جوا فولدر مشروعك في الـ Terminal بأمر cd.",
			"شغل git init عشان تنشئ فولدر .git.",
			"اعمل أول Commit لملفاتك، وبعدين اربطه برابط GitHub بأمر git remote add origin."
		],
		commandDescriptionsAr: {
			"git init": "بيحوّل الفولدر الحالي لـ Git Repository جديد بإنشاء فولدر مخفي اسمه .git/ يراقب كل التغييرات.",
			"git status": "بيعرض حالة الملفات الحالية (إيه اللي اتعدل بالأحمر، وإيه اللي جاهز للحفظ بالأخضر).",
			"git remote add origin <repository-url>": "كلمة remote معناها مخزن بعيد على الإنترنت (GitHub)، وorigin هو الاسم المختصر الافتراضي للرابط عشان ما تكتبش الرابط الطويل كل مرة.",
			"git remote -v": "حرف -v اختصار لـ verbose (بالتفصيل) — بيعرضلك روابط الـ Remote المتوصلة بالمشروع للرفع (push) والسحب (fetch)."
		},
		mistakesAr: [{
			title: "تشغيل git init جوا الـ Desktop أو فولدر الـ User",
			description: "اتأكد دايماً إنك جوا فولدر المشروع نفسه قبل ما تشغل git init عشان ما تتبعش ملفات النظام كلها بالغلط."
		}],
		proTipAr: "لما ترفع مشروع موجود أصلاً على جهازك، اعمل الريبو على GitHub فاضي تماماً (من غير README أو .gitignore) عشان تتجنب تعارض التاريخ في أول Push."
	},
	"basic-git-commands": {
		whyTitleAr: "ليه الأوامر دي هي أساس شغلك كل يوم؟",
		introAr: "دي الأوامر اليومية اللي هتستخدمها كل ساعة وأنت شغال: تشوف إيه اتغير، تجهز الملفات، تحفظ Commit، وتراجع التاريخ.",
		whyUseAr: "لأن 80% من شغلك اليومي بـ Git بيعتمد على الأوامر الأساسية دي: status و add و commit و log و diff.",
		conceptAr: "الدرس ده هو القلب العملي لشغلك اليومي بـ Git؛ هتفهم فيه كل الأوامر اللي بتستخدمها من أول ما تعدل ملف لحد ما تحفظه وتراجع تاريخه — وكل الأوامر دي بتكتبها وتشوف نتيجتها جوه نافذة سطر الأوامر (Terminal / Command Line Window). الفكرة كلها بتدور حوالين 3 مناطق: (1) الـ Working Directory ودي ملفات مشروعك العادية اللي بتعدل فيها، (2) الـ Staging Area ودي منطقة التجهيز اللي بتختار فيها إيه الملفات اللي جاهزة تتحفظ، و(3) الـ Local Repository وده التاريخ الدائم للـ Commits.\n\nأول ما تعدل ملفاتك، بتشغل git status في الـ Terminal عشان تشوف إيه الملفات الجديدة أو المتعدلة. ولو عايز تشوف إيه السطور اللي اتغيرت بالظبط قبل التجهيز اكتب git diff، ولو بعد ما جهزتها في الـ Staging Area اكتب git diff --staged. بعدها بتجهز كل الملفات بأمر git add . أو تحدد ملف أو أكتر في نفس السطر زي git add app.jsx index.jsx، وبعدين تحفظ اللقطة برسالة واضحة بأمر git commit -m \"وصف التعديل\".\n\nولما تحب تراجع التاريخ: أمر git log بيعرضلك كل الـ Commits بالتفصيل (المؤلف والتاريخ والرسالة)، وأمر git log --oneline بيختصرهم في سطر واحد لكل Commit عشان تقرأهم بسرعة، وأمر git show بيعرضلك تفاصيل وتغييرات آخر Commit بالكامل. أما لو حبيت ترجع أو تعدل ملفات: أمر git restore filename بيلغي تعديلاتك غير المحفوظة ويرجع الملف لآخر Commit، وأمر git reset HEAD filename بيطلع الملف من الـ Staging Area من غير ما يمسح تعديلاتك، وأمر git rm filename بيمسح الملف من المشروع ومن Git مع بعض، وأمر git mv old-name new-name بيغير اسم الملف أو ينقله مع الحفاظ على تاريخه.",
		practicalAr: "اتعود دايماً تشغل git status قبل وبعد كل خطوة، واستخدم git diff لو عايز تشوف السطور اللي اتغيرت بالظبط قبل ما تعمل Commit.",
		practicalStepsAr: [
			"شغل git status عشان تشوف الملفات المتعدلة والجديدة.",
			"ضيف الملفات بالـ git add . أو لملف معين git add filename.",
			"احفظ التغييرات بـ git commit -m \"وصف التعديل\".",
			"راجع التاريخ المختصر بأمر git log --oneline."
		],
		commandDescriptionsAr: {
			"git status": "بيعرض الملفات المتعدلة واللي في الـ Staging Area والملفات الجديدة.",
			"git add .": "النقطة (.) معناها كل الملفات اللي اتعدلت أو اتضافت في الفولدر الحالي دفعة واحدة لمنطقة التجهيز (Staging).",
			"git add filename": "بيضيف ملف واحد بس محدد للـ Staging Area بدل ما يضيف كل الملفات، وكمان تقدر تكتب كذا ملف في نفس السطر بمسافة بينهم زي: git add app.jsx index.jsx.",
			"git commit -m \"Initial commit\"": "حرف -m اختصار لـ message (رسالة)، بتكتب بعدها وصف التغيير بين علامات تنصيص عشان يتحفظ في تاريخ المشروع.",
			"git log": "بيعرض تاريخ الـ Commits بالتفصيل.",
			"git log --oneline": "بيعرض تاريخ الـ Commits بشكل مختصر سطر لكل Commit.",
			"git diff": "بيوريك السطور اللي اتعدلت قبل ما تعمل add.",
			"git diff --staged": "بيوريك التعديلات اللي اتعملها add ومستنية الـ Commit.",
			"git show": "بيعرض تفاصيل وتغييرات آخر Commit.",
			"git restore filename": "بيلغي التعديلات غير المحفوظة في ملف ويرجعه لآخر Commit.",
			"git reset HEAD filename": "بيشيل الملف من الـ Staging Area من غير ما يمسح تعديلاتك.",
			"git rm filename": "بيمسح ملف متتبع من المشروع ومن الـ Git Staging في خطوة واحدة.",
			"git mv old-name new-name": "بيغير اسم الملف أو ينقله مع الحفاظ على تاريخه في Git."
		},
		mistakesAr: [{
			title: "كتابة رسائل Commit مبهمة زي \"fix\" أو \"update\"",
			description: "اكتب رسالة واضحة بتوصف التغيير زي \"Fix navbar alignment on mobile\" عشان لما ترجع للتاريخ بعد شهر تفهم عملت إيه."
		}],
		proTipAr: "استخدم git log --oneline دايماً لما تحب تاخد نظرة سريعة على آخر التعديلات وتجيب الـ Commit ID بسهولة."
	},
	"working-with-github-repositories": {
		introAr: "اتعلم إزاي تنزل أي مشروع من GitHub لجهازك بـ git clone، وإزاي ترفع وتنزل التعديلات بـ push و pull و fetch.",
		whyUseAr: "عشان تقدر تشتغل على مشاريعك من أي جهاز، أو تنزل مشاريع Open Source وتشارك في تطويرها مع فريق.",
		conceptAr: "الـ Clone بينزل نسخة كاملة من الريبو اللي على GitHub لجهازك لأول مرة. بعد كده: git push بيرفع الـ Commits بتاعتك لـ GitHub، و git fetch بيشيك لو فيه جديد من غير ما يعدل ملفاتك، و git pull بينزل الجديد ويدمجه مع شغلك.",
		practicalAr: "انسخ رابط الريبو من زرار Code على GitHub (HTTPS أو SSH)، وشغل git clone في الـ Terminal، ومتنساش تدخل جوا الفولدر بأمر cd.",
		practicalStepsAr: [
			"انسخ رابط الريبو من GitHub وشغل git clone <url>.",
			"ادخل جوا الفولدر الجديد بأمر cd repo-name.",
			"قبل ما تبدأ شغل، اسحب آخر تحديثات بـ git pull origin main.",
			"بعد ما تخلص تعديلاتك وتعمل Commit، ارفعها بـ git push origin main."
		],
		commandDescriptionsAr: {
			"git clone <repository-url>": "بينزل الريبو كامل من GitHub في فولدر جديد على جهازك.",
			"git push origin main": "بيرفع الـ Commits المحلية لفرع main على GitHub.",
			"git pull origin main": "بينزل أحدث تعديلات من GitHub ويدمجها في جهازك.",
			"git fetch": "بيجيب أخبار التحديثات من GitHub من غير ما يلمس ملفاتك."
		},
		mistakesAr: [{
			title: "نسيان الدخول جوا الفولدر بعد git clone",
			description: "أمر clone بيعمل فولدر جديد باسم المشروع. لازم تكتب cd اسم_الفولدر قبل ما تشغل أي أمر Git تاني."
		}],
		proTipAr: "اعمل git pull origin main قبل ما تبدأ تكتب كود كل يوم، عشان تتأكد إنك شغال على أحدث نسخة من المشروع."
	},
	"git-branches": {
		whyTitleAr: "ليه بنعمل Branches بدل ما نعدل في الأساسي؟",
		introAr: "الـ Branch هو مسار تطوير منفصل بيسمحلك تبني ميزة جديدة أو تصلح مشكلة من غير ما تبوظ الكود الأساسي في main.",
		whyUseAr: "عشان الكود اللي في main يفضل دايماً شغال ومستقر، وأي تجربة أو ميزة نص خلصانة تفضل معزولة في Branch لوحدها.",
		conceptAr: "تخيل إن main هو الطريق السريع الأساسي اللي عليه النسخة الشغالة من الموقع. لما تحب تضيف ميزة جديدة (مثلاً صفحة Login) أو تجرب فكرة، بدل ما تعدل على الطريق الرئيسي وتعرضه للعطل، بتفتح حارة جانبية مستقلة (Branch) تاخد نسخة من الكود وتشتغل فيها براحتك. لو غلطت، main سليم 100%! ولما تخلص وتختبر شغلك، بتدمجه (Merge) تاني في main وتمسح الحارة الجانبية. الميزة في Git إن الـ Branch خفيف جداً وبيتعمل في جزء من الثانية لأنه مجرد مؤشر (Pointer) بيشاور على آخر Commit.",
		practicalAr: "استخدم git switch -c عشان تعمل Branch جديد وتتنقل ليه في خطوة واحدة، ولما تخلص ارجع لـ main واعمل git merge.",
		practicalStepsAr: [
			"اعمل Branch جديد واتنقل ليه فوراً: git switch -c feature-login.",
			"اشتغل واعمل Commits عادي جوا البرانش الجديد.",
			"لما تخلص، ارجع للـ main بأمر git switch main.",
			"ادمج شغلك في main بأمر git merge feature-login وامسح البرانش بأمر git branch -d."
		],
		commandDescriptionsAr: {
			"git branch": "بيعرض كل الـ Branches الموجودة وبيعلم على البرانش الحالي.",
			"git branch feature-login": "بينشئ Branch جديد من غير ما ينقلك ليه.",
			"git switch feature-login": "بينقلك لـ Branch موجود بالفعل (الأمر الحديث).",
			"git checkout feature-login": "الأمر الكلاسيكي للتنقل بين الـ Branches (أو checkout -b للإنشاء).",
			"git switch -c feature-login": "بينشئ Branch جديد وينقلك ليه في أمر واحد.",
			"git branch -m new-name": "بيغير اسم البرانش الحالي.",
			"git branch -d feature-login": "بيمسح Branch بعد ما يكون اتدمج خلاص.",
			"git merge feature-login": "بيدمج تعديلات feature-login جوا البرانش الحالي.",
			"git cherry-pick <commit-id>": "بينقل Commit واحد محدد من برانش تاني للبرانش الحالي."
		},
		mistakesAr: [{
			title: "محاولة مسح البرانش وأنت واقف جواه",
			description: "Git مش هيسمحلك تمسح البرانش اللي أنت شغال عليه حالياً. لازم ترجع لـ main الأول بـ git switch main وبعدين تمسحه."
		}],
		proTipAr: "سمي الـ Branches بأسماء واضحة زي feature/login أو fix/header عشان تعرف وظيفة كل برانش من اسمه."
	},
	"git-merge-and-conflict-basics": {
		introAr: "إزاي تدمج شغل برانشين مع بعض، وإيه هو الـ Merge Conflict وليه بيحصل وإزاي تحله بهدوء في 4 خطوات.",
		whyUseAr: "لأن في الشغل الجماعي طبيعي اتنين يعدلوا نفس الملف، وفهم حل الـ Conflicts بيخليك ما تخافش أبداً من رسائل التعارض.",
		conceptAr: "في Git عندنا نوعين من الدمج: Fast-Forward Merge لما main ما يكونش عليه Commits جديدة فـ Git بيحرك المؤشر لقدام بس، و Three-Way Merge لما البرانشين يكون عليهم Commits جديدة فبيعمل Merge Commit يجمعهم. الـ Merge Conflict بيحصل بس لما برانشين يعدلوا نفس السطور في نفس الملف.",
		practicalAr: "لما يظهر Conflict، افتح الملف، اختار الكود اللي محتاجه، امسح علامات التعارض، وبعدين اعمل git add . و git commit.",
		practicalStepsAr: [
			"شغل git status عشان تعرف أنهي ملفات فيها تعارض.",
			"افتح الملف في VS Code واختار التعديل المطلوب (Current أو Incoming أو الاتنين).",
			"اتأكد إنك مسحت كل علامات <<<<<<< و ======= و >>>>>>>.",
			"اعمل git add . وبعدها git commit -m \"Resolve merge conflict\"."
		],
		commandDescriptionsAr: {
			"git merge branch-name": "بيدمج البرانش المحدد في البرانش اللي أنت واقف عليه.",
			"git status": "بيوضح الملفات اللي لسه فيها تعارض (both modified).",
			"git add .": "بيبلغ Git إنك خلاص حليت التعارض في الملفات.",
			"git commit -m \"Resolve merge conflict\"": "بيقفل عملية الدمج ويسجلها في التاريخ.",
			"git rebase main": "بيرص الـ Commits بتاعتك فوق آخر تحديث في main في خط مستقيم."
		},
		mistakesAr: [{
			title: "نسيان مسح علامات <<<<<<< أو >>>>>>> من الكود",
			description: "لو سبت العلامات دي جوا الملف، الكود هيعمل Syntax Error. راجع الملف كويس قبل ما تعمل Commit."
		}],
		proTipAr: "لو حسيت إن الـ Merge اتلخبط منك وعايز تلغيه وترجع زي ما كنت، شغل git merge --abort وهيرجعك قبل الدمج فوراً."
	},
	"working-with-remote-repositories": {
		introAr: "اتعلم تدير روابط الـ Remote زي origin، وتغير الرابط من HTTPS لـ SSH، وتحدث مشروعك بأمان.",
		whyUseAr: "عشان ساعات بتحتاج تربط مشروعك بريبو جديد، أو تغير رابط GitHub من HTTPS لـ SSH من غير ما تعيد المشروع من الأول.",
		conceptAr: "الـ Remote هو مجرد اسم مختصر لرابط الريبو على GitHub، والاسم الافتراضي دايماً هو origin. تقدر تشوف الروابط أو تعدلها أو تمسحها في أي وقت من غير ما تأثر على ملفاتك المحلية.",
		practicalAr: "استخدم git remote -v للمراجعة، و git remote set-url لو عايز تغير الرابط، و git fetch لو عايز تشوف التحديثات قبل ما تدمجها.",
		practicalStepsAr: [
			"تأكد من الروابط المتوصلة بأمر git remote -v.",
			"لتغيير الرابط استخدم git remote set-url origin <new-url>.",
			"اسحب التحديثات بأمر git pull origin main أو شيك عليها الأول بـ git fetch origin."
		],
		commandDescriptionsAr: {
			"git remote -v": "بيعرض أسماء وروابط الـ Remotes المتصلة بالمشروع.",
			"git remote add origin <url>": "بيربط الريبو المحلي برابط GitHub جديد.",
			"git remote set-url origin <url>": "بيعدل رابط origin الحالي (ممتاز للتحويل لـ SSH).",
			"git remote remove origin": "بيفصل رابط origin من المشروع المحلي.",
			"git fetch origin": "بينزل معلومات التحديثات الجديدة من غير دمج.",
			"git pull origin main": "بينزل التحديثات ويدمجها في فرع main.",
			"git push origin main": "بيرفع التعديلات المحلية لفرع main على GitHub."
		},
		mistakesAr: [{
			title: "كتابة git remote add origin مرتين",
			description: "لو ظهرلك \"remote origin already exists\"، استخدم git remote set-url origin بدل add."
		}],
		proTipAr: "في أول مرة ترفع فيها برانش، اكتب git push -u origin main؛ حرف -u اختصار لـ --set-upstream (بيحفظ الربط بين الفرع المحلي والفرع على GitHub)، فبعد كده تقدر تكتب git push و git pull بس من غير باقي الأمر."
	},
	"github-collaboration-and-forking": {
		introAr: "إزاي تشتغل مع فريق أو تساهم في مشاريع Open Source على GitHub باستخدام Fork و Upstream ودعوة الـ Collaborators.",
		whyUseAr: "لأن في مشاريع الـ Open Source مش معاك صلاحية ترفع مباشرة على ريبو غيرك؛ فبتاخد نسخة (Fork) في حسابك، تعدل براحتك، وبعدين تبعت Pull Request.",
		conceptAr: "الفرق بين Fork و Clone بسيط: الـ Fork بيعمل نسخة من الريبو جوا حسابك على GitHub، أما الـ Clone فبينزل الريبو من GitHub لجهازك. ولما تعمل Fork، بنضيف رابط الريبو الأصلي باسم upstream عشان نفضل نسحب منه أحدث التحديثات.",
		practicalAr: "اضغط Fork على GitHub، اعمل Clone لنسختك، ضيف الـ upstream بـ git remote add upstream، واشتغل دايماً على Feature Branch.",
		practicalStepsAr: [
			"اعمل Fork للريبو على GitHub، وبعدين git clone لنسختك على جهازك.",
			"اربط الريبو الأصلي كـ upstream بأمر git remote add upstream <original-url>.",
			"اسحب تحديثات الريبو الأصلي بأمر git fetch upstream && git merge upstream/main.",
			"ارفع تعديلاتك على حسابك (origin) وافتح Pull Request للريبو الأصلي."
		],
		commandDescriptionsAr: {
			"git remote add upstream <original-url>": "بيربط الريبو الأصلي باسم upstream عشان تحدث نسختك منه.",
			"git fetch upstream": "بيجيب أحدث الـ Commits من الريبو الأصلي.",
			"git merge upstream/main": "بيدمج تحديثات الريبو الأصلي في برانش main عندك."
		},
		mistakesAr: [{
			title: "الشغل مباشرة على main في الريبو المعمول له Fork",
			description: "اعمل Branch جديد لكل تعديل في الـ Fork بتاعك عشان تفضل نسخة main نظيفة وسهلة التحديث من upstream."
		}],
		proTipAr: "لو شغال مع فريقك في مشروع خاص، ضيفهم من Settings -> Collaborators عشان يقدروا يرفعوا Branches مباشرة من غير Fork."
	},
	"github-pull-requests": {
		introAr: "الـ Pull Request (PR) هو قلب الشغل الجماعي على GitHub: بتعرض فيه تعديلاتك عشان زمايلك يراجعوها قبل ما تندمج في main.",
		whyUseAr: "عشان بيمنع دخول أخطاء مباشرة على الكود الأساسي، وبيدي فرصة لمراجعة الكود (Code Review) والمناقشة قبل الدمج.",
		conceptAr: "الفرق بين git merge والـ Pull Request إن merge ده أمر محلي على جهازك، أما الـ PR فهو ميزة على GitHub بتضيف خطوة المراجعة، والتعليقات على السطور، والموافقة (Approve) قبل ما الكود يندمج في main.",
		practicalAr: "ارفع البرانش بتاعك على GitHub، افتح صفحة الريبو، واضغط Compare & pull request عشان تفتح طلب المراجعة.",
		practicalStepsAr: [
			"ارفع البرانش الجديد: git push -u origin feature-login.",
			"افتح الريبو على GitHub واضغط Compare & pull request.",
			"اكتب عنوان ووصف واضح للتغييرات واطلب مراجعة زمايلك.",
			"بعد الموافقة (Approve)، اضغط Merge pull request."
		],
		commandDescriptionsAr: { "git push -u origin feature-login": "بيرفع البرانش الجديد لـ GitHub عشان تفتح منه Pull Request." },
		mistakesAr: [{
			title: "فتح Pull Request ضخم فيه 50 ملف متغير",
			description: "الـ PRs الصغيرة اللي بتركز على ميزة واحدة بتتراجع أسرع وبتقلل جداً من احتمالية الـ Merge Conflicts."
		}],
		proTipAr: "لو كتبت \"Closes #12\" جوا وصف الـ Pull Request، GitHub هيقفل Issue رقم 12 أوتوماتيك أول ما الـ PR يندمج!"
	},
	"github-issues-and-discussions": {
		introAr: "نظم شغلك ومشاكل المشروع على GitHub باستخدام Issues للمهام والـ Bugs، و Discussions للأسئلة والأفكار المفتوحة.",
		whyUseAr: "عشان بدل ما المهام والشكاوى تضيع في الشات، كل Bug أو Feature بيبقى له رقم وتاريخ ومسؤول محدد.",
		conceptAr: "GitHub Issues معمولة للمهام القابلة للتنفيذ والتقفيل (زي Bug أو ميزة جديدة)، وبتتنظم بـ Labels و Milestones. تقدر كمان تربطها بـ GitHub Projects عشان تديرها على لوحة Kanban (Todo / In Progress / Done). أما Discussions فهي ساحة نقاش وأسئلة عامة.",
		practicalAr: "لما تلاقي Bug، افتح Issue جديدة، اكتب خطوات تكرار المشكلة، وحطلها Label زي bug، وحدد Milestone للإصدار الجاي.",
		practicalStepsAr: [
			"افتح تبويب Issues واضغط New Issue.",
			"اكتب عنوان واضح وتفاصيل المشكلة أو الميزة المطلوبة.",
			"حدد Assignee (الشخص المسؤول) و Labels (زي bug أو enhancement).",
			"اقفل الـ Issue لما تتحل أو اربطها بـ Pull Request."
		],
		mistakesAr: [{
			title: "استخدام Issues لأسئلة الدعم العام",
			description: "خلي الـ Issues للمشاكل والمهام الحقيقية، واستخدم Discussions لأي أسئلة أو اقتراحات عامة."
		}],
		proTipAr: "تقدر تعمل Issue Templates جاهزة في المشروع عشان أي حد يبلغ عن Bug يلتزم بكتابة التفاصيل المهمة."
	},
	"readme-and-gitignore": {
		introAr: "ملف README.md هو واجهة مشروعك على GitHub، وملف .gitignore هو الحارس اللي بيمنع رفع الملفات السرية والتقيلة.",
		whyUseAr: "عشان أي حد يفتح مشروعك يفهم بيشتغل إزاي من الـ README، وعشان ما ترفعش كلمات السر (.env) أو node_modules بالغلط.",
		conceptAr: "ملف README.md بيتكتب بلغة Markdown وبيظهر أوتوماتيك في الصفحة الرئيسية للريبو. أما .gitignore فبتكتب فيه أسماء الملفات والفولدرات اللي Git يتجاهلها تماماً زي node_modules/ و .env و dist/.",
		practicalAr: "اعمل ملف .gitignore في بداية أي مشروع قبل أول Commit، وحط فيه .env و node_modules/ عشان تحمي مفاتيح الـ API بتاعتك.",
		practicalStepsAr: [
			"أنشئ ملف باسم .gitignore في جذر المشروع.",
			"اكتب جواه الفولدرات التقيلة والملفات السرية (node_modules/, .env, dist/).",
			"أنشئ ملف README.md يشرح فكرة المشروع وخطوات تشغيله."
		],
		commandDescriptionsAr: { "git rm --cached .env": "بيوقف تتبع ملف .env لو كنت رفعته بالغلط من غير ما يمسحه من جهازك." },
		mistakesAr: [{
			title: "إضافة .gitignore بعد ما تكون عملت Commit لـ .env أو node_modules",
			description: "ملف .gitignore بيتجاهل الملفات الجديدة بس. لو الملف اتعمله Commit قبل كده، لازم تشيله الأول بأمر git rm --cached."
		}],
		proTipAr: "اعمل ملف .env.example وارفع فيه أسماء المتغيرات فاضية (من غير القيم السرية) عشان زمايلك يعرفوا إيه المطلوب لتشغيل المشروع."
	},
	"undoing-changes-and-fixing-mistakes": {
		introAr: "غلطت في تعديل أو عملت Commit بدري؟ هنا هتتعلم ترجع خطوة لورا بأمان سواء قبل الـ Commit أو بعده.",
		whyUseAr: "عشان أكبر ميزة في Git إنك تقدر تصلح غلطاتك من غير ما تضيع شغلك، بس لازم تختار الأمر الصح حسب المرحلة.",
		conceptAr: "لو التعديل لسه على جهازك: git restore بيرجع الملف. لو في الـ Staging Area: git restore --staged بيشيله. لو عملت Commit ولسه ما رفعتهوش: git reset أو git commit --amend. لو رفعته على GitHub خلاص: استخدم git revert عشان تعكس التغيير بأمان.",
		practicalAr: "افتكر القاعدة الذهبية: استعمل reset في شغلك المحلي قبل الـ Push، واستعمل revert لأي Commit اترفع خلاص عشان ما تبوظش تاريخ الفريق.",
		practicalStepsAr: [
			"لإلغاء تعديل في ملف قبل git add: استخدم git restore filename.",
			"لإخراج ملف من الـ Staging Area: استخدم git restore --staged filename.",
			"لتعديل رسالة آخر Commit محلي: استخدم git commit --amend.",
			"لعكس Commit اترفع على GitHub: استخدم git revert <commit-id>."
		],
		commandDescriptionsAr: {
			"git restore filename": "بيلغي تعديلاتك في الملف ويرجعه لآخر Commit.",
			"git restore --staged filename": "بيطلع الملف من الـ Staging Area من غير ما يمسح شغلك.",
			"git commit --amend": "بيعدل رسالة أو محتوى آخر Commit محلي.",
			"git revert <commit-id>": "بيعمل Commit جديد يعكس تأثير Commit قديم بأمان.",
			"git reset --soft HEAD~1": "بيلغي آخر Commit وبيسيب التغييرات جاهزة في الـ Staging Area.",
			"git reset --mixed HEAD~1": "بيلغي آخر Commit وبيسيب التغييرات في ملفاتك عادي.",
			"git reset --hard HEAD~1": "تحذير: بيمسح آخر Commit وكل التغييرات نهائياً من جهازك."
		},
		mistakesAr: [{
			title: "استخدام git reset --hard بتسرع",
			description: "خيار --hard بيمسح تعديلاتك نهائياً من الجهاز. استخدم --soft أو --mixed إلا لو متأكد 100% إنك مش عايز الكود."
		}],
		proTipAr: "استخدم git revert دايماً على الـ Branches المشتركة زي main عشان ما تسببش تعارض مع زمايلك."
	},
	"git-stash": {
		introAr: "شغال في ميزة نص خلصانة ومحتاج تتنقل لبرانش تاني بسرعة؟ git stash بيشيل تعديلاتك على الرف مؤقتاً وترجع تلاقيها زي ما هي.",
		whyUseAr: "عشان بدل ما تضطر تعمل Commit لكود مش شغال أو ناقص، تقدر تخبيه مؤقتاً وتنظف مساحة شغلك في ثانية.",
		conceptAr: "تخيل الـ Stash كأنه درج مكتب مؤقت: بتحط فيه الورق اللي لسه ما خلصش بـ git stash، وتقفل شغلك على برانش تاني، ولما ترجع بتطلع الورق تاني بـ git stash pop.",
		practicalAr: "اعمل git stash قبل ما تغير البرانش، ولما ترجع شغل git stash pop عشان ترجع تعديلاتك وتمسحها من قائمة الـ Stash.",
		practicalStepsAr: [
			"خبي التعديلات المؤقتة بأمر git stash.",
			"اتنقل للبرانش التاني، خلص شغلك، وارجع لبرانشك الأصلي.",
			"رجع تعديلاتك بأمر git stash pop (أو git stash apply لو عايز تحتفظ بنسخة في الـ Stash)."
		],
		commandDescriptionsAr: {
			"git stash": "بيخبي التعديلات المؤقتة وينظف الـ Working Directory.",
			"git stash push -m \"WIP navbar\"": "بيخزن Stash باسم واضح أو لملف معين بس.",
			"git stash list": "بيعرض كل الحاجات المخزنة في الـ Stash.",
			"git stash apply": "بيرجع آخر Stash ويسيبه محفوظ في القائمة.",
			"git stash pop": "بيرجع آخر Stash ويمسحه من القائمة.",
			"git stash drop": "بيمسح آخر Stash من غير ما يطبقه.",
			"git stash clear": "تحذير: بيمسح كل الـ Stashes المحفوظة مرة واحدة نهائياً."
		},
		mistakesAr: [{
			title: "نسيان إن الملفات الجديدة (Untracked) مش بتتخزن تلقائياً",
			description: "الملفات الجديدة اللي عمرها ما اتعملها git add مش بتدخل في git stash العادي. استخدم git stash -u عشان تشملها."
		}],
		proTipAr: "سمي الـ Stash بتاعك بأمر git stash push -m \"navbar wip\" عشان تفتكر جواه إيه لما تفتح git stash list."
	},
	"git-tags-and-releases": {
		introAr: "علّم الإصدارات المهمة في مشروعك زي v1.0.0 باستخدام Git Tags، وانشرها كـ Releases جاهزة للتحميل على GitHub.",
		whyUseAr: "عشان تقدر ترجع لأي نسخة أطلقتها للمستخدمين في أي وقت وتنشر ملاحظات الإصدار (Changelog) بشكل منظم.",
		conceptAr: "الـ Tag هو علامة ثابتة بتتحط على Commit معين (زي v1.0.0) ومش بتتحرك مع الوقت زي الـ Branch. الـ Tags بتتعمل محلياً الأول ومحتاجة أمر Push مخصوص عشان توصل لـ GitHub وتعمل منها Release.",
		practicalAr: "اعمل Tag برقم الإصدار بأمر git tag v1.0.0، وارفعه لـ GitHub بأمر git push origin v1.0.0.",
		practicalStepsAr: [
			"اقف على الـ Commit المستهدف واكتب git tag v1.0.0.",
			"ارفع الـ Tag لـ GitHub بأمر git push origin v1.0.0.",
			"على GitHub افتح قسم Releases واعمل Draft a new release بالـ Tag ده."
		],
		commandDescriptionsAr: {
			"git tag": "بيعرض كل الـ Tags الموجودة في المشروع.",
			"git tag v1.0.0": "بينشئ Lightweight Tag سريع على الـ Commit الحالي.",
			"git tag -a v1.0.0 -m \"Release v1.0.0\"": "بينشئ Annotated Tag كامل باسم المؤلف والتاريخ ورسالة الإصدار.",
			"git tag -d v1.0.0": "بيمسح Tag من جهازك المحلي.",
			"git push origin v1.0.0": "بيرفع Tag معين لـ GitHub.",
			"git push origin --tags": "بيرفع كل الـ Tags المحلية مرة واحدة لـ GitHub."
		},
		mistakesAr: [{
			title: "الاعتماد على git push العادي لرفع الـ Tags",
			description: "أمر git push مش بيرفع الـ Tags تلقائياً؛ لازم تكتب git push origin --tags أو ترفع اسم الـ Tag."
		}],
		proTipAr: "اتبع نظام Semantic Versioning (MAJOR.MINOR.PATCH) زي v1.2.0 عشان ترتيب الإصدارات يكون واضح للجميع."
	},
	"github-authentication": {
		introAr: "اربط جهازك بحساب GitHub بأمان باستخدام Personal Access Token (HTTPS) أو مفتاح SSH من غير ما تكتب باسورد كل شوية.",
		whyUseAr: "عشان GitHub وقف تسجيل الدخول بكلمة سر الحساب العادية في الـ Terminal، ولازم تستخدم Token أو SSH Key.",
		conceptAr: "عندك طريقتين للربط: HTTPS مع Personal Access Token (سهل وسريع وبيتحفظ في Credential Manager)، أو SSH Keys (مفتاح عام بترفعوا على GitHub ومفتاح خاص بيفضل على جهازك وبيدخلك أوتوماتيك).",
		practicalAr: "لو هتستخدم SSH، اعمل مفتاح جديد بأمر ssh-keygen، ضيف ملف الـ .pub في إعدادات GitHub، واختبر الاتصال بأمر ssh -T git@github.com.",
		practicalStepsAr: [
			"ولد مفتاح SSH بأمر ssh-keygen -t ed25519 -C \"your@email.com\".",
			"انسخ محتوى ملف المفتاح العام (id_ed25519.pub).",
			"ضيفه في GitHub -> Settings -> SSH and GPG keys.",
			"اختبر الاتصال بأمر ssh -T git@github.com."
		],
		commandDescriptionsAr: {
			"ssh-keygen -t ed25519 -C \"your@email.com\"": "بينشئ مفتاح SSH حديث وآمن على جهازك.",
			"ssh -T git@github.com": "بيختبر إن GitHub اتعرف على مفتاح الـ SSH بتاعك بنجاح."
		},
		mistakesAr: [{
			title: "مشاركة المفتاح الخاص أو الـ Token مع أي حد",
			description: "المفتاح اللي بترفعوا على GitHub هو الـ .pub بس! أوعى تشارك ملف id_ed25519 أو تكتب الـ Token جوا الكود."
		}],
		proTipAr: "بعد ما تظبط الـ SSH، اتأكد إن رابط الريبو بيبدأ بـ git@github.com:... مش https:// عشان يشتغل بالمفتاح أوتوماتيك."
	},
	"common-git-errors-and-solutions": {
		introAr: "تجميعة لأشهر 10 رسائل خطأ بتقابل المبتدئين في Git و GitHub، وليه بتحصل، والحل المباشر لكل واحدة.",
		whyUseAr: "عشان بدل ما تضيع وقت في البحث كل مرة يطلعلك Error أحمر في الـ Terminal، تلاقي السبب والحل في ثانية هنا.",
		conceptAr: "معظم أخطاء Git سببها بسيط: يا إما رابط غلط (Repository not found)، يا إما صلاحيات (Permission denied)، يا إما GitHub عنده تعديلات جديدة لسه ما عملتلهاش pull قبل الـ push (Rejected push).",
		practicalAr: "اقرأ رسالة الخطأ في الجدول اللي تحت، وشوف الأمر المقابل ليها ونفذه بالهدوء. دايماً اقرأ سطر الـ hint اللي Git بيكتبه تحت الخطأ.",
		practicalStepsAr: [
			"لو ظهر Rejected Push: اعمل git pull origin main الأول وبعدها git push.",
			"لو ظهر Detached HEAD: ارجع لبرانشك بأمر git switch main.",
			"لو ظهر Unrelated Histories: شغل git pull origin main --allow-unrelated-histories."
		],
		commandDescriptionsAr: {
			"git pull origin main --allow-unrelated-histories": "بيدمج تاريخين مختلفين لما تربط مشروع محلي بريبو فيه ملفات على GitHub.",
			"git switch main": "بيخرجك من حالة Detached HEAD ويرجعك للبرانش الأساسي."
		},
		mistakesAr: [{
			title: "استخدام git push --force لحل رفض الـ Push",
			description: "أمر --force بيمسح تاريخ GitHub وبيكتب مكانه، وده ممكن يضيع شغل زمايلك. اعمل pull الأول دايماً."
		}],
		proTipAr: "اقرأ سطر الـ \"hint:\" اللي Git بيطبعه تحت أي Error—غالباً بيكتبلك الأمر الصحيح بالظبط!"
	},
	"common-git-workflows": {
		introAr: "وصفات عملية جاهزة من الألف للياء: تبدأ مشروع جديد، ترفع مشروع موجود، أو تشتغل مع فريق بـ Branches و Pull Requests.",
		whyUseAr: "عشان تربط كل الأوامر اللي اتعلمتها في خطوات حقيقية تطبقها في مشاريعك من أول يوم.",
		conceptAr: "الشغل الاحترافي بيمشي بنمط ثابت: لوحدك بتعمل init -> add -> commit -> push. ومع فريق بتسحب آخر تحديث من main، تفتح Branch جديد، تشتغل وترفع، وتفتح Pull Request.",
		practicalAr: "انسخ أي Workflow من الوصفات اللي تحت وطبقها خطوة بخطوة في مشروعك الجاي.",
		practicalStepsAr: [
			"لرفع مشروع جديد: init -> add . -> commit -> remote add -> push -u origin main.",
			"للشغل اليومي: pull -> edit -> add . -> commit -> push.",
			"للشغل مع فريق: switch main -> pull -> switch -c feature -> commit -> push -> PR."
		],
		commandDescriptionsAr: {
			"git switch -c feature/my-feature": "بيبدأ برانش نظيف لميزة جديدة من أحدث نسخة.",
			"git push -u origin feature/my-feature": "بيرفع البرانش لـ GitHub عشان تفتح Pull Request."
		},
		mistakesAr: [{
			title: "إنشاء Branch جديد من نسخة قديمة من main",
			description: "دايماً اعمل git switch main و git pull origin main قبل ما تفتح أي Branch جديد عشان تبدأ على نضيف."
		}],
		proTipAr: "خليها عادة يومية: أول أمر تكتبه الصبح قبل أي كود هو git pull origin main!"
	},
	"git-rebase-and-interactive-rebase": {
		whyTitleAr: "ليه بنحتاج Rebase وإمتى نستخدمه بدل Merge؟",
		introAr: "أمر git rebase بيخليك تاخد الـ Commits اللي عملتها على فرعك وتنقلها فوق أحدث نقطة في main، وكأنك لسه بادئ شغلك من اللحظة دي بالظبط.",
		whyUseAr: "عشان يخلي تاريخ المشروع (Git History) خط مستقيم ونضيف من غير عقد merge كتير، وكمان يخليك تدمج أو تعدل رسايل الـ Commits العشوائية قبل ما تفتح Pull Request.",
		conceptAr: "تخيل إنك بتبني دور تاني على عمارة، وفي نفس الوقت المهندس التاني بنى دور جديد في الأساس (main). لو استخدمت git merge، Git هيعمل كوبري يربط الدورين ببعض (Merge Commit). أما لو استخدمت git rebase، Git بيشيل شغلك مؤقتاً، يحدث الأساس لآخر نسخة من main، وبعدين يركب شغلك فوقيه كأنه مبني عليه من الأول!\n\nأما Interactive Rebase (git rebase -i HEAD~3) فده أداة تنظيف خرافية: لو عملت 4 commits اسمهم \"wip\" و\"fix\" و\"oops\"، تقدر تدمجهم (squash) في Commit واحد شيك وواضح قبل ما زمايلك يراجعوا الـ PR. بس فيه قاعدة ذهبية في جوجل وأي شركة: أوعى تعمل rebase على فرع مشترك زي main عشان بتغير أرقام الـ Commits (Hashes)!",
		practicalAr: "الخطوات العملية لتحديث فرعك أو تنظيفه بـ rebase من غير مشاكل:",
		practicalStepsAr: [
			"ادخل على فرعك الشخصي بـ git switch feature/auth وهات آخر تحديثات من السيرفر بـ git fetch origin.",
			"نفّذ git rebase origin/main عشان تنقل تعديلاتك فوق أحدث نسخة.",
			"لو حصل تعارض (Conflict)، حل الملف واعمل git add وبعدها git rebase --continue (أو git rebase --abort لو حبيت تلغي).",
			"لو عايز تدمج آخر 3 commits في commit واحد نظيف، استخدم git rebase -i HEAD~3 وغير الكلمة لـ squash."
		],
		commandDescriptionsAr: {
			"git rebase main": "ينقل تعديلات فرعك الحالي فوق أحدث Commit في main.",
			"git rebase -i HEAD~3": "يفتح محرر تفاعلي لتعديل أو دمج أو حذف آخر 3 Commits.",
			"git rebase --continue": "يكمل عملية الـ Rebase بعد ما تحل التعارض وتعمل git add.",
			"git rebase --abort": "يلغي الـ Rebase تماماً ويرجع الفرع زي ما كان قبل ما تبدأ."
		},
		mistakesAr: [{
			title: "عمل Rebase على فرع مشترك (زي main)",
			description: "الـ Rebase بيعيد كتابة أرقام الـ Commits، فلو زمايلك ساحبين الفرع ده هتحصل لخبطة كبيرة عندهم. اعمل Rebase على فرعك الشخصي بس."
		}, {
			title: "استخدام git push --force بدل --force-with-lease",
			description: "لو رفعت فرعك وبعدين عملتله rebase، استخدم --force-with-lease عشان ما تمسحش أي commit زميلك رفعه بالصدفة."
		}],
		proTipAr: "قبل ما تفتح أي Pull Request، بص على git log --oneline؛ لو لقيت رسايل زي \"fix typo\" أو \"test\"، نضفها في ثانية بـ git rebase -i!"
	},
	"git-cherry-pick-and-reflog": {
		whyTitleAr: "إزاي تنقذ كود ضاع أو تنقل تعديل واحد بالظبط؟",
		introAr: "أمر cherry-pick بينقلك Commit واحد محدد زي المقص من أي فرع لفرعك الحالي، وأمر reflog هو الصندوق الأسود اللي بيرجعلك أي شغل افتكرته اتمسح للأبد.",
		whyUseAr: "عشان أحياناً بتحتاج تصلح Bug في الإنتاج بسرعة بتعديل واحد بس موجود على فرع تاني من غير ما تدمج الفرع كله، وأحياناً تانية بتغلط وتعمل reset --hard أو تمسح branch فبتحتاج ترجعه في ثواني.",
		conceptAr: "تخيل إن عندك طبق فيه 10 كرزات (Commits) على فرع feature/payments، بس أنت محتاج كرزة واحدة بس منهم دلوقتي (مثلاً تعديل خطأ في الدفع) تحطها على main. بدل ما تدمج الفرع كله وتبوظ الدنيا، بتقول لـ Git: git cherry-pick <hash> فيقطف الـ Commit ده لوحده وينسخه على main!\n\nأما git reflog فده بقى السحر الحقيقي: ناس كتير بتفتكر إن git reset --hard مسحت كودهم للأبد، بس الحقيقة إن Git عنده كاميرا مراقبة محلية اسمها Reflog بتسجل كل حركة عملتها لـ HEAD ولمدة 90 يوم. تقدر تفتح git reflog وتاخد رقم الـ Commit قبل الغلطة وترجع شغلك بالكامل كأن محصلش حاجة!",
		practicalAr: "خطوات قطف Commit واحد وإنقاذ الشغل الضائع:",
		practicalStepsAr: [
			"شوف أرقام الـ Commits في الفرع التاني بأمر git log --oneline feature/payments.",
			"انقل نفسك للفرع المستهدف (مثلاً main) ونفذ git cherry-pick <hash>.",
			"لو مسحت branch أو عملت reset --hard بالغلط، اكتب git reflog فوراً.",
			"دور على السطر اللي قبل الغلطة، واعمل فرع إنقاذ جديد عليه بـ git switch -c rescue <hash>."
		],
		commandDescriptionsAr: {
			"git cherry-pick <commit-hash>": "ينسخ Commit محدد من أي فرع ويطبقه على فرعك الحالي.",
			"git cherry-pick --abort": "يلغي عملية الـ cherry-pick لو حصل تعارض وعايز ترجع.",
			"git reflog": "يعرض سجل كل تحركات HEAD والفروع على جهازك لاسترجاع أي شغل ضائع."
		},
		mistakesAr: [{
			title: "الهلع بعد git reset --hard أو حذف فرع",
			description: "الـ Commits مش بتتمسح من الديسك فوراً. افتح git reflog وهتلاقي كل نقطة حفظ قديمة موجودة بأمان."
		}],
		proTipAr: "لما تنقذ كود من reflog، الأحسن تعمله في فرع جديد بـ git switch -c rescue <hash> عشان تتأكد منه براحتك قبل ما تدمجه في main."
	},
	"github-actions-and-cicd": {
		whyTitleAr: "ليه نخلي GitHub يختبر ويرفع الكود لوحده؟",
		introAr: "GitHub Actions هو روبوت ذكي جوه مشروعك على GitHub: أول ما تعمل push أو تفتح Pull Request، الروبوت يصحى لوحده، يشغّل الاختبارات، يتأكد إن الـ Build سليم، ويرفع الموقع كمان!",
		whyUseAr: "عشان يضمن إن مفيش كود بايظ يدخل main أبداً، ويوفر عليك وقت الاختبار والرفع اليدوي في كل مرة تعدل فيها سطر كود.",
		conceptAr: "تخيل إنك فاتح مطعم، وعندك مفتش جودة واقف على الباب: أي طبق يطلع من المطبخ (Pull Request)، المفتش بيدوقه ويتأكد إنه سليم قبل ما يتقدم للزبون (main). ده بالظبط مفهوم Continuous Integration (CI)!\n\nعلى GitHub، بتكتب ملف تعليمات بسيط بصيغة YAML جوه فولدر .github/workflows/ci.yml. الملف ده فيه 3 حاجات أساسية: (1) إمتى يشتغل (on: push أو pull_request)، (2) يشتغل على جهاز إيه (runs-on: ubuntu-latest)، و(3) الخطوات اللي هيعملها بالترتيب (steps) زي سحب الكود بـ actions/checkout@v4 وبعدها npm ci و npm test.",
		practicalAr: "إزاي تعمل أول Pipeline أوتوماتيك لمشروعك في 4 خطوات:",
		practicalStepsAr: [
			"اعمل فولدر .github/workflows في جذر المشروع.",
			"أنشئ ملف ci.yml وحدد فيه الـ triggers زي on: [push, pull_request].",
			"حط خطوة actions/checkout@v4 في الأول عشان السيرفر يسحب كودك، وبعدها خطوات التثبيت والـ test.",
			"اعمل commit و push للملف على GitHub، وافتح تاب Actions عشان تتفرج عليه وهو شغال لايف!"
		],
		commandDescriptionsAr: {
			"mkdir -p .github/workflows": "ينشئ المسار القياسي اللي GitHub Actions بيدور فيه على ملفات الأتمتة.",
			"git add .github/workflows/ci.yml": "يجهز ملف الـ Workflow عشان يترفع على GitHub ويشتغل تلقائياً."
		},
		mistakesAr: [{
			title: "كتابة الـ API Keys أو الباسوردات جوه ملف YAML",
			description: "أوعى تحط أي Token جوه الكود! احفظه في GitHub Settings -> Secrets وناديه بـ ${{ secrets.MY_KEY }}."
		}, {
			title: "نسيان خطوة actions/checkout@v4",
			description: "سيرفر GitHub بيبدأ فاضي تماماً؛ من غير checkout مش هيلاقي ملفات مشروعك أصلاً."
		}],
		proTipAr: "اربط GitHub Actions مع Branch Protection Rules على main عشان GitHub يمنع أي Merge لو الاختبارات فاشلة (علامة X حمراء)."
	},
	"git-debugging-bisect-and-blame": {
		whyTitleAr: "إزاي تصطاد الـ Bug وتعرف اتعمل إمتى في ثواني؟",
		introAr: "لما الكود يضرب فجأة بعد 100 تعديل، بدل ما تلف في الملفات بالبركة، Git بيديك أدوات تحقيق احترافية: git blame و git bisect و git log -S.",
		whyUseAr: "عشان توصل للـ Commit اللي سبب المشكلة في ثواني بالبحث الثنائي (Binary Search)، وتعرف مين عدّل كل سطر وإمتى وليه.",
		conceptAr: "تخيل إن عندك كتاب فيه 100 صفحة (100 Commits)، وفيه غلطة مطبعية ظهرت ومش عارف في أي صفحة. لو فتشت صفحة صفحة هتاخد وقت طويل! لكن git bisect بيعمل حركة أذكى بكتير (Binary Search): بيفتح صفحة 50 ويسألك \"الكود شغال هنا؟\". لو قلتله \"لأ بايظ\" (bad)، بيرمي النصف التاني كله ويبص على صفحة 25! وهكذا في 7 خطوات بس يصطادلك الصفحة الغلط بالظبط من وسط 100 صفحة!\n\nوكمان git blame مش معناه إنك تلوم حد، لأ ده بيعرضلك جنب كل سطر في الملف رقم الـ Commit واسم اللي كتبه عشان تسأله وتفهم الكود اتكتب كده ليه.",
		practicalAr: "خطوات التحقيق وصيد الـ Bugs بـ Git:",
		practicalStepsAr: [
			"لمعرفة تاريخ سطور ملف معين: استخدم git blame -L 10,35 src/auth.js.",
			"للبحث عن اسم دالة أو متغير إمتى اتضاف أو اتمسح: استخدم git log -S \"calculateTax\" --oneline.",
			"لصيد Bug بـ Binary Search: ابدأ بـ git bisect start، حدد البايظ بـ git bisect bad HEAD والسليم بـ git bisect good v1.0.0.",
			"اختبر كل نقطة Git يوقفك عندها بـ good أو bad، ولما تخلص ارجع لوضعك الطبيعي بأمر git bisect reset."
		],
		commandDescriptionsAr: {
			"git blame <file>": "يعرضلك اسم المؤلف ورقم الـ Commit وتاريخ آخر تعديل لكل سطر في الملف.",
			"git bisect start": "يبدأ جلسة البحث الثنائي لاكتشاف الـ Commit اللي دخل فيه الـ Bug.",
			"git bisect reset": "ينهي جلسة الـ bisect ويرجعك للفرع الأصلي بأمان.",
			"git log -S \"<text>\"": "يدور في التاريخ كله على أي Commit ضاف أو مسح كلمة معينة في الكود."
		},
		mistakesAr: [{
			title: "نسيان أمر git bisect reset بعد ما تلاقي المشكلة",
			description: "أثناء الـ bisect أنت بتبقى واقف في حالة Detached HEAD. لازم تقفل الجلسة بأمر git bisect reset قبل ما تكمل شغل."
		}],
		proTipAr: "لو عندك سكريبت تست بيختبر المشكلة، تقدر تشغل git bisect run npm test وGit هيدور ويختبر لوحده ويطلعلك الـ Commit السبب من غير ما تلمس الكيبورد!"
	},
	"git-hooks-and-conventional-commits": {
		whyTitleAr: "إزاي تخلي Git يرفض الكود البايظ والرسايل العشوائية لوحده؟",
		introAr: "Git Hooks هي سكريبتات صغيرة بتشتغل تلقائياً قبل أو بعد أوامر Git (زي pre-commit)، وConventional Commits هي طريقة قياسية لكتابة رسايل commit مفهومة واحترافية.",
		whyUseAr: "عشان بدل ما تكتشف إنك نسيت سيمي كولون أو كسرت التستات بعد ما رفعت الكود، الـ Hook يوقفك على جهازك ويصلحلك الدنيا قبل الـ Commit أصلاً!",
		conceptAr: "تخيل إن في حارس ذكي واقف جوه جهازك عند باب الـ Commit: كل ما تكتب git commit، الحارس يوقفك ثانية ويقولك \"استنى أشغّل الـ linter والـ tests الأول!\". لو كل تمام يعديك، ولو فيه غلطة يرجعك تصلحها! ده اسمه pre-commit hook.\n\nأما Conventional Commits فده اتفاق عالمي بين المبرمجين إن رسالة الـ Commit تبدأ بنوع التعديل: feat: لميزة جديدة، fix: لتصليح خطأ، docs: للتوثيق، refactor: لتحسين الكود. بالطريقة دي أي حد يقرأ التاريخ يفهم فوراً، وكمان أدوات الإطلاق تقدر تطلع Changelog وإصدارات v1.1.0 أوتوماتيك!",
		practicalAr: "إزاي تطبق الرسايل القياسية والـ Hooks في مشروعك:",
		practicalStepsAr: [
			"اكتب رسايلك دايماً بصيغة Conventional Commits زي: feat(auth): add OTP login أو fix(ui): mobile scroll.",
			"حط سكريبت الفحص في .git/hooks/pre-commit (أو استخدم أداة زي Husky عشان يتشارك مع التيم).",
			"خلي السكريبت يرجع exit 1 لو التستات فشلت عشان Git يوقف الـ Commit تلقائياً.",
			"في الطوارئ فقط تقدر تتخطى الـ Hook بـ --no-verify."
		],
		commandDescriptionsAr: {
			"git commit -m \"feat: add feature\"": "يسجل Commit جديد بصيغة Conventional Commits القياسية.",
			"git commit --no-verify -m \"...\"": "يتخطى فحوصات الـ pre-commit و commit-msg مؤقتاً في حالات الطوارئ."
		},
		mistakesAr: [{
			title: "توقع إن ملفات .git/hooks/ هتترفع مع المشروع على GitHub",
			description: "فولدر .git محلي ومش بيترفع. لمشاركة الـ Hooks مع الفريق، استخدم مكتبة زي Husky بتخزنها في فولدر .husky متتبع في Git."
		}],
		proTipAr: "خلي الـ pre-commit hook سريع جداً (أقل من 5 ثواني للـ lint والملفات المعدلة فقط)، وسيب الاختبارات التقيلة لـ GitHub Actions."
	},
	"git-worktrees-and-submodules": {
		whyTitleAr: "إزاي تشتغل على فرعين في نفس اللحظة أو تربط مشروع جوه مشروع؟",
		introAr: "أمر git worktree بيفتحلك أكتر من فرع في فولدرات مختلفة في نفس الوقت من غير stash، وأمر git submodule بيخليك تحط مستودع Git كامل جوه مشروعك.",
		whyUseAr: "عشان لما تكون شغال في ميزة كبيرة وفجأة يجيلك Bug مستعجل على main، بدل ما تبهدل شغلك وتعمل stash، تفتح فولدر تاني في ثانية على main وتصلح وترفع!",
		conceptAr: "عادةً المشروع بيبقى فيه فولدر واحد، يعني ما تقدرش تفتح فرع main وفرع feature في نافذتين VS Code في نفس الوقت! لكن git worktree add ../hotfix main بيعمل حركة عبقرية: بينشئ فولدر تاني جنبه على الهارد مربوط بنفس قاعدة بيانات .git! فتفضل شغال في فرعك في نافذة، وتصلح الـ Hotfix في نافذة تانية في نفس اللحظة!\n\nأما git submodule ففكرته إنك لو عندك مكتبة أو UI مشترك في Repo مستقل وعايز تحطه جوه مشروعك وتثبته على إصدار معين، بتربطه كـ Submodule. ولما حد يعمل clone لمشروعك بيستخدم --recurse-submodules عشان يسحب المشروع باللي جواه.",
		practicalAr: "الاستخدام اليومي لـ Worktrees و Submodules:",
		practicalStepsAr: [
			"لفتح فرع تاني في فولدر جديد جنبك: نفذ git worktree add ../hotfix main.",
			"ادخل الفولدر الجديد، صلح الكود وارفع، وبعد ما تخلص امسحه بنضافة بـ git worktree remove ../hotfix.",
			"لإضافة Repo خارجي كـ Submodule: استخدم git submodule add <url> <path>.",
			"لما تعمل clone لمشروع فيه Submodules: استخدم git clone --recurse-submodules أو شغّل git submodule update --init --recursive."
		],
		commandDescriptionsAr: {
			"git worktree add <path> <branch>": "يفتح فرع تاني في فولدر منفصل مربوط بنفس مستودع .git.",
			"git worktree list": "يعرض قائمة بكل فولدرات الـ worktree المفتوحة حالياً.",
			"git worktree remove <path>": "يمسح فولدر الـ worktree الإضافي بعد ما تخلص شغل عليه.",
			"git submodule update --init --recursive": "يسحب ويفعل كل الـ Submodules المتداخلة بعد عمل clone."
		},
		mistakesAr: [{
			title: "عمل git clone عادي لمشروع فيه Submodules من غير --recurse-submodules",
			description: "لو نسيت الفلاج ده، فولدر الـ Submodule هينزل فاضي! وقتها شغّل git submodule update --init --recursive."
		}],
		proTipAr: "الـ Worktrees ممتازة جداً لما تكون عايز تشغل تستات تقيلة في فولدر وتكمل كتابة كود في فولدر تاني من غير ما تعطل نفسك!"
	}
};
// src/data/bonus-lessons.js
var BONUS_LESSONS = {
	"git-branches": {
		badge: "BONUS 02 · INTERMEDIATE",
		title: "Git Cherry-pick — تنقي Commit واحد بعينه",
		conceptAr: "أحياناً زميلك يعمل Commit في Feature Branch فيه Bug Fix مهم ومحتاج تاخد التعديل ده بس على main من غير ما تدمج البرانش كله! هنا git cherry-pick بيخليك تنقي Commit واحد برقم الـ ID بتاعه وتطبقه في البرانش اللي واقف عليه.",
		practicalAr: "هات رقم الـ Commit من git log --oneline، اقف على البرانش المستهدف (مثلاً main)، وشغل git cherry-pick <commit-id>. لو حصل Conflict حله بنفس طريقة الـ Merge وبعدين كمل بـ git cherry-pick --continue.",
		comparison: {
			headers: [
				"Comparison",
				"git merge",
				"git cherry-pick"
			],
			rows: [[
				"What it takes",
				"All commits from the entire branch",
				"One specific commit by ID"
			], [
				"When to use",
				"When a full feature is ready to join main",
				"When you urgently need a single bug-fix commit"
			]]
		},
		codeBlock: {
			label: "Cherry-pick a hotfix commit",
			code: "git log --oneline\n# Suppose commit 9f3a1c2 fixes a navbar crash\ngit switch main\ngit cherry-pick 9f3a1c2"
		}
	},
	"git-merge-and-conflict-basics": {
		badge: "BONUS 01 · INTERMEDIATE",
		title: "Git Rebase — تاريخ نظيف في خط مستقيم",
		conceptAr: "بدل ما git merge يعمل Merge Commit إضافي يجمع البرانشين، git rebase بياخد الـ Commits بتاعتك اللي على الـ Feature Branch ويرصها من جديد فوق آخر Commit في main، فيخلي التاريخ كله خط مستقيم نضيف! وعندنا كمان Interactive Rebase (git rebase -i) اللي بيخليك تدمج أو تعيد ترتيب Commits محلية قبل ما ترفعها.",
		practicalAr: "تحذير مهم: استخدم git rebase على البرانش الشخصي بتاعك قبل ما ترفعه بس! أوعى تعمل Rebase لبرانش مشترك (زي main) عشان بيعيد كتابة التاريخ وهيسبب تعارضات لفريقك.",
		comparison: {
			headers: [
				"Comparison",
				"git merge",
				"git rebase"
			],
			rows: [[
				"History style",
				"Preserves branching & creates a merge commit",
				"Linear, clean history without merge commits"
			], [
				"Safe on shared branches?",
				"Yes, always safe",
				"No — only rebase local/personal branches"
			]]
		},
		codeBlock: {
			label: "Rebase local feature branch onto main",
			code: "git switch feature/login\ngit fetch origin\ngit rebase origin/main\n# Interactive rebase for last 3 local commits:\ngit rebase -i HEAD~3"
		}
	},
	"working-with-github-repositories": {
		badge: "BONUS 03 · GITHUB PAGES",
		title: "GitHub Pages — انشر موقعك مجاناً في دقيقة",
		conceptAr: "GitHub Pages هي خدمة مجانية جوا GitHub بتخليك تنشر أي موقع Static (HTML/CSS/JS أو Astro أو React) أونلاين مباشرة من ملفات الـ Repository بتاعك على رابط زي username.github.io/project-name.",
		practicalAr: "ارفع ملفات موقعك (وخاصة index.html في الجذر أو في فولدر docs/) على برانش main، وبعدين افتح Settings -> Pages في الريبو، اختار Deploy from a branch وحدد main واضغط Save.",
		comparison: {
			headers: [
				"Step",
				"Where",
				"Action"
			],
			rows: [
				[
					"1. Push code",
					"Terminal",
					"Push your static site (with index.html) to main"
				],
				[
					"2. Enable Pages",
					"GitHub -> Settings -> Pages",
					"Select Source: Deploy from branch (main)"
				],
				[
					"3. Go Live",
					"GitHub Actions / Pages",
					"Wait ~30 seconds and open your live .github.io URL"
				]
			]
		},
		codeBlock: {
			label: "Push portfolio site for GitHub Pages",
			code: "git add .\ngit commit -m \"Ready for GitHub Pages deployment\"\ngit push origin main"
		}
	}
};
// src/data/mini-practice.js
var MINI_PRACTICE = {
	"introduction-to-git-and-github": {
		title: "Mini Practice — فكّر صح في Git و GitHub",
		scenario: "أنت لسه بادئ مشروع Portfolio جديد على جهازك، والنت فصل عندك في البيت.",
		tasks: ["حدد هل تقدر تسجل Commits على جهازك من غير إنترنت؟", "حدد إيه الأداة اللي بتشتغل محلياً وإيه المنصة اللي بترفع عليها الشغل."],
		question: "أي عبارة صح لو النت فاصل؟",
		options: ["أقدر أستخدم Git محلياً وأعمل Commits عادي، ولما النت يرجع أرفع على GitHub.", "مش هقدر أستخدم Git خالص لأن Git محتاج إنترنت."],
		correctIndex: 0,
		solutionCommands: "git --version\ngit status",
		explanationAr: "Git أداة Local بتشتغل 100% Offline على جهازك؛ GitHub هو المنصة السحابية اللي بنرفع عليها لما يكون فيه إنترنت."
	},
	"git-installation-and-setup": {
		title: "Mini Practice — جهّز هويتك في Git",
		scenario: "ثبت Git على جهاز جديد وعايز تضبط اسمك وإيميلك والبرانش الافتراضي main.",
		tasks: [
			"اتأكد من نسخة Git المتثبتة.",
			"اضبط الـ user.name والـ user.email بشكل Global.",
			"خلي البرانش الافتراضي main وتأكد من الإعدادات."
		],
		solutionCommands: "git --version\ngit config --global user.name \"Kamal Eid\"\ngit config --global user.email \"kamal@example.com\"\ngit config --global init.defaultBranch main\ngit config --list",
		explanationAr: "إعدادات --global بتتعمل مرة واحدة في الجهاز، وinit.defaultBranch main بيخلي أي ريبو جديد يبدأ ببرانش main."
	},
	"creating-and-initializing-repositories": {
		title: "Mini Practice — ابدأ مشروع React جديد",
		scenario: "عندك فولدر مشروع اسمه my-react-app على جهازك وعايز تحوله لـ Git Repository وتربطه بـ GitHub.",
		tasks: [
			"حوّل الفولدر لـ Git Repository.",
			"اربطه برابط GitHub كـ origin.",
			"اتأكد إن الرابط اتربط صح."
		],
		solutionCommands: "cd my-react-app\ngit init\ngit remote add origin https://github.com/user/my-react-app.git\ngit remote -v",
		explanationAr: "git init بينشئ فولدر .git المخفي، و git remote add origin بيربطه بالسيرفر، و git remote -v بيتأكد من الرابط."
	},
	"basic-git-commands": {
		title: "Mini Practice — احفظ أول تعديلاتك في App.jsx",
		scenario: "أنت عدّلت ملف src/App.jsx في مشروع React وعايز تراجع التعديل وتحفظه في التاريخ.",
		tasks: [
			"شوف حالة الملفات المتعدلة.",
			"ضيف ملف src/App.jsx للـ Staging Area.",
			"اعمل Commit برسالة واضحة."
		],
		solutionCommands: "git status\ngit add src/App.jsx\ngit commit -m \"Update application homepage\"",
		explanationAr: "git status بيوريك الملفات المتعدلة، git add بينقلها للـ Staging Area، و git commit بيسجلها في تاريخ المشروع."
	},
	"git-branches": {
		title: "Mini Practice — اعمل Feature Branch للـ Navbar",
		scenario: "عايز تبني Navbar جديد في موقع Astro من غير ما تلمس برانش main.",
		tasks: [
			"أنشئ برانش جديد باسم feature/navbar واتنقل ليه في أمر واحد.",
			"بعد ما تخلص، ارجع لـ main وادمج البرانش الجديد.",
			"امسح برانش feature/navbar بعد الدمج."
		],
		solutionCommands: "git switch -c feature/navbar\ngit switch main\ngit merge feature/navbar\ngit branch -d feature/navbar",
		explanationAr: "git switch -c بينشئ وينقلك في خطوة واحدة، وبعد الدمج في main بنمسح البرانش بأمر git branch -d."
	},
	"git-merge-and-conflict-basics": {
		title: "Mini Practice — حل Merge Conflict بأمان",
		scenario: "وأنت بتدمج feature-ui في main ظهرلك Conflict في ملف Header.jsx.",
		tasks: ["اعرف أنهي ملفات فيها تعارض.", "بعد ما تمسح علامات <<<<<<< و ======= و >>>>>>> وتختار الكود الصح، كمل الدمج."],
		solutionCommands: "git status\n# Edit Header.jsx & remove conflict markers\ngit add .\ngit commit -m \"Resolve merge conflict in Header\"",
		explanationAr: "بعد تعديل الملف ومسح علامات التعارض، لازم تعمل git add . عشان تبلغ Git إن الملف اتحل، وبعدين git commit."
	},
	"working-with-remote-repositories": {
		title: "Mini Practice — شيك على تحديثات الفريق قبل الرفع",
		scenario: "زمايلك رفعوا تعديلات على GitHub وأنت عايز تشوفها الأول من غير ما تدمجها فوراً في ملفاتك.",
		tasks: ["اسحب أخبار التحديثات من origin بدون دمج.", "ادمج التحديثات في main وارفع شغلك."],
		solutionCommands: "git fetch origin\ngit pull origin main\ngit push origin main",
		explanationAr: "git fetch بينزل التحديثات للمعاينة بدون لمس ملفاتك، أما git pull فبينزل ويدمج، وبعدها git push بيرفع شغلك."
	},
	"working-with-github-repositories": {
		title: "Mini Practice — نزل مشروع Open Source وشوف تاريخه",
		scenario: "لقيت ريبو موقع Portfolio عجبك على GitHub وعايز تنزله على جهازك.",
		tasks: ["اعمل Clone للريبو على جهازك.", "ادخل جوا فولدر المشروع واعرض آخر 5 Commits."],
		solutionCommands: "git clone https://github.com/user/portfolio.git\ncd portfolio\ngit log --oneline -n 5",
		explanationAr: "git clone بينزل الريبو كامل، ومتنساش تدخل جوا الفولدر بأمر cd قبل تشغيل أي أمر Git."
	},
	"github-collaboration-and-forking": {
		title: "Mini Practice — حدّث الـ Fork بتاعك من المشروع الأصلي",
		scenario: "عملت Fork لمشروع Open Source، والمشروع الأصلي نزله تحديثات جديدة.",
		tasks: ["اربط المشروع الأصلي باسم upstream.", "اسحب تحديثات upstream وادمجها في main عندك."],
		solutionCommands: "git remote add upstream https://github.com/org/original-repo.git\ngit fetch upstream\ngit switch main\ngit merge upstream/main",
		explanationAr: "origin دايماً بيشاور على نسختك (الـ Fork)، و upstream بيشاور على المشروع الأصلي عشان تفضل محدث."
	},
	"github-pull-requests": {
		title: "Mini Practice — جهّز برانش لفتح Pull Request",
		scenario: "خلصت ميزة البحث في برانش feature/search وعايز تفتح Pull Request على GitHub.",
		tasks: ["احفظ تعديلاتك في Commit.", "ارفع البرانش لـ GitHub عشان يظهرلك زرار Compare & pull request."],
		solutionCommands: "git add .\ngit commit -m \"Add instant search modal\"\ngit push -u origin feature/search",
		explanationAr: "أمر git push -u origin feature/search بيرفع البرانش لأول مرة وبيفتحلك إمكانية إنشاء Pull Request على GitHub."
	},
	"github-issues-and-discussions": {
		title: "Mini Practice — اربط الـ Commit أو الـ PR بـ Issue",
		scenario: "عندك Bug متسجل في GitHub Issue رقم #18 وخلصت حله في الـ PR.",
		question: "إيه الجملة اللي تكتبها في وصف الـ Pull Request عشان يقفل Issue #18 أوتوماتيك لما يتدمج؟",
		options: ["Closes #18", "Delete #18"],
		correctIndex: 0,
		solutionCommands: "git commit -m \"Fix mobile menu overflow (Closes #18)\"",
		explanationAr: "كلمات زي Closes #18 أو Fixes #18 في وصف الـ PR بتربط الـ PR بالـ Issue وتقفله أوتوماتيك وقت الدمج."
	},
	"readme-and-gitignore": {
		title: "Mini Practice — احمي ملف .env لو اترفع بالغلط",
		scenario: "عملت Commit لملف .env بالغلط قبل ما تضيفه في .gitignore.",
		tasks: ["وقف تتبع ملف .env في Git من غير ما يتمسح من جهازك.", "ضيف .env جوا .gitignore واحفظ Commit."],
		solutionCommands: "git rm --cached .env\n# Add .env to .gitignore\ngit add .gitignore\ngit commit -m \"Stop tracking .env and ignore it\"",
		explanationAr: "خيار --cached بيشيل الملف من ذاكرة Git بس ويسيبه موجود على جهازك، وبعدها .gitignore بيحميه من التتبع."
	},
	"undoing-changes-and-fixing-mistakes": {
		title: "Mini Practice — تراجع عن تعديل محلي أو آخر Commit",
		scenario: "عملت git add لملف غلط وعايز تطلعه من الـ Staging Area من غير ما تضيع تعديلاتك جواه.",
		tasks: ["طلع ملف src/styles.css من الـ Staging Area.", "اتأكد إن تعديلاتك لسه موجودة في الـ Working Directory."],
		solutionCommands: "git restore --staged src/styles.css\ngit status",
		explanationAr: "git restore --staged بيفك الـ Staging Area بس ومش بيمسح شغلك من الملف."
	},
	"git-stash": {
		title: "Mini Practice — خبّي شغلك مؤقتاً وارجعله",
		scenario: "شغال في صفحة About ولسه ما خلصتش، ومحتاج تروح main تصلح غلطة بسرعة.",
		tasks: ["خزن تعديلاتك المؤقتة باسم واضح.", "بعد ما تخلص وترجع للبرانش، رجع التعديلات وامسحها من الـ Stash."],
		solutionCommands: "git stash push -m \"WIP about page\"\n# switch, fix, and switch back\ngit stash pop",
		explanationAr: "git stash push -m بيحفظ الشغل باسم واضح، و git stash pop بيرجعه ويفضي الـ Stash."
	},
	"git-tags-and-releases": {
		title: "Mini Practice — أطلق أول نسخة v1.0.0 من مشروعك",
		scenario: "خلصت النسخة الأولى من مشروعك وعايز تعلمها بـ Annotated Tag وترفعها لـ GitHub.",
		tasks: ["أنشئ Annotated Tag باسم v1.0.0.", "ارفع الـ Tag لـ GitHub."],
		solutionCommands: "git tag -a v1.0.0 -m \"First stable release\"\ngit push origin v1.0.0",
		explanationAr: "الـ Annotated Tag (-a) بيحفظ رسالة وتاريخ الإصدار، و git push origin v1.0.0 بيرفعه عشان تعمل منه Release."
	},
	"github-authentication": {
		title: "Mini Practice — اختبر اتصال الـ SSH مع GitHub",
		scenario: "عملت مفتاح SSH جديد وضفت الـ .pub في حسابك على GitHub.",
		tasks: ["اختبر الاتصال مع GitHub من الـ Terminal.", "حوّل رابط origin في مشروعك من HTTPS إلى SSH."],
		solutionCommands: "ssh -T git@github.com\ngit remote set-url origin git@github.com:user/repo.git",
		explanationAr: "ssh -T بيتأكد إن المفتاح مقبول، و remote set-url بيحول المشروع لاستخدام SSH بدون باسورد."
	},
	"common-git-errors-and-solutions": {
		title: "Mini Practice — حل رفض الـ Push (Non-Fast-Forward)",
		scenario: "حاولت تعمل git push origin main وظهرلك خطأ failed to push some refs لأن GitHub عليه Commits أحدث.",
		tasks: ["اسحب التحديثات الجديدة وادمجها في جهازك.", "ارفع التعديلات تاني."],
		solutionCommands: "git pull origin main\ngit push origin main",
		explanationAr: "الخطأ ده بيحصل لما السيرفر يكون سابك بـ Commits؛ الحل الطبيعي تسحبها بـ git pull وبعدين تعمل git push."
	},
	"common-git-workflows": {
		title: "Mini Practice — دورة عمل كاملة من الصفر للـ PR",
		scenario: "هتبدأ ميزة جديدة في مشروع شغال عليه مع فريقك.",
		tasks: ["حدث main لآخر نسخة.", "افتح برانش feature/footer، اعمل Commit، وارفعه للـ PR."],
		solutionCommands: "git switch main\ngit pull origin main\ngit switch -c feature/footer\ngit add .\ngit commit -m \"Add responsive footer\"\ngit push -u origin feature/footer",
		explanationAr: "دي الدورة القياسية لأي فريق: تسحب أحدث main -> تفتح برانش -> تعدل وتحفظ -> ترفع وتفتح Pull Request."
	}
};
// src/data/topics-part1.js
var TOPICS_PART_1 = [
	{
		number: 1,
		slug: "introduction-to-git-and-github",
		title: "Introduction to Git & GitHub",
		category: "getting-started",
		difficulty: "Beginner",
		summary: "Learn what version control is, how Git tracks your code locally, and how GitHub hosts and connects teams.",
		estimatedMinutes: 4,
		diagram: {
			type: "local-vs-remote",
			title: "Local Machine (Git) vs. Cloud (GitHub)",
			caption: "Git runs locally on your computer; GitHub hosts your remote repository in the cloud."
		},
		sections: [
			{
				id: "what-is-version-control",
				title: "What is Version Control & Why Use Git?",
				body: "Version control is a system that records changes to your files over time so you can recall specific versions later. Instead of saving folders named final_v1, final_v2, and final_REAL, Git keeps a complete, searchable history of every change, who made it, and why.",
				steps: [
					"Track every change across files and folders without duplicating your project.",
					"Revert mistakes safely when something breaks in production or during experiments.",
					"Work in parallel with teammates on different features without overwriting each other."
				]
			},
			{
				id: "git-vs-github",
				title: "Git vs. GitHub",
				body: "Git and GitHub work together, but they are not the same thing. Git is the command-line tool installed on your computer. GitHub is an online platform that stores Git repositories and adds collaboration tools.",
				table: {
					headers: [
						"Feature",
						"Git",
						"GitHub"
					],
					rows: [
						[
							"What it is",
							"Distributed version control tool",
							"Cloud hosting & collaboration platform"
						],
						[
							"Where it runs",
							"Locally on your computer",
							"In the cloud (github.com)"
						],
						[
							"Works offline?",
							"Yes, 100% offline",
							"No, requires internet to sync"
						],
						[
							"Key features",
							"Commits, branches, diffs, history",
							"Pull requests, issues, code review, CI"
						]
					]
				}
			},
			{
				id: "repositories-and-workflow",
				title: "Repositories & Basic Git Workflow",
				body: "A Repository (Repo) is a project folder tracked by Git. You usually have a Local Repository on your laptop and a Remote Repository on GitHub. Your daily workflow moves changes through three stages: Working Directory -> Staging Area -> Repository (Commit).",
				steps: [
					"Modify files in your Working Directory.",
					"Stage the changes you want to save using git add.",
					"Commit the staged snapshot permanently to history using git commit.",
					"Push commits to your Remote Repository on GitHub using git push."
				]
			}
		],
		commands: [{
			command: "git --version",
			description: "Verify that Git is installed on your system.",
			example: "git --version",
			exampleOutput: "git version 2.47.0"
		}],
		callouts: [{
			type: "mistake",
			title: "Confusing Git with GitHub",
			description: "You do not need a GitHub account to use Git locally. Git works completely offline on your machine; GitHub is only needed when you want cloud backup or team collaboration."
		}, {
			type: "tip",
			title: "Think in Snapshots",
			description: "Each Git commit is like a save point in a video game. Commit small, logical changes often so it is always easy to step back."
		}],
		relatedSlugs: [
			"git-installation-and-setup",
			"creating-and-initializing-repositories",
			"basic-git-commands"
		]
	},
	{
		number: 2,
		slug: "git-installation-and-setup",
		title: "Git Installation & Setup",
		category: "getting-started",
		difficulty: "Beginner",
		summary: "Install Git on Windows, macOS, or Linux and configure your username, email, and default branch name.",
		estimatedMinutes: 5,
		sections: [{
			id: "installing-git",
			title: "Installing Git on Your OS",
			body: "Before running Git commands, install Git for your operating system and verify the installation in your terminal.",
			table: {
				headers: [
					"OS",
					"Recommended Method",
					"Command / Download"
				],
				rows: [
					[
						"Windows",
						"Git for Windows / winget",
						"winget install --id Git.Git -e --source winget"
					],
					[
						"macOS",
						"Homebrew or Xcode CLI Tools",
						"brew install git"
					],
					[
						"Linux (Ubuntu/Debian)",
						"APT package manager",
						"sudo apt update && sudo apt install git"
					]
				]
			}
		}, {
			id: "configuring-identity",
			title: "Configuring Username, Email & Default Branch",
			body: "Git stamps every commit with your name and email address. Setting these globally once means every repository on your computer will use them automatically. You should also set the default branch name to main to match GitHub.",
			steps: [
				"Check your installed Git version with git --version.",
				"Set your global display name with git config --global user.name.",
				"Set your global email (use the same email as your GitHub account) with git config --global user.email.",
				"Set the default initial branch to main with git config --global init.defaultBranch main.",
				"Inspect all saved settings with git config --list."
			]
		}],
		commands: [
			{
				command: "git --version",
				description: "Check the installed Git version.",
				example: "git --version"
			},
			{
				command: "git config --global user.name \"Your Name\"",
				description: "Set your author name for all local repositories.",
				example: "git config --global user.name \"Sara Ahmed\""
			},
			{
				command: "git config --global user.email \"your@email.com\"",
				description: "Set your author email for all local repositories.",
				example: "git config --global user.email \"sara@example.com\""
			},
			{
				command: "git config --global init.defaultBranch main",
				description: "Use \"main\" as the default branch name for new repositories.",
				example: "git config --global init.defaultBranch main"
			},
			{
				command: "git config --list",
				description: "Print all active Git configuration values.",
				example: "git config --list"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Using a mismatched email",
			description: "If your local Git email does not match your GitHub account email, your commits will not link to your GitHub profile or show up in your contribution graph."
		}, {
			type: "tip",
			title: "Per-project overrides",
			description: "Need a different email for work vs. personal projects? Run git config user.email \"work@company.com\" without --global inside that specific project folder."
		}],
		relatedSlugs: ["introduction-to-git-and-github", "creating-and-initializing-repositories"]
	},
	{
		number: 3,
		slug: "creating-and-initializing-repositories",
		title: "Creating & Initializing Repositories",
		category: "getting-started",
		difficulty: "Beginner",
		summary: "Turn any folder into a Git repository with git init, understand the hidden .git folder, and connect to GitHub.",
		estimatedMinutes: 5,
		sections: [
			{
				id: "git-init",
				title: "What is git init & Creating a Repository",
				body: "Running git init inside a folder initializes a brand-new Git repository. It works whether you are starting an empty project or adding version control to an existing codebase.",
				steps: [
					"Open your terminal and navigate into your project folder (cd my-project).",
					"Run git init to create the hidden .git directory.",
					"Run git status to confirm Git is now tracking the folder."
				]
			},
			{
				id: "dot-git-folder",
				title: "Understanding the .git Folder",
				body: "The .git folder is the brain of your repository. It stores all commit history, branches, tags, and configuration. Never delete or manually edit files inside .git unless you know exactly what you are doing—deleting .git erases your entire local Git history."
			},
			{
				id: "connecting-to-github",
				title: "Connecting a Local Project to GitHub",
				body: "To back up a local repository on GitHub, create an empty repository on github.com (without a README or .gitignore if you already have commits locally), copy its URL, and link it as the \"origin\" remote.",
				codeBlock: {
					label: "Link local repo to GitHub",
					code: "git init\ngit add .\ngit commit -m \"Initial commit\"\ngit remote add origin https://github.com/username/my-project.git\ngit remote -v\ngit push -u origin main"
				}
			}
		],
		commands: [
			{
				command: "git init",
				description: "Initialize a new Git repository in the current directory.",
				example: "git init",
				exampleOutput: "Initialized empty Git repository in D:/projects/my-app/.git/"
			},
			{
				command: "git status",
				description: "Inspect the current branch, staged files, and untracked files.",
				example: "git status"
			},
			{
				command: "git remote add origin <repository-url>",
				description: "Connect your local repository to a remote GitHub URL named \"origin\".",
				example: "git remote add origin https://github.com/kamal/gitcamp.git"
			},
			{
				command: "git remote -v",
				description: "Verify the remote URLs linked to your repository.",
				example: "git remote -v"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Running git init inside your Home or Desktop folder",
			description: "Always cd into your specific project folder before running git init. Initializing Git on your Desktop or user home folder will try to track thousands of unrelated system files."
		}, {
			type: "tip",
			title: "Start empty on GitHub",
			description: "When pushing an existing local project, create an empty GitHub repo without checking \"Add a README\" to avoid unrelated-history conflicts on your first push."
		}],
		relatedSlugs: [
			"basic-git-commands",
			"working-with-github-repositories",
			"working-with-remote-repositories"
		]
	},
	{
		number: 4,
		slug: "basic-git-commands",
		title: "Basic Git Commands",
		category: "git-commands",
		difficulty: "Beginner",
		summary: "Master the core daily loop: checking status, staging files, committing snapshots, viewing history, and inspecting diffs.",
		estimatedMinutes: 6,
		diagram: {
			type: "git-workflow",
			title: "The Three Git Areas",
			caption: "Changes move from Working Directory -> Staging Area (git add) -> Repository (git commit)."
		},
		sections: [
			{
				id: "staging-and-committing",
				title: "Status, Add & Commit",
				body: "Git separates editing files from saving history. First you check what changed (git status), then you choose which changes belong in the next snapshot (git add), and finally you record that snapshot with a clear message (git commit).",
				steps: [
					"Check modified and untracked files with git status.",
					"Stage a specific file with git add filename or everything with git add .",
					"Save the staged snapshot with git commit -m \"Clear message\"."
				]
			},
			{
				id: "inspecting-history-and-diffs",
				title: "Log, Diff & Show",
				body: "Before committing—or when reviewing past work—you can inspect exact line-by-line changes with git diff, browse commit history with git log, or view a single commit with git show."
			},
			{
				id: "quick-undo-basics",
				title: "Restore & Reset (Basic Usage)",
				body: "Changed a file by mistake? Use git restore filename to discard unstaged edits. Staged a file you did not mean to include? Use git reset HEAD filename (or git restore --staged filename) to unstage it without losing your edits."
			}
		],
		commands: [
			{
				command: "git status",
				description: "Show working tree status: modified, staged, and untracked files.",
				example: "git status"
			},
			{
				command: "git add .",
				description: "Stage all modified and new files in the current directory.",
				example: "git add ."
			},
			{
				command: "git add filename",
				description: "Stage a single specific file for the next commit.",
				example: "git add index.html"
			},
			{
				command: "git commit -m \"Initial commit\"",
				description: "Record staged changes in history with an inline message.",
				example: "git commit -m \"Add responsive navbar\""
			},
			{
				command: "git log",
				description: "Display full commit history with author, date, and message.",
				example: "git log"
			},
			{
				command: "git log --oneline",
				description: "Display a compact, one-line-per-commit history.",
				example: "git log --oneline"
			},
			{
				command: "git diff",
				description: "Show unstaged line-by-line changes in your working directory.",
				example: "git diff"
			},
			{
				command: "git diff --staged",
				description: "Show line-by-line changes currently in the Staging Area before committing.",
				example: "git diff --staged"
			},
			{
				command: "git show",
				description: "Show metadata and diff for the most recent commit (or a commit ID).",
				example: "git show"
			},
			{
				command: "git restore filename",
				description: "Discard unstaged changes in a file and restore the last committed version.",
				example: "git restore src/App.tsx"
			},
			{
				command: "git reset HEAD filename",
				description: "Unstage a file while keeping your edits in the working directory.",
				example: "git reset HEAD src/App.tsx"
			},
			{
				command: "git rm filename",
				description: "Remove a tracked file from both your working directory and Git staging.",
				example: "git rm old-styles.css"
			},
			{
				command: "git mv old-name new-name",
				description: "Rename or move a tracked file while preserving its Git history.",
				example: "git mv src/Header.tsx src/components/Header.tsx"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Vague commit messages like \"fix\" or \"update\"",
			description: "Write short, descriptive messages in the imperative mood (e.g., \"Fix mobile menu overflow\") so your future self and teammates understand why the change was made."
		}, {
			type: "tip",
			title: "Check git status often",
			description: "Running git status before and after every add or commit prevents accidentally committing temporary or unwanted files."
		}],
		relatedSlugs: [
			"git-branches",
			"undoing-changes-and-fixing-mistakes",
			"common-git-workflows"
		]
	},
	{
		number: 8,
		slug: "working-with-github-repositories",
		title: "Working with GitHub Repositories",
		category: "github-features",
		difficulty: "Beginner",
		summary: "Create repositories on GitHub, clone projects via HTTPS or SSH, and sync your work with push, pull, and fetch.",
		estimatedMinutes: 5,
		diagram: {
			type: "clone-push-pull",
			title: "Clone, Push, Pull & Fetch",
			caption: "Clone downloads a repo once; push uploads commits; fetch checks updates; pull downloads and merges them."
		},
		sections: [{
			id: "creating-and-cloning",
			title: "Creating & Cloning a GitHub Repository",
			body: "A GitHub repository stores your project in the cloud. To download an existing repository to your computer, copy its URL from the green \"<> Code\" button on GitHub and run git clone.",
			table: {
				headers: [
					"Protocol",
					"URL Format",
					"Best For"
				],
				rows: [[
					"HTTPS",
					"https://github.com/user/repo.git",
					"Quick start; works everywhere (uses PAT or Git Credential Manager)"
				], [
					"SSH",
					"git@github.com:user/repo.git",
					"Daily development without re-entering passwords after key setup"
				]]
			}
		}, {
			id: "syncing-changes",
			title: "Pushing, Pulling & Fetching",
			body: "Once cloned, your local repo already knows about \"origin\" (the GitHub URL). Use git push to upload your local commits, git fetch to check for remote updates without changing your files, and git pull to download and merge remote updates into your current branch.",
			steps: [
				"Clone the repo: git clone <repository-url>",
				"Move into the cloned folder: cd repo-name",
				"Pull latest changes before starting work: git pull origin main",
				"After committing locally, upload with: git push origin main"
			]
		}],
		commands: [
			{
				command: "git clone <repository-url>",
				description: "Download a remote repository and its full history to a new local folder.",
				example: "git clone https://github.com/octocat/Spoon-Knife.git"
			},
			{
				command: "git push origin main",
				description: "Upload local commits from your main branch to GitHub.",
				example: "git push origin main"
			},
			{
				command: "git pull origin main",
				description: "Fetch and merge the latest changes from GitHub into your local main branch.",
				example: "git pull origin main"
			},
			{
				command: "git fetch",
				description: "Download remote updates without modifying your working files.",
				example: "git fetch"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Forgetting to cd into the cloned folder",
			description: "git clone creates a new subfolder named after the repo. Always run cd <repo-name> before running other Git commands."
		}, {
			type: "tip",
			title: "Pull before you push",
			description: "If teammates pushed new commits to GitHub, run git pull origin main first so your local history is up to date before pushing."
		}],
		relatedSlugs: [
			"working-with-remote-repositories",
			"github-authentication",
			"github-pull-requests"
		]
	},
	{
		number: 5,
		slug: "git-branches",
		title: "Git Branches",
		category: "git-commands",
		difficulty: "Beginner",
		summary: "Isolate new features and bug fixes on separate branches without disturbing your stable main branch.",
		estimatedMinutes: 5,
		diagram: {
			type: "branching-merging",
			title: "Branching & Merging",
			caption: "Develop features safely on a separate branch, then merge back into main when ready."
		},
		sections: [{
			id: "why-branches",
			title: "What is a Branch & Why Use Them?",
			body: "A branch is an independent line of development. Your repository starts with a default branch (usually main) that should stay clean and deployable. Whenever you build a feature or fix a bug, create a new branch so half-finished code never breaks main."
		}, {
			id: "branch-lifecycle",
			title: "Creating, Switching, Renaming & Deleting Branches",
			body: "Modern Git provides git switch for moving between branches cleanly. You can create a branch, switch to it in one command, rename it if needed, merge it back into main, and delete it once merged.",
			steps: [
				"List all local branches with git branch.",
				"Create and switch to a new branch in one step: git switch -c feature-login.",
				"Make commits on feature-login as usual.",
				"Switch back to main: git switch main.",
				"Merge the feature branch: git merge feature-login.",
				"Delete the finished branch: git branch -d feature-login."
			]
		}],
		commands: [
			{
				command: "git branch",
				description: "List all local branches and highlight the active one.",
				example: "git branch"
			},
			{
				command: "git branch feature-login",
				description: "Create a new branch without switching to it.",
				example: "git branch feature-login"
			},
			{
				command: "git switch feature-login",
				description: "Switch to an existing branch (modern recommended command).",
				example: "git switch feature-login"
			},
			{
				command: "git checkout feature-login",
				description: "Classic command to switch branches (or git checkout -b to create & switch).",
				example: "git checkout -b feature-navbar"
			},
			{
				command: "git switch -c feature-login",
				description: "Create a new branch and switch to it immediately.",
				example: "git switch -c feature-login"
			},
			{
				command: "git branch -m new-name",
				description: "Rename the current branch.",
				example: "git branch -m feature-auth"
			},
			{
				command: "git branch -d feature-login",
				description: "Safely delete a branch that has already been merged.",
				example: "git branch -d feature-login"
			},
			{
				command: "git merge feature-login",
				description: "Merge commits from feature-login into your current branch.",
				example: "git merge feature-login"
			},
			{
				command: "git cherry-pick <commit-id>",
				description: "Apply one specific commit from another branch onto your current branch.",
				example: "git cherry-pick a1b2c3d"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Deleting the branch you are currently on",
			description: "Git will block you from deleting the active branch. Always run git switch main before running git branch -d feature-login."
		}, {
			type: "tip",
			title: "Use descriptive branch names",
			description: "Prefixes like feature/login, fix/header-overlap, or docs/readme make it obvious what each branch does at a glance."
		}],
		relatedSlugs: [
			"git-merge-and-conflict-basics",
			"github-pull-requests",
			"common-git-workflows"
		]
	}
];
// src/data/topics-part2.js
var TOPICS_PART_2 = [
	{
		number: 6,
		slug: "git-merge-and-conflict-basics",
		title: "Git Merge & Conflict Basics",
		category: "git-commands",
		difficulty: "Intermediate",
		summary: "Combine branches with git merge, understand why merge conflicts happen, and resolve conflict markers step by step.",
		estimatedMinutes: 6,
		diagram: {
			type: "commit-history",
			title: "Merge & Conflict Resolution",
			caption: "When two branches edit the same lines, Git pauses and asks you to choose the final code."
		},
		sections: [
			{
				id: "what-is-merge-conflict",
				title: "Fast-Forward vs. Three-Way Merge & Merge Conflicts",
				body: "Git merge combines another branch into your current branch. If main has no new commits since you branched off, Git performs a Fast-Forward Merge (just moving the pointer forward). If both branches have new commits, Git performs a Three-Way Merge creating a new merge commit. A merge conflict happens only when both branches modified the exact same lines in the same file.",
				table: {
					headers: [
						"Merge Type",
						"When It Happens",
						"Result"
					],
					rows: [[
						"Fast-Forward Merge",
						"main had no new commits while you worked on feature",
						"Clean linear history, no extra merge commit"
					], [
						"Three-Way Merge",
						"Both main and feature have new commits",
						"Git creates a new merge commit combining both"
					]]
				}
			},
			{
				id: "conflict-markers",
				title: "Understanding Conflict Markers",
				body: "When a conflict occurs, Git pauses the merge and inserts clear markers into the conflicted file so you can choose what to keep.",
				codeBlock: {
					label: "Conflict markers inside a file",
					code: "<<<<<<< HEAD\nconst buttonText = \"Save Changes\";\n=======\nconst buttonText = \"Submit Form\";\n>>>>>>> feature-ui"
				}
			},
			{
				id: "resolving-conflicts",
				title: "How to Identify & Resolve Conflicts",
				body: "Resolving a conflict is just editing a text file, removing the markers, and finishing the commit.",
				steps: [
					"Run git status to see which files are marked as \"both modified\".",
					"Open each conflicted file in your editor (VS Code highlights Current vs. Incoming changes).",
					"Keep the code you want and delete all <<<<<<<, =======, and >>>>>>> lines.",
					"Stage the resolved file with git add .",
					"Complete the merge with git commit -m \"Resolve merge conflict\"."
				]
			}
		],
		commands: [
			{
				command: "git merge branch-name",
				description: "Merge the specified branch into your current active branch.",
				example: "git merge feature-ui"
			},
			{
				command: "git status",
				description: "List all files that have unresolved merge conflicts.",
				example: "git status"
			},
			{
				command: "git add .",
				description: "Mark resolved files as ready to commit.",
				example: "git add ."
			},
			{
				command: "git commit -m \"Resolve merge conflict\"",
				description: "Finalize the merge after resolving all conflicts.",
				example: "git commit -m \"Resolve merge conflict\""
			},
			{
				command: "git rebase main",
				description: "Replay your local feature branch commits cleanly on top of the latest main.",
				example: "git rebase main"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Leaving conflict markers in your code",
			description: "Forgetting to delete <<<<<<< HEAD or >>>>>>> branch-name will cause syntax errors. Always search for <<<<<<< before committing."
		}, {
			type: "tip",
			title: "Need to bail out?",
			description: "If a merge gets messy and you want to cancel it completely, run git merge --abort to return to the exact state before the merge started."
		}],
		relatedSlugs: [
			"git-branches",
			"github-pull-requests",
			"common-git-errors-and-solutions"
		]
	},
	{
		number: 7,
		slug: "working-with-remote-repositories",
		title: "Working with Remote Repositories",
		category: "git-commands",
		difficulty: "Beginner",
		summary: "Manage remote connections like origin, inspect or update remote URLs, and sync changes with fetch, pull, and push.",
		estimatedMinutes: 5,
		sections: [
			{
				id: "what-is-remote-origin",
				title: "What is a Remote & What is Origin?",
				body: "A remote is a bookmark to a repository hosted elsewhere (like GitHub). By convention, Git names your primary remote \"origin\". You can view, add, change, or remove remotes at any time without affecting your local commits."
			},
			{
				id: "managing-remotes",
				title: "Viewing, Changing & Removing Remotes",
				body: "Use git remote commands when connecting a new repo, switching from HTTPS to SSH, or removing an old remote URL.",
				steps: [
					"Inspect current remotes with git remote -v.",
					"Add a new remote: git remote add origin <url>.",
					"Update an existing remote URL (e.g. HTTPS to SSH): git remote set-url origin <url>.",
					"Remove a remote link if needed: git remote remove origin."
				]
			},
			{
				id: "fetch-pull-push",
				title: "Fetching, Pulling & Pushing Updates",
				body: "git fetch origin safely downloads new remote commits so you can inspect them. git pull origin main fetches and merges them into your local main branch. git push origin main uploads your local commits to GitHub."
			}
		],
		commands: [
			{
				command: "git remote -v",
				description: "List all configured remote names and their fetch/push URLs.",
				example: "git remote -v"
			},
			{
				command: "git remote add origin <url>",
				description: "Add a new remote named origin.",
				example: "git remote add origin https://github.com/user/repo.git"
			},
			{
				command: "git remote set-url origin <url>",
				description: "Change the URL of an existing remote (great for switching HTTPS to SSH).",
				example: "git remote set-url origin git@github.com:user/repo.git"
			},
			{
				command: "git remote remove origin",
				description: "Disconnect the remote named origin from your local repo.",
				example: "git remote remove origin"
			},
			{
				command: "git fetch origin",
				description: "Download remote branches and commits without merging.",
				example: "git fetch origin"
			},
			{
				command: "git pull origin main",
				description: "Download and merge updates from origin/main.",
				example: "git pull origin main"
			},
			{
				command: "git push origin main",
				description: "Push local main commits to origin.",
				example: "git push origin main"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Running git remote add origin twice",
			description: "If you see \"error: remote origin already exists\", use git remote set-url origin <new-url> instead of add."
		}, {
			type: "tip",
			title: "Set upstream once with -u",
			description: "Run git push -u origin main the first time you push a branch. Afterwards, you can simply type git push and git pull."
		}],
		relatedSlugs: [
			"working-with-github-repositories",
			"github-authentication",
			"common-git-errors-and-solutions"
		]
	},
	{
		number: 9,
		slug: "github-collaboration-and-forking",
		title: "GitHub Collaboration & Forking",
		category: "github-features",
		difficulty: "Intermediate",
		summary: "Collaborate on teams, invite repository collaborators, fork open-source projects, and sync with upstream repositories.",
		estimatedMinutes: 6,
		diagram: {
			type: "fork-upstream",
			title: "Forking & Upstream Sync",
			caption: "Fork creates your own GitHub copy; upstream points back to the original repo for updates."
		},
		sections: [{
			id: "fork-vs-clone",
			title: "What is Forking? (Fork vs. Clone)",
			body: "A Fork is your own personal copy of someone else’s repository on your GitHub account. Use Forking when you want to contribute to an Open Source project or experiment without write access to the original repo. Cloning downloads a repository from GitHub to your local computer.",
			table: {
				headers: [
					"Action",
					"Where It Happens",
					"When To Use"
				],
				rows: [[
					"Fork",
					"GitHub Cloud -> Your GitHub Account",
					"Contributing to Open Source or repos you do not own"
				], [
					"Clone",
					"GitHub -> Your Local Machine",
					"Downloading your repo (or your fork) to write code"
				]]
			}
		}, {
			id: "upstream-and-collaborators",
			title: "Upstream Repositories & Inviting Collaborators",
			body: "When working on your own team repo, you can invite teammates under Settings -> Collaborators so they can push branches directly. When working on a Fork, add the original repo as an \"upstream\" remote so you can pull the latest updates before opening a Pull Request.",
			steps: [
				"Fork the original repository on GitHub, then git clone your fork locally.",
				"Add the original repository as upstream: git remote add upstream <original-url>.",
				"Fetch and merge upstream updates: git fetch upstream && git merge upstream/main.",
				"Push to your fork (origin) and open a Pull Request to the original repo."
			]
		}],
		commands: [
			{
				command: "git remote add upstream <original-url>",
				description: "Link the original repository as \"upstream\" to sync your fork.",
				example: "git remote add upstream https://github.com/withastro/astro.git"
			},
			{
				command: "git fetch upstream",
				description: "Download the latest commits from the original repository.",
				example: "git fetch upstream"
			},
			{
				command: "git merge upstream/main",
				description: "Merge upstream main updates into your local main branch.",
				example: "git merge upstream/main"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Working directly on main in a forked repo",
			description: "Always create a feature branch in your fork before making changes so you can keep main clean and synced with upstream."
		}, {
			type: "tip",
			title: "Sync Fork button on GitHub",
			description: "GitHub also provides a one-click \"Sync fork\" button right on your forked repository page to pull upstream commits."
		}],
		relatedSlugs: [
			"working-with-github-repositories",
			"github-pull-requests",
			"working-with-remote-repositories"
		]
	},
	{
		number: 10,
		slug: "github-pull-requests",
		title: "GitHub Pull Requests",
		category: "github-features",
		difficulty: "Beginner",
		summary: "Propose changes, review code line-by-line, approve updates, and merge safely into main using Pull Requests.",
		estimatedMinutes: 5,
		diagram: {
			type: "pull-request-flow",
			title: "Pull Request Workflow",
			caption: "Branch -> Push -> Open PR -> Review & Approve -> Merge into main."
		},
		sections: [
			{
				id: "what-is-pr",
				title: "What is a Pull Request (PR) & Why Use It?",
				body: "A Pull Request is a GitHub collaboration feature where you propose merging your feature branch into another branch (usually main). Instead of merging blindly, teammates can inspect your diff, leave line-by-line comments, run automated checks, and approve the changes."
			},
			{
				id: "pr-lifecycle",
				title: "Creating, Reviewing, Approving & Merging a PR",
				body: "Every Pull Request follows a clean, repeatable lifecycle on GitHub.",
				steps: [
					"Push your feature branch to GitHub: git push -u origin feature-login.",
					"Open your repo on GitHub and click \"Compare & pull request\".",
					"Add a clear title, short description, and select the base branch (main).",
					"Teammates review the Files Changed tab, leave comments, or click \"Approve\".",
					"Click \"Merge pull request\" (or close it without merging if the change is no longer needed)."
				]
			},
			{
				id: "pr-vs-merge",
				title: "Pull Request vs. Git Merge",
				body: "git merge is a local Git command that combines branches on your machine. A Pull Request is a GitHub wrapper around merging that adds discussion, code review, approvals, and CI status checks before the merge happens."
			}
		],
		commands: [{
			command: "git push -u origin feature-login",
			description: "Push a new local branch to GitHub so you can open a Pull Request.",
			example: "git push -u origin feature-login"
		}],
		callouts: [{
			type: "mistake",
			title: "Opening massive PRs with 50+ changed files",
			description: "Small, focused Pull Requests are faster to review, easier to test, and far less likely to cause merge conflicts."
		}, {
			type: "tip",
			title: "Link PRs to Issues",
			description: "Write \"Closes #12\" in your PR description to automatically close Issue #12 when the PR is merged."
		}],
		relatedSlugs: [
			"git-branches",
			"github-issues-and-discussions",
			"common-git-workflows"
		]
	},
	{
		number: 11,
		slug: "github-issues-and-discussions",
		title: "GitHub Issues & Projects",
		category: "github-features",
		difficulty: "Beginner",
		summary: "Track bugs with Issues, organize tasks on Kanban boards with GitHub Projects, and host open Q&A in Discussions.",
		estimatedMinutes: 5,
		sections: [{
			id: "github-issues",
			title: "GitHub Issues & GitHub Projects",
			body: "GitHub Issues are your project to-do list and bug tracker. Every issue gets a unique number (like #14) so you can reference it in commits and Pull Requests. GitHub Projects connects your Issues and PRs into a visual Kanban board (Todo, In Progress, Done) for simple team task management.",
			steps: [
				"Create an Issue with clear reproduction steps or feature requirements.",
				"Assign the Issue to the developer responsible for working on it.",
				"Add Labels (e.g., bug, enhancement, good first issue) to categorize work.",
				"Group related issues into a Milestone (e.g., v1.0 Launch) and add them to a GitHub Project board.",
				"Close the Issue once completed (manually or via \"Closes #14\" in a PR)."
			]
		}, {
			id: "issues-vs-discussions",
			title: "Issues vs. Discussions",
			body: "GitHub Discussions is a forum-style space for questions, announcements, and brainstorming—things that do not have a clear \"done\" state yet.",
			table: {
				headers: [
					"Aspect",
					"GitHub Issues",
					"GitHub Discussions"
				],
				rows: [
					[
						"Purpose",
						"Actionable tasks, bugs, and feature specs",
						"Q&A, ideas, feedback, and announcements"
					],
					[
						"Outcome",
						"Opened, worked on, and closed",
						"Ongoing conversation or marked answer"
					],
					[
						"Organization",
						"Assignees, Labels, Milestones",
						"Categories, Polls, Upvotes"
					]
				]
			}
		}],
		commands: [],
		callouts: [{
			type: "mistake",
			title: "Using Issues for general support questions",
			description: "Keep Issues focused on actionable bugs and tasks. Use Discussions for \"How do I...?\" questions so your issue tracker stays clean."
		}, {
			type: "tip",
			title: "Use Issue Templates",
			description: "Adding a simple bug report template ensures contributors always include steps to reproduce and browser/OS details."
		}],
		relatedSlugs: ["github-pull-requests", "readme-and-gitignore"]
	},
	{
		number: 12,
		slug: "readme-and-gitignore",
		title: "README & .gitignore",
		category: "github-features",
		difficulty: "Beginner",
		summary: "Document your project with a clean README.md and keep secrets, dependencies, and build files out of Git with .gitignore.",
		estimatedMinutes: 5,
		sections: [{
			id: "readme-basics",
			title: "What is README.md & Markdown Basics",
			body: "README.md is the front page of your GitHub repository. GitHub automatically renders it below your file list. A good README explains what the project does, how to install it, and how to run it using Markdown syntax (# Headings, **bold**, `code`, and ```code blocks```).",
			codeBlock: {
				label: "Starter README.md",
				code: "# My Project\n\nA short description of what this project does.\n\n## Getting Started\n\n```bash\nnpm install\nnpm run dev\n```"
			}
		}, {
			id: "gitignore-basics",
			title: "What is .gitignore & Why Never Commit .env",
			body: "A .gitignore file tells Git which files and folders to ignore completely. You should always ignore installed dependencies (node_modules/), build outputs (dist/), OS junk (.DS_Store), and secret environment files (.env). Never upload .env files—they contain API keys and database passwords that become public if pushed to a public repo.",
			codeBlock: {
				label: ".gitignore example",
				code: "node_modules/\n.env\n.env.local\ndist/\n.DS_Store"
			}
		}],
		commands: [{
			command: "git rm --cached .env",
			description: "Stop tracking an already-committed .env file without deleting it locally.",
			example: "git rm --cached .env"
		}],
		callouts: [{
			type: "mistake",
			title: "Adding .gitignore AFTER committing node_modules or .env",
			description: ".gitignore only ignores untracked files. If you already committed .env or node_modules, run git rm -r --cached <path> first, then commit."
		}, {
			type: "tip",
			title: "Provide a .env.example file",
			description: "Commit a .env.example file with empty placeholder keys (e.g. API_KEY=) so teammates know which environment variables are required."
		}],
		relatedSlugs: ["creating-and-initializing-repositories", "working-with-github-repositories"]
	},
	{
		number: 13,
		slug: "undoing-changes-and-fixing-mistakes",
		title: "Undoing Changes & Fixing Mistakes",
		category: "advanced-basics",
		difficulty: "Intermediate",
		summary: "Safely discard unstaged edits, unstage files, amend your last commit, or undo commits using reset and revert.",
		estimatedMinutes: 6,
		diagram: {
			type: "undo-zones",
			title: "Choosing the Right Undo Command",
			caption: "Pick restore for working files, restore --staged for staging, and reset or revert for commits."
		},
		sections: [
			{
				id: "undo-files",
				title: "Undoing Unstaged & Staged File Changes",
				body: "Before a commit is created, undoing is simple and local. Use git restore filename to discard uncommitted edits in a file, or git restore --staged filename to remove a file from the staging area while keeping your edits."
			},
			{
				id: "amend-and-commits",
				title: "Modifying or Undoing Commits (Reset vs. Revert)",
				body: "Need to fix a typo in your last commit message or include a forgotten file? Use git commit --amend. To undo an entire commit, choose between git reset (rewrites local history—use only before pushing) and git revert (creates a new undo commit—safe for shared branches).",
				table: {
					headers: [
						"Command",
						"What It Does",
						"Safe After Push?"
					],
					rows: [
						[
							"git commit --amend",
							"Updates the last commit message or staged files",
							"No (rewrites last commit)"
						],
						[
							"git reset --soft HEAD~1",
							"Undoes last commit, keeps changes staged",
							"No (rewrites history)"
						],
						[
							"git reset --mixed HEAD~1",
							"Undoes last commit, keeps changes unstaged",
							"No (rewrites history)"
						],
						[
							"git revert <commit-id>",
							"Creates a new commit that reverses an earlier commit",
							"Yes (safe for teams)"
						]
					]
				}
			},
			{
				id: "clean-untracked",
				title: "Deleting Untracked Files (Basic)",
				body: "To remove untracked temporary files from your working directory, preview them first with git clean -n, then delete them with git clean -f."
			}
		],
		commands: [
			{
				command: "git restore filename",
				description: "Discard unstaged changes in a specific file.",
				example: "git restore index.html"
			},
			{
				command: "git restore --staged filename",
				description: "Unstage a file without losing your local edits.",
				example: "git restore --staged index.html"
			},
			{
				command: "git commit --amend",
				description: "Modify the most recent commit message or add newly staged changes.",
				example: "git commit --amend -m \"Fix typo in header\""
			},
			{
				command: "git revert <commit-id>",
				description: "Safely undo a pushed commit by creating a new inverse commit.",
				example: "git revert a1b2c3d"
			},
			{
				command: "git reset --soft HEAD~1",
				description: "Undo the last commit while keeping its changes staged.",
				example: "git reset --soft HEAD~1"
			},
			{
				command: "git reset --mixed HEAD~1",
				description: "Undo the last commit and unstage its changes (keeps file edits).",
				example: "git reset --mixed HEAD~1"
			},
			{
				command: "git reset --hard HEAD~1",
				description: "Permanently delete the last commit AND discard all its file changes.",
				example: "git reset --hard HEAD~1",
				destructive: true
			}
		],
		callouts: [{
			type: "mistake",
			title: "Running git reset --hard without checking",
			description: "git reset --hard permanently deletes uncommitted changes. Prefer --soft or --mixed unless you are 100% sure you want to throw away your edits."
		}, {
			type: "tip",
			title: "Always use git revert on shared branches",
			description: "If you already pushed a commit to main, use git revert <commit-id> so teammates do not run into history conflicts."
		}],
		relatedSlugs: [
			"basic-git-commands",
			"git-stash",
			"common-git-errors-and-solutions"
		]
	}
];
// src/data/topics-part3.js
var TOPICS_PART_3 = [
	{
		number: 14,
		slug: "git-stash",
		title: "Git Stash",
		category: "advanced-basics",
		difficulty: "Intermediate",
		summary: "Temporarily shelve unfinished work on a clean slate so you can switch branches, then reapply it whenever you are ready.",
		estimatedMinutes: 4,
		diagram: {
			type: "stash-flow",
			title: "How Git Stash Works",
			caption: "Save dirty working changes to a temporary shelf, switch branches cleanly, then pop them back."
		},
		sections: [{
			id: "why-stash",
			title: "What is Git Stash & Why Use It?",
			body: "Imagine you are halfway through a feature and suddenly need to switch to main to fix an urgent bug—but your work is not ready to commit. git stash saves your modified tracked files onto a temporary stack and resets your working directory to a clean state."
		}, {
			id: "stash-operations",
			title: "Saving, Viewing, Applying & Removing Stashes",
			body: "You can keep multiple stashes in a stack, inspect them, apply one while keeping it in the stash list, or pop it to apply and remove it at the same time.",
			steps: [
				"Save your current uncommitted changes: git stash",
				"Check saved stashes anytime: git stash list",
				"Switch branches, fix what you need, and switch back.",
				"Reapply and delete the top stash with git stash pop (or use git stash apply to keep a copy).",
				"Delete an unused stash with git stash drop."
			]
		}],
		commands: [
			{
				command: "git stash",
				description: "Temporarily save modified tracked files and clean the working directory.",
				example: "git stash"
			},
			{
				command: "git stash push -m \"WIP navbar\"",
				description: "Save a named stash (or stash specific files) so you remember what is inside.",
				example: "git stash push -m \"WIP navbar\" src/Navbar.jsx"
			},
			{
				command: "git stash list",
				description: "List all saved stashes with their index numbers.",
				example: "git stash list"
			},
			{
				command: "git stash apply",
				description: "Reapply the latest stash without removing it from the stash list.",
				example: "git stash apply"
			},
			{
				command: "git stash pop",
				description: "Reapply the latest stash and remove it from the stash list.",
				example: "git stash pop"
			},
			{
				command: "git stash drop",
				description: "Delete the latest stash from the stash list without applying it.",
				example: "git stash drop"
			},
			{
				command: "git stash clear",
				description: "Permanently remove all saved stashes from the stash list.",
				example: "git stash clear",
				destructive: true
			}
		],
		callouts: [{
			type: "mistake",
			title: "Forgetting that untracked files are not stashed by default",
			description: "Brand-new files you have never staged with git add are ignored by plain git stash. Use git stash -u to include untracked files too."
		}, {
			type: "tip",
			title: "Label your stashes",
			description: "Use git stash push -m \"WIP navbar styles\" so you know what each stash contains later."
		}],
		relatedSlugs: ["git-branches", "undoing-changes-and-fixing-mistakes"]
	},
	{
		number: 15,
		slug: "git-tags-and-releases",
		title: "Git Tags & Releases",
		category: "advanced-basics",
		difficulty: "Intermediate",
		summary: "Mark important milestones like v1.0.0 with Lightweight or Annotated Git tags, follow Semantic Versioning, and publish GitHub Releases.",
		estimatedMinutes: 5,
		sections: [{
			id: "what-are-tags",
			title: "Lightweight vs. Annotated Tags & Semantic Versioning",
			body: "A Git tag is a permanent label attached to a specific commit—most commonly used for version numbers following Semantic Versioning (MAJOR.MINOR.PATCH, e.g., v1.2.0). Lightweight tags (git tag v1.0.0) are simple pointers, while Annotated tags (git tag -a v1.0.0 -m \"Release v1.0.0\") store author, date, and release message and are recommended for public releases."
		}, {
			id: "tags-and-releases",
			title: "Pushing Tags & Creating GitHub Releases",
			body: "Tags created locally stay on your machine until you explicitly push them to GitHub. Once pushed, you can turn any tag into a GitHub Release with release notes, changelogs, and downloadable ZIP/binary assets.",
			steps: [
				"Create a version tag on your current commit: git tag v1.0.0",
				"List all tags in the repository: git tag",
				"Push a single tag to GitHub: git push origin v1.0.0 (or git push origin --tags for all)",
				"On GitHub, open Releases -> Draft a new release -> pick your tag and publish notes."
			]
		}],
		commands: [
			{
				command: "git tag",
				description: "List all tags in the repository.",
				example: "git tag"
			},
			{
				command: "git tag v1.0.0",
				description: "Create a lightweight tag pointing to the current commit.",
				example: "git tag v1.0.0"
			},
			{
				command: "git tag -a v1.0.0 -m \"Release v1.0.0\"",
				description: "Create an annotated tag with author, date, and release message.",
				example: "git tag -a v1.0.0 -m \"First production release\""
			},
			{
				command: "git tag -d v1.0.0",
				description: "Delete a local tag.",
				example: "git tag -d v1.0.0"
			},
			{
				command: "git push origin v1.0.0",
				description: "Push a specific tag to GitHub.",
				example: "git push origin v1.0.0"
			},
			{
				command: "git push origin --tags",
				description: "Push all local tags to GitHub at once.",
				example: "git push origin --tags"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Expecting git push to upload tags automatically",
			description: "git push only pushes branch commits. You must run git push origin <tag-name> or git push origin --tags to send tags to GitHub."
		}, {
			type: "tip",
			title: "Follow Semantic Versioning",
			description: "Use MAJOR.MINOR.PATCH (e.g., v1.2.0): bump MAJOR for breaking changes, MINOR for new features, and PATCH for bug fixes."
		}],
		relatedSlugs: ["working-with-github-repositories", "working-with-remote-repositories"]
	},
	{
		number: 16,
		slug: "github-authentication",
		title: "GitHub Authentication",
		category: "advanced-basics",
		difficulty: "Intermediate",
		summary: "Authenticate securely with GitHub using HTTPS Personal Access Tokens (PAT) or SSH keys.",
		estimatedMinutes: 6,
		sections: [{
			id: "https-vs-ssh",
			title: "HTTPS (PAT) vs. SSH Keys",
			body: "GitHub no longer accepts your account password for Git operations in the terminal. Instead, you authenticate using either HTTPS with a Personal Access Token (PAT) or SSH with a cryptographic key pair.",
			table: {
				headers: [
					"Method",
					"How It Works",
					"Pros"
				],
				rows: [[
					"HTTPS + PAT",
					"Uses a generated token from GitHub Settings (stored by Git Credential Manager)",
					"Easy setup, works through strict corporate firewalls"
				], [
					"SSH Keys",
					"Public key uploaded to GitHub; private key stays on your computer",
					"Zero password prompts once configured; fast and secure"
				]]
			}
		}, {
			id: "ssh-setup",
			title: "Generating & Testing an SSH Key",
			body: "Follow these four steps once per computer to connect to GitHub over SSH.",
			steps: [
				"Generate an Ed25519 SSH key: ssh-keygen -t ed25519 -C \"your@email.com\"",
				"Press Enter to accept the default file location (~/.ssh/id_ed25519).",
				"Copy your public key (~/.ssh/id_ed25519.pub) and paste it into GitHub -> Settings -> SSH and GPG keys -> New SSH key.",
				"Test your connection: ssh -T git@github.com"
			]
		}],
		commands: [{
			command: "ssh-keygen -t ed25519 -C \"your@email.com\"",
			description: "Generate a modern Ed25519 SSH key pair.",
			example: "ssh-keygen -t ed25519 -C \"sara@example.com\""
		}, {
			command: "ssh -T git@github.com",
			description: "Verify that GitHub recognizes your SSH key.",
			example: "ssh -T git@github.com",
			exampleOutput: "Hi username! You have successfully authenticated, but GitHub does not provide shell access."
		}],
		callouts: [{
			type: "mistake",
			title: "Sharing or committing your private SSH key or PAT",
			description: "Only upload the .pub (public) file to GitHub. Never share id_ed25519 (private) or paste Personal Access Tokens into code."
		}, {
			type: "tip",
			title: "Cloning with the matching URL",
			description: "If you set up SSH, make sure your remote URL starts with git@github.com:..., not https://github.com/..., otherwise Git will still ask for HTTPS credentials."
		}],
		relatedSlugs: ["working-with-remote-repositories", "common-git-errors-and-solutions"]
	},
	{
		number: 17,
		slug: "common-git-errors-and-solutions",
		title: "Common Git Errors & Solutions",
		category: "advanced-basics",
		difficulty: "Beginner",
		summary: "Quickly diagnose and fix the 10 most common Git & GitHub errors beginners run into.",
		estimatedMinutes: 6,
		sections: [{
			id: "error-reference-table",
			title: "Top 10 Git Errors & How to Fix Them",
			body: "Every developer hits these messages at some point. Find the exact message below and run the matching fix.",
			table: {
				headers: [
					"Error / Message",
					"Why It Happens",
					"Quick Fix"
				],
				rows: [
					[
						"Repository not found",
						"Wrong URL, typo, or private repo without access",
						"Check git remote -v and verify your GitHub access"
					],
					[
						"Permission denied (publickey)",
						"SSH key missing or not added to GitHub/ssh-agent",
						"Run ssh -T git@github.com and re-add your .pub key"
					],
					[
						"Authentication failed",
						"Used GitHub password instead of a Personal Access Token",
						"Generate a PAT in GitHub Settings or switch to SSH"
					],
					[
						"nothing to commit, working tree clean",
						"No new edits or files are already committed",
						"Run git status; edit a file before adding/committing"
					],
					[
						"failed to push some refs / non-fast-forward",
						"GitHub has newer commits you do not have locally",
						"Run git pull origin main first, then git push"
					],
					[
						"Merge conflict in <file>",
						"Two branches edited the same lines",
						"Edit file, remove <<<<<<< markers, git add ., git commit"
					],
					[
						"You are in \"detached HEAD\" state",
						"Checked out a specific commit hash instead of a branch",
						"Run git switch main (or git switch -c new-branch to save work)"
					],
					[
						"refusing to merge unrelated histories",
						"Local repo and GitHub repo started with separate initial commits",
						"Run git pull origin main --allow-unrelated-histories"
					],
					[
						"error: remote origin already exists",
						"Tried git remote add origin when origin is already set",
						"Use git remote set-url origin <url> instead"
					]
				]
			}
		}],
		commands: [{
			command: "git pull origin main --allow-unrelated-histories",
			description: "Merge two separate initial histories when connecting a local repo to a non-empty GitHub repo.",
			example: "git pull origin main --allow-unrelated-histories"
		}, {
			command: "git switch main",
			description: "Exit a detached HEAD state by returning to your main branch.",
			example: "git switch main"
		}],
		callouts: [{
			type: "mistake",
			title: "Using git push --force to fix a rejected push",
			description: "Force pushing overwrites remote history and can erase teammates’ commits. Always pull and merge first instead of force-pushing."
		}, {
			type: "tip",
			title: "Read the hint in Git’s own error output",
			description: "Git almost always prints a \"hint:\" paragraph right below an error explaining the exact command to run next."
		}],
		relatedSlugs: [
			"git-merge-and-conflict-basics",
			"github-authentication",
			"undoing-changes-and-fixing-mistakes"
		]
	},
	{
		number: 18,
		slug: "common-git-workflows",
		title: "Common Git Workflows",
		category: "practical-workflows",
		difficulty: "Beginner",
		summary: "Step-by-step recipes for starting projects, uploading existing code, branching, collaborating, and syncing with GitHub.",
		estimatedMinutes: 6,
		sections: [
			{
				id: "workflow-new-and-existing",
				title: "1. Starting a New Project or Uploading an Existing One",
				body: "Use this sequence when turning a local folder into a GitHub-backed repository.",
				codeBlock: {
					label: "Initialize & push existing project",
					code: "cd my-project\ngit init\ngit add .\ngit commit -m \"Initial commit\"\ngit branch -M main\ngit remote add origin https://github.com/user/my-project.git\ngit push -u origin main"
				}
			},
			{
				id: "workflow-daily-changes",
				title: "2. Cloning, Making Changes & Pushing Updates",
				body: "Your standard solo or daily loop on an existing repository.",
				codeBlock: {
					label: "Clone -> Edit -> Commit -> Push",
					code: "git clone https://github.com/user/project.git\ncd project\n# ... edit files ...\ngit status\ngit add .\ngit commit -m \"Update landing page copy\"\ngit push origin main"
				}
			},
			{
				id: "workflow-collaboration",
				title: "3. Working with Branches & Collaborating on Teams",
				body: "The professional team workflow: always sync main first, build on a feature branch, push, open a Pull Request, and clean up.",
				codeBlock: {
					label: "Feature Branch + PR Workflow",
					code: "git switch main\ngit pull origin main\ngit switch -c feature/search-bar\n# ... build feature & commit ...\ngit add .\ngit commit -m \"Add instant search bar\"\ngit push -u origin feature/search-bar\n# Open Pull Request on GitHub -> Review -> Merge\ngit switch main\ngit pull origin main\ngit branch -d feature/search-bar"
				}
			}
		],
		commands: [{
			command: "git switch -c feature/my-feature",
			description: "Start a clean feature branch from up-to-date main.",
			example: "git switch -c feature/search-bar"
		}, {
			command: "git push -u origin feature/my-feature",
			description: "Push a new feature branch to GitHub for a Pull Request.",
			example: "git push -u origin feature/search-bar"
		}],
		callouts: [{
			type: "mistake",
			title: "Creating a new branch from an outdated main",
			description: "Always run git switch main && git pull origin main before creating a new feature branch so you start from the latest code."
		}, {
			type: "tip",
			title: "Keep your local repo synced",
			description: "Make a habit of running git pull origin main at the start of every coding session."
		}],
		relatedSlugs: [
			"basic-git-commands",
			"git-branches",
			"github-pull-requests"
		]
	}
];
// src/data/topics-part4.js
var TOPICS_PART_4 = [
	{
		number: 19,
		slug: "git-rebase-and-interactive-rebase",
		title: "Git Rebase & Interactive Rebase",
		category: "advanced-basics",
		difficulty: "Intermediate",
		summary: "Replay branch commits onto a fresh base with git rebase and clean messy commit history using interactive rebase (squash, reword, drop).",
		estimatedMinutes: 8,
		sections: [
			{
				id: "what-is-rebase",
				title: "Rebase vs. Merge: Linear History",
				body: "git merge creates a new merge commit tying two histories together. git rebase moves (replays) your feature branch commits so they sit cleanly on top of the latest main commit.",
				codeBlock: {
					label: "Rebase feature onto latest main",
					code: "git switch feature/auth\ngit fetch origin\ngit rebase origin/main"
				}
			},
			{
				id: "interactive-rebase",
				title: "Cleaning History with Interactive Rebase (-i)",
				body: "Before opening a Pull Request, use git rebase -i HEAD~3 to squash \"WIP\" or \"fix typo\" commits into one clean commit, reword messages, or drop unused commits.",
				codeBlock: {
					label: "Squash last 3 commits interactively",
					code: "git rebase -i HEAD~3\n# In editor: keep first \"pick\", change others to \"squash\" or \"reword\"\n# Save & close -> edit combined commit message"
				}
			},
			{
				id: "rebase-conflicts-and-abort",
				title: "Handling Conflicts & Golden Rule",
				body: "Never rebase commits already pushed to a shared branch like main. If a rebase conflict occurs, fix the file, stage it, and run git rebase --continue (or git rebase --abort to cancel safely).",
				codeBlock: {
					label: "Continue or abort a rebase",
					code: "git add app.js\ngit rebase --continue\n# Or cancel completely and go back:\ngit rebase --abort"
				}
			}
		],
		commands: [
			{
				command: "git rebase main",
				description: "Replay current branch commits on top of the latest main branch.",
				example: "git rebase main"
			},
			{
				command: "git rebase -i HEAD~3",
				description: "Open interactive rebase to pick, squash, reword, or drop the last 3 commits.",
				example: "git rebase -i HEAD~3"
			},
			{
				command: "git rebase --continue",
				description: "Resume rebase after resolving and staging a conflict.",
				example: "git rebase --continue"
			},
			{
				command: "git rebase --abort",
				description: "Cancel an in-progress rebase and restore the branch to its original state.",
				example: "git rebase --abort"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Rebasing a shared branch that teammates already pulled",
			description: "Rebase rewrites commit hashes. Only rebase your own local or personal feature branch—never rebase main or shared branches."
		}, {
			type: "tip",
			title: "Use --force-with-lease after rebasing a pushed feature branch",
			description: "If you already pushed your feature branch before rebasing, use git push --force-with-lease instead of --force so you never overwrite a teammate’s commit."
		}],
		relatedSlugs: [
			"git-branches",
			"git-merge-and-conflict-basics",
			"github-pull-requests"
		]
	},
	{
		number: 20,
		slug: "git-cherry-pick-and-reflog",
		title: "Git Cherry-Pick & Reflog",
		category: "advanced-basics",
		difficulty: "Intermediate",
		summary: "Copy a single specific commit onto another branch with git cherry-pick and rescue deleted commits or branches using git reflog.",
		estimatedMinutes: 7,
		sections: [{
			id: "cherry-pick-basics",
			title: "Picking One Exact Commit with git cherry-pick",
			body: "Sometimes you only need one bug-fix commit from another branch without merging the entire branch. git cherry-pick copies that exact commit onto your current branch.",
			codeBlock: {
				label: "Apply one hotfix commit to main",
				code: "git log --oneline feature/payments\n# Copy commit hash a3f91c2\ngit switch main\ngit cherry-pick a3f91c2"
			}
		}, {
			id: "reflog-blackbox",
			title: "Git Reflog: Your Time-Machine Black Box",
			body: "Even if you ran git reset --hard or deleted a branch by mistake, Git remembers every HEAD movement in the local reflog for ~90 days.",
			codeBlock: {
				label: "Recover a lost commit or branch via reflog",
				code: "git reflog\n# Find the state before the mistake, e.g. HEAD@{2} or hash 9d4e21a\ngit switch -c rescued-work 9d4e21a"
			}
		}],
		commands: [
			{
				command: "git cherry-pick <commit-hash>",
				description: "Apply the changes from a specific commit onto your current branch as a new commit.",
				example: "git cherry-pick a3f91c2"
			},
			{
				command: "git cherry-pick --abort",
				description: "Cancel an in-progress cherry-pick if a conflict happens.",
				example: "git cherry-pick --abort"
			},
			{
				command: "git reflog",
				description: "View the local log of all HEAD and branch pointer movements.",
				example: "git reflog"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Panicking after git reset --hard or deleting an unmerged branch",
			description: "Commits are not deleted immediately. Run git reflog right away to locate the previous commit hash and restore it."
		}, {
			type: "tip",
			title: "Create a rescue branch instead of resetting main",
			description: "Use git switch -c rescue <hash> from reflog so you can inspect recovered commits safely before merging."
		}],
		relatedSlugs: [
			"undoing-changes-and-fixing-mistakes",
			"git-branches",
			"common-git-errors-and-solutions"
		]
	},
	{
		number: 21,
		slug: "github-actions-and-cicd",
		title: "GitHub Actions & CI/CD Basics",
		category: "github-features",
		difficulty: "Intermediate",
		summary: "Automate tests, linting, and deployments on every push or Pull Request using YAML workflows inside .github/workflows/.",
		estimatedMinutes: 8,
		sections: [{
			id: "what-is-cicd",
			title: "What is CI/CD & GitHub Actions?",
			body: "Continuous Integration (CI) automatically runs your tests and builds whenever code is pushed or a PR is opened. GitHub Actions runs these workflows from YAML files in .github/workflows/.",
			codeBlock: {
				label: ".github/workflows/ci.yml",
				code: "name: CI Check\non:\n  push:\n    branches: [ main ]\n  pull_request:\n    branches: [ main ]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 20\n      - run: npm ci\n      - run: npm test"
			}
		}, {
			id: "triggers-jobs-steps",
			title: "Triggers, Jobs, Steps & Secrets",
			body: "Every workflow has triggers (on: push / pull_request), jobs running on virtual machines (runs-on: ubuntu-latest), and sequential steps using actions/checkout or shell commands (run:). Store API keys safely in GitHub Repository Secrets.",
			codeBlock: {
				label: "Using GitHub Secrets safely in a workflow",
				code: "      - name: Deploy\n        env:\n          API_TOKEN: ${{ secrets.DEPLOY_TOKEN }}\n        run: npm run deploy"
			}
		}],
		commands: [{
			command: "mkdir -p .github/workflows",
			description: "Create the standard directory where GitHub Actions looks for workflow YAML files.",
			example: "mkdir -p .github/workflows"
		}, {
			command: "git add .github/workflows/ci.yml",
			description: "Stage your GitHub Actions CI workflow file to commit and enable automation.",
			example: "git add .github/workflows/ci.yml"
		}],
		callouts: [{
			type: "mistake",
			title: "Hardcoding API keys or passwords inside workflow YAML files",
			description: "Never paste tokens directly in .github/workflows/*.yml. Always save them under Settings -> Secrets and reference ${{ secrets.MY_KEY }}."
		}, {
			type: "tip",
			title: "Always include actions/checkout@v4 as your first step",
			description: "Fresh GitHub Actions runners start empty—actions/checkout@v4 clones your repo code so npm test or build scripts can run."
		}],
		relatedSlugs: [
			"github-pull-requests",
			"common-git-workflows",
			"readme-and-gitignore"
		]
	},
	{
		number: 22,
		slug: "git-debugging-bisect-and-blame",
		title: "Git Debugging: Bisect & Blame",
		category: "advanced-basics",
		difficulty: "Intermediate",
		summary: "Pinpoint when and who changed a line with git blame, search code history with git log -S, and binary-search bugs in seconds with git bisect.",
		estimatedMinutes: 7,
		sections: [
			{
				id: "git-blame",
				title: "Inspect Line-by-Line Authorship with git blame",
				body: "git blame shows the exact commit hash, author, and timestamp for every line in a file so you understand the context behind why code was written.",
				codeBlock: {
					label: "Inspect lines 10–35 of auth.js",
					code: "git blame -L 10,35 src/auth.js"
				}
			},
			{
				id: "git-bisect",
				title: "Find the Exact Bug Commit with git bisect",
				body: "When a bug appeared somewhere in the last 100 commits, git bisect uses binary search to check the middle commit, cutting search steps from 100 down to ~7!",
				codeBlock: {
					label: "Binary search for a bug with git bisect",
					code: "git bisect start\ngit bisect bad HEAD\ngit bisect good v1.0.0\n# Test the checked-out commit, then mark:\ngit bisect good   # or: git bisect bad\n# When Git finds the culprit commit, return to normal:\ngit bisect reset"
				}
			},
			{
				id: "git-log-pickaxe",
				title: "Search History for Deleted or Added Code (git log -S)",
				body: "Use the pickaxe flag git log -S \"functionName\" to find the exact commits that added or removed a specific string or function.",
				codeBlock: {
					label: "Find when calculateTax was added or removed",
					code: "git log -S \"calculateTax\" --oneline"
				}
			}
		],
		commands: [
			{
				command: "git blame <file>",
				description: "Show which commit and author last modified each line of a file.",
				example: "git blame src/auth.js"
			},
			{
				command: "git bisect start",
				description: "Begin a binary search session to locate the commit that introduced a bug.",
				example: "git bisect start"
			},
			{
				command: "git bisect reset",
				description: "End the bisect session and return HEAD to the original branch.",
				example: "git bisect reset"
			},
			{
				command: "git log -S \"<text>\"",
				description: "Search commit history for commits that added or deleted a specific text string.",
				example: "git log -S \"calculateTax\" --oneline"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Forgetting to run git bisect reset after finding the bug",
			description: "git bisect leaves your repo in a detached HEAD state while testing. Always run git bisect reset when finished."
		}, {
			type: "tip",
			title: "Automate bisect with git bisect run",
			description: "If you have a test script, run git bisect run npm test and Git will automatically find the exact breaking commit with zero manual clicks."
		}],
		relatedSlugs: [
			"basic-git-commands",
			"undoing-changes-and-fixing-mistakes",
			"common-git-errors-and-solutions"
		]
	},
	{
		number: 23,
		slug: "git-hooks-and-conventional-commits",
		title: "Git Hooks & Conventional Commits",
		category: "practical-workflows",
		difficulty: "Intermediate",
		summary: "Enforce clean code and consistent commit messages automatically using Git hooks (pre-commit, commit-msg) and Conventional Commits.",
		estimatedMinutes: 7,
		sections: [{
			id: "conventional-commits",
			title: "Conventional Commits Standard",
			body: "Conventional Commits format messages as <type>(scope): <description> (such as feat:, fix:, docs:, refactor:), making changelogs and semantic versioning automatic.",
			codeBlock: {
				label: "Clean Conventional Commit examples",
				code: "git commit -m \"feat(auth): add email OTP login\"\ngit commit -m \"fix(navbar): unstick header on mobile scroll\"\ngit commit -m \"docs(readme): add local setup steps\""
			}
		}, {
			id: "git-hooks",
			title: "Automating Checks with Git Hooks (.git/hooks & Husky)",
			body: "Git hooks are scripts inside .git/hooks/ that run automatically on Git events. pre-commit checks lint/tests before saving a commit; commit-msg validates the commit message format.",
			codeBlock: {
				label: "Sample .git/hooks/pre-commit script",
				code: "#!/bin/sh\nnpm test\nif [ $? -ne 0 ]; then\n  echo \"Tests failed! Commit aborted.\"\n  exit 1\nfi"
			}
		}],
		commands: [{
			command: "git commit -m \"feat: add feature\"",
			description: "Record a new feature commit following Conventional Commits format.",
			example: "git commit -m \"feat(cert): add QR verification\""
		}, {
			command: "git commit --no-verify -m \"...\"",
			description: "Temporarily bypass pre-commit / commit-msg hooks in an emergency.",
			example: "git commit --no-verify -m \"wip: emergency hotfix\""
		}],
		callouts: [{
			type: "mistake",
			title: "Expecting .git/hooks/ files to be pushed to GitHub automatically",
			description: "Everything inside .git/ is local only. For team-wide hooks, use a tracked folder like .husky/ so teammates get the same checks after npm install."
		}, {
			type: "tip",
			title: "Keep pre-commit hooks fast",
			description: "Run fast linters and staged checks in pre-commit, and leave slow full E2E suites for GitHub Actions CI."
		}],
		relatedSlugs: [
			"basic-git-commands",
			"github-actions-and-cicd",
			"git-tags-and-releases"
		]
	},
	{
		number: 24,
		slug: "git-worktrees-and-submodules",
		title: "Git Worktrees & Submodules",
		category: "practical-workflows",
		difficulty: "Advanced",
		summary: "Work on multiple branches simultaneously in separate folders using git worktree, and embed external repositories cleanly with git submodule.",
		estimatedMinutes: 8,
		sections: [{
			id: "git-worktree",
			title: "Multiple Branches at Once with git worktree",
			body: "Instead of stashing half-finished work when an urgent bug hits main, git worktree add creates a second working folder linked to the same .git repository.",
			codeBlock: {
				label: "Open a hotfix folder while keeping your feature intact",
				code: "git worktree add ../hotfix-folder main\ncd ../hotfix-folder\n# Fix bug, commit, push — your original folder is untouched!\ngit worktree list\ngit worktree remove ../hotfix-folder"
			}
		}, {
			id: "git-submodule",
			title: "Embedding Another Repo with git submodule",
			body: "A submodule lets you include another Git repository inside a subfolder of your project, pinned to a specific commit.",
			codeBlock: {
				label: "Add & clone a repository with submodules",
				code: "git submodule add https://github.com/org/shared-ui.git packages/ui\n# When someone else clones your repo:\ngit clone --recurse-submodules https://github.com/org/app.git\ngit submodule update --init --recursive"
			}
		}],
		commands: [
			{
				command: "git worktree add <path> <branch>",
				description: "Check out another branch into a separate folder linked to the same repo.",
				example: "git worktree add ../hotfix main"
			},
			{
				command: "git worktree list",
				description: "List all active working trees attached to the repository.",
				example: "git worktree list"
			},
			{
				command: "git worktree remove <path>",
				description: "Cleanly remove a linked worktree folder when finished.",
				example: "git worktree remove ../hotfix"
			},
			{
				command: "git submodule update --init --recursive",
				description: "Initialize and fetch all nested submodules after cloning a repository.",
				example: "git submodule update --init --recursive"
			}
		],
		callouts: [{
			type: "mistake",
			title: "Cloning a repo that uses submodules without --recurse-submodules",
			description: "Without --recurse-submodules (or git submodule update --init --recursive), submodule folders will appear empty on your disk."
		}, {
			type: "tip",
			title: "Worktrees beat stashing for parallel reviews",
			description: "Use git worktree add when reviewing a teammate’s PR or running a long test suite in one folder while coding in another."
		}],
		relatedSlugs: [
			"git-stash",
			"git-branches",
			"working-with-remote-repositories"
		]
	}
];
// src/data/topics.js
var ALL_TOPICS = [
	...TOPICS_PART_1,
	...TOPICS_PART_2,
	...TOPICS_PART_3,
	...TOPICS_PART_4
].map((topic) => ({
	...topic,
	arabic: ARABIC_CONTENT[topic.slug],
	bonus: BONUS_LESSONS[topic.slug],
	practice: MINI_PRACTICE[topic.slug]
})).sort((a, b) => a.number - b.number);
function getAllCommands() {
	const entries = [];
	for (const topic of ALL_TOPICS) for (const cmd of topic.commands) entries.push({
		...cmd,
		descriptionAr: topic.arabic?.commandDescriptionsAr?.[cmd.command],
		topicNumber: topic.number,
		topicTitle: topic.title,
		topicSlug: topic.slug,
		category: topic.category,
		difficulty: topic.difficulty
	});
	return entries;
}
export { getAllCommands as n, ALL_TOPICS as t };
