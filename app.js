/* A Lyme Life — interactions (vanilla) */
/* Mark that JS is live so the .reveal hidden state can apply; if this script
   never ran, content stays visible (no html.js-anim class = no opacity:0). */
document.documentElement.classList.add('js-anim');

/* ============================================================
   HubSpot Forms submission — newsletter capture posts here, so
   subscribers land in HubSpot (which can actually send the
   newsletter). Portal 246801121 (na2 region) / form d75e51fa-…
   Keeps the site's own styled forms + AJAX (no HubSpot embed script).
   Only forms marked data-hs-newsletter route here. The HubSpot form needs
   an Email field (required) and, for the newsletter page's name box, a
   First name field (optional). Rejects on non-2xx so the caller shows the
   real fallback instead of a false success.
   ============================================================ */
/* HubSpot source attribution. The tracking code (loaded by consent.js;
   UK/EU visitors only after they accept cookies) sets the hubspotutk cookie and records how the visitor
   arrived (organic search, referral, social, AI tool...). Passing that cookie
   as context.hutk ties the Forms API submission to the visitor, so HubSpot's
   Original Source shows the real channel instead of "Direct traffic".
   Without the cookie (blocked script, first paint) the submit still works. */
function alymelifeHubSpotContext() {
  var ctx = { pageUri: location.href, pageName: document.title };
  var m = document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/);
  if (m) ctx.hutk = decodeURIComponent(m[1]);
  return ctx;
}

/* The site's forms already post to HubSpot through the Forms API below, so
   tell the tracking code's "collected forms" feature to skip them; otherwise a
   lead could be recorded twice. (Also turn off non-HubSpot form collection in
   HubSpot settings; this attribute is the belt to that braces.) */
function alymelifeMarkFormsNoCollect() {
  var fs = document.querySelectorAll('form');
  for (var i = 0; i < fs.length; i++) fs[i].setAttribute('data-hs-do-not-collect', 'true');
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', alymelifeMarkFormsNoCollect);
else alymelifeMarkFormsNoCollect();

function alymelifeHubSpotSubmit(email, firstname) {
  var fields = [{ name: 'email', value: (email || '').trim() }];
  if (firstname && firstname.trim()) fields.push({ name: 'firstname', value: firstname.trim() });
  return fetch('https://api.hsforms.com/submissions/v3/integration/submit/246801121/d75e51fa-f231-4ac5-873b-ac39e526bb3a', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: fields,
      context: alymelifeHubSpotContext()
    })
  }).then(function (r) { if (!r.ok) throw new Error('HubSpot ' + r.status); return r; });
}

/* Generic HubSpot Forms v3 submit for the other A Lyme Life forms (lead-magnet
   guide + hyperthermia self-assessment). Same portal 246801121 (na2); the form
   GUID and fields are passed in. Rejects on non-2xx so callers show a real
   fallback instead of a false success. */
function alymelifeHubSpotPost(formGuid, fields) {
  return fetch('https://api.hsforms.com/submissions/v3/integration/submit/246801121/' + formGuid, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: fields, context: alymelifeHubSpotContext() })
  }).then(function (r) { if (!r.ok) throw new Error('HubSpot ' + r.status); return r; });
}

/* Safety net: if a HubSpot submit fails (e.g. the form is misconfigured in the
   portal), a high-intent lead must not be lost. Build a mailto to Christina with
   the visitor's details already written in, so the fallback is one click, not a
   "go type an email yourself." Returns an href the fail handlers surface. */
function alymelifeMailtoFallback(fields, subject) {
  var get = function (n) { for (var i = 0; i < fields.length; i++) { if (fields[i].name === n) return fields[i].value; } return ''; };
  var lines = [];
  var fn = get('firstname'); if (fn) lines.push('Name: ' + fn);
  var em = get('email'); if (em) lines.push('Email: ' + em);
  var ph = get('phone'); if (ph) lines.push('Phone: ' + ph);
  var st = get('journey_stage'); if (st) lines.push('Where I am: ' + st);
  var msg = get('message'); if (msg) lines.push('', msg);
  return 'mailto:christina@alymelife.com?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(lines.join('\n'));
}

