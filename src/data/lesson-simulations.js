export const LESSON_SIMULATIONS = {
  'introduction-to-git-and-github': {
    titleAr: 'محاكاة حية: إزاي Git و GitHub بيشتغلوا مع بعض؟',
    scenarioAr: 'تخيل إنك بدأت مشروع موقع جديد على جهازك، وعايز تحفظ تعديلاتك من غير ما تكرر فولدرات وبعدين ترفعها على GitHub.',
    steps: [
      {
        cmd: 'تعديل ملف index.html',
        explainAr: 'أول مرحلة هي الـ Working Directory: بتكتب كودك عادي في ملفات المشروع على جهازك. Git شايف إن الملف اتعدل بس لسه ما اتحفظش في التاريخ.',
        stages: [
          { name: 'Working Dir', status: 'active', detail: 'index.html (modified)' },
          { name: 'Staging Area', status: 'idle', detail: 'فاضية' },
          { name: 'Local Repo (.git)', status: 'idle', detail: 'لسه مفيش حفظ' },
          { name: 'GitHub (Remote)', status: 'idle', detail: 'لسه مفيش نت مطلوب' },
        ],
      },
      {
        cmd: 'git add index.html',
        explainAr: 'هنا بتحط الملف في منطقة التجهيز (Staging Area)، يعني بتقول لـ Git: "الملف ده جاهز يدخل نقطة الحفظ الجاية".',
        stages: [
          { name: 'Working Dir', status: 'done', detail: 'index.html متجهز' },
          { name: 'Staging Area', status: 'active', detail: 'index.html مستني الحفظ' },
          { name: 'Local Repo (.git)', status: 'idle', detail: 'لسه مستني commit' },
          { name: 'GitHub (Remote)', status: 'idle', detail: 'Offline عادي' },
        ],
      },
      {
        cmd: 'git commit -m "Add home page"',
        explainAr: 'أمر commit بياخد لقطة دائمة (Save Point) لكل اللي في الـ Staging ويحفظها جوا جهازك بالوقت واسمك.',
        stages: [
          { name: 'Working Dir', status: 'done', detail: 'نضيف ومستقر' },
          { name: 'Staging Area', status: 'done', detail: 'اتفرغت بعد الحفظ' },
          { name: 'Local Repo (.git)', status: 'active', detail: 'Commit #a1b2c3 محفوظ!' },
          { name: 'GitHub (Remote)', status: 'idle', detail: 'لسه على جهازك بس' },
        ],
      },
      {
        cmd: 'git push origin main',
        explainAr: 'لما تفتح نت وتحب ترفع شغلك للسحابة أو تشاركه مع التيم، بتعمل push عشان الـ Commits تتنسخ على GitHub.',
        stages: [
          { name: 'Working Dir', status: 'done', detail: 'متطابق' },
          { name: 'Staging Area', status: 'done', detail: 'نضيف' },
          { name: 'Local Repo (.git)', status: 'done', detail: 'Commit #a1b2c3' },
          { name: 'GitHub (Remote)', status: 'active', detail: 'اترفع على السحابة!' },
        ],
      },
    ],
  },

  'git-installation-and-setup': {
    titleAr: 'محاكاة حية: إزاي Git بيبصم اسمك وإيميلك على كل Commit؟',
    scenarioAr: 'بعد ما تثبت Git، بتعرّفه بنفسك مرة واحدة عشان أي مشروع تشتغل عليه يعرف مين اللي كتب الكود.',
    steps: [
      {
        cmd: 'git --version',
        explainAr: 'أول خطوة تتأكد إن Git متثبت ومقري في الـ Terminal بتاعك.',
        stages: [
          { name: 'Git CLI', status: 'active', detail: 'git version 2.47.x' },
          { name: 'user.name', status: 'idle', detail: 'غير مسجل' },
          { name: 'user.email', status: 'idle', detail: 'غير مسجل' },
          { name: 'Default Branch', status: 'idle', detail: 'master (قديم)' },
        ],
      },
      {
        cmd: 'git config --global user.name "Kamal"',
        explainAr: 'كده Git سجل اسمك على مستوى الجهاز كله، وأي Commit هتعمله هيتكتب عليه Author: Kamal.',
        stages: [
          { name: 'Git CLI', status: 'done', detail: 'جاهز' },
          { name: 'user.name', status: 'active', detail: '"Kamal" اتسجل!' },
          { name: 'user.email', status: 'idle', detail: 'لسه فاضي' },
          { name: 'Default Branch', status: 'idle', detail: 'master' },
        ],
      },
      {
        cmd: 'git config --global user.email "kamal@example.com"',
        explainAr: 'بتربط نفس إيميل GitHub عشان لما ترفع شغلك، المربعات الخضراء في بروفايلك على GitHub تنوّر وتتحسبلك.',
        stages: [
          { name: 'Git CLI', status: 'done', detail: 'جاهز' },
          { name: 'user.name', status: 'done', detail: '"Kamal"' },
          { name: 'user.email', status: 'active', detail: 'اتربط بإيميل GitHub!' },
          { name: 'Default Branch', status: 'idle', detail: 'master' },
        ],
      },
      {
        cmd: 'git config --global init.defaultBranch main',
        explainAr: 'بتخلي اسم المسار الأساسي لأي مشروع جديد هو main عشان يطابق GitHub وما يحصلش اختلاف أسماء.',
        stages: [
          { name: 'Git CLI', status: 'done', detail: 'جاهز' },
          { name: 'user.name', status: 'done', detail: '"Kamal"' },
          { name: 'user.email', status: 'done', detail: 'kamal@example.com' },
          { name: 'Default Branch', status: 'active', detail: 'main (مظبوط!)' },
        ],
      },
    ],
  },

  'creating-and-initializing-repositories': {
    titleAr: 'محاكاة حية: إزاي ترفع فولدر مشروع عادي على GitHub من الصفر؟',
    scenarioAr: 'تخيل عندك فولدر اسمه my-mobile-app/ فيه ملفات مشروعك (App.js و styles.css). يلا نشوف كل أمر بيعمل إيه خطوة بخطوة!',
    steps: [
      {
        cmd: 'إنشاء Repo فاضي على GitHub',
        explainAr: 'أول حاجة بتفتح GitHub وتدوس New Repository وتعمل مخزن فاضي (من غير README) وتنسخ الرابط بتاعه.',
        stages: [
          { name: 'Project Folder', status: 'idle', detail: 'my-app/ (فولدر عادي)' },
          { name: 'Staging Area', status: 'idle', detail: 'لسه مفيش Git' },
          { name: 'Local Repo (.git)', status: 'idle', detail: 'غير موجود' },
          { name: 'GitHub Repo', status: 'active', detail: 'اتعمل فاضي ومستني!' },
        ],
      },
      {
        cmd: 'git init',
        explainAr: 'لما تكتب git init جوا فولدر مشروعك، Git بينشئ فولدر مخفي اسمه .git/ — ده "مخ المشروع" اللي بيحوله من فولدر عادي لـ Repository يقدر يراقب الملفات.',
        stages: [
          { name: 'Project Folder', status: 'done', detail: 'App.js, styles.css' },
          { name: 'Staging Area', status: 'idle', detail: 'مستنية git add' },
          { name: 'Local Repo (.git)', status: 'active', detail: '.git/ اتعمل! (Git شغال)' },
          { name: 'GitHub Repo', status: 'idle', detail: 'لسه مش مربوط' },
        ],
      },
      {
        cmd: 'git add .',
        explainAr: 'النقطة (.) معناها "كل الملفات اللي في الفولدر". بدل ما تكتب اسم كل ملف لوحده، git add . بتلم كل ملفاتك وتحطها في الـ Staging عشان تضمن إنها تدخل في الـ Commit الجاي.',
        stages: [
          { name: 'Project Folder', status: 'done', detail: 'App.js, styles.css' },
          { name: 'Staging Area', status: 'active', detail: 'App.js + styles.css جاهزين!' },
          { name: 'Local Repo (.git)', status: 'done', detail: '.git/ بيراقب' },
          { name: 'GitHub Repo', status: 'idle', detail: 'لسه مش مربوط' },
        ],
      },
      {
        cmd: 'git commit -m "Initial commit"',
        explainAr: 'كده بتقفل أول لقطة حفظ رسمية لشغلك بالرسالة دي. دلوقتي تاريخ المشروع اتسجل محلياً على جهازك.',
        stages: [
          { name: 'Project Folder', status: 'done', detail: 'متتبع بالكامل' },
          { name: 'Staging Area', status: 'done', detail: 'اتفرغت بعد الحفظ' },
          { name: 'Local Repo (.git)', status: 'active', detail: 'Commit #1 محفوظ!' },
          { name: 'GitHub Repo', status: 'idle', detail: 'لسه مش مربوط' },
        ],
      },
      {
        cmd: 'git remote add origin https://github.com/user/my-app.git',
        explainAr: 'كلمة remote معناها "مخزن بعيد على النت"، و origin هو الاسم المختصر للرابط ده. الأمر ده بيربط فولدر جهازك بالريبو اللي عملته على GitHub.',
        stages: [
          { name: 'Project Folder', status: 'done', detail: 'جاهز' },
          { name: 'Staging Area', status: 'done', detail: 'نضيف' },
          { name: 'Local Repo (.git)', status: 'done', detail: 'Commit #1 + origin' },
          { name: 'GitHub Repo', status: 'active', detail: 'اتربط بالمشروع!' },
        ],
      },
      {
        cmd: 'git push -u origin main',
        explainAr: 'أخيراً بتدفع (push) أول Commit على فرع main في origin. علامة -u بتخلي Git يفتكر الربط ده عشان المرات الجاية تكتب git push بس!',
        stages: [
          { name: 'Project Folder', status: 'done', detail: 'App.js, styles.css' },
          { name: 'Staging Area', status: 'done', detail: 'نضيف' },
          { name: 'Local Repo (.git)', status: 'done', detail: 'متزامن مع origin' },
          { name: 'GitHub Repo', status: 'active', detail: 'المشروع بقى لايف على GitHub!' },
        ],
      },
    ],
  },

  'basic-git-commands': {
    titleAr: 'محاكاة حية: دورة الشغل اليومية (status → diff → add → commit)',
    scenarioAr: 'عدّلت ملف app.js وضفت سطر جديد في README.md. شوف إزاي الأوامر اليومية بتتعامل معاهم.',
    steps: [
      {
        cmd: 'git status',
        explainAr: 'دايماً ابدأ بـ status: بيقولك إيه الملفات اللي اتعدلت (بالأحمر) وإيه اللي جاهز في الـ Staging (بالأخضر).',
        stages: [
          { name: 'app.js', status: 'warn', detail: 'Modified (أحمر)' },
          { name: 'README.md', status: 'warn', detail: 'Modified (أحمر)' },
          { name: 'Staging Area', status: 'idle', detail: 'فاضية' },
          { name: 'History (log)', status: 'idle', detail: 'Commit #1' },
        ],
      },
      {
        cmd: 'git diff',
        explainAr: 'قبل ما تضيف الملفات، diff بيوريك السطور اللي زادت (+) والسطور اللي اتمسحت (-) بالظبط عشان تراجع نفسك.',
        stages: [
          { name: 'app.js', status: 'active', detail: '+3 lines / -1 line' },
          { name: 'README.md', status: 'active', detail: '+2 lines' },
          { name: 'Staging Area', status: 'idle', detail: 'لسه' },
          { name: 'History (log)', status: 'idle', detail: 'Commit #1' },
        ],
      },
      {
        cmd: 'git add app.js',
        explainAr: 'تقدر تضيف ملف واحد محدد بس لو عايز ترفع تعديله لوحده (أو تستخدم git add . لو عايز كلهم).',
        stages: [
          { name: 'app.js', status: 'done', detail: 'Staged (أخضر!)' },
          { name: 'README.md', status: 'warn', detail: 'لسه Modified' },
          { name: 'Staging Area', status: 'active', detail: 'app.js جواها' },
          { name: 'History (log)', status: 'idle', detail: 'Commit #1' },
        ],
      },
      {
        cmd: 'git commit -m "Fix login validation"',
        explainAr: 'بيحفظ التغييرات المتجهزة في التاريخ مع رسالة واضحة تفهمك عملت إيه لما ترجع لها بعد شهر.',
        stages: [
          { name: 'app.js', status: 'done', detail: 'محفوظ في #2' },
          { name: 'README.md', status: 'warn', detail: 'لسه بره الحفظ' },
          { name: 'Staging Area', status: 'done', detail: 'اتفرغت' },
          { name: 'History (log)', status: 'active', detail: 'Commit #2: Fix login validation' },
        ],
      },
    ],
  },

  'working-with-github-repositories': {
    titleAr: 'محاكاة حية: الفرق بين clone و fetch و pull و push',
    scenarioAr: 'زميلك رفع تعديل جديد على GitHub، وأنت عندك تعديل تاني على جهازك.',
    steps: [
      {
        cmd: 'git clone https://github.com/team/app.git',
        explainAr: 'أول مرة بس بتنزل المشروع كامل من GitHub لجهازك بأمر clone، وبيعملك فولدر جاهز مربوط أوتوماتيك بـ origin.',
        stages: [
          { name: 'GitHub (origin)', status: 'done', detail: 'Commit #1, #2' },
          { name: 'Local Repo', status: 'active', detail: 'اتنسخ لجهازك!' },
          { name: 'Working Files', status: 'done', detail: 'جاهز للشغل' },
        ],
      },
      {
        cmd: 'git fetch',
        explainAr: 'زميلك رفع Commit #3 على GitHub. أمر fetch بيجيب لك أخبار التحديثات الجديدة من غير ما يلمس أو يغير ملفاتك.',
        stages: [
          { name: 'GitHub (origin)', status: 'done', detail: 'Commit #1, #2, #3' },
          { name: 'Local Repo', status: 'active', detail: 'عرف إن فيه #3 جديد' },
          { name: 'Working Files', status: 'idle', detail: 'لسه على #2 (ماتلمستش)' },
        ],
      },
      {
        cmd: 'git pull origin main',
        explainAr: 'أمر pull بيسحب Commit #3 الجديد ويدمجه جوا ملفاتك الحالية عشان تبقى شغال على أحدث نسخة.',
        stages: [
          { name: 'GitHub (origin)', status: 'done', detail: 'Commit #1, #2, #3' },
          { name: 'Local Repo', status: 'done', detail: 'Commit #1, #2, #3' },
          { name: 'Working Files', status: 'active', detail: 'اتحدثت لـ #3!' },
        ],
      },
      {
        cmd: 'git push origin main',
        explainAr: 'بعد ما تخلص شغلك وتعمل Commit #4، بتعمل push عشان ترفع تعديلك على GitHub لباقي الفريق.',
        stages: [
          { name: 'GitHub (origin)', status: 'active', detail: 'وصل Commit #4!' },
          { name: 'Local Repo', status: 'done', detail: 'Commit #1..#4' },
          { name: 'Working Files', status: 'done', detail: 'متزامن 100%' },
        ],
      },
    ],
  },

  'git-branches': {
    titleAr: 'محاكاة حية: ليه بنعمل Branch جديد بدل ما نعدل على main؟',
    scenarioAr: 'الموقع شغال على main. عايز تبني صفحة Profile جديدة من غير ما تبوّظ النسخة الشغالة.',
    steps: [
      {
        cmd: 'git branch',
        explainAr: 'حالياً أنت واقف على فرع main الوحيد والمستقر.',
        stages: [
          { name: 'main (الإنتاج)', status: 'done', detail: 'Commit #1 (نسخة شغالة)' },
          { name: 'feature/profile', status: 'idle', detail: 'لسه ماتعملش' },
        ],
      },
      {
        cmd: 'git switch -c feature/profile',
        explainAr: 'بتفتح فرع جديد وتتنقل عليه فوراً! أي تعديل تعمله هنا معزول تماماً عن main.',
        stages: [
          { name: 'main (الإنتاج)', status: 'done', detail: 'سليم ومحمي 100%' },
          { name: 'feature/profile', status: 'active', detail: 'HEAD واقف هنا دلوقتي' },
        ],
      },
      {
        cmd: 'git commit -m "Build profile UI"',
        explainAr: 'عملت Commit على feature/profile. لو حصل أي bug هنا، المستخدمين على main مش هيحسوا بأي حاجة.',
        stages: [
          { name: 'main (الإنتاج)', status: 'done', detail: 'Commit #1 (لسه مستقر)' },
          { name: 'feature/profile', status: 'active', detail: 'Commit #1 + Build profile UI' },
        ],
      },
      {
        cmd: 'git switch main && git merge feature/profile',
        explainAr: 'لما تتأكد إن الميزة شغالة تمام، بترجع لـ main وتدمج الشغل فيه، وكده main أخد الميزة جاهزة ونضيفة.',
        stages: [
          { name: 'main (الإنتاج)', status: 'active', detail: 'اتحدث بالميزة الجديدة!' },
          { name: 'feature/profile', status: 'done', detail: 'اندمج — تقدر تمسحه' },
        ],
      },
    ],
  },
};

