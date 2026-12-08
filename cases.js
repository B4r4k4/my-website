/* M.ELMUBARAK · PHOSPHOR theme. Case studies + testimonials (English / Arabic).
   Every work card gets a "CASE STUDY" button that opens a window with:
   the problem, what was built, my role, the results, before → after, a live demo and a short video.

   HOW TO FILL IT IN
   - A field left empty ('' or []) is simply not shown. Nothing is shown that has not been filled in.
   - demo:  a public URL of a demo / sandbox (only with the client's written approval).
   - video: a short MP4 in assets/work/ (e.g. 'assets/work/mujeeb.mp4'), 30–60 s, no sound needed.
   - before/after: real, measured figures only, e.g. { k: 'Booking a call', before: '6 min', after: '90 s' }.
   - TESTIMONIALS: add a quote only after the person has approved its exact wording and their name/title.
   Bump ?v= on this file in index.html after every change. */
(function () {
  'use strict';

  var CASES = {
    qmedops: {
      demo: '', video: '',
      en: {
        name: 'Q-MedOps', kind: 'Hospital quality platform',
        problem: 'Hospital quality teams tracked clinical indicators, incident follow-ups and CBAHI accreditation evidence across separate spreadsheets and paper files, so getting ready for a survey meant weeks of collecting evidence by hand.',
        built: 'One web platform for quality management: clinical indicators, incident and CAPA follow-up, and an accreditation-readiness view mapped to CBAHI standards.',
        role: 'Product owner and lead engineer: requirements with the quality team, architecture, build and deployment.',
        results: [], ba: [],
      },
      ar: {
        name: 'Q-MedOps', kind: 'منصة جودة للمستشفيات',
        problem: 'كانت فرق الجودة في المستشفيات تتابع المؤشرات السريرية ومتابعات البلاغات وأدلة اعتماد «سباهي» في جداول وملفات ورقية منفصلة، فكان الاستعداد للزيارة التقييمية يستغرق أسابيع من جمع الأدلة يدويًا.',
        built: 'منصة ويب واحدة لإدارة الجودة: المؤشرات السريرية، ومتابعة البلاغات والإجراءات التصحيحية، ولوحة جاهزية للاعتماد مربوطة بمعايير «سباهي».',
        role: 'مالك المنتج والمهندس الرئيسي: جمع المتطلبات مع فريق الجودة، والتصميم المعماري، والبناء، والنشر.',
        results: [], ba: [],
      },
    },
    baseer: {
      demo: '', video: '',
      en: {
        name: 'Baseer', kind: 'Diabetic retinopathy screening',
        problem: 'Diabetic retinopathy is caught late because there are too few ophthalmologists to read every retinal photo, and hospitals cannot send patient images to an outside cloud.',
        built: 'A screening model (EfficientNet, U-Net, Grad-CAM heat maps) exported to ONNX, trained with federated learning so images never leave the hospital, and returning results as FHIR R4 / NPHIES-ready records.',
        role: 'Product owner and technical lead at Lemonada AI: from concept to a working research pilot.',
        results: ['AUC 0.98 in the research pilot.', 'Patient images never leave the facility (privacy by design).'],
        ba: [],
      },
      ar: {
        name: 'بصير', kind: 'فحص اعتلال الشبكية السكري',
        problem: 'يُكتشف اعتلال الشبكية السكري متأخرًا لأن أطباء العيون لا يكفون لقراءة كل صور الشبكية، ولا تستطيع المستشفيات إرسال صور المرضى إلى سحابة خارجية.',
        built: 'نموذج فحص (EfficientNet وU-Net وخرائط Grad-CAM الحرارية) مُصدَّر بصيغة ONNX، ومُدرَّب بالتعلّم الاتحادي فلا تغادر الصور المستشفى، ويُخرج النتائج سجلاتٍ جاهزة لمعيار FHIR R4 ومنصة «نفيس».',
        role: 'مالك المنتج والقائد التقني في Lemonada AI: من الفكرة إلى تجربة بحثية عاملة.',
        results: ['قيمة AUC تبلغ 0.98 في التجربة البحثية.', 'لا تغادر صور المرضى المنشأة أبدًا (الخصوصية من التصميم).'],
        ba: [],
      },
    },
    mujeeb: {
      demo: '', video: '',
      en: {
        name: 'Mujeeb', kind: 'Arabic voice receptionist',
        problem: 'A dental clinic lost calls at busy hours and after closing; staff spent the day answering the same questions about prices, insurance and free slots.',
        built: 'An Arabic voice agent that answers the clinic phone: it explains prices and insurance coverage and books appointments directly in the schedule.',
        role: 'Designed and built the agent: call flow, knowledge base, booking integration and guardrails.',
        results: [], ba: [],
      },
      ar: {
        name: 'مُجيب', kind: 'موظف استقبال صوتي بالعربية',
        problem: 'كانت عيادة أسنان تفقد مكالمات في أوقات الذروة وبعد الإغلاق، وكان الموظفون يقضون يومهم في الإجابة عن الأسئلة نفسها حول الأسعار والتأمين والمواعيد المتاحة.',
        built: 'وكيل صوتي عربي يرد على هاتف العيادة: يشرح الأسعار وتغطية التأمين، ويحجز المواعيد مباشرة في الجدول.',
        role: 'صممت الوكيل وبنيته: مسار المكالمة، وقاعدة المعرفة، والربط بنظام الحجز، وضوابط الأمان.',
        results: [], ba: [],
      },
    },
    salamah: {
      demo: '', video: '',
      en: {
        name: 'Salamah', kind: 'Patient-safety reporting',
        problem: 'Incident reports were written on paper or by email, root-cause analysis was rarely finished, and corrective actions were lost between departments.',
        built: 'A patient-safety system: quick incident reporting, RCA workflow, CAPA tracking with owners and due dates, and dashboards for the quality department.',
        role: 'Product owner and lead engineer.',
        results: [], ba: [],
      },
      ar: {
        name: 'سلامة', kind: 'الإبلاغ عن حوادث سلامة المرضى',
        problem: 'كانت بلاغات الحوادث تُكتب ورقيًا أو بالبريد، ونادرًا ما يكتمل تحليل السبب الجذري، وتضيع الإجراءات التصحيحية بين الأقسام.',
        built: 'نظام لسلامة المرضى: إبلاغ سريع عن الحوادث، ومسار لتحليل السبب الجذري، ومتابعة للإجراءات التصحيحية بمسؤول وموعد لكل إجراء، ولوحات متابعة لإدارة الجودة.',
        role: 'مالك المنتج والمهندس الرئيسي.',
        results: [], ba: [],
      },
    },
    realestate: {
      demo: '', video: '',
      en: {
        name: 'Real-estate tokens', kind: 'Fintech MVP',
        problem: 'A Saudi real-estate venture needed an investor-ready product to show how fractional property ownership would work, before raising funds.',
        built: 'An investor-ready MVP: the full investor front end plus a real Solidity contract layer for fractional ownership.',
        role: 'Built the MVP end to end: front end, smart contracts and security review.',
        results: [], ba: [],
      },
      ar: {
        name: 'ترميز العقارات', kind: 'نموذج أولي للتقنية المالية',
        problem: 'احتاج مشروع عقاري سعودي إلى منتج جاهز للعرض على المستثمرين يوضح كيف تعمل الملكية الجزئية للعقار، قبل جولة التمويل.',
        built: 'نموذج أولي جاهز للمستثمرين: واجهة المستثمر كاملة، وطبقة عقود ذكية حقيقية بلغة Solidity للملكية الجزئية.',
        role: 'بنيت النموذج من البداية إلى النهاية: الواجهة، والعقود الذكية، ومراجعة الأمان.',
        results: [], ba: [],
      },
    },
    jobbat: {
      demo: '', video: '',
      en: {
        name: 'Jobbat', kind: 'GCC job search',
        problem: 'Job seekers in the Gulf jump between many job boards and rewrite their CV for every application.',
        built: 'A Flutter app with a CV builder and outreach tools, a Python backend that collects job posts from many sources, and a bilingual website.',
        role: 'Founder and sole engineer: product, mobile app, backend and site.',
        results: [], ba: [],
      },
      ar: {
        name: 'Jobbat', kind: 'البحث عن وظائف في الخليج',
        problem: 'يتنقل الباحثون عن عمل في الخليج بين مواقع توظيف كثيرة، ويعيدون كتابة سيرتهم الذاتية مع كل طلب.',
        built: 'تطبيق Flutter فيه منشئ للسيرة الذاتية وأدوات للتواصل مع جهات التوظيف، وخادم Python يجمع الوظائف من مصادر عديدة، وموقع ثنائي اللغة.',
        role: 'المؤسس والمهندس الوحيد: المنتج، وتطبيق الجوال، والخادم، والموقع.',
        results: [], ba: [],
      },
    },
  };

  /* Approved testimonials only. Example (do not publish without approval):
     { en: { quote: '…', name: 'Dr. …', title: 'Quality Director, …' }, ar: { quote: '…', name: 'د. …', title: 'مدير الجودة، …' } } */
  var TESTIMONIALS = [];

  var UI = {
    en: { open: 'CASE STUDY', close: 'Close', problem: 'The problem', built: 'What I built', role: 'My role', results: 'Results',
          ba: 'Before → after', before: 'Before', after: 'After', demo: 'Open the live demo', video: 'Watch it work',
          tHead: 'WHAT THEY SAY', prev: 'Previous project', next: 'Next project' },
    ar: { open: 'دراسة الحالة', close: 'إغلاق', problem: 'المشكلة', built: 'ما الذي بنيته', role: 'دوري', results: 'النتائج',
          ba: 'قبل ← بعد', before: 'قبل', after: 'بعد', demo: 'افتح النسخة التجريبية', video: 'شاهده يعمل',
          tHead: 'ماذا يقولون', prev: 'المشروع السابق', next: 'المشروع التالي' },
  };

  var lang = function () { return (window.I18N && I18N.lang) === 'ar' ? 'ar' : 'en'; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ids = Object.keys(CASES);
  var dlg = document.getElementById('case');
  var body = dlg && dlg.querySelector('.cs-body');
  var current = null, opener = null;

  function render(id) {
    var c = CASES[id], L = lang(), t = c[L], u = UI[L], h = '';
    h += '<p class="cs-kind">' + esc(t.kind) + '</p><h3 class="cs-name" id="cs-title">' + esc(t.name) + '</h3>';
    if (c.video) h += '<video class="cs-video" src="' + esc(c.video) + '" controls muted playsinline preload="metadata" aria-label="' + esc(u.video) + '"></video>';
    h += '<dl class="cs-grid">';
    [['problem', t.problem], ['built', t.built], ['role', t.role]].forEach(function (r) {
      if (r[1]) h += '<div><dt>' + u[r[0]] + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    });
    if (t.results && t.results.length) h += '<div><dt>' + u.results + '</dt><dd><ul>' + t.results.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></dd></div>';
    h += '</dl>';
    if (t.ba && t.ba.length) {
      h += '<div class="cs-ba"><p class="cs-h">' + u.ba + '</p><table><thead><tr><th></th><th>' + u.before + '</th><th>' + u.after + '</th></tr></thead><tbody>';
      t.ba.forEach(function (r) { h += '<tr><th scope="row">' + esc(r.k) + '</th><td class="b">' + esc(r.before) + '</td><td class="a">' + esc(r.after) + '</td></tr>'; });
      h += '</tbody></table></div>';
    }
    if (c.demo) h += '<a class="cs-demo" href="' + esc(c.demo) + '" target="_blank" rel="noopener">' + u.demo + ' <svg class="ico fwd" aria-hidden="true"><use href="#i-right"/></svg></a>';
    body.innerHTML = h;
    body.scrollTop = 0;
    dlg.querySelector('.cs-x').setAttribute('aria-label', u.close);
    dlg.querySelector('.cs-prev').setAttribute('aria-label', u.prev);
    dlg.querySelector('.cs-next').setAttribute('aria-label', u.next);
    dlg.querySelector('.cs-count').textContent = (ids.indexOf(id) + 1) + ' / ' + ids.length;
    current = id;
  }

  function open(id, from) {
    if (!dlg || !CASES[id]) return;
    opener = from || document.activeElement;
    render(id);
    if (!dlg.open) dlg.showModal();
    if (window.__lenis) window.__lenis.stop();
    document.documentElement.classList.add('cs-on');
  }
  function close() { if (dlg && dlg.open) dlg.close(); }
  function step(d) { render(ids[(ids.indexOf(current) + d + ids.length) % ids.length]); }

  function labelButtons() {
    document.querySelectorAll('.cs-btn').forEach(function (b) {
      b.innerHTML = UI[lang()].open + ' <svg class="ico fwd" aria-hidden="true"><use href="#i-right"/></svg>';
      var c = CASES[b.getAttribute('data-case')];
      if (c && c.demo) b.insertAdjacentHTML('beforeend', ' <span class="cs-live">LIVE</span>');
    });
  }

  function renderTestimonials() {
    var sec = document.getElementById('words');
    if (!sec) return;
    if (!TESTIMONIALS.length) { sec.hidden = true; return; }
    var L = lang();
    sec.hidden = false;
    sec.querySelector('.sec-k span').textContent = '/ ' + UI[L].tHead;
    sec.querySelector('.tm').innerHTML = TESTIMONIALS.map(function (x) {
      var t = x[L] || x.en;
      return '<figure><blockquote>“' + esc(t.quote) + '”</blockquote><figcaption><b>' + esc(t.name) + '</b><span>' + esc(t.title) + '</span></figcaption></figure>';
    }).join('');
  }

  if (dlg) {
    dlg.querySelector('.cs-x').addEventListener('click', close);
    dlg.querySelector('.cs-prev').addEventListener('click', function () { step(-1); });
    dlg.querySelector('.cs-next').addEventListener('click', function () { step(1); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); }); // click on the backdrop
    dlg.addEventListener('close', function () {
      var v = body.querySelector('video'); if (v) v.pause();
      document.documentElement.classList.remove('cs-on');
      if (window.__lenis) window.__lenis.start();
      if (opener && opener.focus) opener.focus({ preventScroll: true });
    });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { if (e.target.closest('video')) return; step((e.key === 'ArrowRight') === (lang() !== 'ar') ? 1 : -1); }
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.cs-btn');
    if (b) { e.preventDefault(); open(b.getAttribute('data-case'), b); }
  });
  document.addEventListener('langchange', function () {
    labelButtons(); renderTestimonials();
    if (dlg && dlg.open && current) render(current);
  });

  labelButtons();
  renderTestimonials();
  window.CASES = { open: open };
})();