(function () {
  // ---- Header shadow on scroll ----
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 24) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Mobile menu ----
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  if (toggle) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => links.classList.remove('open'))
    );
  }

  // ---- Site-wide article search (injected into the header nav) ----
  // The Articles index (blog.html) already honors ?q= on load, so a native
  // GET form pointed at blog.html?q=<term> needs no JS to navigate. This just
  // adds the control to every page's header without editing 87 HTML files.
  (function () {
    const navRow = document.querySelector('.site-header .nav') || document.querySelector('#header .nav');
    if (!navRow) return;
    const cta = navRow.querySelector('.nav-cta');
    if (!cta || cta.querySelector('.nav-search')) return;

    const ns = document.createElement('div');
    ns.className = 'nav-search';
    ns.innerHTML =
      '<button type="button" class="nav-search-toggle" aria-label="Search articles" aria-expanded="false">' +
        '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
      '</button>' +
      '<form class="nav-search-panel" role="search" action="blog.html" method="get">' +
        '<input type="search" name="q" placeholder="Search articles…" aria-label="Search articles" autocomplete="off">' +
      '</form>';
    cta.insertBefore(ns, cta.firstChild);

    const btn = ns.querySelector('.nav-search-toggle');
    const input = ns.querySelector('input');
    const setOpen = (v) => {
      ns.classList.toggle('open', v);
      btn.setAttribute('aria-expanded', v ? 'true' : 'false');
      if (v) { try { input.focus(); } catch (e) {} }
    };
    btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!ns.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!ns.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  })();

  // ---- FAQ accordion ----
  document.querySelectorAll('.faq-q').forEach((q) => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const ans = item.querySelector('.faq-a');
      const open = item.classList.contains('open');
      // READ before any WRITE so the click doesn't force a layout thrash
      // mid-handler (scrollHeight is the full content height regardless of the
      // collapsed max-height, so it's safe to read while still closed). Lower INP.
      const targetH = open ? 0 : ans.scrollHeight;
      document.querySelectorAll('.faq-item.open').forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!open) {
        item.classList.add('open');
        ans.style.maxHeight = targetH + 'px';
      }
    });
  });

  // ---- Form validation + success ----
  const form = document.getElementById('consultForm');
  if (form) {
    const setInvalid = (input, bad) => {
      const row = input.closest('.form-row');
      if (row) row.classList.toggle('invalid', bad);
    };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      const email = form.querySelector('#email');
      const stage = form.querySelector('#stage');
      const fname = form.querySelector('#fname');
      if (fname && !fname.value.trim()) ok = false;
      const emailBad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      setInvalid(email, emailBad);
      if (emailBad) ok = false;
      const stageBad = !stage.value;
      setInvalid(stage, stageBad);
      if (stageBad) ok = false;
      if (!ok) return;

      // ---- Send the consultation request to HubSpot (Forms v3) in place ----
      const submitBtn = form.querySelector('button[type="submit"]');
      const showSuccess = () => {
        form.classList.add('sent');
        document.getElementById('formSuccess').classList.add('show');
      };
      const fail = () => {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = 'Request My Free Consultation <span class="arrow">→</span>'; }
        const href = alymelifeMailtoFallback(withStage, 'Free consultation request — A Lyme Life');
        let note = document.getElementById('consultFallback');
        if (!note) {
          note = document.createElement('p');
          note.id = 'consultFallback';
          note.style.cssText = 'margin:14px 0 0;font-size:.92rem;color:var(--ink-soft,#555b62);';
          form.appendChild(note);
        }
        note.innerHTML = "Hmm — that didn't send on our end. " +
          '<a href="' + href + '" style="color:#6b8e3d;font-weight:700;text-decoration:underline;">' +
          'Email Christina directly →</a> — your details are already filled in, just hit send.';
      };

      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }
      const phone = form.querySelector('#phone');
      const message = form.querySelector('#message');
      const fields = [{ name: 'email', value: email.value.trim() }];
      if (fname && fname.value.trim()) fields.push({ name: 'firstname', value: fname.value.trim() });
      if (phone && phone.value.trim()) fields.push({ name: 'phone', value: phone.value.trim() });
      if (message && message.value.trim()) fields.push({ name: 'message', value: message.value.trim() });
      const withStage = (stage && stage.value) ? fields.concat([{ name: 'journey_stage', value: stage.value }]) : fields;
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', { lead_source: 'consultation_request', content_id: 'homepage-consult', page_path: location.pathname });
      }
      // Try with journey_stage; if that custom property's internal name doesn't
      // match, retry without it so the lead is never lost.
      alymelifeHubSpotPost('e48a5a7a-2fbe-477e-b056-1753d4804dcc', withStage)
        .then(showSuccess)
        .catch(function () {
          alymelifeHubSpotPost('e48a5a7a-2fbe-477e-b056-1753d4804dcc', fields).then(showSuccess).catch(fail);
        });
    });
    // clear error as user types
    form.querySelectorAll('input, select').forEach((el) => {
      el.addEventListener('input', () => setInvalid(el, false));
    });
  }

  // ---- Reveal on scroll ----
  const reveals = document.querySelectorAll('.reveal');
  // Hard guarantee: after a short window, force the visible end-state with no
  // transition dependency. In runtimes where IntersectionObserver and CSS
  // transitions never tick, this ensures content is NEVER stuck invisible.
  setTimeout(() => document.documentElement.classList.add('reveal-off'), 1600);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    document.documentElement.classList.add('reveal-off');
  }

  // ---- Mobile sticky "Book a free call" bar ----
  if (!document.querySelector('.mobile-cta-bar')) {
    var ctaHref = 'book.html';
    var bar = document.createElement('div');
    bar.className = 'mobile-cta-bar';
    bar.innerHTML = '<a href="' + ctaHref + '"><span>Free, no-pressure call with someone who\u2019s been there</span><strong>Book&nbsp;Now&nbsp;\u2192</strong></a>';
    document.body.appendChild(bar);
  }

  // ---- Newsletter popup: exit-intent (desktop) + scroll-depth (mobile), once per visitor ----
  (function () {
    var seen = false, sub = false;
    try { seen = localStorage.getItem('nlPopupSeen') === '1'; sub = localStorage.getItem('nlSub') === '1'; } catch (e) {}
    if (seen || sub) return;
    var pop = document.createElement('div');
    pop.className = 'nl-pop';
    pop.setAttribute('aria-hidden', 'true');
    pop.innerHTML = ''
      + '<div class="nl-pop-card" role="dialog" aria-modal="true" aria-labelledby="nlPopTitle">'
      +   '<button class="nl-pop-close" type="button" aria-label="Close">\u00d7</button>'
      +   '<div class="nl-pop-mark">\uD83D\uDC9B</div>'
      +   '<h3 id="nlPopTitle">Get Christina\u2019s Lyme guidance in your inbox</h3>'
      +   '<p>Honest updates from our family\u2019s Lyme journey \u2014 new guides and the hard-won lessons behind them. No spam, unsubscribe anytime.</p>'
      +   '<form class="c-sub-form nl-pop-form" data-hs-newsletter action="newsletter.html" method="POST">'
      +     '<input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0;height:0;width:0;">'
      +     '<input type="hidden" name="_subject" value="New newsletter subscriber (popup)">'
      +     '<input type="email" name="email" required placeholder="you@email.com" aria-label="Your email">'
      +     '<button class="btn btn-primary" type="submit">Subscribe</button>'
      +   '</form>'
      +   '<a class="nl-pop-learn" href="newsletter.html" style="display:inline-block;margin-top:10px;font-size:.82rem;color:var(--green-deep,#6f8a42);text-decoration:underline;text-underline-offset:2px;">What’s included &amp; how we protect your privacy →</a>'
      +   '<button class="nl-pop-dismiss" type="button">No thanks</button>'
      + '</div>';
    document.body.appendChild(pop);

    var shown = false, armed = false;
    var cleanup = function () {
      document.removeEventListener('mouseout', onExit);
      window.removeEventListener('scroll', onScrollDepth);
    };
    var open = function () {
      if (shown) return; shown = true;
      pop.classList.add('open'); pop.setAttribute('aria-hidden', 'false');
      try { localStorage.setItem('nlPopupSeen', '1'); } catch (e) {}
      cleanup();
    };
    var close = function () { pop.classList.remove('open'); pop.setAttribute('aria-hidden', 'true'); };
    pop.querySelector('.nl-pop-close').addEventListener('click', close);
    pop.querySelector('.nl-pop-dismiss').addEventListener('click', close);
    pop.addEventListener('click', function (e) { if (e.target === pop) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && shown) close(); });
    pop.querySelector('form').addEventListener('submit', function () { try { localStorage.setItem('nlSub', '1'); } catch (e) {} });

    var onExit = function (e) { if (armed && e.clientY <= 0) open(); };
    var onScrollDepth = function () {
      if (!armed) return;
      var reached = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (reached >= 0.55) open();
    };
    setTimeout(function () { armed = true; }, 6000);
    document.addEventListener('mouseout', onExit);
    window.addEventListener('scroll', onScrollDepth, { passive: true });
  })();

  // ---- Chronicles subscribe forms: AJAX so the reader isn't bounced off-site ----
  document.querySelectorAll('form.c-sub-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var done = function () {
        var ok = document.createElement('p');
        ok.className = 'c-sub-ok';
        ok.textContent = 'Thank you — you\u2019re on the list. 💛';
        form.parentNode.replaceChild(ok, form);
      };
      var fail = function () {
        alert('Sorry - that did not go through. Please try again, or email christina@alymelife.com and I will add you.');
      };
      // Every c-sub-form (inline article boxes, the exit popup, the Chronicles
      // subscribe blocks) is a newsletter signup — all route to HubSpot now.
      // Success shows only on a real 2xx; failure shows the fallback, never a
      // false "you're on the list".
      alymelifeHubSpotSubmit(data.get('email'), data.get('fname') || data.get('firstname')).then(done).catch(fail);
    });
  });
})();