const DEFAULT_FALLBACK_STEPS = (slug, topicTitle) => ({
  titleAr: `محاكاة خطوات: ${topicTitle}`,
  scenarioAr: 'تابع تسلسل الخطوات العملي ده عشان تفهم إزاي الأوامر بتأثر على المشروع.',
  steps: [
    {
      cmd: 'git status',
      explainAr: 'تبدأ دايماً بفحص حالة المشروع الحالية قبل تنفيذ أي تغيير.',
      stages: [
        { name: 'Working Dir', status: 'active', detail: 'فحص التغييرات' },
        { name: 'Local Repo', status: 'idle', detail: 'مستعد' },
        { name: 'Remote (GitHub)', status: 'idle', detail: 'متصل' },
      ],
    },
    {
      cmd: 'تنفيذ أوامر الدرس',
      explainAr: 'تطبيق أوامر الدرس بالترتيب في بيئة معزولة آمنة.',
      stages: [
        { name: 'Working Dir', status: 'done', detail: 'اتطبق بنجاح' },
        { name: 'Local Repo', status: 'active', detail: 'اتسجل التغيير' },
        { name: 'Remote (GitHub)', status: 'idle', detail: 'جاهز للمزامنة' },
      ],
    },
    {
      cmd: 'مراجعة النتيجة',
      explainAr: 'التأكد بـ git status أو git log إن التاريخ والملفات في الحالة المظبوطة.',
      stages: [
        { name: 'Working Dir', status: 'done', detail: 'نضيف' },
        { name: 'Local Repo', status: 'done', detail: 'محدّث' },
        { name: 'Remote (GitHub)', status: 'active', detail: 'متطابق' },
      ],
    },
  ],
});

export function getSimulationForTopic(slug, title) {
  return LESSON_SIMULATIONS[slug] || DEFAULT_FALLBACK_STEPS(slug, title);
}
