import { K as AstroError, h as InvalidComponentArgs } from "./errors-data_BACQuztR.mjs";
import { _ as renderHead, c as renderComponent, f as renderSlot, g as maybeRenderHead, h as renderTemplate, v as createRenderInstruction, x as addAttribute } from "./jsx-runtime_D__lTzAx.mjs";
import { t as createAstro } from "./compiler_Dgyz3ZRF.mjs";
import { n as getAllCommands, t as ALL_TOPICS } from "./topics_B62Rf8Fi.mjs";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Award, Bold, BookOpen, Check, CheckCircle2, ChevronDown, Cloud, Code, Command, Copy, ExternalLink, GripVertical, Highlighter, ImagePlus, Italic, List, LogOut, Mail, Pencil, Pin, Plus, RefreshCw, Search, ShieldCheck, Sparkles, StickyNote, Terminal, Trash2, Trophy, User, X } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { createPortal } from "react-dom";
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function validateArgs(args) {
	if (args.length !== 3) return false;
	if (!args[0] || typeof args[0] !== "object") return false;
	return true;
}
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = (...args) => {
		if (!validateArgs(args)) throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(...args);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// node_modules/astro/components/ClientRouter.astro
createAstro("https://astro.build");
var $$ClientRouter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ClientRouter;
	const { fallback = "animate" } = Astro.props;
	return renderTemplate`<meta name="astro-view-transitions-enabled" content="true"><meta name="astro-view-transitions-fallback"${addAttribute(fallback, "content")}>${renderScript($$result, "D:/gitCamp/node_modules/astro/components/ClientRouter.astro?astro&type=script&index=0&lang.ts")}`;
}, "D:/gitCamp/node_modules/astro/components/ClientRouter.astro", void 0);
// src/data/arena-part1.js
var ARENA_PART_1 = [
	{
		id: "arena-01",
		code: "01",
		level: 1,
		title: "Kamal's Fresh Portfolio",
		storyAr: "كمال لسه عامل فولدر لمشروع Portfolio جديد على جهازه (my-portfolio) ولسه ما فيهوش Git خالص. عايز يبدأ يتتبع الملفات ويعمل أول حفظ.",
		repoState: {
			branch: "none",
			files: ["index.html", "style.css"],
			remote: "none"
		},
		visual: {
			scene: "init",
			label: "my-portfolio",
			target: ".git/"
		},
		lessonRef: {
			number: 3,
			slug: "creating-and-initializing-repositories",
			title: "Creating & Initializing Repositories"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: حوّل الفولدر الحالي لـ Git Repository.",
				acceptedAnswers: ["git init"],
				hintAr: "استخدم أمر التهيئة الأساسي git init.",
				explanationAr: "git init بينشئ فولدر .git المخفي ويبدأ مراقبة المشروع."
			},
			{
				instructionAr: "الخطوة 2: جهّز كل الملفات للـ Commit الأول.",
				acceptedAnswers: [
					"git add .",
					"git add -A",
					"git add --all"
				],
				hintAr: "استخدم git add .",
				explanationAr: "git add . بيحط كل الملفات في الـ Staging Area."
			},
			{
				instructionAr: "الخطوة 3: احفظ أول Commit برسالة \"Initial commit\".",
				acceptedAnswers: ["git commit -m \"Initial commit\""],
				hintAr: "git commit -m \"Initial commit\"",
				explanationAr: "أول نقطة حفظ في تاريخ مشروع كمال اتسجلت بنجاح!"
			}
		]
	},
	{
		id: "arena-02",
		code: "02",
		level: 1,
		title: "Mohamed's Anonymous Commits",
		storyAr: "محمد ثبت Git على لابتوب جديد وبدأ يعمل Commits، بس Git بيقوله إنه مش عارف اسمه ولا إيميله. ساعده يضبط هويته بشكل Global.",
		repoState: {
			branch: "main",
			files: ["config: unset"],
			remote: "none"
		},
		visual: {
			scene: "config",
			label: "user.name & email",
			target: "Global Config"
		},
		lessonRef: {
			number: 2,
			slug: "git-installation-and-setup",
			title: "Git Installation & Setup"
		},
		steps: [{
			instructionAr: "الخطوة 1: سجّل الاسم بشكل Global (مثلاً \"Mohamed\").",
			acceptedAnswers: ["git config --global user.name \"Mohamed\""],
			hintAr: "git config --global user.name \"Mohamed\"",
			explanationAr: "الاسم اتسجل على مستوى الجهاز كله."
		}, {
			instructionAr: "الخطوة 2: سجّل الإيميل بشكل Global (\"mohamed@dev.com\").",
			acceptedAnswers: ["git config --global user.email \"mohamed@dev.com\""],
			hintAr: "git config --global user.email \"mohamed@dev.com\"",
			explanationAr: "الإيميل اتسجل وهيربط كل Commits محمد بحساب GitHub."
		}]
	},
	{
		id: "arena-03",
		code: "03",
		level: 1,
		title: "Sara's Inspection Before Saving",
		storyAr: "سارة عدّلت ملف App.jsx في مشروع React وعايز تتأكد من حالة الملفات وتشوف السطور اللي اتعدلت قبل ما تعمل Commit.",
		repoState: {
			branch: "main",
			files: ["M src/App.jsx"],
			remote: "origin"
		},
		visual: {
			scene: "staging",
			label: "src/App.jsx",
			target: "Diff & Status"
		},
		lessonRef: {
			number: 4,
			slug: "basic-git-commands",
			title: "Basic Git Commands"
		},
		steps: [{
			instructionAr: "الخطوة 1: افحص حالة الملفات في المشروع.",
			acceptedAnswers: ["git status"],
			hintAr: "أشهر أمر لفحص الحالة: git status.",
			explanationAr: "git status وضحلسارة إن src/App.jsx متعدل ولسه ما اتضافش للـ Staging."
		}, {
			instructionAr: "الخطوة 2: اعرض السطور اللي اتغيرت في الملفات غير المتجهزة.",
			acceptedAnswers: ["git diff"],
			hintAr: "استخدم git diff.",
			explanationAr: "git diff بيوريك السطور الخضراء والحمراء قبل ما تجهز الملف."
		}]
	},
	{
		id: "arena-04",
		code: "04",
		level: 1,
		title: "Omar's Staged File Check",
		storyAr: "عمر عمل git add لملف Navbar.jsx، بس نسي هو عدّل إيه جواه بالظبط وعايز يراجع التعديلات اللي جوا الـ Staging Area قبل الـ Commit.",
		repoState: {
			branch: "main",
			files: ["A src/Navbar.jsx"],
			remote: "origin"
		},
		visual: {
			scene: "staging",
			label: "Staging Area",
			target: "Staged Diff"
		},
		lessonRef: {
			number: 4,
			slug: "basic-git-commands",
			title: "Basic Git Commands"
		},
		steps: [{
			instructionAr: "الخطوة 1: اعرض الفروقات الموجودة جوا الـ Staging Area.",
			acceptedAnswers: ["git diff --staged", "git diff --cached"],
			hintAr: "استخدم git diff --staged.",
			explanationAr: "git diff --staged بيعرض التعديلات الجاهزة للـ Commit."
		}, {
			instructionAr: "الخطوة 2: احفظ الـ Commit برسالة \"Update navbar\".",
			acceptedAnswers: ["git commit -m \"Update navbar\""],
			hintAr: "git commit -m \"Update navbar\"",
			explanationAr: "عمر راجع شغله وحفظه برسالة واضحة."
		}]
	},
	{
		id: "arena-05",
		code: "05",
		level: 1,
		title: "Nour's Accidental Staging",
		storyAr: "نور شغالة على موقع Astro وعملت git add . بالغلط فدخلت ملف notes.txt الشخصي في الـ Staging Area. عايزة تطلعه من غير ما تمسحه من جهازها.",
		repoState: {
			branch: "main",
			files: ["A notes.txt", "A index.astro"],
			remote: "origin"
		},
		visual: {
			scene: "undo",
			label: "notes.txt",
			target: "Unstaged ✓"
		},
		lessonRef: {
			number: 13,
			slug: "undoing-changes-and-fixing-mistakes",
			title: "Undoing Changes & Fixing Mistakes"
		},
		steps: [{
			instructionAr: "الخطوة 1: فك الـ Staging Area عن ملف notes.txt من غير ما تضيع محتواه.",
			acceptedAnswers: ["git restore --staged notes.txt", "git reset HEAD notes.txt"],
			pathKeywords: ["notes.txt"],
			hintAr: "استخدم git restore --staged notes.txt.",
			explanationAr: "notes.txt طلع من الـ Staging Area ولسه محفوظ على جهاز نور."
		}]
	},
	{
		id: "arena-06",
		code: "06",
		level: 1,
		title: "Mohamed's Secret .env Leak",
		storyAr: "محمد عمل Commit لملف .env اللي فيه الـ API Keys بالغلط قبل ما يضيفه في .gitignore! لحسن الحظ لسه ما عملش Push. أنقذه قبل ما المفاتيح تتفضح.",
		repoState: {
			branch: "main",
			files: ["tracked: .env", ".gitignore"],
			remote: "origin"
		},
		visual: {
			scene: "ignore",
			label: ".env Secret",
			target: "Protected ✓"
		},
		lessonRef: {
			number: 12,
			slug: "readme-and-gitignore",
			title: "README & .gitignore"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: وقف تتبع ملف .env في Git من غير ما يتمسح من جهاز محمد.",
				acceptedAnswers: ["git rm --cached .env"],
				pathKeywords: [".env"],
				hintAr: "استخدم git rm --cached .env.",
				explanationAr: "--cached بيشيل الملف من ذاكرة Git ويسيبه على الجهاز."
			},
			{
				instructionAr: "الخطوة 2: بعد ما ضاف .env في .gitignore، جهز .gitignore للـ Commit.",
				acceptedAnswers: ["git add .gitignore", "git add ."],
				pathKeywords: [".gitignore"],
				hintAr: "git add .gitignore",
				explanationAr: "جهزنا .gitignore عشان يحمي .env من أي تتبع مستقبلي."
			},
			{
				instructionAr: "الخطوة 3: احفظ Commit برسالة \"Ignore .env file\".",
				acceptedAnswers: ["git commit -m \"Ignore .env file\""],
				hintAr: "git commit -m \"Ignore .env file\"",
				explanationAr: "تم تأمين المفاتيح بنجاح!"
			}
		]
	},
	{
		id: "arena-07",
		code: "07",
		level: 1,
		title: "Kamal's Clean File Rename",
		storyAr: "كمال عايز يغير اسم ملف old-header.jsx لـ Header.jsx في مشروع React من غير ما Git يفتكره ملف جديد ويمسح تاريخه القديم.",
		repoState: {
			branch: "main",
			files: ["old-header.jsx"],
			remote: "origin"
		},
		visual: {
			scene: "staging",
			label: "old-header.jsx",
			target: "Header.jsx"
		},
		lessonRef: {
			number: 4,
			slug: "basic-git-commands",
			title: "Basic Git Commands"
		},
		steps: [{
			instructionAr: "الخطوة 1: أعد تسمية الملف بـ Git مع الحفاظ على تاريخه.",
			acceptedAnswers: ["git mv old-header.jsx Header.jsx"],
			pathKeywords: ["old-header.jsx", "Header.jsx"],
			hintAr: "استخدم git mv.",
			explanationAr: "git mv غير الاسم وجهزه في الـ Staging Area مع الحفاظ على الـ History."
		}, {
			instructionAr: "الخطوة 2: اعمل Commit للتغيير برسالة \"Rename header\".",
			acceptedAnswers: ["git commit -m \"Rename header\""],
			hintAr: "git commit -m \"Rename header\"",
			explanationAr: "اتسجل التغيير بنظافة في التاريخ."
		}]
	},
	{
		id: "arena-08",
		code: "08",
		level: 1,
		title: "Sara's Quick History Check",
		storyAr: "سارة عايزة تشوف آخر التعديلات اللي اتعملت في المشروع بشكل مختصر (سطر لكل Commit)، وبعدين تشوف تفاصيل آخر Commit بالكامل.",
		repoState: {
			branch: "main",
			files: ["clean"],
			remote: "origin"
		},
		visual: {
			scene: "history",
			label: "Commits Log",
			target: "Commit Details"
		},
		lessonRef: {
			number: 4,
			slug: "basic-git-commands",
			title: "Basic Git Commands"
		},
		steps: [{
			instructionAr: "الخطوة 1: اعرض تاريخ الـ Commits في سطور مختصرة.",
			acceptedAnswers: ["git log --oneline"],
			hintAr: "git log --oneline",
			explanationAr: "كل Commit ظهر في سطر واحد برقم الـ ID والرسالة."
		}, {
			instructionAr: "الخطوة 2: اعرض تفاصيل وتعديلات آخر Commit.",
			acceptedAnswers: ["git show"],
			hintAr: "استخدم git show.",
			explanationAr: "git show عرض كل السطور اللي اتغيرت في آخر Commit."
		}]
	},
	{
		id: "arena-09",
		code: "09",
		level: 2,
		title: "Kamal's Isolated Search Feature",
		storyAr: "كمال شغال على main وعايز يبني ميزة البحث في الموقع من غير ما يعطل زمايله. لازم يفتح برانش جديد اسمه feature/search ويتنقل ليه فوراً.",
		repoState: {
			branch: "main",
			files: ["clean"],
			remote: "origin"
		},
		visual: {
			scene: "branch",
			label: "main",
			target: "feature/search"
		},
		lessonRef: {
			number: 5,
			slug: "git-branches",
			title: "Git Branches"
		},
		steps: [{
			instructionAr: "الخطوة 1: أنشئ برانش feature/search واتنقل ليه في أمر واحد.",
			acceptedAnswers: ["git switch -c feature/search", "git checkout -b feature/search"],
			pathKeywords: ["feature/search"],
			hintAr: "git switch -c feature/search",
			explanationAr: "كمال بقى واقف على برانش feature/search ومعزول عن main."
		}, {
			instructionAr: "الخطوة 2: اتأكد من قائمة البرانشات والبرانش اللي واقف عليه.",
			acceptedAnswers: ["git branch"],
			hintAr: "اكتب git branch.",
			explanationAr: "النجمة (*) بتأكد إنك شغال على feature/search."
		}]
	},
	{
		id: "arena-10",
		code: "10",
		level: 2,
		title: "Omar's Branch Rename",
		storyAr: "عمر عمل برانش وسماه feat-typo بالغلط، وعايز يغير اسمه لـ feature/login قبل ما يرفعه لـ GitHub.",
		repoState: {
			branch: "feat-typo",
			files: ["clean"],
			remote: "origin"
		},
		visual: {
			scene: "branch",
			label: "feat-typo",
			target: "feature/login"
		},
		lessonRef: {
			number: 5,
			slug: "git-branches",
			title: "Git Branches"
		},
		steps: [{
			instructionAr: "الخطوة 1: غيّر اسم البرانش الحالي لـ feature/login.",
			acceptedAnswers: ["git branch -m feature/login"],
			pathKeywords: ["feature/login"],
			hintAr: "استخدم git branch -m.",
			explanationAr: "البرانش اتغير اسمه لـ feature/login من غير ما يضيع أي Commit جواه."
		}]
	}
];
// src/data/arena-part2.js
var ARENA_PART_2 = [
	{
		id: "arena-11",
		code: "11",
		level: 2,
		title: "Sara's Clean Fast-Forward Merge",
		storyAr: "سارة خلصت برانش feature/footer وعايزة ترجع لـ main، تدمج البرانش الجديد، وتمسح برانش الميزة عشان تنضف جهازها.",
		repoState: {
			branch: "feature/footer",
			files: ["clean"],
			remote: "origin"
		},
		visual: {
			scene: "merge",
			label: "feature/footer",
			target: "Merged -> main ✓"
		},
		lessonRef: {
			number: 6,
			slug: "git-merge-and-conflict-basics",
			title: "Git Merge & Conflict Basics"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: ارجع لبرانش main.",
				acceptedAnswers: ["git switch main", "git checkout main"],
				hintAr: "git switch main",
				explanationAr: "لازم تقف على البرانش المستهدف (main) قبل ما تدمج."
			},
			{
				instructionAr: "الخطوة 2: ادمج تعديلات feature/footer جوا main.",
				acceptedAnswers: ["git merge feature/footer"],
				pathKeywords: ["feature/footer"],
				hintAr: "git merge feature/footer",
				explanationAr: "تم الدمج بنجاح!"
			},
			{
				instructionAr: "الخطوة 3: امسح برانش feature/footer بأمان.",
				acceptedAnswers: ["git branch -d feature/footer"],
				pathKeywords: ["feature/footer"],
				hintAr: "git branch -d feature/footer",
				explanationAr: "تم تنظيف البرانش المدموج."
			}
		]
	},
	{
		id: "arena-12",
		code: "12",
		level: 2,
		title: "Sara & Omar's Merge Conflict",
		storyAr: "سارة وعمر عدلوا نفس السطر في ملف Header.jsx! سارة شغلت الدمج وظهر Conflict. فتحت الملف، اختارت الكود الصح، ومسحت علامات التعارض. فاضل تقفل الدمج.",
		repoState: {
			branch: "main (MERGING)",
			files: ["both modified: Header.jsx"],
			remote: "origin"
		},
		visual: {
			scene: "conflict",
			label: "Header.jsx (!)",
			target: "Resolved ✓"
		},
		lessonRef: {
			number: 6,
			slug: "git-merge-and-conflict-basics",
			title: "Git Merge & Conflict Basics"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: راجع حالة الملفات المتعارضة.",
				acceptedAnswers: ["git status"],
				hintAr: "git status",
				explanationAr: "تأكدنا إن Header.jsx هو الملف المتأثر."
			},
			{
				instructionAr: "الخطوة 2: جهّز الملفات المحلولة للـ Commit.",
				acceptedAnswers: ["git add .", "git add Header.jsx"],
				pathKeywords: ["Header.jsx"],
				hintAr: "git add .",
				explanationAr: "Git عرف إن التعارض اتحل."
			},
			{
				instructionAr: "الخطوة 3: اقفل الدمج بـ Commit برسالة \"Resolve conflict\".",
				acceptedAnswers: ["git commit -m \"Resolve conflict\""],
				hintAr: "git commit -m \"Resolve conflict\"",
				explanationAr: "عاش! الـ Merge Conflict اتحل واتقفل بنجاح."
			}
		]
	},
	{
		id: "arena-13",
		code: "13",
		level: 2,
		title: "Nour's Aborted Merge",
		storyAr: "نور دمجت برانش قديم بالغلط وظهرلها 12 Conflict مكلكعين! قررت تلغي الدمج ده دلوقتي وترجع زي ما كانت قبل ما تبدأ.",
		repoState: {
			branch: "main (MERGING)",
			files: ["12 conflicts"],
			remote: "origin"
		},
		visual: {
			scene: "undo",
			label: "MERGING (!)",
			target: "Aborted Cleanly"
		},
		lessonRef: {
			number: 6,
			slug: "git-merge-and-conflict-basics",
			title: "Git Merge & Conflict Basics"
		},
		steps: [{
			instructionAr: "الخطوة 1: الغي عملية الـ Merge الحالية تماماً.",
			acceptedAnswers: ["git merge --abort"],
			hintAr: "استخدم git merge --abort.",
			explanationAr: "رجعت نور لحالة ما قبل الدمج بأمان تام."
		}]
	},
	{
		id: "arena-14",
		code: "14",
		level: 2,
		title: "Kamal's Urgent Hotfix Cherry-Pick",
		storyAr: "محمد صلح Bug خطير في برانش feature/payments جوا Commit رقمه 9f3a1c2. كمال واقف على main وعايز ياخد الـ Commit ده بس من غير ما يدمج باقي البرانش.",
		repoState: {
			branch: "main",
			files: ["clean"],
			remote: "origin"
		},
		visual: {
			scene: "branch",
			label: "9f3a1c2",
			target: "Cherry-picked ✓"
		},
		lessonRef: {
			number: 5,
			slug: "git-branches",
			title: "Git Branches"
		},
		steps: [{
			instructionAr: "الخطوة 1: انقل الـ Commit رقم 9f3a1c2 لبرانش main.",
			acceptedAnswers: ["git cherry-pick 9f3a1c2"],
			hintAr: "استخدم git cherry-pick متبوعاً برقم الـ Commit.",
			explanationAr: "تم نقل تصليح الـ Bug لـ main فقط من غير سحب باقي الميزة."
		}]
	},
	{
		id: "arena-15",
		code: "15",
		level: 2,
		title: "Mohamed's Linear Rebase",
		storyAr: "محمد شغال على برانش شخصي feature/cards وعايز يرص الكوميتات بتاعته في خط مستقيم فوق آخر تحديثات main بدل ما يعمل Merge Commit.",
		repoState: {
			branch: "feature/cards",
			files: ["clean"],
			remote: "origin"
		},
		visual: {
			scene: "merge",
			label: "feature/cards",
			target: "Linear Rebase ✓"
		},
		lessonRef: {
			number: 6,
			slug: "git-merge-and-conflict-basics",
			title: "Git Merge & Conflict Basics"
		},
		steps: [{
			instructionAr: "الخطوة 1: اعمل Rebase للبرانش الحالي فوق main.",
			acceptedAnswers: ["git rebase main"],
			hintAr: "git rebase main",
			explanationAr: "تاريخ feature/cards بقى خط مستقيم نضيف فوق main."
		}]
	},
	{
		id: "arena-16",
		code: "16",
		level: 2,
		title: "Omar's First Push Upstream",
		storyAr: "عمر خلص برانش feature/hero وعايز يرفعه على origin لأول مرة ويربطه كـ upstream عشان يفتح منه Pull Request على GitHub.",
		repoState: {
			branch: "feature/hero",
			files: ["clean"],
			remote: "origin"
		},
		visual: {
			scene: "remote",
			label: "feature/hero",
			target: "origin/feature/hero"
		},
		lessonRef: {
			number: 10,
			slug: "github-pull-requests",
			title: "GitHub Pull Requests"
		},
		steps: [{
			instructionAr: "الخطوة 1: ارفع البرانش لأول مرة مع ربط الـ upstream (-u).",
			acceptedAnswers: ["git push -u origin feature/hero", "git push --set-upstream origin feature/hero"],
			pathKeywords: ["feature/hero"],
			hintAr: "git push -u origin feature/hero",
			explanationAr: "البرانش اترفع على GitHub وبقى جاهز لفتح Pull Request."
		}]
	},
	{
		id: "arena-17",
		code: "17",
		level: 3,
		title: "Kamal's First Existing Project Upload",
		storyAr: "كمال عنده مشروع محلي فيه Commits جاهزة على برانش main، وعمل ريبو فاضي على https://github.com/kamal/shop.git. ساعده يربطه ويرفعه.",
		repoState: {
			branch: "main",
			files: ["clean"],
			remote: "none"
		},
		visual: {
			scene: "remote",
			label: "Local main",
			target: "GitHub origin ✓"
		},
		lessonRef: {
			number: 7,
			slug: "working-with-remote-repositories",
			title: "Working with Remote Repositories"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: اربط الريبو المحلي بالرابط https://github.com/kamal/shop.git باسم origin.",
				acceptedAnswers: ["git remote add origin https://github.com/kamal/shop.git"],
				hintAr: "git remote add origin <url>",
				explanationAr: "تم ربط origin بالرابط المطلوب."
			},
			{
				instructionAr: "الخطوة 2: تأكد من روابط الـ Remote المتصلة.",
				acceptedAnswers: ["git remote -v"],
				hintAr: "git remote -v",
				explanationAr: "الرابط ظاهر للـ fetch والـ push."
			},
			{
				instructionAr: "الخطوة 3: ارفع main لأول مرة مع -u.",
				acceptedAnswers: ["git push -u origin main"],
				hintAr: "git push -u origin main",
				explanationAr: "المشروع اترفع بالكامل على GitHub!"
			}
		]
	},
	{
		id: "arena-18",
		code: "18",
		level: 3,
		title: "Sara Clones the Team Repo",
		storyAr: "سارة انضمت لفريق جديد وعايزة تنزل مشروعهم من https://github.com/team/web.git على جهازها وتفتح برانش الشغل بتاعها.",
		repoState: {
			branch: "none",
			files: [],
			remote: "GitHub"
		},
		visual: {
			scene: "remote",
			label: "GitHub Cloud",
			target: "Cloned Locally ✓"
		},
		lessonRef: {
			number: 8,
			slug: "working-with-github-repositories",
			title: "Working with GitHub Repositories"
		},
		steps: [{
			instructionAr: "الخطوة 1: اعمل Clone للريبو https://github.com/team/web.git.",
			acceptedAnswers: ["git clone https://github.com/team/web.git"],
			hintAr: "git clone <url>",
			explanationAr: "المشروع نزل على جهاز سارة في فولدر web."
		}]
	},
	{
		id: "arena-19",
		code: "19",
		level: 3,
		title: "Mohamed Checks Updates Safely",
		storyAr: "محمد عايز يشوف زمايله رفعوا إيه على GitHub الصبح من غير ما يدمج أي حاجة في ملفاته حالياً، وبعدين لما يتأكد يسحب ويدمج.",
		repoState: {
			branch: "main",
			files: ["clean"],
			remote: "origin (ahead)"
		},
		visual: {
			scene: "remote",
			label: "origin/main",
			target: "Fetched & Pulled ✓"
		},
		lessonRef: {
			number: 7,
			slug: "working-with-remote-repositories",
			title: "Working with Remote Repositories"
		},
		steps: [{
			instructionAr: "الخطوة 1: اسحب أخبار التحديثات من origin بدون دمج.",
			acceptedAnswers: ["git fetch origin", "git fetch"],
			hintAr: "استخدم git fetch origin.",
			explanationAr: "git fetch جابلك أخبار التحديثات بأمان."
		}, {
			instructionAr: "الخطوة 2: دلوقتي اسحب وادمج التحديثات في main.",
			acceptedAnswers: ["git pull origin main", "git pull"],
			hintAr: "git pull origin main",
			explanationAr: "جهاز محمد بقى متزامن مع آخر نسخة على GitHub."
		}]
	},
	{
		id: "arena-20",
		code: "20",
		level: 3,
		title: "Nour's Open Source Fork Sync",
		storyAr: "نور عملت Fork لمشروع Astro (https://github.com/withastro/astro.git) وعملتله Clone. دلوقتي عايزة تربط المشروع الأصلي كـ upstream وتسحب تحديثاته.",
		repoState: {
			branch: "main",
			files: ["clean"],
			remote: "origin (fork)"
		},
		visual: {
			scene: "fork",
			label: "upstream",
			target: "Fork Synced ✓"
		},
		lessonRef: {
			number: 9,
			slug: "github-collaboration-and-forking",
			title: "GitHub Collaboration & Forking"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: اربط المشروع الأصلي https://github.com/withastro/astro.git باسم upstream.",
				acceptedAnswers: ["git remote add upstream https://github.com/withastro/astro.git"],
				hintAr: "git remote add upstream <url>",
				explanationAr: "الـ upstream اتربط بالمشروع الأصلي."
			},
			{
				instructionAr: "الخطوة 2: اسحب التحديثات من upstream.",
				acceptedAnswers: ["git fetch upstream"],
				hintAr: "git fetch upstream",
				explanationAr: "جلبنا آخر Commits من المشروع الأصلي."
			},
			{
				instructionAr: "الخطوة 3: ادمج upstream/main في main عند نور.",
				acceptedAnswers: ["git merge upstream/main"],
				pathKeywords: ["upstream/main"],
				hintAr: "git merge upstream/main",
				explanationAr: "الـ Fork بقى متحدث بالكامل!"
			}
		]
	}
];
// src/data/arena-part3.js
var ARENA_PART_3 = [
	{
		id: "arena-21",
		code: "21",
		level: 3,
		title: "Kamal Switches Remote to SSH",
		storyAr: "كمال زهق من كتابة الـ Token مع HTTPS، وعمل SSH Key. عايز يحوّل رابط origin بتاع مشروعه إلى git@github.com:kamal/app.git.",
		repoState: {
			branch: "main",
			files: ["clean"],
			remote: "https://..."
		},
		visual: {
			scene: "ssh",
			label: "HTTPS -> SSH",
			target: "SSH Connected ✓"
		},
		lessonRef: {
			number: 16,
			slug: "github-authentication",
			title: "GitHub Authentication"
		},
		steps: [{
			instructionAr: "الخطوة 1: غيّر رابط origin إلى git@github.com:kamal/app.git.",
			acceptedAnswers: ["git remote set-url origin git@github.com:kamal/app.git"],
			hintAr: "استخدم git remote set-url origin <ssh-url>.",
			explanationAr: "تم تحويل المشروع لاستخدام SSH."
		}, {
			instructionAr: "الخطوة 2: اختبر اتصال الـ SSH مع GitHub.",
			acceptedAnswers: ["ssh -T git@github.com"],
			hintAr: "ssh -T git@github.com (حرف T كبير).",
			explanationAr: "GitHub أكد نجاح المصادقة بمفتاح الـ SSH!"
		}]
	},
	{
		id: "arena-22",
		code: "22",
		level: 3,
		title: "Sara's Clean PR Preparation",
		storyAr: "سارة خلصت تعديل صفحة About في برانش feature/about وعايزة تحفظ الكوميت وترفع البرانش عشان تفتح Pull Request يغلق Issue #12.",
		repoState: {
			branch: "feature/about",
			files: ["M src/pages/about.astro"],
			remote: "origin"
		},
		visual: {
			scene: "pr",
			label: "feature/about",
			target: "PR Ready ✓"
		},
		lessonRef: {
			number: 10,
			slug: "github-pull-requests",
			title: "GitHub Pull Requests"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: جهّز كل التعديلات للـ Commit.",
				acceptedAnswers: ["git add .", "git add src/pages/about.astro"],
				pathKeywords: ["src/pages/about.astro"],
				hintAr: "git add .",
				explanationAr: "الملف اتجهز في الـ Staging Area."
			},
			{
				instructionAr: "الخطوة 2: اعمل Commit برسالة \"Update about page (Closes #12)\".",
				acceptedAnswers: ["git commit -m \"Update about page (Closes #12)\""],
				hintAr: "git commit -m \"Update about page (Closes #12)\"",
				explanationAr: "ربطنا الكوميت بـ Issue #12."
			},
			{
				instructionAr: "الخطوة 3: ارفع البرانش لـ origin مع -u.",
				acceptedAnswers: ["git push -u origin feature/about"],
				pathKeywords: ["feature/about"],
				hintAr: "git push -u origin feature/about",
				explanationAr: "تقدر تفتح الـ PR دلوقتي وأول ما يتدمج هيقفل Issue #12 أوتوماتيك!"
			}
		]
	},
	{
		id: "arena-23",
		code: "23",
		level: 3,
		title: "Omar's GitHub Pages Deploy",
		storyAr: "عمر بنى موقع Portfolio بسيط بملف index.html وعايز يحفظ تعديله الأخير ويرفعه على main عشان يتنشر أوتوماتيك على GitHub Pages.",
		repoState: {
			branch: "main",
			files: ["M index.html"],
			remote: "origin"
		},
		visual: {
			scene: "remote",
			label: "index.html",
			target: "github.io Live ✓"
		},
		lessonRef: {
			number: 8,
			slug: "working-with-github-repositories",
			title: "Working with GitHub Repositories"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: جهز ملف index.html.",
				acceptedAnswers: ["git add index.html", "git add ."],
				pathKeywords: ["index.html"],
				hintAr: "git add index.html",
				explanationAr: "تم تجهيز الملف."
			},
			{
				instructionAr: "الخطوة 2: اعمل Commit برسالة \"Deploy portfolio\".",
				acceptedAnswers: ["git commit -m \"Deploy portfolio\""],
				hintAr: "git commit -m \"Deploy portfolio\"",
				explanationAr: "تم حفظ النسخة."
			},
			{
				instructionAr: "الخطوة 3: ارفع على origin main.",
				acceptedAnswers: ["git push origin main", "git push"],
				hintAr: "git push origin main",
				explanationAr: "موقع عمر هيتحدث على GitHub Pages خلال ثواني!"
			}
		]
	},
	{
		id: "arena-24",
		code: "24",
		level: 4,
		title: "Mohamed's Urgent Stash Rescue",
		storyAr: "محمد نص شغله في برانش feature/cart لسه بايظ ومش جاهز للـ Commit، وجاله اتصال إن فيه غلطة على main لازم تتصلح فوراً! ساعده يخبي شغله ويرجعله بعدين.",
		repoState: {
			branch: "feature/cart",
			files: ["M Cart.jsx (WIP)"],
			remote: "origin"
		},
		visual: {
			scene: "stash",
			label: "WIP Cart.jsx",
			target: "Stashed & Popped ✓"
		},
		lessonRef: {
			number: 14,
			slug: "git-stash",
			title: "Git Stash"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: خبي التعديلات المؤقتة باسم \"WIP cart\".",
				acceptedAnswers: ["git stash push -m \"WIP cart\"", "git stash"],
				hintAr: "git stash push -m \"WIP cart\"",
				explanationAr: "الشغل اتشال في الدرج بأمان."
			},
			{
				instructionAr: "الخطوة 2: اتنقل لبرانش main عشان تصلح المشكلة.",
				acceptedAnswers: ["git switch main", "git checkout main"],
				hintAr: "git switch main",
				explanationAr: "اتنقلنا لـ main بنظافة."
			},
			{
				instructionAr: "الخطوة 3: بعد ما خلصت ورجعت feature/cart، استرجع شغلك وامسحه من الـ Stash.",
				acceptedAnswers: ["git stash pop"],
				hintAr: "استخدم git stash pop.",
				explanationAr: "شغل محمد رجع زي ما كان بالظبط!"
			}
		]
	},
	{
		id: "arena-25",
		code: "25",
		level: 4,
		title: "Kamal's Typo in Last Commit",
		storyAr: "كمال لسه عامل Commit محلي (ولسه ما عملش Push) بس كتب الرسالة غلط \"Ad header\". عايز يعدل رسالة آخر Commit من غير ما يعمل Commit جديد.",
		repoState: {
			branch: "main",
			files: ["clean (local commit)"],
			remote: "origin"
		},
		visual: {
			scene: "undo",
			label: "\"Ad header\"",
			target: "\"Add header\" ✓"
		},
		lessonRef: {
			number: 13,
			slug: "undoing-changes-and-fixing-mistakes",
			title: "Undoing Changes & Fixing Mistakes"
		},
		steps: [{
			instructionAr: "الخطوة 1: عدّل رسالة آخر Commit لـ \"Add header\".",
			acceptedAnswers: ["git commit --amend -m \"Add header\""],
			hintAr: "استخدم git commit --amend -m \"Add header\".",
			explanationAr: "اتصلحت رسالة الكوميت الأخير في مكانه!"
		}]
	},
	{
		id: "arena-26",
		code: "26",
		level: 4,
		title: "The Midnight Production Revert",
		storyAr: "الساعة 12 بالليل، Commit برقم e4f8a10 اترفع على main بالفعل وبوظ صفحة الدفع! ممنوع نعيد كتابة التاريخ لأن الفريق كله سحب الكود. اعكس تأثير الكوميت بأمان.",
		repoState: {
			branch: "main",
			files: ["pushed: e4f8a10"],
			remote: "origin"
		},
		visual: {
			scene: "undo",
			label: "Bug e4f8a10",
			target: "Safe Revert ✓"
		},
		lessonRef: {
			number: 13,
			slug: "undoing-changes-and-fixing-mistakes",
			title: "Undoing Changes & Fixing Mistakes"
		},
		steps: [{
			instructionAr: "الخطوة 1: اعمل Commit عكسي آمن يلغي تأثير e4f8a10.",
			acceptedAnswers: ["git revert e4f8a10"],
			hintAr: "استخدم git revert e4f8a10.",
			explanationAr: "git revert أنشأ Commit جديد يعكس الغلطة من غير ما يكسر تاريخ الفريق."
		}, {
			instructionAr: "الخطوة 2: ارفع التعديل لـ origin main.",
			acceptedAnswers: ["git push origin main", "git push"],
			hintAr: "git push origin main",
			explanationAr: "الإنتاج رجع يشتغل تاني بأمان!"
		}]
	},
	{
		id: "arena-27",
		code: "27",
		level: 4,
		title: "Nour's Detached HEAD Rescue",
		storyAr: "نور عملت checkout على رقم Commit قديم عشان تتفرج عليه، فGit قالها إنها في حالة \"Detached HEAD\"! ساعدها ترجع لبرانش main بأمان.",
		repoState: {
			branch: "HEAD detached at 7c12a01",
			files: ["clean"],
			remote: "origin"
		},
		visual: {
			scene: "error",
			label: "Detached HEAD (!)",
			target: "Back on main ✓"
		},
		lessonRef: {
			number: 17,
			slug: "common-git-errors-and-solutions",
			title: "Common Git Errors & Solutions"
		},
		steps: [{
			instructionAr: "الخطوة 1: ارجع لبرانش main.",
			acceptedAnswers: ["git switch main", "git checkout main"],
			hintAr: "git switch main",
			explanationAr: "نور خرجت من Detached HEAD ورجعت بأمان لـ main."
		}]
	},
	{
		id: "arena-28",
		code: "28",
		level: 4,
		title: "Sara's Rejected Non-Fast-Forward Push",
		storyAr: "سارة عملت git push origin main فاترُفض برسالة \"failed to push some refs (non-fast-forward)\" لأن كمال رفع قبلها بدقيقتين. حل المشكلة بأمان.",
		repoState: {
			branch: "main",
			files: ["local ahead + remote ahead"],
			remote: "origin"
		},
		visual: {
			scene: "error",
			label: "Push Rejected (!)",
			target: "Pulled & Pushed ✓"
		},
		lessonRef: {
			number: 17,
			slug: "common-git-errors-and-solutions",
			title: "Common Git Errors & Solutions"
		},
		steps: [{
			instructionAr: "الخطوة 1: اسحب تحديثات كمال من origin main الأول.",
			acceptedAnswers: ["git pull origin main", "git pull"],
			hintAr: "git pull origin main",
			explanationAr: "تم دمج تحديثات كمال مع شغل سارة."
		}, {
			instructionAr: "الخطوة 2: دلوقتي ارفع شغلك لـ origin main.",
			acceptedAnswers: ["git push origin main", "git push"],
			hintAr: "git push origin main",
			explanationAr: "الـ Push نجح من غير استخدام --force الخطير!"
		}]
	},
	{
		id: "arena-29",
		code: "29",
		level: 4,
		title: "Kamal's v1.0.0 Production Release",
		storyAr: "الفريق خلص أول نسخة مستقرة من GitCamp! كمال عايز يعمل Annotated Tag باسم v1.0.0 برسالة \"First stable release\" ويرفعه لـ GitHub.",
		repoState: {
			branch: "main",
			files: ["release ready"],
			remote: "origin"
		},
		visual: {
			scene: "tag",
			label: "v1.0.0",
			target: "Tag Pushed ✓"
		},
		lessonRef: {
			number: 15,
			slug: "git-tags-and-releases",
			title: "Git Tags & Releases"
		},
		steps: [{
			instructionAr: "الخطوة 1: أنشئ Annotated Tag باسم v1.0.0 برسالة \"First stable release\".",
			acceptedAnswers: ["git tag -a v1.0.0 -m \"First stable release\""],
			hintAr: "git tag -a v1.0.0 -m \"First stable release\"",
			explanationAr: "تم إنشاء التاج بالتاريخ والرسالة."
		}, {
			instructionAr: "الخطوة 2: ارفع التاج v1.0.0 لـ origin.",
			acceptedAnswers: ["git push origin v1.0.0", "git push origin --tags"],
			hintAr: "git push origin v1.0.0",
			explanationAr: "التاج وصل GitHub وجاهز تنشر منه Release!"
		}]
	},
	{
		id: "arena-30",
		code: "30",
		level: 4,
		title: "The Complete Team Boss Challenge",
		storyAr: "التحدي الأخير! شغال مع الفريق على main: اسحب آخر تحديثات، افتح برانش feature/arena، احفظ تعديلاتك، وارفعه لفتح Pull Request!",
		repoState: {
			branch: "main",
			files: ["ready for final boss"],
			remote: "origin"
		},
		visual: {
			scene: "workflow",
			label: "pull -> branch -> PR",
			target: "Git Master ✓"
		},
		lessonRef: {
			number: 18,
			slug: "common-git-workflows",
			title: "Common Git Workflows"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: اسحب أحدث تعديلات main.",
				acceptedAnswers: ["git pull origin main", "git pull"],
				hintAr: "git pull origin main",
				explanationAr: "بدأنا من أحدث نسخة."
			},
			{
				instructionAr: "الخطوة 2: أنشئ برانش feature/arena واتنقل ليه.",
				acceptedAnswers: ["git switch -c feature/arena", "git checkout -b feature/arena"],
				pathKeywords: ["feature/arena"],
				hintAr: "git switch -c feature/arena",
				explanationAr: "فتحنا مسار الميزة الجديد."
			},
			{
				instructionAr: "الخطوة 3: جهّز كل الملفات للـ Commit.",
				acceptedAnswers: ["git add .", "git add -A"],
				hintAr: "git add .",
				explanationAr: "كل التعديلات جاهزة."
			},
			{
				instructionAr: "الخطوة 4: احفظ Commit برسالة \"Add GitArena\" وارفع البرانش (اكتب أمر الـ Commit الأول).",
				acceptedAnswers: ["git commit -m \"Add GitArena\""],
				hintAr: "git commit -m \"Add GitArena\"",
				explanationAr: "تم حفظ الكوميت!"
			},
			{
				instructionAr: "الخطوة 5: ارفع feature/arena لـ origin مع -u.",
				acceptedAnswers: ["git push -u origin feature/arena"],
				pathKeywords: ["feature/arena"],
				hintAr: "git push -u origin feature/arena",
				explanationAr: "مبروك يا بطل! خلصت تحدي الفريق."
			}
		]
	},
	{
		id: "arena-31",
		code: "31",
		level: 1,
		title: "Nour's Soft Reset Redo",
		storyAr: "نور عملت Commit محلي برسالة مش واضحة وعايزة تفك آخر Commit وترجع الملفات للـ Staging Area عشان تعيد صياغته من غير ما تمسح شغلها.",
		repoState: {
			branch: "main",
			files: ["local commit"],
			remote: "origin"
		},
		visual: {
			scene: "undo",
			label: "HEAD~1",
			target: "Staged Again ✓"
		},
		lessonRef: {
			number: 13,
			slug: "undoing-changes-and-fixing-mistakes",
			title: "Undoing Changes & Fixing Mistakes"
		},
		steps: [{
			instructionAr: "الخطوة 1: فك آخر Commit مع إبقاء التعديلات في الـ Staging Area (--soft).",
			acceptedAnswers: ["git reset --soft HEAD~1"],
			hintAr: "git reset --soft HEAD~1",
			explanationAr: "الـ Commit اتفك والملفات فضلت جاهزة في الـ Staging Area."
		}, {
			instructionAr: "الخطوة 2: اعمل Commit جديد برسالة \"Improve hero spacing\".",
			acceptedAnswers: ["git commit -m \"Improve hero spacing\""],
			hintAr: "git commit -m \"Improve hero spacing\"",
			explanationAr: "الكوميت اتسجل برسالة واضحة!"
		}]
	},
	{
		id: "arena-32",
		code: "32",
		level: 2,
		title: "Mohamed Discards Broken CSS",
		storyAr: "محمد جرب تعديل عشوائي في ملف styles.css وبوظ التصميم خالص (ولسه ما عملش git add). عايز يرجع الملف لآخر حالة نظيفة.",
		repoState: {
			branch: "feature/ui",
			files: ["M styles.css"],
			remote: "origin"
		},
		visual: {
			scene: "undo",
			label: "Dirty styles.css",
			target: "Restored ✓"
		},
		lessonRef: {
			number: 13,
			slug: "undoing-changes-and-fixing-mistakes",
			title: "Undoing Changes & Fixing Mistakes"
		},
		steps: [{
			instructionAr: "الخطوة 1: الغي التعديلات غير المتجهزة في styles.css.",
			acceptedAnswers: ["git restore styles.css", "git checkout -- styles.css"],
			pathKeywords: ["styles.css"],
			hintAr: "git restore styles.css",
			explanationAr: "الملف رجع لآخر Commit نظيف فوراً!"
		}]
	},
	{
		id: "arena-33",
		code: "33",
		level: 3,
		title: "Kamal's Unrelated Histories Fix",
		storyAr: "كمال ربط مشروع محلي بريبو GitHub كان فيه README من الأول، فلما عمل pull رفض الدمج برسالة \"refusing to merge unrelated histories\". حلها.",
		repoState: {
			branch: "main",
			files: ["unrelated histories"],
			remote: "origin"
		},
		visual: {
			scene: "error",
			label: "Unrelated (!)",
			target: "Merged ✓"
		},
		lessonRef: {
			number: 17,
			slug: "common-git-errors-and-solutions",
			title: "Common Git Errors & Solutions"
		},
		steps: [{
			instructionAr: "الخطوة 1: اسحب من origin main مع السماح بدمج التاريخين.",
			acceptedAnswers: ["git pull origin main --allow-unrelated-histories"],
			hintAr: "ضيف --allow-unrelated-histories لأمر git pull origin main.",
			explanationAr: "تم دمج التاريخين بنجاح!"
		}]
	},
	{
		id: "arena-34",
		code: "34",
		level: 3,
		title: "Sara's Stash List & Cleanup",
		storyAr: "سارة خزنت 3 Stashes قديمة ومش فاكرة جواهم إيه، وعايزة تعرض القائمة وبعدين تمسح آخر Stash مش محتاجاه.",
		repoState: {
			branch: "main",
			files: ["3 stashes saved"],
			remote: "origin"
		},
		visual: {
			scene: "stash",
			label: "stash@{0..2}",
			target: "Cleaned ✓"
		},
		lessonRef: {
			number: 14,
			slug: "git-stash",
			title: "Git Stash"
		},
		steps: [{
			instructionAr: "الخطوة 1: اعرض قائمة كل الـ Stashes المحفوظة.",
			acceptedAnswers: ["git stash list"],
			hintAr: "git stash list",
			explanationAr: "ظهرت قائمة الـ Stashes."
		}, {
			instructionAr: "الخطوة 2: امسح آخر Stash من القائمة من غير ما تطبقه.",
			acceptedAnswers: ["git stash drop"],
			hintAr: "git stash drop",
			explanationAr: "اتمسح العنصر بنجاح."
		}]
	},
	{
		id: "arena-35",
		code: "35",
		level: 4,
		title: "Omar's Minor v1.1.0 Update",
		storyAr: "عمر ضاف ميزة جديدة متوافقة مع الإصدار القديم. عايز يعمل Lightweight Tag باسم v1.1.0 ويرفع كل الـ Tags لـ origin.",
		repoState: {
			branch: "main",
			files: ["new feature ready"],
			remote: "origin"
		},
		visual: {
			scene: "tag",
			label: "v1.1.0",
			target: "All Tags Pushed ✓"
		},
		lessonRef: {
			number: 15,
			slug: "git-tags-and-releases",
			title: "Git Tags & Releases"
		},
		steps: [{
			instructionAr: "الخطوة 1: أنشئ Lightweight Tag باسم v1.1.0.",
			acceptedAnswers: ["git tag v1.1.0"],
			hintAr: "git tag v1.1.0",
			explanationAr: "تم إنشاء التاج محلياً."
		}, {
			instructionAr: "الخطوة 2: ارفع كل الـ Tags لـ origin مرة واحدة.",
			acceptedAnswers: ["git push origin --tags", "git push --tags"],
			hintAr: "git push origin --tags",
			explanationAr: "كل الـ Tags اترفعت لـ GitHub!"
		}]
	},
	{
		id: "arena-36",
		code: "36",
		level: 4,
		title: "Kamal's Interactive Squash Prep",
		storyAr: "كمال عمل 3 Commits صغيرة (\"wip 1\", \"wip 2\", \"fix\") على برانشه المحلي وعايز يفتح Interactive Rebase على آخر 3 Commits عشان يرتبهم.",
		repoState: {
			branch: "feature/clean",
			files: ["3 local commits"],
			remote: "origin"
		},
		visual: {
			scene: "workflow",
			label: "rebase -i HEAD~3",
			target: "Clean History ✓"
		},
		lessonRef: {
			number: 6,
			slug: "git-merge-and-conflict-basics",
			title: "Git Merge & Conflict Basics"
		},
		steps: [{
			instructionAr: "الخطوة 1: افتح Interactive Rebase لآخر 3 Commits محلية.",
			acceptedAnswers: ["git rebase -i HEAD~3"],
			hintAr: "git rebase -i HEAD~3",
			explanationAr: "الـ Interactive Rebase بيخليك تدمج وتنظم الكوميتات قبل الرفع!"
		}]
	}
];
// src/data/arena-part4.js
var ARENA_PART_4 = [
	{
		id: "arena-37",
		code: "37",
		level: 1,
		title: "Sara's Quick Status Check",
		storyAr: "سارة فتحت مشروع جديد بعد إجازة الويك إند ونسيت هي عدلت في أنهي ملفات بالضبط. عايزة تشوف حالة المشروع بسرعة وبشكل مختصر، وبعدين تراجع التعديلات اللي لسه ماتعملهاش Stage.",
		repoState: {
			branch: "main",
			files: ["M src/app.js", "?? notes.txt"],
			remote: "origin/main"
		},
		visual: {
			scene: "staging",
			label: "Working Tree",
			target: "Short Status"
		},
		lessonRef: {
			number: 4,
			slug: "basic-git-commands",
			title: "Basic Git Commands"
		},
		steps: [{
			instructionAr: "الخطوة 1: اعرض حالة الملفات بشكل مختصر (Short format).",
			acceptedAnswers: [
				"git status -s",
				"git status --short",
				"git status"
			],
			hintAr: "استخدم git status -s أو git status.",
			explanationAr: "git status -s بيعرضلك كل ملف بحرف مختصر (M للتعديل و ?? للملف الجديد) في سطر واحد."
		}, {
			instructionAr: "الخطوة 2: شوف السطور اللي اتغيرت جوا الملفات قبل ما تعمل add.",
			acceptedAnswers: ["git diff"],
			hintAr: "استخدم أمر git diff.",
			explanationAr: "git diff بيقارن الـ Working Directory بالـ Staging Area عشان تتأكد من شغلك قبل الحفظ."
		}]
	},
	{
		id: "arena-38",
		code: "38",
		level: 1,
		title: "Omar's Secret .env Rescue",
		storyAr: "عمر كان هيرفع ملف .env فيه باسورد الداتابيز بالصدفة! لحق نفسه قبل ما يعمل commit، وعايز يمنع Git إنه يشوف .env خالص ويجهز بس ملف الكود src/config.js.",
		repoState: {
			branch: "main",
			files: [
				".env",
				"src/config.js",
				".gitignore"
			],
			remote: "origin/main"
		},
		visual: {
			scene: "gitignore",
			label: ".env",
			target: "Ignored Safely"
		},
		lessonRef: {
			number: 12,
			slug: "readme-and-gitignore",
			title: "README & .gitignore"
		},
		steps: [{
			instructionAr: "الخطوة 1: ضيف ملف src/config.js بس للـ Staging Area (ماتعملش add .).",
			acceptedAnswers: ["git add src/config.js"],
			hintAr: "استخدم git add src/config.js.",
			explanationAr: "إضافة ملف محدد بتمنع رفع ملفات حساسة زي .env عن طريق الغلط."
		}, {
			instructionAr: "الخطوة 2: احفظ التعديل برسالة \"add config without secrets\".",
			acceptedAnswers: ["git commit -m \"add config without secrets\""],
			hintAr: "git commit -m \"add config without secrets\"",
			explanationAr: "كده عمر حفظ الكود بأمان من غير ما يسرب أي مفاتيح سرية في الـ History."
		}]
	},
	{
		id: "arena-39",
		code: "39",
		level: 1,
		title: "Youssef's Compact History",
		storyAr: "يوسف بيدور وسط 50 commit عشان يعرف مين غير ملف الدفع إمبارح، بس git log العادي طويل جداً. عايز يشوف آخر 5 commits كل واحد في سطر واحد، وبعدين يشوف تفاصيل آخر commit.",
		repoState: {
			branch: "main",
			files: ["payment.js"],
			remote: "origin/main"
		},
		visual: {
			scene: "undo",
			label: "Commit Log",
			target: "1-Line History"
		},
		lessonRef: {
			number: 4,
			slug: "basic-git-commands",
			title: "Basic Git Commands"
		},
		steps: [{
			instructionAr: "الخطوة 1: اعرض آخر 5 commits في سطر واحد لكل commit.",
			acceptedAnswers: [
				"git log --oneline -n 5",
				"git log --oneline -5",
				"git log --oneline"
			],
			hintAr: "استخدم git log --oneline -n 5.",
			explanationAr: "--oneline بيختصر الـ Hash والرسالة في سطر واحد مريح للعين."
		}, {
			instructionAr: "الخطوة 2: اعرض تفاصيل وتغييرات آخر commit اتعمل.",
			acceptedAnswers: ["git show", "git show HEAD"],
			hintAr: "استخدم git show.",
			explanationAr: "git show بيعرضلك رسالة الـ commit والـ diff الكامل بتاع التغييرات اللي حصلت فيه."
		}]
	},
	{
		id: "arena-40",
		code: "40",
		level: 1,
		title: "Mariam's Typo in Commit Message",
		storyAr: "مريم عملت commit على جهازها بس كتبت الرسالة غلط (\"fixx logn\") ولسه ما عملتش push. بدل ما تعمل commit جديد يبوظ الشكل، عايز تعدل رسالة آخر commit بس.",
		repoState: {
			branch: "feat/login",
			files: ["login.tsx"],
			remote: "local only"
		},
		visual: {
			scene: "config",
			label: "\"fixx logn\"",
			target: "\"fix login\""
		},
		lessonRef: {
			number: 13,
			slug: "undoing-changes-and-fixing-mistakes",
			title: "Undoing Changes & Fixing Mistakes"
		},
		steps: [{
			instructionAr: "عدّل رسالة آخر commit لتصبح \"fix login\" باستخدام --amend.",
			acceptedAnswers: ["git commit --amend -m \"fix login\""],
			hintAr: "استخدم git commit --amend -m \"fix login\".",
			explanationAr: "--amend بيستبدل آخر commit محلي برسالة أو ملفات جديدة من غير ما يزود commit إضافي."
		}]
	},
	{
		id: "arena-41",
		code: "41",
		level: 1,
		title: "Karim's Accidental File Edit",
		storyAr: "كريم كان بيجرب حاجة في ملف styles.css وبوظ التصميم خالص، وعايز يرجع الملف زي ما كان في آخر commit ومحتار يمسحه إزاي من غير ما يضيع باقي الملفات.",
		repoState: {
			branch: "main",
			files: ["M styles.css", "M index.html"],
			remote: "origin/main"
		},
		visual: {
			scene: "undo",
			label: "styles.css",
			target: "Restored"
		},
		lessonRef: {
			number: 13,
			slug: "undoing-changes-and-fixing-mistakes",
			title: "Undoing Changes & Fixing Mistakes"
		},
		steps: [{
			instructionAr: "رجّع ملف styles.css لحالته في آخر commit باستخدام git restore.",
			acceptedAnswers: ["git restore styles.css", "git checkout -- styles.css"],
			hintAr: "استخدم git restore styles.css.",
			explanationAr: "git restore بيلغي التعديلات غير المحفوظة في ملف معين وبيرجعه لآخر نسخة في HEAD."
		}]
	},
	{
		id: "arena-42",
		code: "42",
		level: 1,
		title: "Nour's Default Branch Name",
		storyAr: "نور سطبت Git على جهاز ويندوز جديد ولقيته بيعمل الـ branch الأساسي باسم master، والتيم كله في الشركة شغال بـ main. عايزة تغير الـ branch الحالي لـ main وتضبطه كـ default لكل المشاريع الجاية.",
		repoState: {
			branch: "master",
			files: ["README.md"],
			remote: "none"
		},
		visual: {
			scene: "rename-branch",
			label: "master",
			target: "main"
		},
		lessonRef: {
			number: 2,
			slug: "git-installation-and-setup",
			title: "Git Installation & Setup"
		},
		steps: [{
			instructionAr: "الخطوة 1: غيّر اسم الـ branch الحالي من master إلى main.",
			acceptedAnswers: ["git branch -M main", "git branch -m main"],
			hintAr: "استخدم git branch -M main.",
			explanationAr: "git branch -M بيغير اسم الـ branch الحالي فوراً."
		}, {
			instructionAr: "الخطوة 2: اضبط init.defaultBranch على main بشكل Global.",
			acceptedAnswers: ["git config --global init.defaultBranch main"],
			hintAr: "git config --global init.defaultBranch main",
			explanationAr: "أي repo جديد تنشئه بعد كده هيتعمل أوتوماتيك بـ branch اسمه main."
		}]
	},
	{
		id: "arena-43",
		code: "43",
		level: 1,
		title: "Huda's Unstage Before Commit",
		storyAr: "هدى عملت git add . بسرعة، وبعدها اكتشفت إن ملف debug.log اتضاف للـ Staging Area بالغلط. عايزة تشيله من الـ Staging Area من غير ما تمسح التغييرات اللي فيه.",
		repoState: {
			branch: "main",
			files: ["A app.js", "A debug.log"],
			remote: "origin/main"
		},
		visual: {
			scene: "staging",
			label: "debug.log",
			target: "Unstaged"
		},
		lessonRef: {
			number: 4,
			slug: "basic-git-commands",
			title: "Basic Git Commands"
		},
		steps: [{
			instructionAr: "شيل ملف debug.log من الـ Staging Area بس من غير ما تلغي الملف.",
			acceptedAnswers: [
				"git restore --staged debug.log",
				"git reset HEAD debug.log",
				"git reset debug.log"
			],
			hintAr: "استخدم git restore --staged debug.log.",
			explanationAr: "git restore --staged بيرجع الملف من Staging للـ Working Directory بأمان تام."
		}]
	},
	{
		id: "arena-44",
		code: "44",
		level: 2,
		title: "Salma's Clean Branch Rename",
		storyAr: "سلمى فتحت branch جديد للـ Navbar وسمته بالغلط navbr-fix. قبل ما ترفع الـ Pull Request قدام التيم، عايزة تصلح اسم الـ branch وتخليه fix/navbar.",
		repoState: {
			branch: "navbr-fix",
			files: ["Navbar.jsx"],
			remote: "local only"
		},
		visual: {
			scene: "rename-branch",
			label: "navbr-fix",
			target: "fix/navbar"
		},
		lessonRef: {
			number: 5,
			slug: "git-branches",
			title: "Git Branches"
		},
		steps: [{
			instructionAr: "غيّر اسم الـ branch الحالي إلى fix/navbar.",
			acceptedAnswers: ["git branch -m fix/navbar", "git branch -M fix/navbar"],
			hintAr: "استخدم git branch -m fix/navbar.",
			explanationAr: "تسمية الـ branches بشكل واضح زي fix/navbar بتسهل على التيم مراجعة الكود."
		}]
	},
	{
		id: "arena-45",
		code: "45",
		level: 2,
		title: "Tariq's Merge Conflict Bailout",
		storyAr: "طارق حاول يدمج branch قديم جوا main فظهرله 18 ملف فيهم Conflict وهو مستعجل ولسه مش فاضي يحلهم دلوقتي. عايز يلغي عملية الـ merge ويرجع main نضيف زي ما كان.",
		repoState: {
			branch: "main|MERGING",
			files: ["18 conflicts"],
			remote: "origin/main"
		},
		visual: {
			scene: "merge-abort",
			label: "CONFLICT",
			target: "main (Clean)"
		},
		lessonRef: {
			number: 6,
			slug: "git-merge-and-conflict-basics",
			title: "Git Merge & Conflict Basics"
		},
		steps: [{
			instructionAr: "ألغِ عملية الـ Merge الحالية ورجّع المشروع لحالته قبل الدمج.",
			acceptedAnswers: ["git merge --abort"],
			hintAr: "استخدم git merge --abort.",
			explanationAr: "git merge --abort بينهي حالة الـ MERGING ويرجع كل الملفات زي ما كانت قبل ما تبدأ."
		}]
	},
	{
		id: "arena-46",
		code: "46",
		level: 2,
		title: "Ziad's Untracked Stash Trap",
		storyAr: "زياد شغال على feature جديدة وعمل ملف جديد لسه ماتعملوش track اسمه helper.js. جاله مكالمة طوارئ لازم يبدل لـ main فوراً! لو عمل git stash عادي، الملف الجديد هيفضل بره.",
		repoState: {
			branch: "feat/search",
			files: ["M search.js", "?? helper.js"],
			remote: "origin/main"
		},
		visual: {
			scene: "stash-branch",
			label: "Stash + Untracked",
			target: "Clean Tree"
		},
		lessonRef: {
			number: 14,
			slug: "git-stash",
			title: "Git Stash"
		},
		steps: [{
			instructionAr: "الخطوة 1: احفظ كل التعديلات بما فيها الملفات الجديدة (Untracked) في الـ Stash.",
			acceptedAnswers: [
				"git stash -u",
				"git stash --include-untracked",
				"git stash push -u"
			],
			hintAr: "استخدم git stash -u.",
			explanationAr: "الـ flag -u بيخلي Git Stash ياخد معاه الملفات الجديدة اللي لسه ماتعملهاش git add."
		}, {
			instructionAr: "الخطوة 2: بدّل لـ branch الـ main عشان تشتغل على الطوارئ.",
			acceptedAnswers: ["git switch main", "git checkout main"],
			hintAr: "استخدم git switch main.",
			explanationAr: "كده الـ Working Directory نضفت وتقدر تتنقل بحرية."
		}]
	},
	{
		id: "arena-47",
		code: "47",
		level: 2,
		title: "Laila's Feature Branch Sync",
		storyAr: "ليلى شغالة على branch اسمه feat/profile وزميلها كمال لسه رافع تعديلات مهمة على main. عايزة تبدل لـ main تسحب الجديد، وبعدين ترجع لفرعها وتدمج فيه main.",
		repoState: {
			branch: "feat/profile",
			files: ["Profile.jsx"],
			remote: "origin/main"
		},
		visual: {
			scene: "rebase-clean",
			label: "main",
			target: "feat/profile"
		},
		lessonRef: {
			number: 18,
			slug: "common-git-workflows",
			title: "Common Git Workflows"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: بدّل إلى main.",
				acceptedAnswers: ["git switch main", "git checkout main"],
				hintAr: "git switch main",
				explanationAr: "لازم نحدث main الأول قبل ما نسحبه في فرعنا."
			},
			{
				instructionAr: "الخطوة 2: اسحب آخر تحديثات من origin/main.",
				acceptedAnswers: ["git pull", "git pull origin main"],
				hintAr: "git pull",
				explanationAr: "كده نسختك المحلية من main بقت محدثة."
			},
			{
				instructionAr: "الخطوة 3: ارجع لفرع feat/profile.",
				acceptedAnswers: ["git switch feat/profile", "git checkout feat/profile"],
				hintAr: "git switch feat/profile",
				explanationAr: "رجعنا لفرع الشغل عشان ندمج التحديثات."
			},
			{
				instructionAr: "الخطوة 4: ادمج main جوا feat/profile.",
				acceptedAnswers: ["git merge main"],
				hintAr: "git merge main",
				explanationAr: "فرع ليلى بقى واخد آخر شغل التيم من غير Conflicts مفاجئة في الـ PR."
			}
		]
	},
	{
		id: "arena-48",
		code: "48",
		level: 2,
		title: "Amr's Stash Pop & Cleanup",
		storyAr: "عمرو خلص شغله على main ورجع لفرعه feat/cart، وعايز يرجّع التعديلات اللي كان شايلها في آخر Stash ويمسحها من قائمة الـ Stash في خطوة واحدة.",
		repoState: {
			branch: "feat/cart",
			files: ["stash@{0}"],
			remote: "origin/main"
		},
		visual: {
			scene: "stash-branch",
			label: "stash@{0}",
			target: "Applied"
		},
		lessonRef: {
			number: 14,
			slug: "git-stash",
			title: "Git Stash"
		},
		steps: [{
			instructionAr: "طبّق آخر stash وامسحه من القائمة في نفس الوقت.",
			acceptedAnswers: ["git stash pop"],
			hintAr: "استخدم git stash pop.",
			explanationAr: "git stash pop بيعمل apply وبيرمي الـ stash من القائمة أول ما يتطبق بنجاح."
		}]
	},
	{
		id: "arena-49",
		code: "49",
		level: 2,
		title: "Nadia's Preserve Merge Commit",
		storyAr: "نادية خلصت ميزة الفلاتر على feat/filters وعايزة تدمجها في main مع الحفاظ على Merge Commit يوثق إن الشغل ده كان feature مستقلة (مش Fast-Forward).",
		repoState: {
			branch: "main",
			files: ["filters.ts"],
			remote: "origin/main"
		},
		visual: {
			scene: "branch",
			label: "feat/filters",
			target: "Merge Commit"
		},
		lessonRef: {
			number: 6,
			slug: "git-merge-and-conflict-basics",
			title: "Git Merge & Conflict Basics"
		},
		steps: [{
			instructionAr: "ادمج feat/filters جوا main مع إجبار إنشاء Merge Commit.",
			acceptedAnswers: ["git merge --no-ff feat/filters"],
			hintAr: "استخدم git merge --no-ff feat/filters.",
			explanationAr: "--no-ff بيحافظ على شكل الـ Branching واضح في الـ History."
		}]
	},
	{
		id: "arena-50",
		code: "50",
		level: 2,
		title: "Kamal's Stale Branch Cleanup",
		storyAr: "كمال دمج الـ Pull Request بتاع feat/banner على GitHub خلاص، وعايز ينضف جهازه: يتأكد الأول إنه واقف على main وبعدها يمسح فرع feat/banner المحلي.",
		repoState: {
			branch: "main",
			files: ["merged: feat/banner"],
			remote: "origin/main"
		},
		visual: {
			scene: "rename-branch",
			label: "feat/banner",
			target: "Deleted"
		},
		lessonRef: {
			number: 5,
			slug: "git-branches",
			title: "Git Branches"
		},
		steps: [{
			instructionAr: "امسح فرع feat/banner المحلي بأمان (لأنه مدموج خلاص).",
			acceptedAnswers: ["git branch -d feat/banner", "git branch -D feat/banner"],
			hintAr: "استخدم git branch -d feat/banner.",
			explanationAr: "-d بيمسح الفرع بأمان ويتأكد إنه اتدمج قبل الحذف."
		}]
	},
	{
		id: "arena-51",
		code: "51",
		level: 3,
		title: "Omar's Remote Inspection & Prune",
		storyAr: "عمر لاحظ إن قائمة الـ remote branches على جهازه مليانة فروع اتمسحت من GitHub أصلاً. عايز يشوف روابط الـ remote الأول وبعدين ينضف الفروع الميتة بـ fetch.",
		repoState: {
			branch: "main",
			files: ["stale remotes"],
			remote: "origin"
		},
		visual: {
			scene: "remote",
			label: "origin",
			target: "Pruned"
		},
		lessonRef: {
			number: 7,
			slug: "working-with-remote-repositories",
			title: "Working with Remote Repositories"
		},
		steps: [{
			instructionAr: "الخطوة 1: اعرض روابط الـ Remotes المتصلة بالمشروع.",
			acceptedAnswers: ["git remote -v"],
			hintAr: "git remote -v",
			explanationAr: "git remote -v بيعرضلك اسم كل remote ورابط الـ fetch والـ push."
		}, {
			instructionAr: "الخطوة 2: اسحب التحديثات وامسح تتبع الفروع اللي اتحذفت من GitHub.",
			acceptedAnswers: ["git fetch --prune", "git fetch -p"],
			hintAr: "استخدم git fetch --prune.",
			explanationAr: "--prune بينضف الـ remote-tracking branches اللي اتمسحت من السيرفر."
		}]
	},
	{
		id: "arena-52",
		code: "52",
		level: 3,
		title: "Sara's First Branch Push with Upstream",
		storyAr: "سارة عملت فرع محلي جديد اسمه feat/dark-mode وكتبت فيه 3 commits. دلوقتي عايزة ترفعه على GitHub لأول مرة وتربطه بـ origin عشان بعد كده تكتب git push بس.",
		repoState: {
			branch: "feat/dark-mode",
			files: ["theme.css"],
			remote: "origin"
		},
		visual: {
			scene: "pr",
			label: "feat/dark-mode",
			target: "origin/feat/dark-mode"
		},
		lessonRef: {
			number: 8,
			slug: "working-with-github-repositories",
			title: "Working with GitHub Repositories"
		},
		steps: [{
			instructionAr: "ارفع فرع feat/dark-mode على origin واضبط الـ upstream في نفس الأمر.",
			acceptedAnswers: ["git push -u origin feat/dark-mode", "git push --set-upstream origin feat/dark-mode"],
			hintAr: "استخدم git push -u origin feat/dark-mode.",
			explanationAr: "-u بيربط الفرع المحلي بالفرع اللي على GitHub عشان أوامر push و pull الجاية تشتغل أوتوماتيك."
		}]
	},
	{
		id: "arena-53",
		code: "53",
		level: 3,
		title: "Youssef's SSH Connection Test",
		storyAr: "يوسف عمل SSH Key جديد وضافه على حسابه في GitHub عشان يبطل يكتب توكنات كل شوية. قبل ما يعمل clone، عايز يتأكد إن الاتصال بـ GitHub عن طريق SSH شغال تمام.",
		repoState: {
			branch: "none",
			files: ["~/.ssh/id_ed25519.pub"],
			remote: "github.com"
		},
		visual: {
			scene: "auth",
			label: "SSH Key",
			target: "Authenticated"
		},
		lessonRef: {
			number: 16,
			slug: "github-authentication",
			title: "GitHub Authentication"
		},
		steps: [{
			instructionAr: "اختبر اتصال SSH مع GitHub.",
			acceptedAnswers: ["ssh -T git@github.com"],
			hintAr: "استخدم ssh -T git@github.com.",
			explanationAr: "لو طبعلك \"You've successfully authenticated\" يبقى الـ SSH شغال 100%."
		}]
	},
	{
		id: "arena-54",
		code: "54",
		level: 3,
		title: "Mariam's Fork Upstream Sync",
		storyAr: "مريم عملت Fork لمشروع Open Source، وصاحب المشروع الأصلي نزل تحديثات جديدة. مريم ضافت المشروع الأصلي باسم upstream وعايزة تسحب تحديثات upstream/main لفرع main عندها.",
		repoState: {
			branch: "main",
			files: ["open-source-app"],
			remote: "origin + upstream"
		},
		visual: {
			scene: "fork",
			label: "upstream/main",
			target: "Local main"
		},
		lessonRef: {
			number: 9,
			slug: "github-collaboration-and-forking",
			title: "GitHub Collaboration & Forking"
		},
		steps: [{
			instructionAr: "الخطوة 1: اسحب تحديثات الـ upstream من غير دمج.",
			acceptedAnswers: ["git fetch upstream"],
			hintAr: "git fetch upstream",
			explanationAr: "fetch بيجيب الكود الجديد من المستودع الأصلي من غير ما يعدل ملفاتك."
		}, {
			instructionAr: "الخطوة 2: ادمج upstream/main جوا main المحلي.",
			acceptedAnswers: ["git merge upstream/main"],
			hintAr: "git merge upstream/main",
			explanationAr: "كده الـ Fork بتاع مريم بقى متزامن مع المشروع الأصلي."
		}]
	},
	{
		id: "arena-55",
		code: "55",
		level: 3,
		title: "Karim's Clean Linear Pull",
		storyAr: "كريم عنده commit واحد محلي على main، وزميله رفع commit على GitHub. بدل ما git pull يعمل merge commit شكله وحش، كريم عايز يسحب بـ rebase عشان يفضل التاريخ خط مستقيم.",
		repoState: {
			branch: "main",
			files: ["api.ts"],
			remote: "origin/main (ahead 1)"
		},
		visual: {
			scene: "rebase-clean",
			label: "Pull Updates",
			target: "Linear Sync"
		},
		lessonRef: {
			number: 18,
			slug: "common-git-workflows",
			title: "Common Git Workflows"
		},
		steps: [{
			instructionAr: "اسحب التعديلات من origin مع تطبيق الـ commit المحلي فوقها بـ --rebase.",
			acceptedAnswers: ["git pull --rebase", "git pull --rebase origin main"],
			hintAr: "استخدم git pull --rebase.",
			explanationAr: "--rebase بيحط تعديلاتك المحلية فوق شغل التيم في خط مستقيم نضيف."
		}]
	},
	{
		id: "arena-56",
		code: "56",
		level: 4,
		title: "Kamal's Emergency Cherry-Pick",
		storyAr: "الـ Production وقع! سلمى صلّحت الـ Bug في commit رقمه a1b2c3d على فرع dev، بس dev لسه فيه شغل غير جاهز للرفع. كمال واقف على main وعايز يسحب الـ commit ده بس فوراً.",
		repoState: {
			branch: "main",
			files: ["hotfix: a1b2c3d on dev"],
			remote: "origin/main"
		},
		visual: {
			scene: "cherry-pick",
			label: "a1b2c3d",
			target: "main (Hotfix)"
		},
		lessonRef: {
			number: 18,
			slug: "common-git-workflows",
			title: "Common Git Workflows"
		},
		steps: [{
			instructionAr: "اسحب الـ commit رقم a1b2c3d بس وحطه على main.",
			acceptedAnswers: ["git cherry-pick a1b2c3d"],
			hintAr: "استخدم git cherry-pick a1b2c3d.",
			explanationAr: "cherry-pick بينسخ commit محدد من أي branch ويطبقه على الـ branch الحالي فوراً."
		}]
	},
	{
		id: "arena-57",
		code: "57",
		level: 4,
		title: "Nour's Reflog Time Machine",
		storyAr: "نور عملت git reset --hard HEAD~2 بالغلط ومسحت شغل يومين! بس لأنها كانت عاملة commits قبل الحذف، Git لسه محتفظ بنسخة في سجل التنقلات المخفي. ساعدها تلاقي الـ Hash المفقود وترجع عنده.",
		repoState: {
			branch: "feat/auth",
			files: ["lost 2 commits"],
			remote: "local"
		},
		visual: {
			scene: "undo",
			label: "Lost Commit",
			target: "HEAD@{1}"
		},
		lessonRef: {
			number: 13,
			slug: "undoing-changes-and-fixing-mistakes",
			title: "Undoing Changes & Fixing Mistakes"
		},
		steps: [{
			instructionAr: "الخطوة 1: افتح سجل الـ reflog عشان تشوف كل تحركات HEAD الأخيرة.",
			acceptedAnswers: ["git reflog"],
			hintAr: "استخدم git reflog.",
			explanationAr: "git reflog بيسجل كل حركة لـ HEAD حتى لو مسحت commits بـ reset --hard."
		}, {
			instructionAr: "الخطوة 2: ارجع لـ HEAD@{1} اللي كان عليه الشغل قبل الـ reset.",
			acceptedAnswers: ["git reset --hard HEAD@{1}"],
			hintAr: "استخدم git reset --hard HEAD@{1}.",
			explanationAr: "رجّعنا الشغل كامل من الموت بفضل الـ Reflog!"
		}]
	},
	{
		id: "arena-58",
		code: "58",
		level: 4,
		title: "Tariq's Safe Public Revert",
		storyAr: "الـ commit رقم f9e8d7c اترفع على main وكل التيم سحبه خلاص، بس اكتشفنا إنه بيكسر تسجيل الدخول. طارق مينفعش يستخدم reset هنا عشان مايبوظش تاريخ التيم، لازم يلغيه بأمان.",
		repoState: {
			branch: "main",
			files: ["auth.js (broken in f9e8d7c)"],
			remote: "origin/main"
		},
		visual: {
			scene: "undo",
			label: "f9e8d7c",
			target: "Safe Revert"
		},
		lessonRef: {
			number: 13,
			slug: "undoing-changes-and-fixing-mistakes",
			title: "Undoing Changes & Fixing Mistakes"
		},
		steps: [{
			instructionAr: "اعكس تأثير الـ commit رقم f9e8d7c بـ commit جديد آمن للـ shared branch.",
			acceptedAnswers: ["git revert f9e8d7c"],
			hintAr: "استخدم git revert f9e8d7c.",
			explanationAr: "git revert بينشئ commit جديد يلغي التعديل من غير ما يمسح التاريخ، وده الأسلوب الصح على main."
		}]
	},
	{
		id: "arena-59",
		code: "59",
		level: 4,
		title: "Salma's Soft Commit Undo",
		storyAr: "سلمى عملت commit لملفين بدري شوية ولسه عايزة تكمل تعديل عليهم قبل ما ترفعهم في commit واحد مرتب. عايزة تفك آخر commit بس تسيب الملفات جاهزة في الـ Staging Area.",
		repoState: {
			branch: "feat/ui",
			files: ["Card.jsx", "Card.css"],
			remote: "local"
		},
		visual: {
			scene: "staging",
			label: "HEAD~1",
			target: "Staged Changes"
		},
		lessonRef: {
			number: 13,
			slug: "undoing-changes-and-fixing-mistakes",
			title: "Undoing Changes & Fixing Mistakes"
		},
		steps: [{
			instructionAr: "فك آخر commit مع الإبقاء على كل الملفات في الـ Staging Area.",
			acceptedAnswers: ["git reset --soft HEAD~1"],
			hintAr: "استخدم git reset --soft HEAD~1.",
			explanationAr: "--soft بيلغي الـ commit بس وبيسيب كل تغييراتك متجهزة زي ما هي."
		}]
	},
	{
		id: "arena-60",
		code: "60",
		level: 4,
		title: "Kamal's v2.0.0 Production Release",
		storyAr: "ألف مبروك! منصة GitArena خلصت وجاهزة للإطلاق الرسمي v2.0.0. كمال عايز يعمل Annotated Tag للإصدار الجديد ويرفعه على GitHub عشان ينزل كـ Release رسمي.",
		repoState: {
			branch: "main",
			files: ["release-ready"],
			remote: "origin/main"
		},
		visual: {
			scene: "tag",
			label: "v2.0.0",
			target: "GitHub Release"
		},
		lessonRef: {
			number: 15,
			slug: "git-tags-and-releases",
			title: "Git Tags & Releases"
		},
		steps: [{
			instructionAr: "الخطوة 1: أنشئ Annotated Tag باسم v2.0.0 ورسالة \"GitArena v2.0.0\".",
			acceptedAnswers: ["git tag -a v2.0.0 -m \"GitArena v2.0.0\""],
			hintAr: "git tag -a v2.0.0 -m \"GitArena v2.0.0\"",
			explanationAr: "Annotated Tag بيخزن اسمك والتاريخ ورسالة الإصدار."
		}, {
			instructionAr: "الخطوة 2: ارفع الـ tag الجديد v2.0.0 إلى origin.",
			acceptedAnswers: ["git push origin v2.0.0", "git push --tags"],
			hintAr: "استخدم git push origin v2.0.0.",
			explanationAr: "git push العادي مابيرفعش الـ tags، لازم ترفعها بالاسم أو بـ --tags!"
		}]
	}
];
// src/data/arena-part5.js
var ARENA_PART_5 = [
	{
		id: "arena-61",
		code: "61",
		level: 1,
		title: "Youssef's First Mobile App Init",
		storyAr: "يوسف خلص أول شاشة في مشروع الموبايل بتاعه جوا فولدر my-app/ ولسه فولدر عادي مش متتبع بـ Git. عايز يحوّله لـ Git Repository، يشيك على الحالة، ويجهّز كل الملفات لأول حفظ.",
		repoState: {
			branch: "main",
			files: ["App.js", "package.json"],
			remote: "none"
		},
		visual: {
			scene: "init",
			label: "my-app/",
			target: ".git/ Ready"
		},
		lessonRef: {
			number: 3,
			slug: "creating-and-initializing-repositories",
			title: "Creating & Initializing Repositories"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: حوّل الفولدر الحالي لـ Git Repository.",
				acceptedAnswers: ["git init"],
				hintAr: "استخدم أمر git init.",
				explanationAr: "git init بينشئ فولدر .git/ المخفي ويبدأ تتبع المشروع."
			},
			{
				instructionAr: "الخطوة 2: شيك على حالة الملفات الموجودة في الفولدر.",
				acceptedAnswers: ["git status", "git status -s"],
				hintAr: "استخدم git status.",
				explanationAr: "git status بيوريك الملفات الجديدة اللي لسه ما اتضافتش للـ Staging."
			},
			{
				instructionAr: "الخطوة 3: ضيف كل الملفات لمنطقة التجهيز (Staging Area).",
				acceptedAnswers: ["git add .", "git add -A"],
				hintAr: "استخدم git add .",
				explanationAr: "النقطة (.) بتجهّز كل ملفات الفولدر دفعة واحدة للـ Commit."
			}
		]
	},
	{
		id: "arena-62",
		code: "62",
		level: 1,
		title: "Salma's Ignored API Keys",
		storyAr: "سلمى شغالة على مشروع React ولاحظت إن فولدر node_modules وملف .env موجودين في المشروع. ضافتهم جوا .gitignore وعايزة تتأكد إنهم اختفوا من git status وبعدين تحفظ ملف .gitignore في Commit.",
		repoState: {
			branch: "main",
			files: [".gitignore", "src/index.js"],
			remote: "origin/main"
		},
		visual: {
			scene: "ignore",
			label: ".env + node_modules",
			target: "Protected"
		},
		lessonRef: {
			number: 12,
			slug: "readme-and-gitignore",
			title: "README & .gitignore"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: شيك على الحالة عشان تتأكد إن .gitignore بس هو اللي ظاهر.",
				acceptedAnswers: ["git status"],
				hintAr: "استخدم git status.",
				explanationAr: "الملفات المذكورة في .gitignore بتختفي فوراً من git status."
			},
			{
				instructionAr: "الخطوة 2: جهّز ملف .gitignore للـ Staging.",
				acceptedAnswers: ["git add .gitignore", "git add ."],
				hintAr: "استخدم git add .gitignore.",
				explanationAr: "ملف .gitignore نفسه لازم يتحفظ في الريبو عشان باقي التيم يستفيد منه."
			},
			{
				instructionAr: "الخطوة 3: احفظ التعديل برسالة \"Add gitignore rules\".",
				acceptedAnswers: ["git commit -m \"Add gitignore rules\"", "git commit -m 'Add gitignore rules'"],
				hintAr: "استخدم git commit -m \"Add gitignore rules\".",
				explanationAr: "كده قواعد التجاهل اتحفظت رسمياً في تاريخ المشروع."
			}
		]
	},
	{
		id: "arena-63",
		code: "63",
		level: 1,
		title: "Omar's Global Branch & Name",
		storyAr: "عمر اشترى لابتوب جديد ولسه مثبت Git. عايز يضبط اسمه العالمي \"Omar\" ويخلي اسم البرانش الأساسي الافتراضي main عشان يطابق GitHub.",
		repoState: {
			branch: "main",
			files: [],
			remote: "none"
		},
		visual: {
			scene: "config",
			label: "user.name = Omar",
			target: "main default"
		},
		lessonRef: {
			number: 2,
			slug: "git-installation-and-setup",
			title: "Git Installation & Setup"
		},
		steps: [{
			instructionAr: "الخطوة 1: سجّل اسمك Global (مثلاً \"Omar\").",
			acceptedAnswers: ["git config --global user.name \"Omar\"", "git config --global user.name 'Omar'"],
			hintAr: "استخدم git config --global user.name \"Omar\".",
			explanationAr: "بيسجل اسمك على كل مشاريع الجهاز."
		}, {
			instructionAr: "الخطوة 2: خلي اسم البرانش الأساسي الافتراضي main.",
			acceptedAnswers: ["git config --global init.defaultBranch main"],
			hintAr: "استخدم git config --global init.defaultBranch main.",
			explanationAr: "بيخلي أي مشروع جديد يبدأ بفرع main تلقائياً."
		}]
	},
	{
		id: "arena-64",
		code: "64",
		level: 2,
		title: "Hana's Hotfix Branch",
		storyAr: "هنا لقت غلطة بسيطة في الهيدر على الموقع وعايزة تصلحها في فرع معزول اسمه hotfix/header من غير ما تلمس main مباشرة. أنشئ الفرع واتنقل عليه، جهّز التعديل، واعمل Commit.",
		repoState: {
			branch: "main",
			files: ["M src/Header.jsx"],
			remote: "origin/main"
		},
		visual: {
			scene: "branch",
			label: "hotfix/header",
			target: "Isolated Fix"
		},
		lessonRef: {
			number: 6,
			slug: "git-branches",
			title: "Git Branches"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: أنشئ فرع hotfix/header واتنقل عليه فوراً.",
				acceptedAnswers: ["git switch -c hotfix/header", "git checkout -b hotfix/header"],
				hintAr: "استخدم git switch -c hotfix/header.",
				explanationAr: "git switch -c بينشئ الفرع وينقلك عليه في أمر واحد."
			},
			{
				instructionAr: "الخطوة 2: جهّز كل التعديلات في الـ Staging Area.",
				acceptedAnswers: ["git add .", "git add src/Header.jsx"],
				hintAr: "استخدم git add .",
				explanationAr: "تم تجهيز التعديل داخل فرع الهوتفيكس."
			},
			{
				instructionAr: "الخطوة 3: احفظ الإصلاح برسالة \"Fix header alignment\".",
				acceptedAnswers: ["git commit -m \"Fix header alignment\"", "git commit -m 'Fix header alignment'"],
				hintAr: "استخدم git commit -m \"Fix header alignment\".",
				explanationAr: "كده الإصلاح اتسجل بأمان بعيد عن main."
			}
		]
	},
	{
		id: "arena-65",
		code: "65",
		level: 2,
		title: "Ziad's Quick Stash Switch",
		storyAr: "زياد كان شغال على ميزة نص خلصانة، وطلبوا منه يرجع لـ main يشيك على حاجة بسرعة. خبي تعديلاتك في الـ Stash، ارجع لـ main، وبعدين ارجع للفرع بتاعك ورجّع شغلك.",
		repoState: {
			branch: "feature/search",
			files: ["M src/Search.jsx"],
			remote: "origin/main"
		},
		visual: {
			scene: "stash-branch",
			label: "Saved Stash",
			target: "Restored ✓"
		},
		lessonRef: {
			number: 14,
			slug: "git-stash",
			title: "Git Stash"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: احفظ التعديلات المؤقتة في الـ Stash.",
				acceptedAnswers: ["git stash", "git stash push"],
				hintAr: "استخدم git stash.",
				explanationAr: "git stash بيشيل التعديلات غير المكتملة على جنب وينضف الفولدر."
			},
			{
				instructionAr: "الخطوة 2: اتنقل لفرع main.",
				acceptedAnswers: ["git switch main", "git checkout main"],
				hintAr: "استخدم git switch main.",
				explanationAr: "دلوقتي تقدر تتنقل على main من غير أي تعارض."
			},
			{
				instructionAr: "الخطوة 3: رجّع شغلك المحفوظ من الـ Stash.",
				acceptedAnswers: ["git stash pop", "git stash apply"],
				hintAr: "استخدم git stash pop.",
				explanationAr: "git stash pop بيرجعلك تعديلاتك ويمسحها من قائمة الـ stash."
			}
		]
	},
	{
		id: "arena-66",
		code: "66",
		level: 2,
		title: "Laila's Merge & Cleanup",
		storyAr: "ليلى خلصت شغلها في فرع feature/ui وواقفة دلوقتي على main. عايزة تدمج feature/ui في main وبعدين تمسح الفرع القديم عشان الريبو يفضل نضيف.",
		repoState: {
			branch: "main",
			files: ["clean"],
			remote: "origin/main"
		},
		visual: {
			scene: "merge",
			label: "feature/ui",
			target: "Merged & Deleted"
		},
		lessonRef: {
			number: 7,
			slug: "git-merge-and-conflict-basics",
			title: "Git Merge & Conflict Basics"
		},
		steps: [{
			instructionAr: "الخطوة 1: ادمج فرع feature/ui جوا main.",
			acceptedAnswers: ["git merge feature/ui"],
			hintAr: "استخدم git merge feature/ui.",
			explanationAr: "تم دمج كل الـ Commits من feature/ui داخل main."
		}, {
			instructionAr: "الخطوة 2: امسح فرع feature/ui بعد ما اندمج.",
			acceptedAnswers: ["git branch -d feature/ui", "git branch -D feature/ui"],
			hintAr: "استخدم git branch -d feature/ui.",
			explanationAr: "-d بتمسح الفرع بأمان طالما اندمج بالفعل."
		}]
	},
	{
		id: "arena-67",
		code: "67",
		level: 3,
		title: "Karim's Fork Upstream Sync",
		storyAr: "كريم عامل Fork لمشروع Open Source، والمشروع الأصلي (المربوط باسم upstream) نزل عليه تحديثات جديدة. عايز يسحب التحديثات من upstream، يدمجها في main المحلي، ويرفعها على نسخته origin.",
		repoState: {
			branch: "main",
			files: ["clean"],
			remote: "origin + upstream"
		},
		visual: {
			scene: "upstream",
			label: "upstream/main",
			target: "origin/main Synced"
		},
		lessonRef: {
			number: 9,
			slug: "github-collaboration-and-forking",
			title: "GitHub Collaboration & Forking"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: اسحب أخبار وتحديثات الريبو الأصلي upstream.",
				acceptedAnswers: ["git fetch upstream"],
				hintAr: "استخدم git fetch upstream.",
				explanationAr: "git fetch upstream بيجيب التحديثات من المشروع الأصلي من غير ما يغير ملفاتك."
			},
			{
				instructionAr: "الخطوة 2: ادمج upstream/main جوا فرعك الحالي.",
				acceptedAnswers: ["git merge upstream/main"],
				hintAr: "استخدم git merge upstream/main.",
				explanationAr: "كده نسختك المحلية اتحدثت بآخر شغل المشروع الأصلي."
			},
			{
				instructionAr: "الخطوة 3: ارفع التحديث لنسختك على GitHub (origin).",
				acceptedAnswers: ["git push origin main", "git push"],
				hintAr: "استخدم git push origin main.",
				explanationAr: "كده الـ Fork بتاعك على GitHub بقى متطابق مع المشروع الأصلي."
			}
		]
	},
	{
		id: "arena-68",
		code: "68",
		level: 3,
		title: "Nour's PR Branch Push",
		storyAr: "نور جهّزت ميزة Dark Mode وعايزة ترفعها في فرع جديد feat/dark-mode على GitHub مع حفظ الربط (-u) عشان تفتح Pull Request للتيم.",
		repoState: {
			branch: "main",
			files: ["M src/theme.css"],
			remote: "origin"
		},
		visual: {
			scene: "pr-flow",
			label: "feat/dark-mode",
			target: "PR Ready ↗"
		},
		lessonRef: {
			number: 10,
			slug: "github-pull-requests",
			title: "GitHub Pull Requests"
		},
		steps: [{
			instructionAr: "الخطوة 1: أنشئ فرع feat/dark-mode واتنقل عليه.",
			acceptedAnswers: ["git switch -c feat/dark-mode", "git checkout -b feat/dark-mode"],
			hintAr: "استخدم git switch -c feat/dark-mode.",
			explanationAr: "دايماً اعمل فرع مستقل لكل Pull Request."
		}, {
			instructionAr: "الخطوة 2: ارفع الفرع لـ origin واحفظ الربط بـ -u.",
			acceptedAnswers: ["git push -u origin feat/dark-mode"],
			hintAr: "استخدم git push -u origin feat/dark-mode.",
			explanationAr: "-u بتحفظ الربط مع origin/feat/dark-mode وتجهز الفرع لفتح PR على GitHub."
		}]
	},
	{
		id: "arena-69",
		code: "69",
		level: 4,
		title: "Tarek's Production Release Tag",
		storyAr: "طارق جهّز نسخة الإصدار v2.1.0 على فرع main وعايز يعمل لها Tag رسمي ويرفعه على GitHub عشان التيم ينزل Release.",
		repoState: {
			branch: "main",
			files: ["clean"],
			remote: "origin/main"
		},
		visual: {
			scene: "release",
			label: "v2.1.0",
			target: "Release Tagged"
		},
		lessonRef: {
			number: 15,
			slug: "git-tags-and-releases",
			title: "Git Tags & Releases"
		},
		steps: [{
			instructionAr: "الخطوة 1: أنشئ Tag باسم v2.1.0.",
			acceptedAnswers: ["git tag v2.1.0", "git tag -a v2.1.0 -m \"Release v2.1.0\""],
			hintAr: "استخدم git tag v2.1.0.",
			explanationAr: "الـ Tag بيعلم نقطة ثابتة في التاريخ كإصدار رسمي."
		}, {
			instructionAr: "الخطوة 2: ارفع الـ Tag v2.1.0 على origin.",
			acceptedAnswers: ["git push origin v2.1.0", "git push --tags"],
			hintAr: "استخدم git push origin v2.1.0.",
			explanationAr: "git push العادي ما بيرفعش الـ tags، لازم تحدد اسم الـ tag أو --tags."
		}]
	},
	{
		id: "arena-70",
		code: "70",
		level: 4,
		title: "Mona's Safe Production Revert",
		storyAr: "منى اكتشفت إن آخر Commit اترفع على main سبب مشكلة في الإنتاج. لأن الفرع مشترك مع التيم، مينفعش تعمل reset وتعيد كتابة التاريخ! لازم تتأكد من آخر Commit وترجعه بأمان بـ revert وبعدين ترفع الإصلاح.",
		repoState: {
			branch: "main",
			files: ["clean"],
			remote: "origin/main"
		},
		visual: {
			scene: "revert-rescue",
			label: "Bad HEAD",
			target: "Safe Revert ✓"
		},
		lessonRef: {
			number: 13,
			slug: "undoing-changes-and-fixing-mistakes",
			title: "Undoing Changes & Fixing Mistakes"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: راجع آخر الـ Commits بشكل مختصر في سطر واحد.",
				acceptedAnswers: ["git log --oneline", "git log --oneline -n 5"],
				hintAr: "استخدم git log --oneline.",
				explanationAr: "دايماً راجع الـ log قبل أي عملية تراجع."
			},
			{
				instructionAr: "الخطوة 2: الغي تأثير آخر Commit (HEAD) بعمل Commit عكسي آمن.",
				acceptedAnswers: ["git revert HEAD"],
				hintAr: "استخدم git revert HEAD.",
				explanationAr: "git revert بيعمل Commit جديد يعكس الغلطة من غير ما يمسح التاريخ المشترك."
			},
			{
				instructionAr: "الخطوة 3: ارفع التراجع الآمن لـ origin/main.",
				acceptedAnswers: ["git push origin main", "git push"],
				hintAr: "استخدم git push origin main.",
				explanationAr: "تم إنقاذ الإنتاج بأمان وبدون Force Push!"
			}
		]
	}
];
// src/data/arena-part6.js
var ARENA_PART_6 = [
	{
		id: "arena-71",
		code: "71",
		level: 2,
		title: "Nour's Clean PR Rebase",
		storyAr: "نور شغالة على فرع feature/search بس main اتقدم عليها بـ 3 Commits. قبل ما تفتح Pull Request، عايزة تجيب أحدث تحديثات origin وتنقل فرعها فوق origin/main بـ Rebase، وبعدين ترفع الفرع بأمان بـ --force-with-lease.",
		repoState: {
			branch: "feature/search",
			files: ["search.js"],
			remote: "origin/feature/search"
		},
		visual: {
			scene: "rebase-clean",
			label: "feature/search",
			target: "Linear History ✓"
		},
		lessonRef: {
			number: 19,
			slug: "git-rebase-and-interactive-rebase",
			title: "Git Rebase & Interactive Rebase"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: اسحب أحدث تحديثات السيرفر من غير ما تدمج.",
				acceptedAnswers: ["git fetch origin", "git fetch"],
				hintAr: "استخدم git fetch origin.",
				explanationAr: "git fetch بيجيب أحدث حالة لـ origin/main من غير ما يعدل ملفاتك."
			},
			{
				instructionAr: "الخطوة 2: انقل commits فرعك فوق origin/main باستخدام rebase.",
				acceptedAnswers: ["git rebase origin/main", "git rebase main"],
				hintAr: "استخدم git rebase origin/main.",
				explanationAr: "الـ Rebase بيعيد تركيب تعديلاتك فوق أحدث نقطة بخط مستقيم نظيف."
			},
			{
				instructionAr: "الخطوة 3: ارفع الفرع المنظم بأمان بـ --force-with-lease.",
				acceptedAnswers: ["git push --force-with-lease", "git push --force-with-lease origin feature/search"],
				hintAr: "استخدم git push --force-with-lease.",
				explanationAr: "--force-with-lease بيرفع التاريخ الجديد بأمان من غير ما يضرب شغل أي زميل."
			}
		]
	},
	{
		id: "arena-72",
		code: "72",
		level: 4,
		title: "Ziad's Cherry-Pick & Reflog Rescue",
		storyAr: "زياد محتاج ينسخ تعديل الـ Hotfix رقم f4c82a1 من فرع التجارب على main فوراً. وبعدها افتكر إنه مسح commit تاني غلط بـ reset --hard وعايز يفتح الصندوق الأسود (reflog) عشان يلاقيه.",
		repoState: {
			branch: "main",
			files: ["billing.js"],
			remote: "origin/main"
		},
		visual: {
			scene: "cherry-pick",
			label: "f4c82a1",
			target: "Rescued ✓"
		},
		lessonRef: {
			number: 20,
			slug: "git-cherry-pick-and-reflog",
			title: "Git Cherry-Pick & Reflog"
		},
		steps: [{
			instructionAr: "الخطوة 1: اقطف الـ Commit رقم f4c82a1 وطبقه على main.",
			acceptedAnswers: ["git cherry-pick f4c82a1"],
			hintAr: "استخدم git cherry-pick متبوعاً بالـ hash.",
			explanationAr: "cherry-pick بينسخ التعديل المحدد بس من غير ما يدمج بقية الفرع."
		}, {
			instructionAr: "الخطوة 2: افتح سجل حركات HEAD المحلي عشان تلاقي الشغل اللي اتعمله reset.",
			acceptedAnswers: ["git reflog"],
			hintAr: "استخدم git reflog.",
			explanationAr: "git reflog بيعرضلك كل الحركات السابقة عشان تسترجع أي commit مفقود."
		}]
	},
	{
		id: "arena-73",
		code: "73",
		level: 3,
		title: "Salma's GitHub Actions CI Setup",
		storyAr: "سلمى عايزة تخلي GitHub يشغّل الاختبارات أوتوماتيكياً مع كل Push. جهزت ملف .github/workflows/ci.yml، ومحتاجة تنشئ المسار، تجهز الملف للـ commit، وتعمل commit نظيف وتدفعه على main.",
		repoState: {
			branch: "main",
			files: [".github/workflows/ci.yml"],
			remote: "origin/main"
		},
		visual: {
			scene: "workflow",
			label: "ci.yml",
			target: "CI Passing ✓"
		},
		lessonRef: {
			number: 21,
			slug: "github-actions-and-cicd",
			title: "GitHub Actions & CI/CD Basics"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: جهز ملف .github/workflows/ci.yml للـ commit.",
				acceptedAnswers: ["git add .github/workflows/ci.yml", "git add ."],
				hintAr: "استخدم git add .github/workflows/ci.yml.",
				explanationAr: "GitHub Actions بيشتغل تلقائياً أول ما الملف يترفع جوه .github/workflows/."
			},
			{
				instructionAr: "الخطوة 2: احفظ الملف بـ commit رسالته \"ci: add test workflow\".",
				acceptedAnswers: ["git commit -m \"ci: add test workflow\"", "git commit -m 'ci: add test workflow'"],
				hintAr: "استخدم git commit -m \"ci: add test workflow\".",
				explanationAr: "تم تسجيل ملف الـ CI في التاريخ."
			},
			{
				instructionAr: "الخطوة 3: ارفع التحديث على origin main.",
				acceptedAnswers: ["git push origin main", "git push"],
				hintAr: "استخدم git push origin main.",
				explanationAr: "أول ما يترفع على GitHub، تاب Actions هيبدأ يشغل التستات لوحده!"
			}
		]
	},
	{
		id: "arena-74",
		code: "74",
		level: 4,
		title: "Hossam's Binary-Search Bug Hunt",
		storyAr: "حسام اكتشف Bug في ملف src/auth.js ومش عارف ظهر في أي commit ما بين الإصدار السليم v1.0 والـ HEAD الحالي. محتاج يشوف تاريخ سطور الملف، وبعدين يبدأ جلسة bisect ويقفلها بـ reset.",
		repoState: {
			branch: "main",
			files: ["src/auth.js"],
			remote: "origin/main"
		},
		visual: {
			scene: "undo",
			label: "Binary Search",
			target: "Bug Found ✓"
		},
		lessonRef: {
			number: 22,
			slug: "git-debugging-bisect-and-blame",
			title: "Git Debugging: Bisect & Blame"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: افحص مين عدّل كل سطر في ملف src/auth.js.",
				acceptedAnswers: ["git blame src/auth.js"],
				hintAr: "استخدم git blame src/auth.js.",
				explanationAr: "git blame بيعرضلك المؤلف ورقم الـ commit قدام كل سطر."
			},
			{
				instructionAr: "الخطوة 2: ابدأ جلسة البحث الثنائي (bisect).",
				acceptedAnswers: ["git bisect start"],
				hintAr: "استخدم git bisect start.",
				explanationAr: "بتبدأ جلسة البحث الثنائي لتقسيم الـ commits للنص في كل خطوة."
			},
			{
				instructionAr: "الخطوة 3: بعد ما لقيت الـ commit السبب، اقفل جلسة bisect وارجع لوضعك الطبيعي.",
				acceptedAnswers: ["git bisect reset"],
				hintAr: "استخدم git bisect reset.",
				explanationAr: "بيخرجك من Detached HEAD ويرجعك لفرع main بأمان."
			}
		]
	},
	{
		id: "arena-75",
		code: "75",
		level: 3,
		title: "Yara's Conventional Commit & Hook Guard",
		storyAr: "يارا شغالة في تيم بيطبق Conventional Commits و pre-commit hooks. عدلت ملف header.jsx وعايزة تجهزه وتعمل commit قياسي بصيغة feat(ui): add dark toggle.",
		repoState: {
			branch: "feature/header",
			files: ["header.jsx (modified)"],
			remote: "origin/feature/header"
		},
		visual: {
			scene: "staging",
			label: "feat(ui):",
			target: "Hook Passed ✓"
		},
		lessonRef: {
			number: 23,
			slug: "git-hooks-and-conventional-commits",
			title: "Git Hooks & Conventional Commits"
		},
		steps: [{
			instructionAr: "الخطوة 1: جهز ملف header.jsx في الـ Staging Area.",
			acceptedAnswers: ["git add header.jsx", "git add ."],
			hintAr: "استخدم git add header.jsx.",
			explanationAr: "تجهيز الملف قبل تشغيل الـ pre-commit hook."
		}, {
			instructionAr: "الخطوة 2: سجل commit قياسي بالرسالة: \"feat(ui): add dark toggle\".",
			acceptedAnswers: ["git commit -m \"feat(ui): add dark toggle\"", "git commit -m 'feat(ui): add dark toggle'"],
			hintAr: "استخدم git commit -m \"feat(ui): add dark toggle\".",
			explanationAr: "صيغة Conventional Commits بتخلي التاريخ منظم وبتعدي من فحص commit-msg."
		}]
	},
	{
		id: "arena-76",
		code: "76",
		level: 4,
		title: "Kareem's Emergency Parallel Worktree",
		storyAr: "كريم شغال على ميزة كبيرة في الفولدر الحالي ومش عايز يعمل stash. جاله عطل مستعجل على main فعايز يفتح main في فولدر جانبي ../hotfix بـ worktree، يراجع القائمة، وبعد ما يخلص يمسح الفولدر الجانبي بنضافة.",
		repoState: {
			branch: "feature/checkout",
			files: ["checkout.js (unsaved)"],
			remote: "origin/main"
		},
		visual: {
			scene: "stash-branch",
			label: "../hotfix",
			target: "Parallel Fix ✓"
		},
		lessonRef: {
			number: 24,
			slug: "git-worktrees-and-submodules",
			title: "Git Worktrees & Submodules"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: افتح فرع main في فولدر جانبي اسمه ../hotfix باستخدام worktree.",
				acceptedAnswers: ["git worktree add ../hotfix main"],
				hintAr: "استخدم git worktree add ../hotfix main.",
				explanationAr: "بينشئ فولدر منفصل شغال على main من غير ما يلمس شغلك الحالي."
			},
			{
				instructionAr: "الخطوة 2: اعرض قائمة كل الـ worktrees المفتوحة حالياً.",
				acceptedAnswers: ["git worktree list"],
				hintAr: "استخدم git worktree list.",
				explanationAr: "بيأكدلك الفولدرات المربوطة بالمستودع."
			},
			{
				instructionAr: "الخطوة 3: بعد ما خلصت التصليح، امسح ../hotfix بنضافة.",
				acceptedAnswers: ["git worktree remove ../hotfix"],
				hintAr: "استخدم git worktree remove ../hotfix.",
				explanationAr: "بيحذف الفولدر المؤقت وينضف ربطه من Git."
			}
		]
	},
	{
		id: "arena-77",
		code: "77",
		level: 4,
		title: "Master I · The Midnight Payment Outage",
		storyAr: "الساعة 12 بالليل والإنتاج واقع! الدفع على الموقع اتكسر بعد آخر Commit اترفع على main، وفي نفس الوقت أنت فاتح شغل مش كامل على فرع تاني ومش عايز تبهدله. خطة الإنقاذ: افتح main في worktree جانبي ../prod-fix، راجع السجل بـ oneline، اعكس آخر Commit بأمان، اقطف تصليح الضريبة c7a91e2 من فرع التجارب، علم الإصدار بـ Tag v2.4.1، ارفع main والـ Tag، وامسح الفولدر المؤقت.",
		repoState: {
			branch: "feature/ui (untouched)",
			files: ["payment.js (broken on main)"],
			remote: "origin/main"
		},
		visual: {
			scene: "master-boss",
			label: "OUTAGE FIX",
			target: "v2.4.1 LIVE ✓"
		},
		lessonRef: {
			number: 24,
			slug: "git-worktrees-and-submodules",
			title: "Git Worktrees & Submodules"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: افتح فرع main في فولدر جانبي ../prod-fix باستخدام worktree عشان ما تلمسش شغلك الحالي.",
				acceptedAnswers: ["git worktree add ../prod-fix main"],
				hintAr: "استخدم git worktree add <path> <branch>.",
				explanationAr: "الـ worktree بيفتحلك نسخة تانية على main في ثانية من غير stash."
			},
			{
				instructionAr: "الخطوة 2: راجع آخر الـ Commits في سطر واحد عشان تتأكد من الـ Commit اللي سبب العطل.",
				acceptedAnswers: ["git log --oneline", "git log --oneline -n 5"],
				hintAr: "استخدم git log --oneline.",
				explanationAr: "دايماً افحص التاريخ المختصر قبل أي تراجع على الإنتاج."
			},
			{
				instructionAr: "الخطوة 3: الغي تأثير آخر Commit (HEAD) على main بأمان من غير ما تعيد كتابة التاريخ المشترك.",
				acceptedAnswers: ["git revert HEAD"],
				hintAr: "على الفروع المشتركة بنستخدم revert مش reset.",
				explanationAr: "git revert HEAD بيعمل Commit عكسي نظيف وآمن على الفروع المشتركة."
			},
			{
				instructionAr: "الخطوة 4: اقطف Commit تصليح الضريبة رقم c7a91e2 وحطه على main.",
				acceptedAnswers: ["git cherry-pick c7a91e2"],
				hintAr: "استخدم git cherry-pick مع رقم الـ Commit.",
				explanationAr: "cherry-pick بينقل التعديل المطلوب بس من فرع تاني."
			},
			{
				instructionAr: "الخطوة 5: أنشئ Tag للإصدار العاجل باسم v2.4.1 وارفع main والـ Tag لـ origin.",
				acceptedAnswers: ["git tag v2.4.1", "git tag -a v2.4.1 -m \"Hotfix v2.4.1\""],
				hintAr: "أنشئ الـ tag أولاً بأمر git tag v2.4.1.",
				explanationAr: "تعليم نقطة الإصدار بـ Tag بيسهل الرجوع ليها وتتبع النسخ."
			},
			{
				instructionAr: "الخطوة 6: ارفع الـ Tag v2.4.1 على origin وبعدين امسح الفولدر الجانبي ../prod-fix.",
				acceptedAnswers: ["git push origin v2.4.1", "git push --tags"],
				hintAr: "ارفع الـ tag بأمر git push origin v2.4.1.",
				explanationAr: "ممتاز! الـ hotfix اتوثق واترفع على السيرفر — دلوقتي الإنتاج مستقر 100%."
			}
		]
	},
	{
		id: "arena-78",
		code: "78",
		level: 4,
		title: "Master II · Operation Phoenix (Final Boss)",
		storyAr: "التحدي النهائي! أنت بتجهز لإطلاق v3.0.0: عندك تعديلات مش محفوظة في checkout.js، وفرع feature/checkout متأخر عن origin/main، والتيم شغال بـ Conventional Commits. مهمتك الكاملة: خبّي تعديلاتك المؤقتة بـ stash، انقل على feature/checkout، هات تحديثات origin، اعمل rebase فوق origin/main، ارفع الفرع بأمان بـ --force-with-lease، رجّع تعديلاتك المخبية بـ stash pop، جهّزها واعمل Commit قياسي \"feat(checkout): finalize order guard\"، وأخيراً أنشئ Tag v3.0.0!",
		repoState: {
			branch: "main / feature/checkout",
			files: ["checkout.js (WIP)", "guard.test.js"],
			remote: "origin"
		},
		visual: {
			scene: "master-boss",
			label: "PHOENIX",
			target: "v3.0.0 MASTER ★"
		},
		lessonRef: {
			number: 19,
			slug: "git-rebase-and-interactive-rebase",
			title: "Git Rebase & Interactive Rebase"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: خبّي تعديلاتك المؤقتة في checkout.js في المخزن المؤقت (Stash).",
				acceptedAnswers: ["git stash", "git stash push -m \"wip checkout\""],
				hintAr: "استخدم git stash.",
				explanationAr: "git stash بينضف الـ Working Directory مؤقتاً عشان تقدر تتحرك بين الفروع بأمان."
			},
			{
				instructionAr: "الخطوة 2: بدّل على فرع feature/checkout.",
				acceptedAnswers: ["git switch feature/checkout", "git checkout feature/checkout"],
				hintAr: "استخدم git switch feature/checkout.",
				explanationAr: "اتنقلت لفرع الميزة عشان تحدثه قبل الإطلاق."
			},
			{
				instructionAr: "الخطوة 3: اسحب أحدث أخبار السيرفر (origin) من غير ما تدمج.",
				acceptedAnswers: ["git fetch origin", "git fetch"],
				hintAr: "استخدم git fetch origin.",
				explanationAr: "git fetch بيحدث فروع الـ remote المتتبعة زي origin/main."
			},
			{
				instructionAr: "الخطوة 4: ركّب commits فرعك فوق أحدث نقطة في origin/main باستخدام rebase.",
				acceptedAnswers: ["git rebase origin/main", "git rebase main"],
				hintAr: "استخدم git rebase origin/main.",
				explanationAr: "التاريخ بقى خط مستقيم ونضيف فوق أحدث كود في الإنتاج."
			},
			{
				instructionAr: "الخطوة 5: ارفع فرعك المنظم بعد الـ Rebase بأمان بـ --force-with-lease.",
				acceptedAnswers: ["git push --force-with-lease", "git push --force-with-lease origin feature/checkout"],
				hintAr: "استخدم git push --force-with-lease.",
				explanationAr: "أأمن طريقة لرفع فرع بعد إعادة كتابة تاريخه المحلي."
			},
			{
				instructionAr: "الخطوة 6: رجّع التعديلات اللي خبيتها من الـ Stash وامسحها من المخزن بـ pop.",
				acceptedAnswers: ["git stash pop"],
				hintAr: "استخدم git stash pop.",
				explanationAr: "تعديلاتك رجعت في ملفاتك جاهزة للحفظ النهائي."
			},
			{
				instructionAr: "الخطوة 7: احفظ تعديلاتك بعد التجهيز برسالة Conventional Commit: \"feat(checkout): finalize order guard\".",
				acceptedAnswers: [
					"git commit -am \"feat(checkout): finalize order guard\"",
					"git commit -m \"feat(checkout): finalize order guard\"",
					"git commit -m 'feat(checkout): finalize order guard'"
				],
				hintAr: "استخدم git commit -m \"feat(checkout): finalize order guard\".",
				explanationAr: "رسالة قياسية نظيفة جاهزة للـ Changelog."
			},
			{
				instructionAr: "الخطوة 8 (الأخيرة!): أنشئ Tag الإطلاق الكبير باسم v3.0.0.",
				acceptedAnswers: ["git tag v3.0.0", "git tag -a v3.0.0 -m \"Release v3.0.0\""],
				hintAr: "استخدم git tag v3.0.0.",
				explanationAr: "أسطورة! خلّصت التحدي النهائي Master Boss بالكامل واستخدمت كل مهارات مهندسي Git المحترفين!"
			}
		]
	},
	{
		id: "arena-79",
		code: "79",
		level: 3,
		title: "Master III · The Broken CI Pipeline",
		storyAr: "الـ Pull Request بتاعك وقف على GitHub Actions عشان ملف .github/workflows/ci.yml كان فيه إعداد قديم! خطة الإصلاح الكاملة: هات آخر تحديثات main، ادخل على فرع feature/ci، راجع الحالة بـ status، جهز ملف الـ CI للـ Staging Area، سجل Commit قياسي \"ci: fix node test matrix\"، وارفع الفرع بـ -u لـ origin.",
		repoState: {
			branch: "feature/ci",
			files: [".github/workflows/ci.yml (modified)"],
			remote: "origin/feature/ci"
		},
		visual: {
			scene: "cicd-deploy",
			label: "CI.YML",
			target: "GREEN CHECK ✓"
		},
		lessonRef: {
			number: 21,
			slug: "github-actions-and-cicd",
			title: "GitHub Actions & CI/CD Basics"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: اسحب آخر تحديثات السيرفر من غير ما تدمج.",
				acceptedAnswers: ["git fetch origin", "git fetch"],
				hintAr: "استخدم git fetch origin.",
				explanationAr: "دايماً تأكد من أحدث حالة على السيرفر قبل تعديل الـ CI."
			},
			{
				instructionAr: "الخطوة 2: افحص حالة الملفات في الـ Working Directory.",
				acceptedAnswers: ["git status"],
				hintAr: "استخدم git status.",
				explanationAr: "بيأكدلك إن ملف .github/workflows/ci.yml هو اللي اتعدل فقط."
			},
			{
				instructionAr: "الخطوة 3: جهّز ملف .github/workflows/ci.yml في الـ Staging Area.",
				acceptedAnswers: ["git add .github/workflows/ci.yml", "git add ."],
				hintAr: "استخدم git add .github/workflows/ci.yml.",
				explanationAr: "الملف جاهز دلوقتي يدخل الـ Commit."
			},
			{
				instructionAr: "الخطوة 4: احفظ التعديل برسالة Conventional Commit: \"ci: fix node test matrix\".",
				acceptedAnswers: ["git commit -m \"ci: fix node test matrix\"", "git commit -m 'ci: fix node test matrix'"],
				hintAr: "استخدم git commit -m \"ci: fix node test matrix\".",
				explanationAr: "رسالة واضحة ومطابقة لمعايير الـ Conventional Commits."
			},
			{
				instructionAr: "الخطوة 5: ارفع فرع feature/ci لـ origin واحفظ الربط بـ -u.",
				acceptedAnswers: ["git push -u origin feature/ci", "git push origin feature/ci"],
				hintAr: "استخدم git push -u origin feature/ci.",
				explanationAr: "أول ما يترفع، GitHub Actions هيشغّل التستات وينوّر بالأخضر!"
			}
		]
	},
	{
		id: "arena-80",
		code: "80",
		level: 4,
		title: "Master IV · The Ghost Regression Hunt",
		storyAr: "أداء البحث في الموقع وقع فجأة بعد 64 Commit، ومحدش عارف مين أو إمتى اتغيرت دالة rankScore! مهمة التحقيق: ابحث في التاريخ عن rankScore بـ pickaxe، ابدأ جلسة bisect، علّم HEAD الحالي إنه bad، علّم الإصدار v2.0.0 إنه good، ارجع للفرع الأصلي بـ bisect reset بعد ما تصطاد السبب، واعكس آخر Commit بأمان.",
		repoState: {
			branch: "main",
			files: ["search.js"],
			remote: "origin/main"
		},
		visual: {
			scene: "bisect-hunt",
			label: "64 COMMITS",
			target: "CULPRIT FOUND"
		},
		lessonRef: {
			number: 22,
			slug: "git-debugging-bisect-and-blame",
			title: "Git Debugging: Bisect & Blame"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: ابحث في التاريخ عن كل الـ Commits اللي عدلت أو مسحت \"rankScore\".",
				acceptedAnswers: ["git log -S \"rankScore\" --oneline", "git log -S \"rankScore\""],
				hintAr: "استخدم git log -S \"rankScore\" --oneline.",
				explanationAr: "فلاج -S بيجيبلك كل Commit لمس الكلمة دي في التاريخ."
			},
			{
				instructionAr: "الخطوة 2: ابدأ جلسة البحث الثنائي (Binary Search).",
				acceptedAnswers: ["git bisect start"],
				hintAr: "استخدم git bisect start.",
				explanationAr: "بتجهز Git لتقسيم التاريخ للنص في كل خطوة."
			},
			{
				instructionAr: "الخطوة 3: حدد إن HEAD الحالي فيه المشكلة (bad).",
				acceptedAnswers: ["git bisect bad HEAD", "git bisect bad"],
				hintAr: "استخدم git bisect bad HEAD.",
				explanationAr: "حددت نهاية النطاق البايظ."
			},
			{
				instructionAr: "الخطوة 4: حدد إن الإصدار v2.0.0 كان شغال تمام (good).",
				acceptedAnswers: ["git bisect good v2.0.0"],
				hintAr: "استخدم git bisect good v2.0.0.",
				explanationAr: "Git نط فوراً لمنتصف الـ 64 Commit عشان يصطاد العطل في ~6 خطوات."
			},
			{
				instructionAr: "الخطوة 5: بعد ما لقيت الـ Commit السبب، اقفل جلسة البحث وارجع لـ main.",
				acceptedAnswers: ["git bisect reset"],
				hintAr: "استخدم git bisect reset.",
				explanationAr: "خرجت من Detached HEAD ورجعت لـ main بأمان."
			},
			{
				instructionAr: "الخطوة 6: اعكس تأثير آخر Commit على main بأمان بدون إعادة كتابة التاريخ.",
				acceptedAnswers: ["git revert HEAD"],
				hintAr: "استخدم git revert HEAD.",
				explanationAr: "تم إنقاذ البحث في الإنتاج بـ Commit عكسي آمن!"
			}
		]
	},
	{
		id: "arena-81",
		code: "81",
		level: 2,
		title: "Master V · Fork Upstream Conflict Rescue",
		storyAr: "الـ Fork بتاعك لمشروع Open Source اتأخر 15 Commit عن الريبو الأصلي (upstream)، وفرعك fix/readme محتاج يتحدث بنضافة قبل ما تفتح الـ PR! الخطوات: اسحب upstream، انقل لـ main، ادمج upstream/main، ادخل على fix/readme، اعمل rebase فوق main، وارفع الفرع بـ --force-with-lease.",
		repoState: {
			branch: "fix/readme",
			files: ["README.md"],
			remote: "origin / upstream"
		},
		visual: {
			scene: "team-sync",
			label: "UPSTREAM/MAIN",
			target: "FORK SYNCED ✓"
		},
		lessonRef: {
			number: 9,
			slug: "github-collaboration-and-forking",
			title: "GitHub Collaboration & Forking"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: اسحب أحدث تحديثات الريبو الأصلي (upstream) من غير دمج.",
				acceptedAnswers: ["git fetch upstream"],
				hintAr: "استخدم git fetch upstream.",
				explanationAr: "سحبت أحدث تغييرات المشروع الأصلي محلياً."
			},
			{
				instructionAr: "الخطوة 2: انقل لفرع main في الـ Fork بتاعك.",
				acceptedAnswers: ["git switch main", "git checkout main"],
				hintAr: "استخدم git switch main.",
				explanationAr: "لازم تحدث main الأول قبل ما تعمل rebase لفرعك."
			},
			{
				instructionAr: "الخطوة 3: ادمج upstream/main جوه main المحلي.",
				acceptedAnswers: ["git merge upstream/main"],
				hintAr: "استخدم git merge upstream/main.",
				explanationAr: "فرع main عندك بقى متطابق مع المشروع الأصلي."
			},
			{
				instructionAr: "الخطوة 4: ارجع لفرع fix/readme.",
				acceptedAnswers: ["git switch fix/readme", "git checkout fix/readme"],
				hintAr: "استخدم git switch fix/readme.",
				explanationAr: "رجعت لفرع التعديلات بتاعك."
			},
			{
				instructionAr: "الخطوة 5: ركّب تعديلات fix/readme فوق أحدث main بـ rebase.",
				acceptedAnswers: ["git rebase main"],
				hintAr: "استخدم git rebase main.",
				explanationAr: "تعديلاتك اتركبت بنضافة فوق أحدث نسخة من المشروع."
			},
			{
				instructionAr: "الخطوة 6: ارفع فرعك المنظم لـ origin بأمان بـ --force-with-lease.",
				acceptedAnswers: ["git push --force-with-lease", "git push --force-with-lease origin fix/readme"],
				hintAr: "استخدم git push --force-with-lease.",
				explanationAr: "الـ PR بتاعك بقى جاهز للمراجعة والـ Merge بدون أي تعارضات!"
			}
		]
	},
	{
		id: "arena-82",
		code: "82",
		level: 4,
		title: "Master VI · The Accidental Hard Reset",
		storyAr: "كارثة في التيم! زميلك شغل git reset --hard HEAD~3 على فرع محلي وطار شغل 3 ساعات من ميزة Auth. أنت القائد اللي هينقذ الشغل: افتح الصندوق الأسود (reflog)، أنشئ فرع إنقاذ rescue-auth عند HEAD@{1}، افحص السجل المختصر، انقل لـ main، وادمج فرع الإنقاذ!",
		repoState: {
			branch: "main",
			files: ["auth.js (missing commits)"],
			remote: "origin/main"
		},
		visual: {
			scene: "master-boss",
			label: "HEAD@{1}",
			target: "WORK RESCUED ✓"
		},
		lessonRef: {
			number: 20,
			slug: "git-cherry-pick-and-reflog",
			title: "Git Cherry-Pick & Reflog"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: افتح سجل تحركات HEAD المحلي عشان تلاقي النقطة قبل الـ reset.",
				acceptedAnswers: ["git reflog"],
				hintAr: "استخدم git reflog.",
				explanationAr: "الصندوق الأسود حافظ كل حركة عملها HEAD لمدة 90 يوم."
			},
			{
				instructionAr: "الخطوة 2: أنشئ فرع إنقاذ باسم rescue-auth عند النقطة HEAD@{1}.",
				acceptedAnswers: ["git switch -c rescue-auth HEAD@{1}", "git checkout -b rescue-auth HEAD@{1}"],
				hintAr: "استخدم git switch -c rescue-auth HEAD@{1}.",
				explanationAr: "أنقذت كل الـ Commits الضائعة جوه فرع آمن."
			},
			{
				instructionAr: "الخطوة 3: تأكد من وجود الـ Commits في فرع الإنقاذ بعرض السجل في سطر واحد.",
				acceptedAnswers: ["git log --oneline", "git log --oneline -n 5"],
				hintAr: "استخدم git log --oneline.",
				explanationAr: "كل شغل الـ 3 ساعات موجود وسليم 100%!"
			},
			{
				instructionAr: "الخطوة 4: انقل لفرع main عشان تدمج الشغل المسترجع.",
				acceptedAnswers: ["git switch main", "git checkout main"],
				hintAr: "استخدم git switch main.",
				explanationAr: "وقفت على main استعداداً للدمج."
			},
			{
				instructionAr: "الخطوة 5: ادمج فرع rescue-auth في main.",
				acceptedAnswers: ["git merge rescue-auth"],
				hintAr: "استخدم git merge rescue-auth.",
				explanationAr: "تم استرجاع الشغل بالكامل وبأمان تام!"
			}
		]
	},
	{
		id: "arena-83",
		code: "83",
		level: 3,
		title: "Master VII · Submodule & Hook Guard",
		storyAr: "سحبت مشروع الشركة الجديد ولقيت فولدر مكتبة الـ UI (Submodule) نازل فاضي، والتيم كمان شغال بـ Conventional Commits و Release Tags! خطتك: فعّل واسحب كل الـ Submodules، افحص الحالة، جهز package.json، اعمل Commit قياسي \"feat(ui): upgrade shared buttons\"، أنشئ Tag v2.5.0، وارفعه لـ origin.",
		repoState: {
			branch: "main",
			files: ["packages/ui (empty submodule)", "package.json"],
			remote: "origin/main"
		},
		visual: {
			scene: "cicd-deploy",
			label: "SUBMODULE",
			target: "v2.5.0 TAGGED ✓"
		},
		lessonRef: {
			number: 24,
			slug: "git-worktrees-and-submodules",
			title: "Git Worktrees & Submodules"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: فعّل واسحب كل الـ Submodules المتداخلة في المشروع.",
				acceptedAnswers: ["git submodule update --init --recursive"],
				hintAr: "استخدم git submodule update --init --recursive.",
				explanationAr: "فولدر المكتبة المشتركة نزل ملفاته كاملة دلوقتي."
			},
			{
				instructionAr: "الخطوة 2: افحص حالة الملفات في المشروع.",
				acceptedAnswers: ["git status"],
				hintAr: "استخدم git status.",
				explanationAr: "اتأكدت إن package.json جاهز للتجهيز."
			},
			{
				instructionAr: "الخطوة 3: جهز ملف package.json في الـ Staging Area.",
				acceptedAnswers: ["git add package.json", "git add ."],
				hintAr: "استخدم git add package.json.",
				explanationAr: "الملف اتضاف للـ Staging Area."
			},
			{
				instructionAr: "الخطوة 4: احفظ التعديل برسالة Conventional Commit: \"feat(ui): upgrade shared buttons\".",
				acceptedAnswers: ["git commit -m \"feat(ui): upgrade shared buttons\"", "git commit -m 'feat(ui): upgrade shared buttons'"],
				hintAr: "استخدم git commit -m \"feat(ui): upgrade shared buttons\".",
				explanationAr: "الرسالة عدت من فحص الـ commit-msg hook بنجاح."
			},
			{
				instructionAr: "الخطوة 5: أنشئ Tag الإصدار باسم v2.5.0.",
				acceptedAnswers: ["git tag v2.5.0", "git tag -a v2.5.0 -m \"Release v2.5.0\""],
				hintAr: "استخدم git tag v2.5.0.",
				explanationAr: "وثقت نقطة الإصدار v2.5.0."
			},
			{
				instructionAr: "الخطوة 6: ارفع الـ Tag v2.5.0 لـ origin.",
				acceptedAnswers: ["git push origin v2.5.0", "git push --tags"],
				hintAr: "استخدم git push origin v2.5.0.",
				explanationAr: "الإصدار والـ Submodule اترفعوا بنجاح!"
			}
		]
	},
	{
		id: "arena-84",
		code: "84",
		level: 4,
		title: "Master VIII · Parallel Hotfix & History Cleanup",
		storyAr: "أنت شغال على feature/billing وعملت آخر 3 Commits بعناوين عشوائية (\"wip\"، \"fix\")، وفجأة جالك عطل مستعجل على main! خطة المحترفين: نضّف آخر 3 Commits بـ Interactive Rebase، افتح main في فولدر جانبي ../urgent-fix بـ worktree، راجع قائمة الـ worktrees، اعكس آخر Commit على main بـ revert، وامسح الفولدر الجانبي بنضافة.",
		repoState: {
			branch: "feature/billing",
			files: ["billing.js", "3 WIP commits"],
			remote: "origin"
		},
		visual: {
			scene: "team-sync",
			label: "WORKTREE",
			target: "CLEAN & SAFE ✓"
		},
		lessonRef: {
			number: 19,
			slug: "git-rebase-and-interactive-rebase",
			title: "Git Rebase & Interactive Rebase"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: افتح Interactive Rebase لتنظيف ودمج آخر 3 Commits في فرعك.",
				acceptedAnswers: ["git rebase -i HEAD~3"],
				hintAr: "استخدم git rebase -i HEAD~3.",
				explanationAr: "Interactive Rebase بيخليك تدمج الـ WIP commits في Commit واحد نظيف."
			},
			{
				instructionAr: "الخطوة 2: افتح فرع main في فولدر جانبي ../urgent-fix بـ worktree.",
				acceptedAnswers: ["git worktree add ../urgent-fix main"],
				hintAr: "استخدم git worktree add ../urgent-fix main.",
				explanationAr: "فتحت بيئة تصليح معزولة على main من غير ما تعطل فرعك."
			},
			{
				instructionAr: "الخطوة 3: اعرض قائمة كل الـ worktrees المفتوحة.",
				acceptedAnswers: ["git worktree list"],
				hintAr: "استخدم git worktree list.",
				explanationAr: "اتأكدت إن الفولدرين مربوطين بنفس الـ repo."
			},
			{
				instructionAr: "الخطوة 4: اعكس آخر Commit عطلان على main بأمان باستخدام revert.",
				acceptedAnswers: ["git revert HEAD"],
				hintAr: "استخدم git revert HEAD.",
				explanationAr: "صلحت العطل على الإنتاج من غير Force Push."
			},
			{
				instructionAr: "الخطوة 5: بعد ما خلصت، احذف الفولدر الجانبي ../urgent-fix بنضافة.",
				acceptedAnswers: ["git worktree remove ../urgent-fix"],
				hintAr: "استخدم git worktree remove ../urgent-fix.",
				explanationAr: "التاريخ اتنظف والإنتاج اتصلح والـ worktree اتقفل بأمان!"
			}
		]
	},
	{
		id: "arena-85",
		code: "85",
		level: 4,
		title: "Grand Finale · Operation Titan (85/85)",
		storyAr: "المهمة الأخيرة في GitArena! التيم بيطلق v4.0.0: عندك تعديلات مش محفوظة على جهازك، محتاج تخبيها بـ stash، تنقل على main وتجيب آخر تحديثات origin، تعمل فرع release/v4.0، تقطف Commit مهم رقم b8e41d0، ترجع تعديلاتك بـ stash pop، تحفظهم برسالة قياسية \"chore(release): prepare v4.0.0\"، وتختم بإنشاء Tag v4.0.0!",
		repoState: {
			branch: "main -> release/v4.0",
			files: ["CHANGELOG.md (WIP)"],
			remote: "origin/main"
		},
		visual: {
			scene: "master-boss",
			label: "TITAN 85",
			target: "GIT MASTER ★"
		},
		lessonRef: {
			number: 15,
			slug: "git-tags-and-releases",
			title: "Git Tags & Releases"
		},
		steps: [
			{
				instructionAr: "الخطوة 1: خبّي تعديلاتك الحالية غير المحفوظة في الـ Stash.",
				acceptedAnswers: ["git stash", "git stash push -m \"release wip\""],
				hintAr: "استخدم git stash.",
				explanationAr: "خبيت التعديلات مؤقتاً عشان تتحرك على نضيف."
			},
			{
				instructionAr: "الخطوة 2: انقل على فرع main.",
				acceptedAnswers: ["git switch main", "git checkout main"],
				hintAr: "استخدم git switch main.",
				explanationAr: "بدلت لـ main عشان تبدأ الإصدار من أحدث نسخة."
			},
			{
				instructionAr: "الخطوة 3: اسحب أحدث تحديثات origin/main.",
				acceptedAnswers: ["git pull origin main", "git pull"],
				hintAr: "استخدم git pull origin main.",
				explanationAr: "main المحلي بقى محدث 100%."
			},
			{
				instructionAr: "الخطوة 4: أنشئ وانتقل لفرع إطلاق جديد باسم release/v4.0.",
				acceptedAnswers: ["git switch -c release/v4.0", "git checkout -b release/v4.0"],
				hintAr: "استخدم git switch -c release/v4.0.",
				explanationAr: "عملت فرع مخصص لتجهيز نسخة v4.0.0."
			},
			{
				instructionAr: "الخطوة 5: اقطف الـ Commit المطلوب رقم b8e41d0 وحطه على فرع الإطلاق.",
				acceptedAnswers: ["git cherry-pick b8e41d0"],
				hintAr: "استخدم git cherry-pick b8e41d0.",
				explanationAr: "جبت التعديل الحرج من الفرع التاني بنجاح."
			},
			{
				instructionAr: "الخطوة 6: رجّع تعديلاتك اللي خبيتها من الـ Stash بـ pop.",
				acceptedAnswers: ["git stash pop"],
				hintAr: "استخدم git stash pop.",
				explanationAr: "تعديلات CHANGELOG.md رجعت جاهزة للحفظ."
			},
			{
				instructionAr: "الخطوة 7: احفظ تعديلاتك برسالة: \"chore(release): prepare v4.0.0\".",
				acceptedAnswers: [
					"git commit -am \"chore(release): prepare v4.0.0\"",
					"git commit -m \"chore(release): prepare v4.0.0\"",
					"git commit -m 'chore(release): prepare v4.0.0'"
				],
				hintAr: "استخدم git commit -m \"chore(release): prepare v4.0.0\".",
				explanationAr: "اتسجل آخر Commit للإصدار بصيغة احترافية."
			},
			{
				instructionAr: "الخطوة 8 (التتويج!): أنشئ Tag الإصدار الكبير باسم v4.0.0.",
				acceptedAnswers: ["git tag v4.0.0", "git tag -a v4.0.0 -m \"Release v4.0.0\""],
				hintAr: "استخدم git tag v4.0.0.",
				explanationAr: "مبروك!! خلّصت الـ 85 تحدي في GitArena بالكامل واستحقت لقب Git Master عن جدارة!"
			}
		]
	}
];
// src/data/arena-challenges.js
var ARENA_LEVELS = [
	{
		id: 1,
		title: "Level 1 · Junior Setup & Basics",
		range: "19 challenges",
		lessons: "Lessons 01–04, 12–13"
	},
	{
		id: 2,
		title: "Level 2 · Branching & Merging",
		range: "21 challenges",
		lessons: "Lessons 05–06, 09–10, 13–14, 18–19"
	},
	{
		id: 3,
		title: "Level 3 · GitHub & Collaboration",
		range: "20 challenges",
		lessons: "Lessons 07–10, 14, 16–18, 21, 23–24"
	},
	{
		id: 4,
		title: "Level 4 · Rescue & Production",
		range: "25 challenges",
		lessons: "Lessons 06, 13–20, 22, 24"
	}
];
var ARENA_CHALLENGES = [
	...ARENA_PART_1,
	...ARENA_PART_2,
	...ARENA_PART_3,
	...ARENA_PART_4,
	...ARENA_PART_5,
	...ARENA_PART_6
].sort((a, b) => Number(a.code) - Number(b.code));
function getArenaRank(solvedCount) {
	if (solvedCount >= 70) return "Git Master";
	if (solvedCount >= 45) return "Maintainer";
	if (solvedCount >= 22) return "Contributor";
	return "Rookie";
}
// src/components/SearchModal.jsx
var SYNONYMS = {
	repo: ["repository", "repositories"],
	repos: ["repositories", "repository"],
	gh: ["github"],
	link: [
		"remote",
		"origin",
		"connect",
		"ربط",
		"اربط"
	],
	connect: [
		"link",
		"remote",
		"origin",
		"ربط"
	],
	upload: [
		"push",
		"رفع",
		"ارفع"
	],
	download: [
		"clone",
		"pull",
		"تنزيل",
		"نزل"
	],
	undo: [
		"reset",
		"revert",
		"restore",
		"تراجع"
	],
	msg: ["message"],
	init: [
		"initialize",
		"initializing",
		"create"
	],
	conf: ["config", "configuration"],
	del: [
		"delete",
		"rm",
		"remove"
	]
};
function normalizeSearch(str) {
	return String(str || "").toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[^\p{L}\p{N}\s.\-_/-]/gu, " ").replace(/\s+/g, " ").trim();
}
function scoreTextMatch(primaryText, secondaryText, tokens, fullQuery) {
	const pNorm = normalizeSearch(primaryText);
	const sNorm = normalizeSearch(secondaryText);
	const words = `${pNorm} ${sNorm}`.split(/\s+/);
	if (pNorm.includes(fullQuery)) return 120;
	let totalScore = 0;
	for (let i = 0; i < tokens.length; i += 1) {
		const tok = tokens[i];
		if (!tok) continue;
		if (tokens.length >= 3 && (tok === "to" || tok === "in" || tok === "on" || tok === "the" || tok === "a")) continue;
		const alts = [tok, ...SYNONYMS[tok] || []];
		let matched = false;
		let tokScore = 0;
		for (const alt of alts) if (pNorm.includes(alt)) {
			matched = true;
			tokScore = Math.max(tokScore, alt === tok ? 30 : 22);
		} else if (sNorm.includes(alt)) {
			matched = true;
			tokScore = Math.max(tokScore, alt === tok ? 14 : 10);
		} else if (alt.length >= 1 && words.some((w) => w.startsWith(alt))) {
			matched = true;
			tokScore = Math.max(tokScore, 12);
		}
		if (!matched) return 0;
		totalScore += tokScore;
	}
	return totalScore;
}
function SearchModal({ topics, commands }) {
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [activeIndex, setActiveIndex] = useState(0);
	const inputRef = useRef(null);
	useEffect(() => {
		const onKeyDown = (e) => {
			if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setOpen((prev) => !prev);
			} else if (e.key === "/" && !open && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
				e.preventDefault();
				setOpen(true);
			} else if (e.key === "Escape" && open) setOpen(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open]);
	useEffect(() => {
		if (open) {
			setQuery("");
			setActiveIndex(0);
			setTimeout(() => inputRef.current?.focus(), 20);
		}
	}, [open]);
	const results = useMemo(() => {
		const q = normalizeSearch(query);
		if (!q) return topics.slice(0, 6).map((t) => ({
			kind: "topic",
			title: `${String(t.number).padStart(2, "0")}. ${t.title}`,
			subtitle: t.summary,
			href: `/topics/${t.slug}`
		}));
		const tokens = q.split(" ").filter(Boolean);
		const matchedCommands = commands.map((c) => {
			return {
				item: c,
				score: scoreTextMatch(`${c.command} ${c.description}`, `${c.descriptionAr || ""} ${c.topicTitle}`, tokens, q)
			};
		}).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 6).map(({ item: c }) => ({
			kind: "command",
			title: c.command,
			subtitle: `${c.descriptionAr || c.description} · Topic ${c.topicNumber}: ${c.topicTitle}`,
			href: `/topics/${c.topicSlug}#commands`
		}));
		const matchedTopics = topics.map((t) => {
			return {
				item: t,
				score: (String(t.number) === q ? 100 : 0) + scoreTextMatch(`${t.title} ${t.summary}`, t.keywords || "", tokens, q)
			};
		}).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 6).map(({ item: t }) => ({
			kind: "topic",
			title: `${String(t.number).padStart(2, "0")}. ${t.title}`,
			subtitle: t.summary,
			href: `/topics/${t.slug}`
		}));
		return [
			...matchedTopics.slice(0, 4),
			...matchedCommands,
			...matchedTopics.slice(4)
		].slice(0, 10);
	}, [
		query,
		topics,
		commands
	]);
	useEffect(() => {
		setActiveIndex(0);
	}, [results.length]);
	const handleInputKeyDown = (e) => {
		if (e.key === "ArrowDown") {
			e.preventDefault();
			setActiveIndex((prev) => results.length > 0 ? (prev + 1) % results.length : 0);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			setActiveIndex((prev) => results.length > 0 ? (prev - 1 + results.length) % results.length : 0);
		} else if (e.key === "Enter" && results[activeIndex]) {
			e.preventDefault();
			window.location.href = results[activeIndex].href;
			setOpen(false);
		}
	};
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("button", {
		type: "button",
		onClick: () => setOpen(true),
		className: "brutal-btn ga-search-trigger",
		"aria-label": "Search topics and commands",
		children: [
			/* @__PURE__ */ jsx(Search, {
				size: 16,
				strokeWidth: 2.5
			}),
			/* @__PURE__ */ jsx("span", {
				className: "search-btn-text",
				children: "Search"
			}),
			/* @__PURE__ */ jsx("kbd", {
				className: "search-kbd",
				style: {
					fontFamily: "var(--font-mono)",
					fontSize: "0.7rem",
					padding: "0.1rem 0.35rem",
					border: "1.5px solid var(--color-border)",
					borderRadius: "2px",
					backgroundColor: "var(--color-surface-alt)"
				},
				children: "Ctrl K"
			})
		]
	}), open && /* @__PURE__ */ jsx("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Search GitCamp",
		onClick: () => setOpen(false),
		style: {
			position: "fixed",
			inset: 0,
			zIndex: 100,
			backgroundColor: "rgba(17, 17, 17, 0.68)",
			display: "flex",
			alignItems: "flex-start",
			justifyContent: "center",
			padding: "10vh 1rem 1rem"
		},
		children: /* @__PURE__ */ jsxs("div", {
			onClick: (e) => e.stopPropagation(),
			className: "brutal-card",
			style: {
				width: "100%",
				maxWidth: "640px",
				boxShadow: "8px 8px 0px var(--color-border)",
				overflow: "hidden"
			},
			children: [
				/* @__PURE__ */ jsxs("div", {
					style: {
						display: "flex",
						alignItems: "center",
						gap: "0.75rem",
						padding: "0.9rem 1.1rem",
						borderBottom: "2.5px solid var(--color-border)",
						backgroundColor: "var(--color-surface)"
					},
					children: [
						/* @__PURE__ */ jsx(Search, {
							size: 20,
							strokeWidth: 2.5
						}),
						/* @__PURE__ */ jsx("input", {
							ref: inputRef,
							type: "text",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							onKeyDown: handleInputKeyDown,
							placeholder: "Search Git commands (e.g. git switch, stash) or topics...",
							style: {
								flex: 1,
								border: "none",
								outline: "none",
								background: "transparent",
								color: "var(--color-foreground)",
								fontFamily: "var(--font-body)",
								fontSize: "1rem",
								fontWeight: 500
							}
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setOpen(false),
							"aria-label": "Close search",
							style: {
								padding: "0.25rem",
								border: "2px solid var(--color-border)",
								borderRadius: "2px",
								display: "flex",
								alignItems: "center",
								justifyContent: "center"
							},
							children: /* @__PURE__ */ jsx(X, {
								size: 16,
								strokeWidth: 2.5
							})
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					style: {
						maxHeight: "56vh",
						overflowY: "auto",
						padding: "0.65rem",
						backgroundColor: "var(--color-background)"
					},
					children: results.length === 0 ? /* @__PURE__ */ jsxs("div", {
						style: {
							padding: "2.25rem 1rem",
							textAlign: "center",
							color: "var(--color-muted)",
							fontFamily: "var(--font-mono)",
							fontSize: "0.875rem"
						},
						children: [
							"No commands or topics matched \"",
							query,
							"\"."
						]
					}) : /* @__PURE__ */ jsx("div", {
						style: {
							display: "flex",
							flexDirection: "column",
							gap: "0.45rem"
						},
						children: results.map((item, idx) => {
							const isActive = idx === activeIndex;
							return /* @__PURE__ */ jsxs("a", {
								href: item.href,
								onClick: () => setOpen(false),
								onMouseEnter: () => setActiveIndex(idx),
								style: {
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									gap: "0.75rem",
									padding: "0.75rem 0.9rem",
									border: "2px solid var(--color-border)",
									borderRadius: "2px",
									backgroundColor: isActive ? "var(--color-surface-alt)" : "var(--color-surface)",
									boxShadow: isActive ? "3px 3px 0px var(--color-border)" : "none",
									transition: "background-color 0.1s ease"
								},
								children: [/* @__PURE__ */ jsxs("div", {
									style: {
										display: "flex",
										alignItems: "flex-start",
										gap: "0.75rem",
										minWidth: 0
									},
									children: [/* @__PURE__ */ jsx("div", {
										style: {
											marginTop: "2px",
											padding: "0.35rem",
											border: "2px solid var(--color-border)",
											backgroundColor: item.kind === "command" ? "var(--color-accent-primary)" : "var(--color-accent-secondary)",
											color: item.kind === "command" ? "var(--color-accent-primary-fg)" : "var(--color-accent-secondary-fg)",
											flexShrink: 0
										},
										children: item.kind === "command" ? /* @__PURE__ */ jsx(Terminal, {
											size: 15,
											strokeWidth: 2.5
										}) : /* @__PURE__ */ jsx(BookOpen, {
											size: 15,
											strokeWidth: 2.5
										})
									}), /* @__PURE__ */ jsxs("div", {
										style: { minWidth: 0 },
										children: [/* @__PURE__ */ jsx("div", {
											style: {
												fontFamily: item.kind === "command" ? "var(--font-mono)" : "var(--font-display)",
												fontWeight: 800,
												fontSize: "0.94rem",
												overflow: "hidden",
												textOverflow: "ellipsis",
												whiteSpace: "nowrap"
											},
											children: item.title
										}), /* @__PURE__ */ jsx("div", {
											style: {
												fontSize: "0.8rem",
												color: "var(--color-muted)",
												overflow: "hidden",
												textOverflow: "ellipsis",
												whiteSpace: "nowrap"
											},
											children: item.subtitle
										})]
									})]
								}), /* @__PURE__ */ jsx(ArrowRight, {
									size: 16,
									strokeWidth: 2.5,
									style: { flexShrink: 0 }
								})]
							}, `${item.kind}-${item.title}-${idx}`);
						})
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					style: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						padding: "0.55rem 1rem",
						borderTop: "2px solid var(--color-border)",
						backgroundColor: "var(--color-surface-alt)",
						fontFamily: "var(--font-mono)",
						fontSize: "0.72rem",
						color: "var(--color-muted)"
					},
					children: [/* @__PURE__ */ jsx("span", { children: "↑↓ Navigate · Enter Open · Esc Close" }), /* @__PURE__ */ jsxs("span", { children: [
						topics.length,
						" Topics · ",
						commands.length,
						" Commands"
					] })]
				})
			]
		})
	})] });
}
// src/utils/cloud-store.js
var LEGACY_LOCAL_KEYS = [
	"gitcamp-completed-topics",
	"gitcamp-practice-lab-v1",
	"gitcamp-arena-v1",
	"gitarena-keep-notes-v1"
];
var state = {
	authenticated: false,
	initialLoaded: false,
	completedTopics: [],
	practiceByLesson: {},
	arenaState: {
		version: 1,
		activeId: null,
		challenges: {}
	},
	notes: []
};
function clearLegacyLocalStorage() {
	if (typeof window === "undefined") return;
	try {
		for (const key of LEGACY_LOCAL_KEYS) localStorage.removeItem(key);
	} catch {}
}
function getCloudStore() {
	return state;
}
function resetCloudStore() {
	state.authenticated = false;
	state.initialLoaded = false;
	state.completedTopics = [];
	state.practiceByLesson = {};
	state.arenaState = {
		version: 1,
		activeId: null,
		challenges: {}
	};
	state.notes = [];
}
function setCloudStoreAuth(authenticated) {
	state.authenticated = Boolean(authenticated);
	if (!state.authenticated) resetCloudStore();
}
function hydrateCloudStore(snapshot) {
	if (!snapshot || typeof snapshot !== "object") return;
	state.initialLoaded = true;
	if (Array.isArray(snapshot.completedTopics)) state.completedTopics = [...snapshot.completedTopics];
	if (snapshot.practiceByLesson && typeof snapshot.practiceByLesson === "object") state.practiceByLesson = { ...snapshot.practiceByLesson };
	if (snapshot.arenaState && typeof snapshot.arenaState === "object") state.arenaState = {
		version: 1,
		activeId: snapshot.arenaState.activeId || null,
		challenges: snapshot.arenaState.challenges && typeof snapshot.arenaState.challenges === "object" ? { ...snapshot.arenaState.challenges } : {}
	};
	if (Array.isArray(snapshot.notes)) state.notes = [...snapshot.notes];
}
var ARENA_SYNC_EVENT = "gitarena-arena-changed";
function loadArenaState() {
	const arena = getCloudStore().arenaState;
	return {
		version: 1,
		activeId: arena?.activeId || null,
		challenges: arena?.challenges && typeof arena.challenges === "object" ? arena.challenges : {}
	};
}
// src/utils/notes-storage.js
var NOTES_EVENT = "gitarena-notes-changed";
var NOTES_OPEN_EVENT = "gitarena-notes-open";
var HIGHLIGHT_NOTE_TITLE = "Note Highlighted";
function parseHighlightNote(note) {
	const raw = String(note?.content || "");
	const match = raw.match(/^«([\s\S]+?)»(?:\s*([\s\S]*))?$/);
	if (match) return {
		isHighlight: true,
		quote: match[1].trim(),
		comment: (match[2] || "").trim()
	};
	return {
		isHighlight: note?.title === HIGHLIGHT_NOTE_TITLE,
		quote: "",
		comment: raw
	};
}
function getHighlightJumpUrl(note) {
	if (!note?.topicSlug || note.topicSlug === "general") return "";
	if (note.topicSlug.startsWith("arena-")) return `/arena?challenge=${note.topicSlug}`;
	const { isHighlight, quote } = parseHighlightNote(note);
	if (isHighlight && quote) return `/topics/${note.topicSlug}?highlight=${encodeURIComponent(quote)}`;
	return `/topics/${note.topicSlug}`;
}
function promptSignIn(reason) {
	if (typeof window === "undefined") return;
	window.dispatchEvent(new CustomEvent(AUTH_OPEN_EVENT, { detail: { reason } }));
}
function getActiveNotesFromList(items) {
	return (Array.isArray(items) ? items : []).filter((n) => n && !n.deleted).sort((a, b) => {
		if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
		return (b.updatedAt || 0) - (a.updatedAt || 0);
	});
}
function emitNotesUpdate() {
	if (typeof window === "undefined") return;
	window.dispatchEvent(new CustomEvent(NOTES_EVENT, { detail: getActiveNotesFromList(getCloudStore().notes) }));
}
function loadNotes() {
	return getActiveNotesFromList(getCloudStore().notes);
}
function loadAllNotesIncludingDeleted() {
	return getCloudStore().notes || [];
}
function createNote({ topicSlug = "general", title = "", content = "", imageData = "", color = "default", pinned = false }) {
	const store = getCloudStore();
	if (!store.authenticated) {
		promptSignIn("سجل دخول بحسابك عشان تحفظ الـ Notes في قاعدة البيانات.");
		return null;
	}
	const note = {
		id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
		topicSlug: topicSlug || "general",
		title: title.trim() || "Untitled Note",
		content: content.trim(),
		imageData: imageData || "",
		color,
		pinned: Boolean(pinned),
		updatedAt: Date.now(),
		deleted: false
	};
	store.notes = [note, ...store.notes];
	emitNotesUpdate();
	return note;
}
function updateNote(id, patch) {
	const store = getCloudStore();
	if (!store.authenticated) {
		promptSignIn("سجل دخول بحسابك عشان تعدل الـ Notes في قاعدة البيانات.");
		return null;
	}
	let updated = null;
	store.notes = store.notes.map((item) => {
		if (item.id !== id) return item;
		updated = {
			...item,
			...patch,
			updatedAt: Date.now()
		};
		return updated;
	});
	emitNotesUpdate();
	return updated;
}
function deleteNote(id) {
	const store = getCloudStore();
	if (!store.authenticated) {
		promptSignIn("سجل دخول بحسابك عشان تعدل الـ Notes.");
		return;
	}
	store.notes = store.notes.map((item) => item.id === id ? {
		...item,
		deleted: true,
		updatedAt: Date.now()
	} : item);
	emitNotesUpdate();
}
function openKeepNotes(detail = {}) {
	if (typeof window === "undefined") return;
	window.dispatchEvent(new CustomEvent(NOTES_OPEN_EVENT, { detail }));
}
function compressNoteImage(file, maxWidth = 900, quality = .78) {
	return new Promise((resolve, reject) => {
		if (!file || !file.type.startsWith("image/")) {
			reject(/* @__PURE__ */ new Error("Please choose a valid image file."));
			return;
		}
		const reader = new FileReader();
		reader.onload = () => {
			const img = new Image();
			img.onload = () => {
				const scale = img.width > maxWidth ? maxWidth / img.width : 1;
				const canvas = document.createElement("canvas");
				canvas.width = Math.round(img.width * scale);
				canvas.height = Math.round(img.height * scale);
				canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
				resolve(canvas.toDataURL("image/webp", quality));
			};
			img.onerror = () => reject(/* @__PURE__ */ new Error("Could not process image."));
			img.src = String(reader.result || "");
		};
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Could not read file."));
		reader.readAsDataURL(file);
	});
}
function loadAllPracticeData() {
	return {
		version: 1,
		byLesson: getCloudStore().practiceByLesson || {}
	};
}
// src/utils/progress.js
var PROGRESS_EVENT = "gitcamp-progress-changed";
function getCompletedSlugs() {
	return getCloudStore().completedTopics;
}
// src/utils/sync-client.js
var AUTH_EVENT = "gitarena-auth-changed";
var AUTH_OPEN_EVENT = "gitarena-auth-open";
var PRACTICE_SYNC_EVENT = "gitarena-practice-changed";
var currentAuthState = {
	checked: false,
	authenticated: false,
	user: null,
	syncing: false,
	lastSyncedAt: null
};
var syncTimer = null;
var listenersBound = false;
var isApplyingSnapshot = false;
var localMutationSeq = 0;
var syncInFlight = null;
var lastFocusSyncAt = 0;
function getAuthState() {
	return currentAuthState;
}
function setAuthState(patch) {
	currentAuthState = {
		...currentAuthState,
		...patch
	};
	setCloudStoreAuth(currentAuthState.authenticated);
	if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(AUTH_EVENT, { detail: currentAuthState }));
}
function updateAuthUser(userPatch) {
	if (!currentAuthState.user) return;
	setAuthState({ user: {
		...currentAuthState.user,
		...userPatch
	} });
}
function openAuthModal(reason = "") {
	if (typeof window === "undefined") return;
	window.dispatchEvent(new CustomEvent(AUTH_OPEN_EVENT, { detail: { reason } }));
}
function applyServerSnapshot(snapshot) {
	if (typeof window === "undefined" || !snapshot) return;
	isApplyingSnapshot = true;
	try {
		hydrateCloudStore(snapshot);
		window.dispatchEvent(new CustomEvent(NOTES_EVENT, { detail: (getCloudStore().notes || []).filter((n) => n && !n.deleted) }));
		window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: getCloudStore().completedTopics }));
		window.dispatchEvent(new CustomEvent(PRACTICE_SYNC_EVENT, { detail: getCloudStore().practiceByLesson }));
		window.dispatchEvent(new CustomEvent(ARENA_SYNC_EVENT, { detail: getCloudStore().arenaState }));
	} finally {
		isApplyingSnapshot = false;
	}
}
async function fetchFromCloud() {
	if (typeof window === "undefined") return null;
	setAuthState({ syncing: true });
	try {
		const res = await fetch("/api/sync", { method: "GET" });
		if (!res.ok) {
			if (res.status === 401) setAuthState({
				checked: true,
				authenticated: false,
				user: null,
				syncing: false
			});
			else setAuthState({ syncing: false });
			return null;
		}
		const data = await res.json();
		if (data?.ok) {
			applyServerSnapshot(data);
			setAuthState({
				checked: true,
				authenticated: true,
				user: data.user || currentAuthState.user,
				syncing: false,
				lastSyncedAt: Date.now()
			});
		} else setAuthState({ syncing: false });
		return data;
	} catch {
		setAuthState({ syncing: false });
		return null;
	}
}
async function syncWithCloud(syncMode = "replace") {
	if (typeof window === "undefined") return null;
	if (syncMode === "pull") return fetchFromCloud();
	if (!getCloudStore().initialLoaded) return fetchFromCloud();
	if (syncInFlight) try {
		await syncInFlight;
	} catch {}
	const run = async () => {
		const startSeq = localMutationSeq;
		setAuthState({ syncing: true });
		try {
			const payload = {
				syncMode,
				explicitArenaReset: true,
				notes: loadAllNotesIncludingDeleted(),
				completedTopics: getCompletedSlugs(),
				practiceByLesson: loadAllPracticeData().byLesson || {},
				arenaState: loadArenaState()
			};
			const res = await fetch("/api/sync", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				keepalive: true,
				body: JSON.stringify(payload)
			});
			if (!res.ok) {
				if (res.status === 401) setAuthState({
					authenticated: false,
					user: null,
					syncing: false
				});
				else setAuthState({ syncing: false });
				return null;
			}
			const data = await res.json();
			if (data?.ok) {
				if (localMutationSeq === startSeq) applyServerSnapshot(data);
				else setTimeout(() => syncWithCloud("replace"), 80);
				setAuthState({
					checked: true,
					authenticated: true,
					user: data.user || currentAuthState.user,
					syncing: false,
					lastSyncedAt: Date.now()
				});
			} else setAuthState({ syncing: false });
			return data;
		} catch {
			setAuthState({ syncing: false });
			return null;
		}
	};
	syncInFlight = run();
	try {
		return await syncInFlight;
	} finally {
		syncInFlight = null;
	}
}
function scheduleBackgroundSync(immediate = false) {
	if (typeof window === "undefined" || isApplyingSnapshot) return;
	localMutationSeq += 1;
	if (!currentAuthState.authenticated) return;
	if (syncTimer) clearTimeout(syncTimer);
	if (immediate) {
		syncWithCloud("replace");
		return;
	}
	syncTimer = setTimeout(() => {
		syncWithCloud("replace");
	}, 350);
}
async function initAuthAndSync() {
	if (typeof window === "undefined") return;
	clearLegacyLocalStorage();
	bindSyncListeners();
	if (currentAuthState.checked) return;
	try {
		const res = await fetch("/api/auth/me");
		if (!res.ok) {
			setAuthState({
				checked: true,
				authenticated: false,
				user: null
			});
			return;
		}
		const data = await res.json();
		if (data?.authenticated && data.user) {
			setAuthState({
				checked: true,
				authenticated: true,
				user: data.user
			});
			await fetchFromCloud();
		} else setAuthState({
			checked: true,
			authenticated: false,
			user: null
		});
	} catch {
		setAuthState({
			checked: true,
			authenticated: false,
			user: null
		});
	}
}
async function logoutAccount() {
	if (typeof window === "undefined") return;
	try {
		await fetch("/api/auth/logout", { method: "POST" });
	} catch {}
	resetCloudStore();
	clearLegacyLocalStorage();
	setAuthState({
		checked: true,
		authenticated: false,
		user: null,
		syncing: false
	});
	window.dispatchEvent(new CustomEvent(NOTES_EVENT, { detail: [] }));
	window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: [] }));
	window.dispatchEvent(new CustomEvent(PRACTICE_SYNC_EVENT, { detail: {} }));
	window.dispatchEvent(new CustomEvent(ARENA_SYNC_EVENT, { detail: {
		version: 1,
		activeId: null,
		challenges: {}
	} }));
	if (window.location.pathname.startsWith("/profile")) window.location.href = "/";
}
function bindSyncListeners() {
	if (listenersBound || typeof window === "undefined") return;
	listenersBound = true;
	window.addEventListener(NOTES_EVENT, () => scheduleBackgroundSync(false));
	window.addEventListener(PROGRESS_EVENT, () => scheduleBackgroundSync(true));
	window.addEventListener(PRACTICE_SYNC_EVENT, () => scheduleBackgroundSync(true));
	window.addEventListener(ARENA_SYNC_EVENT, () => scheduleBackgroundSync(true));
	document.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "visible" && currentAuthState.authenticated) {
			const now = Date.now();
			if (now - lastFocusSyncAt > 8e3) {
				lastFocusSyncAt = now;
				fetchFromCloud();
			}
		}
	});
}
// src/components/AuthModal.jsx
var PENDING_OTP_KEY = "gitarena-pending-otp-v1";
function savePendingOtp(email) {
	if (typeof window === "undefined") return;
	try {
		sessionStorage.setItem(PENDING_OTP_KEY, JSON.stringify({
			email,
			expiresAt: Date.now() + 6e5,
			cooldownUntil: Date.now() + 6e4
		}));
	} catch {}
}
function loadPendingOtp() {
	if (typeof window === "undefined") return null;
	try {
		const raw = sessionStorage.getItem(PENDING_OTP_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed?.email || !parsed?.expiresAt || Date.now() > parsed.expiresAt) {
			sessionStorage.removeItem(PENDING_OTP_KEY);
			return null;
		}
		return parsed;
	} catch {
		return null;
	}
}
function clearPendingOtp() {
	if (typeof window === "undefined") return;
	try {
		sessionStorage.removeItem(PENDING_OTP_KEY);
	} catch {}
}
function AuthModal() {
	const [open, setOpen] = useState(false);
	const [reason, setReason] = useState("");
	const [auth, setAuth] = useState({
		authenticated: false,
		user: null,
		syncing: false
	});
	const [step, setStep] = useState("email");
	const [email, setEmail] = useState("");
	const [code, setCode] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [info, setInfo] = useState("");
	const [cooldown, setCooldown] = useState(0);
	const otpRefs = useRef([]);
	useEffect(() => {
		setAuth(getAuthState());
		const pending = loadPendingOtp();
		if (pending && !getAuthState().authenticated) {
			setEmail(pending.email);
			setStep("code");
			const rem = Math.max(0, Math.ceil((pending.cooldownUntil - Date.now()) / 1e3));
			setCooldown(rem);
			setInfo(`We sent a 6-digit code to ${pending.email}`);
		}
		const onAuth = (e) => setAuth(e.detail || getAuthState());
		const onOpen = (e) => {
			setReason(e.detail?.reason || "");
			setError("");
			const activePending = loadPendingOtp();
			if (activePending && !getAuthState().authenticated) {
				setEmail(activePending.email);
				setStep("code");
				const rem = Math.max(0, Math.ceil((activePending.cooldownUntil - Date.now()) / 1e3));
				setCooldown(rem);
				setInfo(`We sent a 6-digit code to ${activePending.email}`);
			} else setInfo("");
			setOpen(true);
		};
		window.addEventListener(AUTH_EVENT, onAuth);
		window.addEventListener(AUTH_OPEN_EVENT, onOpen);
		return () => {
			window.removeEventListener(AUTH_EVENT, onAuth);
			window.removeEventListener(AUTH_OPEN_EVENT, onOpen);
		};
	}, []);
	useEffect(() => {
		if (cooldown <= 0) return;
		const t = setTimeout(() => setCooldown((c) => Math.max(0, c - 1)), 1e3);
		return () => clearTimeout(t);
	}, [cooldown]);
	useEffect(() => {
		if (!open) return;
		const scrollY = window.scrollY;
		const prevHtmlOverflow = document.documentElement.style.overflow;
		const prevBodyOverflow = document.body.style.overflow;
		const prevBodyPos = document.body.style.position;
		const prevBodyTop = document.body.style.top;
		const prevBodyWidth = document.body.style.width;
		document.documentElement.style.overflow = "hidden";
		document.body.style.overflow = "hidden";
		document.body.style.position = "fixed";
		document.body.style.top = `-${scrollY}px`;
		document.body.style.width = "100%";
		document.body.classList.add("ga-modal-open");
		const onKey = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.documentElement.style.overflow = prevHtmlOverflow;
			document.body.style.overflow = prevBodyOverflow;
			document.body.style.position = prevBodyPos;
			document.body.style.top = prevBodyTop;
			document.body.style.width = prevBodyWidth;
			document.body.classList.remove("ga-modal-open");
			window.scrollTo(0, scrollY);
			window.removeEventListener("keydown", onKey);
		};
	}, [open]);
	if (!open || typeof document === "undefined") return null;
	async function handleSendOtp(e) {
		e?.preventDefault();
		setError("");
		setInfo("");
		const trimmed = email.trim().toLowerCase();
		if (!trimmed || !trimmed.includes("@")) {
			setError("Enter a valid email address.");
			return;
		}
		setLoading(true);
		try {
			const res = await fetch("/api/auth/send-otp", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email: trimmed })
			});
			const data = await res.json().catch(() => ({}));
			if (!res.ok || !data.ok) {
				if (data.retryAfterSeconds) setCooldown(data.retryAfterSeconds);
				setError(data.error || "Could not send verification code.");
			} else {
				setEmail(trimmed);
				setStep("code");
				setCooldown(60);
				savePendingOtp(trimmed);
				if (data.devMode && data.devCode) setInfo(`Local dev mode code: ${data.devCode}`);
				else setInfo(`We sent a 6-digit code to ${trimmed}`);
			}
		} catch {
			setError("Network error. Please try again.");
		} finally {
			setLoading(false);
		}
	}
	async function handleVerifyOtp(e) {
		e.preventDefault();
		setError("");
		const cleanCode = code.replace(/\D/g, "").slice(0, 6);
		if (cleanCode.length !== 6) {
			setError("Enter the 6-digit verification code.");
			return;
		}
		setLoading(true);
		try {
			const res = await fetch("/api/auth/verify-otp", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					email: email.trim().toLowerCase(),
					code: cleanCode
				})
			});
			const data = await res.json().catch(() => ({}));
			if (!res.ok || !data.ok) setError(data.error || "Invalid or expired code.");
			else {
				clearPendingOtp();
				await syncWithCloud("pull");
				setCode("");
				setStep("email");
				setOpen(false);
			}
		} catch {
			setError("Network error. Please try again.");
		} finally {
			setLoading(false);
		}
	}
	return createPortal(/* @__PURE__ */ jsx("div", {
		className: "ga-modal-backdrop",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Sign in to sync your progress",
		onWheel: (e) => {
			if (e.target === e.currentTarget) e.preventDefault();
		},
		onTouchMove: (e) => {
			if (e.target === e.currentTarget) e.preventDefault();
		},
		onClick: (e) => {
			if (e.target === e.currentTarget) setOpen(false);
		},
		children: /* @__PURE__ */ jsxs("div", {
			className: "brutal-card ga-auth-modal",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "ga-modal-header",
				children: [/* @__PURE__ */ jsxs("div", {
					style: {
						display: "flex",
						alignItems: "center",
						gap: "0.5rem"
					},
					children: [/* @__PURE__ */ jsx(Cloud, {
						size: 18,
						strokeWidth: 2.5,
						style: { color: "var(--color-accent-primary)" }
					}), /* @__PURE__ */ jsx("span", { children: auth.authenticated ? "Account & Cloud Sync" : "Sign in with Email" })]
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "ga-icon-close",
					onClick: () => setOpen(false),
					"aria-label": "Close modal",
					children: /* @__PURE__ */ jsx(X, {
						size: 17,
						strokeWidth: 2.5
					})
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "ga-modal-body",
				children: auth.authenticated && auth.user ? /* @__PURE__ */ jsxs("div", {
					className: "ga-auth-signed",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "ga-auth-status-box",
						children: [/* @__PURE__ */ jsx(CheckCircle2, {
							size: 18,
							strokeWidth: 2.5,
							style: {
								color: "#16a34a",
								flexShrink: 0
							}
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
							className: "ga-auth-email",
							children: auth.user.email
						}), /* @__PURE__ */ jsx("div", {
							className: "ga-auth-sub",
							children: "Keep Notes, topic progress, and GitLabs scores are synced."
						})] })]
					}), /* @__PURE__ */ jsxs("div", {
						className: "ga-auth-actions-row",
						children: [/* @__PURE__ */ jsxs("button", {
							type: "button",
							className: "brutal-btn brutal-btn-secondary",
							onClick: () => syncWithCloud("merge"),
							disabled: auth.syncing,
							children: [/* @__PURE__ */ jsx(RefreshCw, {
								size: 15,
								strokeWidth: 2.4
							}), /* @__PURE__ */ jsx("span", { children: auth.syncing ? "Syncing..." : "Sync Now" })]
						}), /* @__PURE__ */ jsxs("button", {
							type: "button",
							className: "brutal-btn",
							onClick: async () => {
								await logoutAccount();
								setOpen(false);
							},
							children: [/* @__PURE__ */ jsx(LogOut, {
								size: 15,
								strokeWidth: 2.4
							}), /* @__PURE__ */ jsx("span", { children: "Sign Out" })]
						})]
					})]
				}) : step === "email" ? /* @__PURE__ */ jsxs("form", {
					onSubmit: handleSendOtp,
					className: "ga-auth-form",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "ga-auth-desc",
							children: reason || "Sign in once to sync your Keep Notes, lesson progress, and GitLabs scores across devices."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "ga-oauth-stack",
							children: [/* @__PURE__ */ jsxs("a", {
								href: `/api/auth/oauth/google?next=${encodeURIComponent(typeof window !== "undefined" ? window.location.pathname : "/")}`,
								className: "brutal-btn ga-oauth-btn",
								children: [/* @__PURE__ */ jsxs("svg", {
									width: "17",
									height: "17",
									viewBox: "0 0 24 24",
									"aria-hidden": "true",
									children: [
										/* @__PURE__ */ jsx("path", {
											fill: "#4285F4",
											d: "M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
										}),
										/* @__PURE__ */ jsx("path", {
											fill: "#34A853",
											d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
										}),
										/* @__PURE__ */ jsx("path", {
											fill: "#FBBC05",
											d: "M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
										}),
										/* @__PURE__ */ jsx("path", {
											fill: "#EA4335",
											d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
										})
									]
								}), /* @__PURE__ */ jsx("span", { children: "Continue with Google" })]
							}), /* @__PURE__ */ jsxs("a", {
								href: `/api/auth/oauth/github?next=${encodeURIComponent(typeof window !== "undefined" ? window.location.pathname : "/")}`,
								className: "brutal-btn ga-oauth-btn",
								children: [/* @__PURE__ */ jsx("svg", {
									width: "17",
									height: "17",
									viewBox: "0 0 24 24",
									fill: "currentColor",
									"aria-hidden": "true",
									children: /* @__PURE__ */ jsx("path", { d: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" })
								}), /* @__PURE__ */ jsx("span", { children: "Continue with GitHub" })]
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "ga-oauth-divider",
							children: /* @__PURE__ */ jsx("span", { children: "or with email code" })
						}),
						/* @__PURE__ */ jsx("label", {
							className: "ga-field-label",
							htmlFor: "ga-auth-email-input",
							children: "Email Address"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "ga-input-wrap",
							children: [/* @__PURE__ */ jsx(Mail, {
								size: 16,
								strokeWidth: 2.3,
								style: {
									color: "var(--color-muted)",
									flexShrink: 0
								}
							}), /* @__PURE__ */ jsx("input", {
								id: "ga-auth-email-input",
								type: "email",
								required: true,
								autoFocus: true,
								value: email,
								onChange: (e) => setEmail(e.target.value),
								placeholder: "you@example.com",
								className: "ga-text-input"
							})]
						}),
						error && /* @__PURE__ */ jsx("div", {
							className: "ga-form-error",
							children: error
						}),
						/* @__PURE__ */ jsx("button", {
							type: "submit",
							className: "brutal-btn brutal-btn-primary ga-full-btn",
							disabled: loading,
							children: loading ? "Signing In..." : "Sign In"
						})
					]
				}) : /* @__PURE__ */ jsxs("form", {
					onSubmit: handleVerifyOtp,
					className: "ga-auth-form",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "ga-otp-banner",
							children: [/* @__PURE__ */ jsx(ShieldCheck, {
								size: 17,
								strokeWidth: 2.4,
								style: {
									color: "var(--color-accent-primary)",
									flexShrink: 0
								}
							}), /* @__PURE__ */ jsx("span", { children: info })]
						}),
						/* @__PURE__ */ jsx("label", {
							className: "ga-field-label",
							htmlFor: "ga-auth-otp-0",
							children: "6-Digit Verification Code"
						}),
						/* @__PURE__ */ jsx("div", {
							className: "ga-otp-cards",
							onPaste: (e) => {
								const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
								if (!pasted) return;
								e.preventDefault();
								setCode(pasted);
								const focusIdx = Math.min(pasted.length, 5);
								otpRefs.current[focusIdx]?.focus();
							},
							children: [
								0,
								1,
								2,
								3,
								4,
								5
							].map((idx) => {
								const digit = code[idx] || "";
								return /* @__PURE__ */ jsx("input", {
									id: `ga-auth-otp-${idx}`,
									ref: (el) => {
										otpRefs.current[idx] = el;
									},
									type: "text",
									inputMode: "numeric",
									autoComplete: idx === 0 ? "one-time-code" : "off",
									maxLength: 1,
									autoFocus: idx === 0,
									value: digit,
									"aria-label": `Digit ${idx + 1}`,
									className: `ga-otp-card ${digit ? "is-filled" : ""}`,
									onChange: (e) => {
										const val = e.target.value.replace(/\D/g, "").slice(-1);
										const chars = Array.from({ length: 6 }, (_, i) => code[i] || "");
										chars[idx] = val;
										const next = chars.join("").slice(0, 6);
										setCode(next);
										if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
									},
									onKeyDown: (e) => {
										if (e.key === "Backspace" && !digit && idx > 0) {
											e.preventDefault();
											const chars = Array.from({ length: 6 }, (_, i) => code[i] || "");
											chars[idx - 1] = "";
											setCode(chars.join(""));
											otpRefs.current[idx - 1]?.focus();
										} else if (e.key === "ArrowLeft" && idx > 0) {
											e.preventDefault();
											otpRefs.current[idx - 1]?.focus();
										} else if (e.key === "ArrowRight" && idx < 5) {
											e.preventDefault();
											otpRefs.current[idx + 1]?.focus();
										}
									}
								}, idx);
							})
						}),
						error && /* @__PURE__ */ jsx("div", {
							className: "ga-form-error",
							children: error
						}),
						/* @__PURE__ */ jsx("button", {
							type: "submit",
							className: "brutal-btn brutal-btn-primary ga-full-btn",
							disabled: loading || code.length !== 6,
							children: loading ? "Verifying..." : "Verify & Sync Account"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "ga-otp-footer-links",
							children: [/* @__PURE__ */ jsx("button", {
								type: "button",
								className: "ga-link-btn",
								onClick: () => {
									clearPendingOtp();
									setStep("email");
									setCode("");
									setError("");
								},
								children: "Change email"
							}), /* @__PURE__ */ jsx("button", {
								type: "button",
								className: "ga-link-btn",
								disabled: cooldown > 0 || loading,
								onClick: () => handleSendOtp(),
								children: cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"
							})]
						})
					]
				})
			})]
		})
	}), document.body);
}
// src/components/CourseCompleteModal.jsx
var CELEBRATED_KEY = "gitarena-course-complete-prompted-v1";
function CourseCompleteModal({ totalTopics = 18 }) {
	const [open, setOpen] = useState(false);
	const prevCountRef = useRef(null);
	useEffect(() => {
		prevCountRef.current = getCompletedSlugs().length;
		const onProgress = (e) => {
			const slugs = Array.isArray(e.detail) ? e.detail : getCompletedSlugs();
			const prevCount = prevCountRef.current ?? 0;
			prevCountRef.current = slugs.length;
			if (prevCount < totalTopics && slugs.length >= totalTopics) {
				if (!sessionStorage.getItem(CELEBRATED_KEY) && !window.location.pathname.startsWith("/certificate")) {
					sessionStorage.setItem(CELEBRATED_KEY, "1");
					setOpen(true);
				}
			}
		};
		window.addEventListener(PROGRESS_EVENT, onProgress);
		return () => window.removeEventListener(PROGRESS_EVENT, onProgress);
	}, [totalTopics]);
	useEffect(() => {
		if (!open) return void 0;
		document.body.classList.add("ga-modal-open");
		const onKey = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.classList.remove("ga-modal-open");
			window.removeEventListener("keydown", onKey);
		};
	}, [open]);
	if (!open || typeof document === "undefined") return null;
	return createPortal(/* @__PURE__ */ jsx("div", {
		className: "ga-modal-backdrop",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Course Completed — Claim Your Certificate",
		onClick: (e) => {
			if (e.target === e.currentTarget) setOpen(false);
		},
		children: /* @__PURE__ */ jsxs("div", {
			className: "brutal-card cert-complete-modal",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "ga-modal-header",
				children: [/* @__PURE__ */ jsxs("div", {
					style: {
						display: "flex",
						alignItems: "center",
						gap: "0.5rem"
					},
					children: [/* @__PURE__ */ jsx(Sparkles, {
						size: 18,
						strokeWidth: 2.5,
						style: { color: "var(--color-accent-primary)" }
					}), /* @__PURE__ */ jsx("span", { children: "Course Complete!" })]
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "ga-icon-close",
					onClick: () => setOpen(false),
					"aria-label": "Close modal",
					children: /* @__PURE__ */ jsx(X, {
						size: 17,
						strokeWidth: 2.5
					})
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "cert-complete-body",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "cert-complete-trophy",
						children: /* @__PURE__ */ jsx(Award, {
							size: 36,
							strokeWidth: 2.4
						})
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "rtl-text",
						children: "ألف مبروك! خلّصت كورس Git & GitHub بالكامل 🎉"
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "rtl-text",
						children: [
							"أتممت جميع الدروس الـ ",
							totalTopics,
							" بنجاح. دلوقتي تقدر تنتقل لصفحة استلام الشهادة وتكتب اسمك اللي تحب يظهر عليها."
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "cert-complete-actions",
						children: [/* @__PURE__ */ jsxs("a", {
							href: "/certificate",
							className: "brutal-btn brutal-btn-primary",
							children: [/* @__PURE__ */ jsx("span", { children: "انتقل لصفحة استلام الشهادة" }), /* @__PURE__ */ jsx(ArrowRight, {
								size: 16,
								strokeWidth: 2.5
							})]
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							className: "brutal-btn brutal-btn-secondary",
							onClick: () => setOpen(false),
							children: "بعدين"
						})]
					})
				]
			})]
		})
	}), document.body);
}
// src/components/TopicDropdown.jsx
function TopicDropdown({ value, onChange, options = [], ariaLabel = "Select option", compact = false, dropUp = false }) {
	const [open, setOpen] = useState(false);
	const rootRef = useRef(null);
	useEffect(() => {
		if (!open) return;
		const onPointerDown = (e) => {
			if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
		};
		const onKeyDown = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		window.addEventListener("mousedown", onPointerDown);
		window.addEventListener("keydown", onKeyDown);
		return () => {
			window.removeEventListener("mousedown", onPointerDown);
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [open]);
	const selected = options.find((opt) => opt.value === value) || options[0];
	return /* @__PURE__ */ jsxs("div", {
		ref: rootRef,
		className: `kn-dd ${compact ? "is-compact" : ""} ${dropUp ? "is-dropup" : ""} ${open ? "is-open" : ""}`,
		children: [/* @__PURE__ */ jsxs("button", {
			type: "button",
			className: "kn-dd-trigger",
			"aria-haspopup": "listbox",
			"aria-expanded": open,
			"aria-label": ariaLabel,
			onClick: () => setOpen((v) => !v),
			children: [/* @__PURE__ */ jsx("span", {
				className: "kn-dd-value",
				children: selected ? selected.label : "Select"
			}), /* @__PURE__ */ jsx(ChevronDown, {
				size: 15,
				strokeWidth: 2.5,
				className: "kn-dd-chevron"
			})]
		}), open && /* @__PURE__ */ jsx("ul", {
			className: "kn-dd-menu",
			role: "listbox",
			"aria-label": ariaLabel,
			children: options.map((opt) => {
				const active = opt.value === value;
				return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("button", {
					type: "button",
					role: "option",
					"aria-selected": active,
					className: `kn-dd-option ${active ? "is-active" : ""}`,
					onClick: () => {
						onChange(opt.value);
						setOpen(false);
					},
					children: [/* @__PURE__ */ jsx("span", {
						className: "kn-dd-opt-label",
						children: opt.label
					}), active && /* @__PURE__ */ jsx(Check, {
						size: 14,
						strokeWidth: 2.8,
						className: "kn-dd-check"
					})]
				}) }, opt.value);
			})
		})]
	});
}
// src/components/NoteRichContent.jsx
var IMAGE_MARKER = "[[IMAGE]]";
var ARABIC_RE = /[\u0600-\u06FF]/;
var STANDARD_GIT_SUBCOMMANDS = [
	"init",
	"clone",
	"status",
	"add",
	"commit",
	"push",
	"pull",
	"fetch",
	"branch",
	"checkout",
	"switch",
	"merge",
	"rebase",
	"stash",
	"tag",
	"log",
	"diff",
	"reset",
	"revert",
	"restore",
	"remote",
	"config",
	"show",
	"blame",
	"cherry-pick",
	"bisect",
	"rm",
	"mv",
	"clean",
	"reflog",
	"submodule",
	"worktree",
	"shortlog",
	"describe",
	"archive",
	"help",
	"version",
	"--version",
	"-v",
	"grep",
	"rev-parse",
	"ls-files",
	"gc",
	"fsck"
];
var KNOWN_GH_SUBCOMMANDS = /* @__PURE__ */ new Set([
	"pr",
	"issue",
	"repo",
	"auth",
	"clone",
	"gist",
	"release",
	"run",
	"workflow",
	"status",
	"browse",
	"api",
	"--version",
	"version"
]);
var KNOWN_NPM_TOOLS = /* @__PURE__ */ new Set([
	"npm",
	"npx",
	"yarn",
	"pnpm",
	"bun"
]);
var KNOWN_SHELL_COMMANDS = /* @__PURE__ */ new Set([
	"cd",
	"mkdir",
	"rmdir",
	"ls",
	"dir",
	"pwd",
	"rm",
	"cp",
	"mv",
	"touch",
	"cat",
	"echo",
	"grep",
	"rg",
	"curl",
	"ssh",
	"ssh-keygen",
	"scp",
	"wrangler",
	"node",
	"clear"
]);
var KNOWN_GIT_SUBCOMMANDS = (() => {
	const set = new Set(STANDARD_GIT_SUBCOMMANDS);
	try {
		for (const entry of getAllCommands()) {
			const parts = String(entry?.command || "").trim().split(/\s+/);
			if (parts[0]?.toLowerCase() === "git" && parts[1]) set.add(parts[1].toLowerCase());
		}
	} catch {}
	return set;
})();
function isCommandLine(rawLine) {
	const trimmed = String(rawLine || "").trim();
	if (!trimmed || trimmed === IMAGE_MARKER) return false;
	if (trimmed.startsWith("$ ") && trimmed.length > 2) return true;
	if (trimmed.startsWith("`") && trimmed.endsWith("`") && trimmed.length > 2 && !trimmed.slice(1, -1).includes("`")) {
		const inner = trimmed.slice(1, -1).trim();
		if (!ARABIC_RE.test(inner) && inner.length <= 140) return true;
	}
	if (ARABIC_RE.test(trimmed)) return false;
	const tokens = trimmed.split(/\s+/);
	const head = (tokens[0] || "").toLowerCase();
	const sub = (tokens[1] || "").toLowerCase();
	if (head === "git") return Boolean(sub && KNOWN_GIT_SUBCOMMANDS.has(sub));
	if (head === "gh") return Boolean(sub && KNOWN_GH_SUBCOMMANDS.has(sub));
	if (KNOWN_NPM_TOOLS.has(head)) return tokens.length >= 2;
	if (KNOWN_SHELL_COMMANDS.has(head)) return true;
	return false;
}
function stripCommandPrefix(rawLine) {
	let s = String(rawLine || "").trim();
	if (s.startsWith("`") && s.endsWith("`") && s.length > 2) s = s.slice(1, -1).trim();
	if (s.startsWith("$ ")) s = s.slice(2).trim();
	return s;
}
function CommandField({ command }) {
	const [copied, setCopied] = useState(false);
	function handleCopy(e) {
		e.stopPropagation();
		if (!command || typeof navigator === "undefined") return;
		navigator.clipboard?.writeText(command).then(() => {
			setCopied(true);
			setTimeout(() => setCopied(false), 1400);
		});
	}
	return /* @__PURE__ */ jsxs("div", {
		className: "kn-cmd-field",
		role: "region",
		"aria-label": "Command",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "kn-cmd-prompt",
				"aria-hidden": "true",
				children: "$"
			}),
			/* @__PURE__ */ jsx("code", {
				className: "kn-cmd-text",
				children: command
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				className: "kn-cmd-copy-btn",
				onClick: handleCopy,
				title: copied ? "Copied!" : "Copy command",
				"aria-label": copied ? "Copied command" : "Copy command",
				children: copied ? /* @__PURE__ */ jsx(Check, {
					size: 12,
					strokeWidth: 2.7
				}) : /* @__PURE__ */ jsx(Copy, {
					size: 12,
					strokeWidth: 2.4
				})
			})
		]
	});
}
function renderInlineRich(text) {
	if (!text) return null;
	return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|==[^=]+==|`[^`]+`)/g).map((part, idx) => {
		if (!part) return null;
		if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return /* @__PURE__ */ jsx("strong", { children: part.slice(2, -2) }, idx);
		if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return /* @__PURE__ */ jsx("em", { children: part.slice(1, -1) }, idx);
		if (part.startsWith("==") && part.endsWith("==") && part.length > 4) return /* @__PURE__ */ jsx("mark", {
			className: "kn-highlight",
			children: part.slice(2, -2)
		}, idx);
		if (part.startsWith("`") && part.endsWith("`") && part.length > 2) return /* @__PURE__ */ jsx("code", {
			className: "kn-inline-code",
			children: part.slice(1, -1)
		}, idx);
		return /* @__PURE__ */ jsx("span", { children: part }, idx);
	});
}
function detectCommandsInText(text) {
	if (!text) return [];
	return text.split("\n").filter((line) => isCommandLine(line)).map((line) => stripCommandPrefix(line));
}
function parseBlocks(content, hasImage) {
	const lines = String(content || "").split("\n");
	const blocks = [];
	let inFence = false;
	let fenceLines = [];
	let sawImageMarker = false;
	for (let i = 0; i < lines.length; i += 1) {
		const line = lines[i];
		const trimmed = line.trim();
		if (trimmed === IMAGE_MARKER) {
			if (hasImage && !sawImageMarker) {
				blocks.push({
					type: "image",
					raw: IMAGE_MARKER,
					key: `img-${i}`
				});
				sawImageMarker = true;
			}
			continue;
		}
		if (trimmed.startsWith("```")) {
			if (inFence) {
				const cmdText = fenceLines.join("\n").trim();
				if (cmdText) blocks.push({
					type: "command",
					value: cmdText,
					raw: `\`\`\`\n${cmdText}\n\`\`\``,
					key: `fence-${i}`
				});
				inFence = false;
				fenceLines = [];
			} else {
				inFence = true;
				fenceLines = [];
			}
			continue;
		}
		if (inFence) {
			fenceLines.push(line);
			continue;
		}
		if (isCommandLine(line)) blocks.push({
			type: "command",
			value: stripCommandPrefix(line),
			raw: line,
			key: `cmd-${i}`
		});
		else if (trimmed.startsWith("- ") || trimmed.startsWith("• ")) blocks.push({
			type: "bullet",
			value: trimmed.slice(2),
			raw: line,
			key: `bul-${i}`
		});
		else if (trimmed) blocks.push({
			type: "line",
			value: line,
			raw: line,
			key: `line-${i}`
		});
	}
	if (inFence && fenceLines.length > 0) {
		const cmdText = fenceLines.join("\n").trim();
		blocks.push({
			type: "command",
			value: cmdText,
			raw: `\`\`\`\n${cmdText}\n\`\`\``,
			key: "fence-end"
		});
	}
	if (hasImage && !sawImageMarker) blocks.unshift({
		type: "image",
		raw: IMAGE_MARKER,
		key: "img-top"
	});
	return blocks;
}
function NoteRichContent({ content = "", imageData = "", imageAlt = "Note image", onImageClick, onReorder }) {
	const [dragIdx, setDragIdx] = useState(null);
	const [overIdx, setOverIdx] = useState(null);
	const blocks = parseBlocks(content, Boolean(imageData));
	if (blocks.length === 0) return null;
	const canReorder = typeof onReorder === "function" && blocks.length > 1;
	function handleDrop(targetIdx) {
		if (!canReorder || dragIdx === null || dragIdx === targetIdx) {
			setDragIdx(null);
			setOverIdx(null);
			return;
		}
		const next = [...blocks];
		const [moved] = next.splice(dragIdx, 1);
		next.splice(targetIdx, 0, moved);
		const nextContent = next.map((b) => b.raw).join("\n");
		setDragIdx(null);
		setOverIdx(null);
		onReorder(nextContent);
	}
	return /* @__PURE__ */ jsx("div", {
		className: "kn-rich-content",
		children: blocks.map((block, idx) => {
			return /* @__PURE__ */ jsxs("div", {
				draggable: canReorder,
				onDragStart: (e) => {
					if (!canReorder) return;
					setDragIdx(idx);
					e.dataTransfer.effectAllowed = "move";
					e.dataTransfer.setData("text/plain", String(idx));
				},
				onDragOver: (e) => {
					if (!canReorder || dragIdx === null) return;
					e.preventDefault();
					if (overIdx !== idx) setOverIdx(idx);
				},
				onDrop: (e) => {
					if (!canReorder) return;
					e.preventDefault();
					handleDrop(idx);
				},
				onDragEnd: () => {
					setDragIdx(null);
					setOverIdx(null);
				},
				className: `kn-draggable-block ${canReorder ? "is-movable" : ""} ${dragIdx === idx ? "is-dragging" : ""} ${overIdx === idx && dragIdx !== null && dragIdx !== idx ? "is-drag-over" : ""}`,
				children: [canReorder && /* @__PURE__ */ jsx("span", {
					className: "kn-drag-handle",
					title: "Drag to reorder",
					"aria-hidden": "true",
					children: /* @__PURE__ */ jsx(GripVertical, {
						size: 13,
						strokeWidth: 2.3
					})
				}), /* @__PURE__ */ jsx("div", {
					className: "kn-block-inner",
					children: block.type === "image" ? /* @__PURE__ */ jsx("button", {
						type: "button",
						className: "kn-note-media-frame kn-media-btn",
						onClick: () => onImageClick?.(),
						title: "Click to enlarge or drag to move",
						children: /* @__PURE__ */ jsx("img", {
							src: imageData,
							alt: imageAlt,
							className: "kn-note-media-img"
						})
					}) : block.type === "command" ? /* @__PURE__ */ jsx(CommandField, { command: block.value }) : block.type === "bullet" ? /* @__PURE__ */ jsxs("div", {
						className: "kn-note-bullet",
						children: [/* @__PURE__ */ jsx("span", {
							className: "kn-bullet-dot",
							"aria-hidden": "true",
							children: "•"
						}), /* @__PURE__ */ jsx("span", { children: renderInlineRich(block.value) })]
					}) : /* @__PURE__ */ jsx("div", {
						className: "kn-note-line",
						children: renderInlineRich(block.value)
					})
				})]
			}, block.key);
		})
	});
}
// src/components/NoteEditorTextarea.jsx
function NoteEditorTextarea({ value, onChange, onPaste, rows = 4, placeholder = "Write a note, type a git command (auto-styled), or select text to format..." }) {
	const textareaRef = useRef(null);
	const [selection, setSelection] = useState({
		start: 0,
		end: 0,
		text: ""
	});
	const detectedCommands = useMemo(() => detectCommandsInText(value), [value]);
	function syncSelection() {
		const el = textareaRef.current;
		if (!el) return;
		const start = el.selectionStart || 0;
		const end = el.selectionEnd || 0;
		const text = start < end ? value.slice(start, end) : "";
		setSelection({
			start,
			end,
			text
		});
	}
	function applyFormat(kind) {
		const el = textareaRef.current;
		if (!el) return;
		const start = el.selectionStart ?? selection.start;
		const end = el.selectionEnd ?? selection.end;
		if (start >= end) return;
		const selected = value.slice(start, end);
		let replacement = selected;
		if (kind === "bold") replacement = `**${selected}**`;
		else if (kind === "italic") replacement = `*${selected}*`;
		else if (kind === "highlight") replacement = `==${selected}==`;
		else if (kind === "code") replacement = `\`${selected}\``;
		else if (kind === "command") replacement = selected.split("\n").map((l) => {
			const t = l.trim();
			if (!t) return "";
			return t.startsWith("$ ") ? t : `$ ${t}`;
		}).join("\n");
		else if (kind === "list") replacement = selected.split("\n").map((l) => l.trim() && !l.trim().startsWith("- ") ? `- ${l.trim()}` : l).join("\n");
		onChange(value.slice(0, start) + replacement + value.slice(end));
		requestAnimationFrame(() => {
			if (!textareaRef.current) return;
			textareaRef.current.focus();
			const caret = start + replacement.length;
			textareaRef.current.setSelectionRange(caret, caret);
			setSelection({
				start: caret,
				end: caret,
				text: ""
			});
		});
	}
	const hasSelection = selection.text.trim().length > 0;
	return /* @__PURE__ */ jsxs("div", {
		className: "kn-editor-field-wrap",
		children: [
			hasSelection && /* @__PURE__ */ jsxs("div", {
				className: "kn-selection-toolbar",
				role: "toolbar",
				"aria-label": "Text formatting options",
				onMouseDown: (e) => e.preventDefault(),
				children: [
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						className: "kn-sel-btn",
						onClick: () => applyFormat("bold"),
						title: "Bold",
						"aria-label": "Bold",
						children: [/* @__PURE__ */ jsx(Bold, {
							size: 13,
							strokeWidth: 2.7
						}), /* @__PURE__ */ jsx("span", { children: "Bold" })]
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "kn-sel-btn",
						onClick: () => applyFormat("italic"),
						title: "Italic",
						"aria-label": "Italic",
						children: /* @__PURE__ */ jsx(Italic, {
							size: 13,
							strokeWidth: 2.5
						})
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "kn-sel-btn",
						onClick: () => applyFormat("highlight"),
						title: "Highlight",
						"aria-label": "Highlight",
						children: /* @__PURE__ */ jsx(Highlighter, {
							size: 13,
							strokeWidth: 2.5
						})
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "kn-sel-btn",
						onClick: () => applyFormat("code"),
						title: "Inline Code",
						"aria-label": "Inline Code",
						children: /* @__PURE__ */ jsx(Code, {
							size: 13,
							strokeWidth: 2.5
						})
					}),
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						className: "kn-sel-btn is-cmd",
						onClick: () => applyFormat("command"),
						title: "Format as Command Field",
						"aria-label": "Format as Command Field",
						children: [/* @__PURE__ */ jsx(Terminal, {
							size: 13,
							strokeWidth: 2.5
						}), /* @__PURE__ */ jsx("span", { children: "Command" })]
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						className: "kn-sel-btn",
						onClick: () => applyFormat("list"),
						title: "Bullet List",
						"aria-label": "Bullet List",
						children: /* @__PURE__ */ jsx(List, {
							size: 13,
							strokeWidth: 2.5
						})
					})
				]
			}),
			/* @__PURE__ */ jsx("textarea", {
				ref: textareaRef,
				rows,
				value,
				onChange: (e) => {
					onChange(e.target.value);
					requestAnimationFrame(syncSelection);
				},
				onSelect: syncSelection,
				onKeyUp: syncSelection,
				onMouseUp: syncSelection,
				onPaste,
				placeholder,
				className: "kn-editor-textarea"
			}),
			detectedCommands.length > 0 && /* @__PURE__ */ jsxs("div", {
				className: "kn-cmd-detect-pill",
				"aria-live": "polite",
				children: [/* @__PURE__ */ jsx(Terminal, {
					size: 12,
					strokeWidth: 2.6
				}), /* @__PURE__ */ jsx("span", { children: detectedCommands.length === 1 ? "Command detected — will render as a Command field" : `${detectedCommands.length} commands detected — will render as Command fields` })]
			})
		]
	});
}
// src/components/KeepNotesDrawer.jsx
var NOTE_COLORS = [
	{
		id: "default",
		label: "Paper"
	},
	{
		id: "yellow",
		label: "Amber"
	},
	{
		id: "coral",
		label: "Coral"
	}
];
function KeepNotesDrawer({ topics = [], challenges = [] }) {
	const [open, setOpen] = useState(false);
	const [notes, setNotes] = useState([]);
	const [auth, setAuth] = useState({
		authenticated: false,
		user: null,
		syncing: false
	});
	const [currentSlug, setCurrentSlug] = useState("general");
	const [scope, setScope] = useState("all");
	const [query, setQuery] = useState("");
	const [isComposing, setIsComposing] = useState(false);
	const [editingId, setEditingId] = useState(null);
	const [editingIsHighlight, setEditingIsHighlight] = useState(false);
	const [draftTitle, setDraftTitle] = useState("");
	const [draftContent, setDraftContent] = useState("");
	const [draftImage, setDraftImage] = useState("");
	const [draftColor, setDraftColor] = useState("default");
	const [draftTopic, setDraftTopic] = useState("general");
	const [draftError, setDraftError] = useState("");
	const [lightboxImg, setLightboxImg] = useState("");
	const [visibleCount, setVisibleCount] = useState(4);
	const [expandedIds, setExpandedIds] = useState({});
	const imgInputRef = useRef(null);
	const topicTitlesMap = useMemo(() => {
		const map = {};
		for (const t of topics) map[t.slug] = `${String(t.number).padStart(2, "0")}. ${t.title}`;
		for (const c of challenges) map[c.id] = `GitLabs #${c.code} · ${c.title}`;
		return map;
	}, [topics, challenges]);
	const topicOptions = useMemo(() => [
		{
			value: "general",
			label: "General"
		},
		...topics.map((t) => ({
			value: t.slug,
			label: `Lesson ${String(t.number).padStart(2, "0")} · ${t.title}`
		})),
		...challenges.map((c) => ({
			value: c.id,
			label: `Challenge #${c.code} · ${c.title}`
		}))
	], [topics, challenges]);
	useEffect(() => {
		setNotes(loadNotes());
		setAuth(getAuthState());
		const pathMatch = window.location.pathname.match(/^\/topics\/([^/]+)/);
		let detectedSlug = pathMatch ? pathMatch[1] : "general";
		if (detectedSlug === "general" && window.location.pathname.startsWith("/arena")) try {
			const rawArena = localStorage.getItem("gitcamp-arena-v1");
			const parsedArena = rawArena ? JSON.parse(rawArena) : null;
			if (parsedArena?.activeId) detectedSlug = parsedArena.activeId;
		} catch {}
		setCurrentSlug(detectedSlug);
		setDraftTopic(detectedSlug);
		const onNotes = (e) => setNotes(Array.isArray(e.detail) ? e.detail : loadNotes());
		const onAuth = (e) => setAuth(e.detail || getAuthState());
		const onOpen = (e) => {
			const liveMatch = window.location.pathname.match(/^\/topics\/([^/]+)/);
			const liveSlug = liveMatch ? liveMatch[1] : detectedSlug;
			const targetSlug = e.detail?.topicSlug || liveSlug;
			setCurrentSlug(targetSlug);
			setDraftTopic(targetSlug);
			if (targetSlug !== "general" && e.detail?.scope === "lesson") setScope("lesson");
			setOpen(true);
		};
		window.addEventListener(NOTES_EVENT, onNotes);
		window.addEventListener(AUTH_EVENT, onAuth);
		window.addEventListener(NOTES_OPEN_EVENT, onOpen);
		return () => {
			window.removeEventListener(NOTES_EVENT, onNotes);
			window.removeEventListener(AUTH_EVENT, onAuth);
			window.removeEventListener(NOTES_OPEN_EVENT, onOpen);
		};
	}, []);
	useEffect(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") {
				if (lightboxImg) setLightboxImg("");
				else setOpen(false);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, lightboxImg]);
	const filteredNotes = useMemo(() => {
		const q = query.trim().toLowerCase();
		return notes.filter((n) => {
			if (scope === "lesson" && currentSlug !== "general" && n.topicSlug !== currentSlug) return false;
			if (!q) return true;
			return (n.title || "").toLowerCase().includes(q) || (n.content || "").toLowerCase().includes(q);
		});
	}, [
		notes,
		scope,
		currentSlug,
		query
	]);
	const visibleNotes = useMemo(() => filteredNotes.slice(0, visibleCount), [filteredNotes, visibleCount]);
	useEffect(() => {
		setVisibleCount(4);
	}, [scope, query]);
	function startCreate() {
		setEditingId(null);
		setEditingIsHighlight(false);
		setDraftTitle("");
		setDraftContent("");
		setDraftImage("");
		setDraftColor("default");
		setDraftTopic(currentSlug || "general");
		setDraftError("");
		setIsComposing(true);
	}
	function startEdit(note) {
		const isHl = parseHighlightNote(note).isHighlight;
		setEditingId(note.id);
		setEditingIsHighlight(isHl);
		setDraftTitle(note.title || "");
		setDraftContent(note.content || "");
		setDraftImage(note.imageData || "");
		setDraftColor(isHl ? "mint" : note.color === "mint" ? "default" : note.color || "default");
		setDraftTopic(note.topicSlug || "general");
		setDraftError("");
		setIsComposing(true);
	}
	async function handleImageFile(file) {
		if (!file) return;
		try {
			const compressed = await compressNoteImage(file);
			setDraftImage(compressed);
		} catch {}
	}
	function handleSaveDraft(e) {
		e.preventDefault();
		if (!draftTitle.trim() && !draftContent.trim() && !draftImage) {
			setDraftError("Please write a title, a note, or attach an image before saving.");
			return;
		}
		setDraftError("");
		if (editingId) updateNote(editingId, {
			title: draftTitle.trim() || "Untitled Note",
			content: draftContent.trim(),
			imageData: draftImage,
			color: editingIsHighlight ? "mint" : draftColor,
			topicSlug: draftTopic
		});
		else createNote({
			topicSlug: draftTopic,
			title: draftTitle,
			content: draftContent,
			imageData: draftImage,
			color: draftColor
		});
		setIsComposing(false);
		setEditingId(null);
		setEditingIsHighlight(false);
	}
	if (!open || typeof document === "undefined") return null;
	return createPortal(/* @__PURE__ */ jsxs("div", {
		className: "kn-backdrop",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Keep Notes",
		onClick: (e) => {
			if (e.target === e.currentTarget) setOpen(false);
		},
		children: [/* @__PURE__ */ jsxs("aside", {
			className: "kn-drawer",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "kn-drawer-header",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "kn-drawer-title",
						children: [
							/* @__PURE__ */ jsx(StickyNote, {
								size: 18,
								strokeWidth: 2.5,
								style: { color: "var(--color-accent-primary)" }
							}),
							/* @__PURE__ */ jsx("span", { children: "Keep Notes" }),
							/* @__PURE__ */ jsx("span", {
								className: "kn-count-badge",
								children: notes.length
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "kn-header-actions",
						children: [/* @__PURE__ */ jsx("a", {
							href: "/notes",
							className: "kn-icon-btn",
							title: "Open full Keep Notes page",
							"aria-label": "Open full Keep Notes page",
							children: /* @__PURE__ */ jsx(ExternalLink, {
								size: 15,
								strokeWidth: 2.4
							})
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							className: "kn-icon-btn",
							onClick: () => setOpen(false),
							"aria-label": "Close Keep Notes",
							children: /* @__PURE__ */ jsx(X, {
								size: 17,
								strokeWidth: 2.5
							})
						})]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "kn-toolbar",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "kn-search-box",
						children: [/* @__PURE__ */ jsx(Search, {
							size: 14,
							strokeWidth: 2.3,
							style: { color: "var(--color-muted)" }
						}), /* @__PURE__ */ jsx("input", {
							type: "text",
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "Search notes or commands...",
							className: "kn-search-input"
						})]
					}), /* @__PURE__ */ jsxs("button", {
						type: "button",
						className: "brutal-btn brutal-btn-primary kn-new-btn",
						onClick: startCreate,
						children: [/* @__PURE__ */ jsx(Plus, {
							size: 15,
							strokeWidth: 2.6
						}), /* @__PURE__ */ jsx("span", { children: "New" })]
					})]
				}),
				currentSlug !== "general" && /* @__PURE__ */ jsxs("div", {
					className: "kn-scope-tabs",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						className: `kn-scope-tab ${scope === "lesson" ? "is-active" : ""}`,
						onClick: () => setScope("lesson"),
						children: currentSlug.startsWith("arena-") ? "This Challenge" : "This Lesson"
					}), /* @__PURE__ */ jsxs("button", {
						type: "button",
						className: `kn-scope-tab ${scope === "all" ? "is-active" : ""}`,
						onClick: () => setScope("all"),
						children: [
							"All Notes (",
							notes.length,
							")"
						]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "kn-drawer-body",
					children: [isComposing && /* @__PURE__ */ jsxs("form", {
						onSubmit: handleSaveDraft,
						className: `brutal-card kn-editor kn-color-${draftColor}`,
						children: [
							/* @__PURE__ */ jsx("input", {
								type: "text",
								value: draftTitle,
								onChange: (e) => {
									setDraftTitle(e.target.value);
									if (draftError) setDraftError("");
								},
								placeholder: "Note title...",
								className: "kn-editor-title",
								autoFocus: true
							}),
							/* @__PURE__ */ jsx(NoteEditorTextarea, {
								rows: 4,
								value: draftContent,
								onChange: (val) => {
									setDraftContent(val);
									if (draftError) setDraftError("");
								},
								onPaste: (e) => {
									const item = Array.from(e.clipboardData?.items || []).find((i) => i.type.startsWith("image/"));
									if (item) {
										const f = item.getAsFile();
										if (f) handleImageFile(f);
									}
								}
							}),
							draftImage && /* @__PURE__ */ jsxs("div", {
								className: "kn-editor-img-wrap",
								children: [/* @__PURE__ */ jsx("div", {
									className: "kn-note-media-frame",
									children: /* @__PURE__ */ jsx("img", {
										src: draftImage,
										alt: "Note attachment",
										className: "kn-note-media-img"
									})
								}), /* @__PURE__ */ jsx("button", {
									type: "button",
									className: "kn-img-remove-btn",
									onClick: () => setDraftImage(""),
									"aria-label": "Remove image",
									title: "Remove image",
									children: /* @__PURE__ */ jsx(X, {
										size: 13,
										strokeWidth: 2.6
									})
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "kn-editor-meta",
								children: [/* @__PURE__ */ jsx(TopicDropdown, {
									value: draftTopic,
									onChange: setDraftTopic,
									options: topicOptions,
									ariaLabel: "Select topic",
									compact: true
								}), /* @__PURE__ */ jsxs("div", {
									className: "kn-editor-tools",
									children: [
										/* @__PURE__ */ jsxs("button", {
											type: "button",
											className: "kn-img-attach-btn",
											onClick: () => imgInputRef.current?.click(),
											title: "Attach image",
											"aria-label": "Attach image",
											children: [/* @__PURE__ */ jsx(ImagePlus, {
												size: 14,
												strokeWidth: 2.4
											}), /* @__PURE__ */ jsx("span", { children: "Image" })]
										}),
										/* @__PURE__ */ jsx("input", {
											ref: imgInputRef,
											type: "file",
											accept: "image/*",
											style: { display: "none" },
											onChange: (e) => {
												const file = e.target.files?.[0];
												if (file) handleImageFile(file);
												e.target.value = "";
											}
										}),
										editingIsHighlight ? /* @__PURE__ */ jsx("span", {
											className: "kn-hl-badge",
											children: "NOTE HIGHLIGHTED"
										}) : /* @__PURE__ */ jsx("div", {
											className: "kn-color-dots",
											children: NOTE_COLORS.map((c) => /* @__PURE__ */ jsx("button", {
												type: "button",
												className: `kn-color-dot kn-dot-${c.id} ${draftColor === c.id ? "is-selected" : ""}`,
												onClick: () => setDraftColor(c.id),
												title: c.label,
												"aria-label": c.label
											}, c.id))
										})
									]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "kn-editor-actions",
								children: [/* @__PURE__ */ jsx("button", {
									type: "button",
									className: "brutal-btn kn-sm-btn",
									onClick: () => {
										setIsComposing(false);
										setEditingId(null);
										setEditingIsHighlight(false);
										setDraftError("");
									},
									children: "Cancel"
								}), /* @__PURE__ */ jsxs("button", {
									type: "submit",
									className: "brutal-btn brutal-btn-primary kn-sm-btn",
									children: [/* @__PURE__ */ jsx(Check, {
										size: 14,
										strokeWidth: 2.5
									}), /* @__PURE__ */ jsx("span", { children: "Save" })]
								})]
							}),
							draftError && /* @__PURE__ */ jsx("p", {
								className: "kn-draft-error",
								children: draftError
							})
						]
					}), filteredNotes.length === 0 ? /* @__PURE__ */ jsxs("div", {
						className: "kn-empty",
						children: [/* @__PURE__ */ jsx("p", { children: "No notes match yet." }), /* @__PURE__ */ jsxs("button", {
							type: "button",
							className: "brutal-btn kn-sm-btn",
							onClick: startCreate,
							children: [/* @__PURE__ */ jsx(Plus, {
								size: 14,
								strokeWidth: 2.5
							}), /* @__PURE__ */ jsx("span", { children: "Create Note" })]
						})]
					}) : /* @__PURE__ */ jsxs("div", {
						className: "kn-notes-list",
						children: [visibleNotes.filter((note) => !(isComposing && editingId && note.id === editingId)).map((note) => {
							const isLong = note.content && (note.content.length > 180 || note.content.split("\n").length > 4) || note.imageData && note.content && note.content.length > 60;
							const isExpanded = Boolean(expandedIds[note.id]);
							const hlInfo = parseHighlightNote(note);
							const jumpUrl = getHighlightJumpUrl(note);
							const cardColor = hlInfo.isHighlight ? "mint" : note.color === "mint" ? "default" : note.color || "default";
							return /* @__PURE__ */ jsxs("article", {
								className: `brutal-card kn-note-card kn-color-${cardColor} ${note.pinned ? "is-pinned-card" : ""}`,
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "kn-note-head",
										children: [/* @__PURE__ */ jsxs("div", {
											style: {
												display: "flex",
												alignItems: "center",
												gap: "0.4rem",
												flexWrap: "wrap",
												minWidth: 0
											},
											children: [/* @__PURE__ */ jsx("h4", {
												className: "kn-note-title",
												children: note.title
											}), hlInfo.isHighlight && /* @__PURE__ */ jsx("span", {
												className: "kn-hl-badge",
												children: "NOTE HIGHLIGHTED"
											})]
										}), /* @__PURE__ */ jsxs("div", {
											className: "kn-note-actions",
											children: [
												/* @__PURE__ */ jsx("button", {
													type: "button",
													className: `kn-mini-btn ${note.pinned ? "is-pinned" : ""}`,
													onClick: () => updateNote(note.id, { pinned: !note.pinned }),
													title: note.pinned ? "Unpin" : "Pin to top",
													"aria-label": "Pin note",
													children: /* @__PURE__ */ jsx(Pin, {
														size: 13,
														strokeWidth: 2.4
													})
												}),
												/* @__PURE__ */ jsx("button", {
													type: "button",
													className: "kn-mini-btn",
													onClick: () => startEdit(note),
													title: "Edit note",
													"aria-label": "Edit note",
													children: /* @__PURE__ */ jsx(Pencil, {
														size: 13,
														strokeWidth: 2.4
													})
												}),
												/* @__PURE__ */ jsx("button", {
													type: "button",
													className: "kn-mini-btn kn-del-btn",
													onClick: () => deleteNote(note.id),
													title: "Delete note",
													"aria-label": "Delete note",
													children: /* @__PURE__ */ jsx(Trash2, {
														size: 13,
														strokeWidth: 2.4
													})
												})
											]
										})]
									}),
									(note.imageData || note.content) && /* @__PURE__ */ jsx("div", {
										className: `kn-note-content ${isLong && !isExpanded ? "is-clamped-drawer" : ""}`,
										children: /* @__PURE__ */ jsx(NoteRichContent, {
											content: note.content,
											imageData: note.imageData,
											imageAlt: note.title || "Note image",
											onImageClick: () => setLightboxImg(note.imageData),
											onReorder: (nextContent) => updateNote(note.id, { content: nextContent })
										})
									}),
									isLong && /* @__PURE__ */ jsx("button", {
										type: "button",
										className: "kn-read-more-btn",
										onClick: () => setExpandedIds((prev) => ({
											...prev,
											[note.id]: !prev[note.id]
										})),
										children: isExpanded ? "Show less ↑" : "Read more ↓"
									}),
									/* @__PURE__ */ jsx("div", {
										className: "kn-note-foot",
										children: jumpUrl ? /* @__PURE__ */ jsxs("a", {
											href: jumpUrl,
											className: "kn-note-topic-pill is-link",
											onClick: () => setOpen(false),
											title: hlInfo.isHighlight ? "Go to highlighted line in lesson" : "Open lesson",
											children: [
												topicTitlesMap[note.topicSlug] || note.topicSlug,
												" ",
												hlInfo.isHighlight ? "↗" : ""
											]
										}) : /* @__PURE__ */ jsx("span", {
											className: "kn-note-topic-pill",
											children: "General"
										})
									})
								]
							}, note.id);
						}), filteredNotes.length > visibleCount && /* @__PURE__ */ jsxs("button", {
							type: "button",
							className: "brutal-btn kn-load-more-btn",
							onClick: () => setVisibleCount((c) => c + 4),
							children: [
								"Load More (",
								filteredNotes.length - visibleCount,
								" remaining)"
							]
						})]
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "kn-drawer-footer",
					children: auth.authenticated && auth.user ? /* @__PURE__ */ jsxs("button", {
						type: "button",
						className: "kn-sync-bar is-synced",
						onClick: () => openAuthModal(),
						children: [/* @__PURE__ */ jsx(Cloud, {
							size: 14,
							strokeWidth: 2.4
						}), /* @__PURE__ */ jsxs("span", { children: ["Synced · ", auth.user.email] })]
					}) : /* @__PURE__ */ jsxs("button", {
						type: "button",
						className: "kn-sync-bar",
						onClick: () => openAuthModal("Sign in with your email to sync your Keep Notes across devices."),
						children: [/* @__PURE__ */ jsx(Cloud, {
							size: 14,
							strokeWidth: 2.4
						}), /* @__PURE__ */ jsx("span", { children: "Saved locally · Sign in to sync across devices" })]
					})
				})
			]
		}), lightboxImg && /* @__PURE__ */ jsx("div", {
			className: "kn-lightbox",
			role: "dialog",
			"aria-modal": "true",
			onClick: () => setLightboxImg(""),
			children: /* @__PURE__ */ jsxs("div", {
				className: "kn-lightbox-frame",
				onClick: (e) => e.stopPropagation(),
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					className: "kn-lightbox-close",
					onClick: () => setLightboxImg(""),
					"aria-label": "Close image preview",
					children: /* @__PURE__ */ jsx(X, {
						size: 18,
						strokeWidth: 2.5
					})
				}), /* @__PURE__ */ jsx("img", {
					src: lightboxImg,
					alt: "Full note preview",
					className: "kn-lightbox-img"
				})]
			})
		})]
	}), document.body);
}
// src/components/NavbarAppShell.jsx
function NavbarAppShell({ topics = [], challenges = [], hideNotesButton = false, initialPathname = "/" }) {
	const [auth, setAuth] = useState({
		authenticated: false,
		user: null,
		syncing: false
	});
	const [noteCount, setNoteCount] = useState(0);
	const [pathname, setPathname] = useState(initialPathname);
	useEffect(() => {
		setPathname(window.location.pathname || "/");
		setNoteCount(loadNotes().length);
		setAuth(getAuthState());
		initAuthAndSync();
		const onAuth = (e) => setAuth(e.detail || getAuthState());
		const onNotes = (e) => setNoteCount(Array.isArray(e.detail) ? e.detail.length : loadNotes().length);
		const onPageLoad = () => {
			setPathname(window.location.pathname || "/");
		};
		window.addEventListener(AUTH_EVENT, onAuth);
		window.addEventListener(NOTES_EVENT, onNotes);
		document.addEventListener("astro:page-load", onPageLoad);
		return () => {
			window.removeEventListener(AUTH_EVENT, onAuth);
			window.removeEventListener(NOTES_EVENT, onNotes);
			document.removeEventListener("astro:page-load", onPageLoad);
		};
	}, []);
	const email = auth.user?.email || "";
	const username = auth.user?.username || (email ? email.split("@")[0] : "");
	const avatarUrl = auth.user?.avatarUrl || "";
	const initial = username ? username[0].toUpperCase() : "U";
	const profileHref = username ? `/profile/${username}` : "/profile";
	const isTopics = pathname.startsWith("/topics");
	const isArena = pathname.startsWith("/arena");
	const isNotes = pathname.startsWith("/notes");
	const isQuickRef = pathname.startsWith("/quick-reference");
	const isProfile = pathname.startsWith("/profile");
	const showSideTab = !hideNotesButton && (isTopics || isArena || isQuickRef);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		!isProfile && (auth.authenticated && auth.user ? /* @__PURE__ */ jsxs("a", {
			href: profileHref,
			className: "brutal-btn github-nav-btn ga-nav-user-pill",
			"aria-label": `Open profile for ${username}`,
			title: `Profile · ${username}`,
			children: [avatarUrl ? /* @__PURE__ */ jsx("img", {
				src: avatarUrl,
				alt: username,
				className: "ga-nav-avatar-img"
			}) : /* @__PURE__ */ jsx("span", {
				className: "ga-nav-avatar",
				"aria-hidden": "true",
				children: initial
			}), /* @__PURE__ */ jsx("span", {
				className: "ga-nav-user-handle",
				children: username
			})]
		}) : /* @__PURE__ */ jsxs("button", {
			type: "button",
			className: "brutal-btn github-nav-btn ga-nav-account-btn",
			onClick: () => openAuthModal(),
			"aria-label": "Sign in to sync",
			title: "Sign in to save progress & notes",
			children: [/* @__PURE__ */ jsx(User, {
				size: 16,
				strokeWidth: 2.3
			}), /* @__PURE__ */ jsx("span", {
				className: "ga-nav-account-label",
				children: "Sign in"
			})]
		})),
		showSideTab && typeof document !== "undefined" && createPortal(/* @__PURE__ */ jsxs("button", {
			type: "button",
			className: "kn-floating-side-tab hide-on-mobile",
			onClick: () => openKeepNotes(),
			"aria-label": "Open Keep Notes",
			title: "Open Keep Notes",
			children: [
				/* @__PURE__ */ jsx(StickyNote, {
					size: 16,
					strokeWidth: 2.5
				}),
				/* @__PURE__ */ jsx("span", { children: "Notes" }),
				noteCount > 0 && /* @__PURE__ */ jsx("span", {
					className: "kn-side-tab-count",
					children: noteCount
				})
			]
		}), document.body),
		/* @__PURE__ */ jsxs("nav", {
			className: "ga-mobile-bottom-nav",
			"aria-label": "Mobile Navigation",
			children: [
				/* @__PURE__ */ jsxs("a", {
					href: "/topics/introduction-to-git-and-github",
					className: `ga-mbn-item ${isTopics ? "is-active" : ""}`,
					children: [/* @__PURE__ */ jsx(BookOpen, {
						size: 18,
						strokeWidth: 2.3
					}), /* @__PURE__ */ jsx("span", { children: "Lessons" })]
				}),
				/* @__PURE__ */ jsxs("a", {
					href: "/arena",
					className: `ga-mbn-item ${isArena ? "is-active" : ""}`,
					children: [/* @__PURE__ */ jsx(Trophy, {
						size: 18,
						strokeWidth: 2.3
					}), /* @__PURE__ */ jsx("span", { children: "GitLabs" })]
				}),
				/* @__PURE__ */ jsxs("a", {
					href: "/quick-reference",
					className: `ga-mbn-item ${isQuickRef ? "is-active" : ""}`,
					children: [/* @__PURE__ */ jsx(Command, {
						size: 18,
						strokeWidth: 2.3
					}), /* @__PURE__ */ jsx("span", { children: "Commands" })]
				}),
				auth.authenticated && auth.user && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("a", {
					href: "/notes",
					className: `ga-mbn-item ${isNotes ? "is-active" : ""}`,
					children: [/* @__PURE__ */ jsx(StickyNote, {
						size: 18,
						strokeWidth: 2.3
					}), /* @__PURE__ */ jsx("span", { children: "Notes" })]
				}), /* @__PURE__ */ jsxs("a", {
					href: profileHref,
					className: `ga-mbn-item ${isProfile ? "is-active" : ""}`,
					children: [/* @__PURE__ */ jsx(User, {
						size: 18,
						strokeWidth: 2.3
					}), /* @__PURE__ */ jsx("span", { children: "Profile" })]
				})] })
			]
		}),
		/* @__PURE__ */ jsx(KeepNotesDrawer, {
			topics,
			challenges
		}),
		/* @__PURE__ */ jsx(AuthModal, {}),
		/* @__PURE__ */ jsx(CourseCompleteModal, { totalTopics: topics.length || 18 })
	] });
}
// src/components/Navbar.astro
createAstro("https://astro.build");
var $$Navbar = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Navbar;
	const { showSidebarToggle = false, hideSearch = false, hideNotesButton = false } = Astro.props;
	const pathname = Astro.url.pathname;
	const isHomePage = pathname === "/" || pathname === "/index.html";
	const isLessonPage = pathname.startsWith("/topics/");
	const isArenaPage = pathname.startsWith("/arena");
	const searchableTopics = ALL_TOPICS.map((t) => {
		const sectionText = (t.sections || []).map((s) => [
			s.title,
			s.body,
			s.codeBlock?.label,
			s.codeBlock?.code
		].filter(Boolean).join(" ")).join(" ");
		const arabicText = [
			t.arabic?.introAr,
			t.arabic?.whyUseAr,
			t.arabic?.conceptAr,
			t.arabic?.practicalAr,
			...t.arabic?.practicalStepsAr || []
		].filter(Boolean).join(" ");
		return {
			number: t.number,
			slug: t.slug,
			title: t.title,
			summary: t.summary,
			difficulty: t.difficulty,
			keywords: `${sectionText} ${arabicText}`
		};
	});
	const searchableCommands = getAllCommands().map((c) => ({
		command: c.command,
		description: c.description,
		descriptionAr: c.descriptionAr || "",
		topicSlug: c.topicSlug,
		topicTitle: c.topicTitle,
		topicNumber: c.topicNumber
	}));
	const noteChallenges = ARENA_CHALLENGES.map((c) => ({
		id: c.id,
		code: c.code,
		title: c.title
	}));
	return renderTemplate`${maybeRenderHead($$result)}<header class="navbar" data-astro-cid-l7arcky5><div class="container navbar-inner" data-astro-cid-l7arcky5><div class="navbar-left" data-astro-cid-l7arcky5>${showSidebarToggle && renderTemplate`<button type="button" id="mobile-sidebar-toggle" class="brutal-btn mobile-menu-btn" aria-label="Toggle topics menu" aria-expanded="false" data-astro-cid-l7arcky5><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" data-astro-cid-l7arcky5><line x1="3" y1="6" x2="21" y2="6" data-astro-cid-l7arcky5></line><line x1="3" y1="12" x2="21" y2="12" data-astro-cid-l7arcky5></line><line x1="3" y1="18" x2="21" y2="18" data-astro-cid-l7arcky5></line></svg></button>`}<a href="/" class="brand-link" data-astro-cid-l7arcky5><span class="brand-mark" aria-hidden="true" data-astro-cid-l7arcky5><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="square" data-astro-cid-l7arcky5><circle cx="6" cy="6" r="3" data-astro-cid-l7arcky5></circle><circle cx="18" cy="8" r="3" data-astro-cid-l7arcky5></circle><circle cx="6" cy="18" r="3" data-astro-cid-l7arcky5></circle><path d="M6 9v6" data-astro-cid-l7arcky5></path><path d="M6 15c0-4 12-1 12-4" data-astro-cid-l7arcky5></path></svg></span><span class="brand-name" data-astro-cid-l7arcky5>GitArena</span></a></div><div class="navbar-actions" data-astro-cid-l7arcky5>${!hideSearch && isLessonPage && renderTemplate`${renderComponent($$result, "SearchModal", SearchModal, {
		"client:load": true,
		"topics": searchableTopics,
		"commands": searchableCommands,
		"data-astro-cid-l7arcky5": true,
		"client:component-hydration": "load",
		"client:component-path": "D:/gitCamp/src/components/SearchModal.jsx",
		"client:component-export": "default"
	})}`}${!hideSearch && !isArenaPage && renderTemplate`<a href="/arena" class="brutal-btn github-nav-btn hide-on-mobile" aria-label="GitLabs Challenges Hub" title="GitLabs — تحديات وحالات عملية (85)" data-astro-cid-l7arcky5><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-l7arcky5><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" data-astro-cid-l7arcky5></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" data-astro-cid-l7arcky5></path><path d="M4 22h16" data-astro-cid-l7arcky5></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" data-astro-cid-l7arcky5></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" data-astro-cid-l7arcky5></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" data-astro-cid-l7arcky5></path></svg></a>`}${renderComponent($$result, "NavbarAppShell", NavbarAppShell, {
		"client:load": true,
		"topics": searchableTopics,
		"challenges": noteChallenges,
		"hideNotesButton": hideNotesButton,
		"initialPathname": pathname,
		"data-astro-cid-l7arcky5": true,
		"client:component-hydration": "load",
		"client:component-path": "D:/gitCamp/src/components/NavbarAppShell.jsx",
		"client:component-export": "default"
	})}${isHomePage && renderTemplate`<a href="https://github.com/KamalAboueidd/GitArena" target="_blank" rel="noopener noreferrer" class="brutal-btn github-nav-btn hide-on-mobile" aria-label="GitArena GitHub Repository" title="View on GitHub" data-astro-cid-l7arcky5><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-astro-cid-l7arcky5><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" data-astro-cid-l7arcky5></path></svg></a>`}</div></div></header>`;
}, "D:/gitCamp/src/components/Navbar.astro", void 0);
// src/layouts/BaseLayout.astro
createAstro("https://astro.build");
var $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseLayout;
	const { title, description = "GitCamp — Learn Git & GitHub the easy way in Egyptian Arabic.", showSidebarToggle = false, hideFooter = false, hideSearch = false, hideNotesButton = false } = Astro.props;
	const canonicalUrl = new URL(Astro.url.pathname, "https://gitarena.kamaal.online").href;
	const ogImageUrl = "https://gitarena.kamaal.online/og-image.png";
	return renderTemplate`<html lang="en" data-astro-cid-z4jru4n3><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="description"${addAttribute(description, "content")}><link rel="canonical"${addAttribute(canonicalUrl, "href")}><link rel="icon" type="image/svg+xml" href="/favicon.svg"><title>${title} | GitArena</title><!-- Open Graph / Social Sharing --><meta property="og:type" content="website"><meta property="og:site_name" content="GitArena"><meta property="og:title"${addAttribute(`${title} | GitArena`, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:url"${addAttribute(canonicalUrl, "content")}><meta property="og:image"${addAttribute(ogImageUrl, "content")}><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><!-- Twitter Card --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(`${title} | GitArena`, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(ogImageUrl, "content")}><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800&family=Dancing+Script:wght@600;700&family=JetBrains+Mono:wght@400;500;600;700;800&family=Manrope:wght@600;700;800&family=Playfair+Display:wght@700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;800&display=swap" rel="stylesheet">${renderComponent($$result, "ClientRouter", $$ClientRouter, { "data-astro-cid-z4jru4n3": true })}${renderHead($$result)}</head><body data-astro-cid-z4jru4n3>${renderComponent($$result, "Navbar", $$Navbar, {
		"showSidebarToggle": showSidebarToggle,
		"hideSearch": hideSearch,
		"hideNotesButton": hideNotesButton,
		"data-astro-cid-z4jru4n3": true
	})}<div class="ga-main-slot" data-astro-cid-z4jru4n3>${renderSlot($$result, $$slots["default"])}</div>${!hideFooter && renderTemplate`<footer class="site-footer" data-astro-cid-z4jru4n3><div class="container footer-inner" data-astro-cid-z4jru4n3><div class="footer-brand" data-astro-cid-z4jru4n3><span class="footer-logo" data-astro-cid-z4jru4n3>GitArena</span><span class="footer-note" data-astro-cid-z4jru4n3>Beginner-Friendly Git &amp; GitHub Reference Guide</span></div><div class="footer-links" data-astro-cid-z4jru4n3><a href="/" data-astro-cid-z4jru4n3>Home</a><a href="/topics/introduction-to-git-and-github" data-astro-cid-z4jru4n3>Lessons</a><a href="/quick-reference" data-astro-cid-z4jru4n3>Quick Reference</a><a href="/arena" data-astro-cid-z4jru4n3>GitLabs</a><a href="https://git-scm.com/docs" target="_blank" rel="noopener noreferrer" class="footer-git-ref" data-astro-cid-z4jru4n3>Official Git Docs ↗</a></div></div></footer>`}</body></html>`;
}, "D:/gitCamp/src/layouts/BaseLayout.astro", void 0);
export { ARENA_LEVELS as _, logoutAccount as a, updateAuthUser as c, loadAllPracticeData as d, NOTES_EVENT as f, ARENA_CHALLENGES as g, loadArenaState as h, getAuthState as i, PROGRESS_EVENT as l, ARENA_SYNC_EVENT as m, AUTH_EVENT as n, openAuthModal as o, loadNotes as p, PRACTICE_SYNC_EVENT as r, syncWithCloud as s, $$BaseLayout as t, getCompletedSlugs as u, getArenaRank as v, createComponent as y };