/* ---- Social share (delegated; progressive enhancement) ---- */
(function () {
  document.addEventListener('click', function (e) {
    var copy = e.target.closest ? e.target.closest('.share-copy') : null;
    if (copy) {
      e.preventDefault();
      var url = copy.getAttribute('data-url');
      var lbl = copy.querySelector('.lbl');
      var setTxt = function (t) { if (lbl) lbl.textContent = t; };
      var flash = function () { copy.classList.add('share-copied'); setTxt('Copied!'); setTimeout(function () { copy.classList.remove('share-copied'); setTxt('Copy link'); }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(url).then(flash, flash); }
      else { try { var t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select(); document.execCommand('copy'); document.body.removeChild(t); flash(); } catch (err) {} }
      return;
    }
    var nat = e.target.closest ? e.target.closest('.share-native') : null;
    if (nat) {
      e.preventDefault();
      if (navigator.share) { navigator.share({ title: nat.getAttribute('data-title'), url: nat.getAttribute('data-url') }).catch(function () {}); }
      return;
    }
    var pop = e.target.closest ? e.target.closest('[data-share-pop]') : null;
    if (pop) { e.preventDefault(); window.open(pop.href, 'share', 'width=600,height=540,noopener,noreferrer'); return; }
  });
  if (navigator.share) {
    document.querySelectorAll('.share-native').forEach(function (b) { b.style.display = 'inline-flex'; });
  }
})();

/* ============================================================
   Analytics events (GA4 / gtag) — measures the funnel so we can
   optimize it. Fires nothing if gtag is unavailable (e.g. blocked).
   Events: cta_book_call, newsletter_signup, assessment_submit,
   outbound_partner_click, outbound_click, share, scroll_depth.
   Mark cta_book_call / newsletter_signup / assessment_submit as
   conversions in GA4 → Admin → Events.
   ============================================================ */
(function () {
  function track(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }
  var path = location.pathname + location.search;

  // ---- Clicks: CTAs, partner/outbound links, share ----
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a, button.share-btn') : null;
    if (!a) return;
    var href = a.getAttribute && a.getAttribute('href') || '';
    var text = (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80);

    // Primary conversion CTA — "Book a Free Call" / "Talk with Christina" now route to book.html
    if (href.indexOf('book.html') !== -1 || href.indexOf('#contact') !== -1) {
      track('cta_book_call', { link_text: text, page_path: path });
      return;
    }
    // Share buttons
    if (a.classList && a.classList.contains('share-btn')) {
      track('share', { method: text || 'share', page_path: path });
      return;
    }
    // Outbound links
    if (/^https?:\/\//i.test(href) && href.indexOf(location.host) === -1) {
      var isPartner = /thelymespecialist\.com|lymeimmunotherapy\.com/i.test(href);
      track(isPartner ? 'outbound_partner_click' : 'outbound_click', { link_url: href, link_text: text, page_path: path });
    }
  }, true);

  // ---- Form submits: newsletter vs. self-assessment ----
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || form.tagName !== 'FORM') return;
    if (form.classList && form.classList.contains('c-sub-form')) track('newsletter_signup', { page_path: path });
    else if (form.id === 'gateForm') track('assessment_submit', { page_path: path });
  }, true);

  // ---- Scroll depth (25/50/75/90%), once each ----
  var marks = [25, 50, 75, 90], hit = {}, ticking = false;
  function checkDepth() {
    ticking = false;
    var doc = document.documentElement, body = document.body;
    var scrollable = Math.max(doc.scrollHeight, body ? body.scrollHeight : 0) - window.innerHeight;
    if (scrollable <= 0) return;
    var pct = Math.round((window.scrollY / scrollable) * 100);
    for (var i = 0; i < marks.length; i++) {
      var m = marks[i];
      if (pct >= m && !hit[m]) { hit[m] = 1; track('scroll_depth', { percent: m, page_path: path }); }
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; (window.requestAnimationFrame || setTimeout)(checkDepth); }
  }, { passive: true });
})();

