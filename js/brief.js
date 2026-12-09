/* LUTU category brief form.
   Questions come from /config/brief.json — never hard-code one here.
   The form produces a brief, not a price. Nothing is submitted to a server:
   the finished brief is handed to WhatsApp or email for the client to send. */
(function () {
  'use strict';

  var AR   = document.documentElement.dir === 'rtl';
  var FORM = document.getElementById('brief-form');
  if (!FORM) return;

  var B = null, SITE = null;
  var answers = {};

  var T = AR ? {
    choose:   '— اختر —',
    send:     'أرسل لي هذا الموجز',
    sendMail: 'أرسله بالبريد الإلكتروني بدلاً من ذلك',
    heading:  'موجزك',
    reply:    'نردّ خلال ٤٨ ساعة. لا حساب، ولا تقويم، ولا نموذج يُرسل إلى أي مكان — يفتح هذا الزر واتساب ومعه موجزك مكتوباً.',
    missing:  'أكمل الأسئلة أعلاه ليظهر موجزك.',
    intro:    'مرحباً لوتو، هذا موجزي:'
  } : {
    choose:   '— choose —',
    send:     'Send me this brief',
    sendMail: 'Send it by email instead',
    heading:  'Your brief',
    reply:    'We reply within 48 hours. No account, no calendar, and nothing is submitted anywhere — the button opens WhatsApp with your brief written out.',
    missing:  'Answer the questions above and your brief appears here.',
    intro:    'Hi LUTU, here is my brief:'
  };

  function lab(o, key) { return (AR && o[key + 'Ar']) ? o[key + 'Ar'] : (o[key + 'En'] || ''); }

  /* ---- conditionals ---- */
  function test(rule) {
    if (!rule) return true;
    if (rule.any) return rule.any.some(test);
    if (rule.all) return rule.all.every(test);
    var v = answers[rule.field];
    if (rule.in)    return !!v && rule.in.indexOf(v) !== -1;
    if (rule.notIn) return !!v && rule.notIn.indexOf(v) === -1;
    return true;
  }

  function visible() { return B.questions.filter(function (q) { return test(q.showIf); }); }

  function categoryChoice() {
    var q = B.questions[0];
    for (var i = 0; i < q.choices.length; i++) {
      if (q.choices[i].id === answers.category) return q.choices[i];
    }
    return null;
  }

  /* ---- render ---- */
  function render() {
    /* drop answers to questions that are no longer on screen, so a brief
       never carries a stale answer the client can no longer see */
    var live = {};
    visible().forEach(function (q) { live[q.id] = true; });
    Object.keys(answers).forEach(function (k) { if (!live[k]) delete answers[k]; });

    FORM.innerHTML = '';
    visible().forEach(function (q) {
      var row = document.createElement('div');
      row.className = 'brief__row';

      var id = 'bf-' + q.id;
      var l = document.createElement('label');
      l.setAttribute('for', id);
      l.textContent = lab(q, 'label');
      row.appendChild(l);

      var field;
      if (q.type === 'text') {
        field = document.createElement('input');
        field.type = 'text';
        field.placeholder = lab(q, 'placeholder');
        field.value = answers[q.id] || '';
        field.addEventListener('input', function () {
          answers[q.id] = field.value.trim();
          summarise();
        });
      } else {
        field = document.createElement('select');
        var blank = document.createElement('option');
        blank.value = ''; blank.textContent = T.choose;
        field.appendChild(blank);
        q.choices.filter(function (c) { return test(c.showIf); }).forEach(function (c) {
          var o = document.createElement('option');
          o.value = c.id; o.textContent = lab(c, 'label');
          field.appendChild(o);
        });
        field.value = answers[q.id] || '';
        field.addEventListener('change', function () {
          answers[q.id] = field.value;
          render();
        });
      }
      field.id = id;
      row.appendChild(field);
      FORM.appendChild(row);
    });

    summarise();
  }

  /* ---- the brief ---- */
  function lines() {
    var out = [];
    visible().forEach(function (q) {
      var v = answers[q.id];
      if (!v) return;
      /* the on-screen label is a question; the brief uses the short form */
      var name = lab(q, 'briefLabel') || lab(q, 'label');
      if (q.type === 'text') { out.push(name + ': ' + v); return; }
      for (var i = 0; i < q.choices.length; i++) {
        if (q.choices[i].id === v) { out.push(name + ': ' + lab(q.choices[i], 'label')); return; }
      }
    });
    return out;
  }

  function briefText() {
    return T.intro + '\n\n' + lines().join('\n');
  }

  function summarise() {
    var out  = document.getElementById('brief-out');
    var note = document.getElementById('brief-route');
    var acts = document.getElementById('brief-actions');
    if (!out) return;

    var c = categoryChoice();
    if (note) {
      var r = c && B.routes[c.route];
      note.textContent = r ? lab(r, 'note') : '';
      note.hidden = !r;
    }

    var ls = lines();
    /* the brief is worth sending once the category and the shoot type are in */
    var ready = !!answers.category && !!answers.shootType;

    out.textContent = ready ? ls.join('\n') : T.missing;
    if (acts) acts.hidden = !ready;
    if (!ready) return;

    var text = encodeURIComponent(briefText());
    var wa = document.getElementById('brief-wa');
    var em = document.getElementById('brief-email');
    if (wa && SITE.contact && SITE.contact.whatsappNumber) {
      wa.href = 'https://wa.me/' + SITE.contact.whatsappNumber + '?text=' + text;
    }
    if (em && SITE.contact && SITE.contact.email) {
      em.href = 'mailto:' + SITE.contact.email +
                '?subject=' + encodeURIComponent(AR ? 'موجز تصوير' : 'Shoot brief') +
                '&body=' + text;
    }
  }

  /* ---- boot ---- */
  Promise.all([
    fetch('/config/brief.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }),
    fetch('/config/site.json',  { cache: 'no-cache' }).then(function (r) { return r.json(); })
  ]).then(function (res) {
    B = res[0]; SITE = res[1];
    render();
    var shell = document.getElementById('brief');
    if (shell) shell.classList.add('brief--ready');
  }).catch(function (e) {
    /* config failed to load — the WhatsApp and email buttons below the form
       still work, so the client is never stranded */
    if (window.console) console.warn('LUTU: brief config unavailable', e);
  });

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('#brief-wa, #brief-email') : null;
    if (a && window.lutuTrack) {
      var c = categoryChoice();
      window.lutuTrack('brief_sent', {
        via: a.id === 'brief-wa' ? 'whatsapp' : 'email',
        category: answers.category || '',
        route: c ? c.route : ''
      });
    }
  });
})();
