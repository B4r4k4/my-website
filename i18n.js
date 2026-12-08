/* M.ELMUBARAK · PHOSPHOR theme. English / Arabic.
   English lives in the HTML; Arabic lives here, keyed by data-i18n (each key replaces the element's innerHTML).
   The head script has already set <html lang dir>; this file runs before main.js, so main.js splits the right text.
   main.js calls I18N.apply() when the visitor switches, then re-splits and re-decodes what changed. */
(function () {
  'use strict';
  var R = '<svg class="ico fwd" aria-hidden="true"><use href="#i-right"/></svg>';
  var D = '<svg class="ico" aria-hidden="true"><use href="#i-down"/></svg>';
  var PX = '<svg class="px" viewBox="0 0 8 8" aria-hidden="true"><path fill="currentColor" d="M0 0h8v1H0zM0 7h8v1H0zM0 1h1v6H0zM7 1h1v6H7zM2 2h1v2H2zM5 2h1v2H5zM2 5h4v1H2z"/></svg>';
  var LRM = '‎'; // keeps a trailing "+" beside its Latin word inside Arabic text

  var AR = {
    title: 'محمد المبارك | مهندس ذكاء اصطناعي آمن',
    strings: {
      loading: 'جارٍ تشغيل الذكاء الآمن ...',
      boot: ['> تشغيل الذكاء الآمن...', '> تحميل الملف الشخصي...', '> جاهز.'],
      langLabel: 'EN', langCode: 'en', langAria: 'View the site in English',
    },
    attr: [
      ['meta[name="description"]', 'content', 'محمد المبارك مهندس ذكاء اصطناعي في الرياض، يبني أنظمة آمنة للنماذج اللغوية والاسترجاع المعزَّز والوكلاء، تصل إلى عيادات وفرق حقيقية.'],
      ['.nav', 'aria-label', 'التنقل الرئيسي'],
      ['.logo', 'aria-label', 'محمد المبارك، الصفحة الرئيسية'],
      ['.pl-mail', 'aria-label', 'البريد الإلكتروني'],
      ['.pl-cv', 'aria-label', 'تحميل السيرة الذاتية (PDF)'],
      ['.click-layer', 'data-cursor-bubble-text', 'انقر للدخول'],
      ['.click-layer', 'aria-label', 'ادخل إلى الموقع'],
      ['.hl', 'aria-label', 'مهندس ذكاء اصطناعي آمن'],
      ['#gl', 'aria-label', 'حاسوب قديم يقرأ السيرة الذاتية من قرص مرن، ويعرض شعارًا، ويلتقط عملة أثناء التمرير'],
      ['#carousel', 'data-cursor-bubble-text', 'اسحب'],
      ['img[src$="qmedops.webp"]', 'alt', 'لوحة منصة الجودة Q-MedOps'],
      ['img[src$="baseer-fundus.webp"]', 'alt', 'صورة لقاع العين يحللها نظام بصير'],
      ['img[src$="mujeeb.webp"]', 'alt', 'شاشة مُجيب، موظف الاستقبال الصوتي للعيادات'],
      ['img[src$="salamah.webp"]', 'alt', 'شاشة الدخول إلى منصة سلامة لسلامة المرضى'],
      ['img[src$="realestate.webp"]', 'alt', 'الصفحة الرئيسية لبوابة ترميز العقارات'],
      ['img[src$="jobbat.webp"]', 'alt', 'غلاف تطبيق Jobbat للبحث عن وظائف'],
    ],
    html: {
      ldWord: 'جارٍ التشغيل ...',
      powered: 'مهندس ذكاء اصطناعي ·<br>أنظمة آمنة للنماذج اللغوية والوكلاء',
      menu: 'القائمة',
      m0: '/ الرئيسية',
      m1: '/ ما أقدّمه',
      m2: '/ أعمال مختارة',
      m3: '/ تواصل',
      explore: 'استكشف ',
      pill: 'تواصل معي:',
      hl1: 'مهندس ذكاء',
      hl2: 'اصطناعي آمن',
      corner: 'محمد المبارك، الرياض.<br>نماذج لغوية واسترجاع معزَّز ووكلاء<br>تصل إلى الإنتاج بأمان.',
      skip: 'تخطَّ المقدمة ' + R,
      about: '<b>محمد المبارك</b> ' + R + ' يبني أنظمة ذكاء اصطناعي ' + PX + ' آمنة ' + R + ' تصل إلى عيادات وقاعات دراسة وفرق حقيقية.',
      hint: 'مرِّر <svg class="ico"><use href="#i-down"/></svg>',
      kicker: '/ ما أقدّمه',
      pscroll: 'مرِّر للأسفل ' + D,
      w1: '16',
      c1: 'عامًا في البيانات والأمن والذكاء الاصطناعي. <br>قواعد البيانات ' + R + ' مركز العمليات الأمنية ' + R + ' هندسة الذكاء الاصطناعي، منذ 2010.',
      w2: '129',
      c2: 'اختبارًا آليًا تحمي المسارات البديلة للذكاء <br>الاصطناعي في سجل صحي إلكتروني قيد التشغيل.',
      w3: '0.98',
      c3: 'قيمة AUC لنظام «بصير» لفحص الشبكية، <br>ولا تغادر صور المرضى المنشأة أبدًا.',
      w4: 'ستّ',
      c4: 'شهادات: PMI-CPMAI وAI-103 وAI-900 <br>وCEH وSECURITY+' + LRM + ' وISC2 CC.',
      work: 'أعمال مختارة',
      mq: '<span>بصير</span><span class="sl">/</span><span>DCAIA EHR</span><span class="sl">/</span><span>SIGNERA</span><span class="sl">/</span><span>سلامة</span><span class="sl">/</span><span>مُجيب</span><span class="sl">/</span><span>موجز</span><span class="sl">/</span><span>ناطق</span><span class="sl">/</span><span>JOBBAT</span><span class="sl">/</span>',
      t1: 'سلامة المرضى · سباهي',
      t2: 'AUC 0.98 · تعلّم اتحادي',
      t3: 'وكيل صوتي · عربي',
      t4: 'البلاغات · RCA · CAPA',
      t5: 'SOLIDITY · أصول حقيقية',
      t6: 'FLUTTER · PYTHON',
      meta1: '<span>Q-MEDOPS</span><span>منصة الجودة</span>',
      meta2: '<span>بصير</span><span>فحص الشبكية</span>',
      meta3: '<span>مُجيب</span><span>موظف استقبال للعيادات</span>',
      meta4: '<span>سلامة</span><span>سلامة المرضى</span>',
      meta5: '<span>ترميز العقارات</span><span>نموذج أولي للتقنية المالية</span>',
      meta6: '<span>JOBBAT</span><span>البحث عن وظائف في الخليج</span>',
      log1: '/ السجل المهني',
      log2: '2010 ← اليوم',
      rows:
        '<li><span class="dt">يوليو 2025 – الآن</span><div><b>مهندس ذكاء اصطناعي</b><span class="co">LEMONADA AI · الرياض</span><p>مالك المنتج والقائد التقني لمنصتين قيد التشغيل وأربعة نماذج ذكاء اصطناعي، منها سجل صحي إلكتروني مدعوم بالذكاء الاصطناعي: تحويل الصوت إلى ملاحظات SOAP، واستخراج بيانات الاستقبال بالتعرف الضوئي، واسترجاع سريري معزَّز، وتكامل FHIR/HL7.</p></div></li>' +
        '<li><span class="dt">فبراير – أبريل 2026</span><div><b>مستشار مشاريع تقنية</b><span class="co">ETHRA INVEST · عن بُعد</span><p>راجعتُ البنية وتصميم الرموز الرقمية وخطة التنفيذ والأمن، وأشرفتُ على نمذجة التهديدات ومتطلبات الاستجابة للحوادث.</p></div></li>' +
        '<li><span class="dt">يوليو 2024 – يونيو 2025</span><div><b>محلل مركز عمليات أمنية ومهندس أمن</b><span class="co">TAKNIATECH · أبوظبي</span><p>الاستجابة للحوادث والتحليل الجنائي، واختبارات اختراق للشبكات والويب والجوال والسحابة، والجدران النارية من الجيل التالي وأنظمة كشف التسلل ومنعه، ودعم ISO 27001.</p></div></li>' +
        '<li><span class="dt">يناير – يوليو 2024</span><div><b>مدرّب أمن سيبراني</b><span class="co">UAE ACADEMY · أبوظبي</span><p>دورات تطبيقية في تقييم الثغرات والتحليل الجنائي الرقمي.</p></div></li>' +
        '<li><span class="dt">2016 – 2023</span><div><b>أخصائي أمن معلومات ومحاضر</b><span class="co">جامعة كرري · السودان</span><p>ست سنوات في إدارة أنظمة الأمن بالجامعة ومعالجة الحوادث، ثم تدريس الحوسبة وأمن المعلومات.</p></div></li>' +
        '<li><span class="dt">2010 – 2016</span><div><b>مدير قواعد بيانات</b><span class="co">إدارة الإحصاء · السودان</span><p>قواعد البيانات التشغيلية: التوافر، والنسخ الاحتياطي، وصلاحيات المستخدمين، وسلامة البيانات.</p></div></li>',
      st1: '/ الأدوات',
      st2: 'ماجستير أمن المعلومات',
      stack:
        '<dt>الذكاء الاصطناعي التوليدي</dt><dd>النماذج اللغوية (Claude وGPT-4o والنماذج مفتوحة الأوزان)، والاسترجاع المعزَّز RAG، وpgvector، والوكلاء والأنظمة متعددة الوكلاء، وMCP، وLangGraph، وLlamaIndex</dd>' +
        '<dt>تعلّم الآلة</dt><dd>الرؤية الحاسوبية (EfficientNet وU-Net وGrad-CAM)، والتنبؤ، وONNX، والتعلّم الاتحادي، ومعالجة اللغة العربية</dd>' +
        '<dt>أمن الذكاء الاصطناعي</dt><dd>نمذجة التهديدات، والحماية من حقن الأوامر، والضوابط الوقائية، والأدوات بأقل الصلاحيات، وسجلات التدقيق، وOWASP LLM Top 10</dd>' +
        '<dt>العمليات الأمنية</dt><dd>مركز العمليات الأمنية، والاستجابة للحوادث، والتحليل الجنائي، وتقييم الثغرات واختبار الاختراق، وMITRE ATT&amp;CK، وISO 27001، وNIST CSF</dd>' +
        '<dt>المنصات</dt><dd>Python وTypeScript وPHP/Laravel وPostgreSQL وDocker وLinux وFHIR R4 وHL7</dd>',
      ct1: '/ تواصل',
      ct2: 'الرياض · متاح للعمل',
      ctBig: 'لنبنِ معًا<br>شيئًا آمنًا',
      ctLi: 'LinkedIn ' + R,
      ctCv: 'تحميل السيرة الذاتية (PDF بالإنجليزية) ' + D,
      foot: '<span>© 2026 محمد المبارك</span><span>ماجستير أمن المعلومات · بكالوريوس علوم الحاسوب</span>',
    },
  };

  var EN_STRINGS = {
    loading: 'Booting secure AI ...',
    boot: ['> booting secure ai...', '> loading m.elmubarak...', '> ready.'],
    langLabel: 'عربي', langCode: 'ar', langAria: 'اعرض الموقع بالعربية',
  };

  var root = document.documentElement;
  var nodes = function () { return document.querySelectorAll('[data-i18n]'); };

  // Snapshot the English copy straight from the HTML, before main.js splits it into characters.
  var EN = { title: document.title, strings: EN_STRINGS, attr: [], html: {} };
  nodes().forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (!(k in EN.html)) EN.html[k] = el.innerHTML;
  });
  AR.attr.forEach(function (a) {
    var el = document.querySelector(a[0]);
    EN.attr.push([a[0], a[1], el ? el.getAttribute(a[1]) : null]);
  });

  var current = 'en';
  var btn = document.getElementById('lang');
  function apply(lang) {
    var T = lang === 'ar' ? AR : EN;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    nodes().forEach(function (el) {
      var v = T.html[el.getAttribute('data-i18n')];
      if (v != null) el.innerHTML = v;
    });
    T.attr.forEach(function (a) {
      if (a[2] == null) return;
      document.querySelectorAll(a[0]).forEach(function (el) { el.setAttribute(a[1], a[2]); });
    });
    document.title = T.title;
    if (btn) {
      btn.textContent = T.strings.langLabel;
      btn.lang = T.strings.langCode;
      btn.setAttribute('aria-label', T.strings.langAria);
    }
    current = lang;
  }

  window.I18N = {
    get lang() { return current; },
    nodes: nodes,
    apply: apply,
    s: function (k) { return (current === 'ar' ? AR : EN).strings[k]; },
  };
  apply(root.lang === 'ar' ? 'ar' : 'en');

  // main.js switches in place. If it never booted (plain fallback page), switch by reloading instead.
  if (btn) btn.addEventListener('click', function () {
    if (window.__booted) return;
    var to = current === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('lang', to); } catch (e) {}
    location.search = '?lang=' + to;
  });
})();