/* ---- Lead-magnet opt-in: AJAX submit, reveal instant download, fire GA lead event ---- */
(function () {
  var form = document.getElementById('guideForm');
  if (!form) return;
  var success = document.getElementById('guideSuccess');
  var errBox  = document.getElementById('guideError');
  var btn     = form.querySelector('button[type="submit"]');
  function onSuccess() {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        lead_source: 'lead_magnet',
        content_id: 'lyme-treatment-questions',
        page_path: location.pathname
      });
    }
    if (success) { form.hidden = true; success.hidden = false; }
    var dl = document.getElementById('guideDownload');
    if (dl) { try { dl.focus(); } catch (err) {} }
  }
  function onError() {
    if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
    if (errBox) errBox.hidden = false;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (errBox) errBox.hidden = true;
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }
    var fd = new FormData(form);
    // Newsletter page routes to the newsletter HubSpot form (email + first
    // name); the standalone lead-magnet page routes to its own HubSpot form.
    // Both reveal the guide on success and show the error box on failure.
    // alymelifeHubSpotPost rejects on any non-2xx response.
    var req;
    if (form.hasAttribute('data-hs-newsletter')) {
      // Newsletter page's guide form -> newsletter HubSpot form.
      req = alymelifeHubSpotSubmit(fd.get('email'), fd.get('fname'));
    } else {
      // Standalone lead-magnet page (15-questions guide) -> its own HubSpot form.
      var gfields = [{ name: 'email', value: (fd.get('email') || '').trim() }];
      var gfn = (fd.get('fname') || '').trim();
      if (gfn) gfields.push({ name: 'firstname', value: gfn });
      req = alymelifeHubSpotPost('62476c3f-48f5-470b-adcf-d1ce5c7d4e2d', gfields);
    }
    req.then(onSuccess).catch(onError);
  });
})();


/* ---- Hyperthermia self-assessment gate: AJAX to HubSpot, then booking ----
   The quiz populates hidden score/band/flags; we pack them into one HubSpot
   property (hyperthermia_assessment_result) so Christina sees candidacy at a
   glance. On success -> book.html. On HubSpot failure -> re-enable the
   button and show a retry message pointing to the free call. */
(function () {
  var form = document.getElementById('gateForm');
  if (!form) return;
  var btn = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }
    var fd = new FormData(form);
    var result = 'Score: ' + (fd.get('assessment_score') || 'n/a').trim()
      + ' | Band: ' + (fd.get('assessment_band') || 'n/a').trim()
      + ' | Safety flags: ' + (fd.get('safety_flags') || 'none').trim();
    var fields = [{ name: 'email', value: (fd.get('email') || '').trim() }];
    var fn = (fd.get('first_name') || '').trim();
    if (fn) fields.push({ name: 'firstname', value: fn });
    fields.push({ name: 'hyperthermia_assessment_result', value: result });
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', { lead_source: 'hyperthermia_assessment', content_id: 'hyperthermia-self-assessment', page_path: location.pathname });
    }
    var go = function () { window.location.href = 'book.html'; };
    alymelifeHubSpotPost('ce2f201c-e79b-4388-b434-25e305e9b42a', fields)
      .then(go)
      .catch(function () {
        if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
        alert('Sorry — that didn’t go through. Please try again, or book a free call and I’ll bring your result.');
      });
  });
})();

/* ---- Booking page: inline "message instead" form -> HubSpot consult form ----
   The lower-commitment path on book.html. Posts name/email/message to the same
   HubSpot consultation form as the homepage consult form, in place (no navigation
   away), so a hesitant visitor never loses the booking page. journey_stage is
   omitted (kept low-friction); HubSpot still records the page as the source. */
(function () {
  var form = document.getElementById('bookMsgForm');
  if (!form) return;
  var btn = form.querySelector('button[type="submit"]');
  var ok = document.getElementById('bookMsgSuccess');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var emailEl = form.querySelector('#bmEmail');
    var email = (emailEl && emailEl.value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { if (emailEl) emailEl.focus(); return; }
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
    var fields = [{ name: 'email', value: email }];
    var fn = (form.querySelector('#bmName').value || '').trim();
    if (fn) fields.push({ name: 'firstname', value: fn });
    var msg = (form.querySelector('#bmMsg').value || '').trim();
    if (msg) fields.push({ name: 'message', value: msg });
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', { lead_source: 'booking_message', content_id: 'book-message', page_path: location.pathname });
    }
    var done = function () { form.style.display = 'none'; if (ok) ok.hidden = false; };
    var fail = function () {
      if (btn) { btn.disabled = false; btn.innerHTML = 'Send Christina a message <span class="arrow">→</span>'; }
      var href = alymelifeMailtoFallback(fields, 'Message from the A Lyme Life booking page');
      var note = document.getElementById('bookMsgFallback');
      if (!note) {
        note = document.createElement('p');
        note.id = 'bookMsgFallback';
        note.style.cssText = 'margin:14px 0 0;font-size:.92rem;color:var(--ink-soft,#555b62);';
        form.appendChild(note);
      }
      note.innerHTML = "Hmm — that didn't send on our end. " +
        '<a href="' + href + '" style="color:#6b8e3d;font-weight:700;text-decoration:underline;">' +
        'Email Christina directly →</a> — your note is already filled in, just hit send.';
    };
    alymelifeHubSpotPost('e48a5a7a-2fbe-477e-b056-1753d4804dcc', fields).then(done).catch(fail);
  });
})();

/* ============================================================
   Click-to-enlarge lightbox for content photos.
   Purpose: Clarity showed ~12% of sessions dead-clicking — on an
   image-heavy site that's people clicking photos expecting them to
   enlarge. This converts that dead click into a real interaction.
   Rules: only non-linked content images open (links keep navigating),
   size-gated to skip icons/logos, and image-slots open only on the
   live site (in the authoring runtime a slot click still fills it).
   ============================================================ */
(function () {
  var box = null, imgEl = null, lastFocus = null;
  function ensureBox() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'lb-overlay';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Enlarged image');
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<button class="lb-close" type="button" aria-label="Close">×</button><img class="lb-img" alt="">';
    imgEl = box.querySelector('.lb-img');
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      if (e.target === box || (e.target.closest && e.target.closest('.lb-close'))) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && box.classList.contains('open')) close();
    });
  }
  function open(src, alt) {
    ensureBox();
    lastFocus = document.activeElement;
    imgEl.src = src; imgEl.alt = alt || '';
    box.classList.add('open'); box.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    var c = box.querySelector('.lb-close'); if (c) { try { c.focus(); } catch (e) {} }
    if (typeof window.gtag === 'function') window.gtag('event', 'image_zoom', { page_path: location.pathname });
  }
  function close() {
    if (!box) return;
    box.classList.remove('open'); box.setAttribute('aria-hidden', 'true');
    imgEl.removeAttribute('src');
    document.documentElement.style.overflow = '';
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }
  var authoring = !!(window.omelette && window.omelette.writeFile);
  function candidate(target) {
    if (!target || !target.closest) return null;
    // <image-slot> — the click retargets to the host element (shadow DOM).
    var slot = target.closest('image-slot[src]');
    if (slot) {
      if (authoring) return null;                       // authoring: click fills the slot
      if (slot.closest('a')) return null;               // linked: let the link work
      if (slot.classList.contains('pl-bg')) return null; // video tile: click plays
      if (slot.hasAttribute('data-no-zoom')) return null;
      return { src: slot.getAttribute('src'), alt: slot.getAttribute('alt') };
    }
    var img = target.closest('img');
    if (!img) return null;
    if (img.closest('a')) return null;                  // link/card: navigates
    if (img.hasAttribute('data-no-zoom')) return null;
    if (img.classList.contains('lb-img')) return null;  // the overlay image itself
    if ((img.offsetWidth || 0) < 180) return null;      // skip icons/logos/thumbs
    return { src: img.currentSrc || img.src, alt: img.alt };
  }
  document.addEventListener('click', function (e) {
    var c = candidate(e.target);
    if (!c || !c.src) return;
    e.preventDefault();
    open(c.src, c.alt);
  });
})();

/* ---- Booking conversion: fire GA4 event when HubSpot Meetings confirms a booking ---- */
(function () {
  window.addEventListener('message', function (e) {
    var d = e && e.data;
    var booked = d && (d.meetingBookSucceeded === true ||
                       (typeof d === 'object' && d.eventName === 'meetingBookSucceeded'));
    if (booked && typeof window.gtag === 'function') {
      window.gtag('event', 'book_call_scheduled', { method: 'hubspot_meetings', page_path: location.pathname });
    }
  });
})();

/* ============================================================
   Money-page conversion: assessment-first CTA + sticky mobile bar.
   The hyperthermia money pages' bottleneck is converting high-intent
   visitors, not getting more of them. Lead with the low-commitment,
   qualifying 5-min assessment (it lands candidacy data in HubSpot),
   keep booking as the clear secondary. Scoped by pathname so it only
   shows where "is hyperthermia right for you?" is on-topic.
   ============================================================ */
(function () {
  var MONEY = ['whole-body-hyperthermia-lyme', 'blog-wiegman-protocol', 'blog-germany',
    'blog-extreme-vs-moderate-hyperthermia', 'blog-lyme-treatment-centers', 'chronic-lyme-treatment'];
  var path = location.pathname.replace(/\/+$/, '');
  var slug = path.substring(path.lastIndexOf('/') + 1).replace(/\.html$/, '');
  if (MONEY.indexOf(slug) === -1) return;
  var ASSESS = 'hyperthermia-self-assessment.html';
  var BOOK = 'book.html';

  // 1) Assessment-first callout, injected right after the article standfirst.
  var sf = document.querySelector('article .standfirst') || document.querySelector('.standfirst');
  if (sf && sf.parentNode && !document.getElementById('assessCta')) {
    var box = document.createElement('div');
    box.id = 'assessCta';
    box.style.cssText = 'margin:22px 0 4px;padding:18px 20px;border:1px solid var(--line,#e3ddd0);border-left:4px solid #6b8e3d;border-radius:12px;background:var(--green-tint,#eef3e2);';
    box.innerHTML =
      '<p style="margin:0 0 10px;font-weight:700;color:var(--ink,#2d3239);font-size:1.05rem;">Not sure if hyperthermia is right for you?</p>' +
      '<p style="margin:0 0 14px;color:var(--ink-soft,#555b62);">Take the free 5-minute assessment — it walks through the same questions Christina would, and you’ll see where you stand. No cost, no pressure.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">' +
        '<a href="' + ASSESS + '" class="btn btn-primary" style="text-decoration:none;">Take the 5-min assessment <span class="arrow">→</span></a>' +
        '<a href="' + BOOK + '" style="color:#6b8e3d;font-weight:700;text-decoration:underline;">or book a free call</a>' +
      '</div>';
    sf.parentNode.insertBefore(box, sf.nextSibling);
  }

  // 2) Sticky mobile CTA bar (shown on phones only, via the CSS below).
  if (!document.getElementById('stickyCta')) {
    var bar = document.createElement('div');
    bar.id = 'stickyCta';
    bar.innerHTML =
      '<a href="' + ASSESS + '" class="sc-primary">Is hyperthermia right for you? Take the 5-min quiz →</a>' +
      '<a href="' + BOOK + '" class="sc-secondary" aria-label="Book a free call">Book</a>';
    document.body.appendChild(bar);
    var css = document.createElement('style');
    css.textContent =
      '#stickyCta{display:none}' +
      '@media (max-width:760px){' +
        '#stickyCta{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:1000;gap:8px;' +
          'padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.97);' +
          'border-top:1px solid var(--line,#e3ddd0);box-shadow:0 -4px 16px rgba(0,0,0,.08);align-items:center}' +
        '#stickyCta .sc-primary{flex:1;background:#6b8e3d;color:#fff;text-decoration:none;font-weight:700;' +
          'font-size:.9rem;text-align:center;padding:12px 10px;border-radius:10px;line-height:1.2}' +
        '#stickyCta .sc-secondary{flex:0 0 auto;background:var(--surface,#fff);border:1px solid #6b8e3d;' +
          'color:#6b8e3d;text-decoration:none;font-weight:700;padding:12px 14px;border-radius:10px}' +
        'body{padding-bottom:76px}' +
      '}';
    document.head.appendChild(css);
  }
})();
