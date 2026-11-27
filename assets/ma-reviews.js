/* MiniAnglers — English for the Judge.me reviews widget.
   Judge.me draws its texts in one language (Romanian, set in Judge.me >
   Settings > Language), but the site's RO/EN toggle (ma-i18n.js) is client-side,
   so this swaps Judge.me's known Romanian texts to English and back. It only
   touches the reviews block, the star badge and Judge.me's write-review modal.
   A text Judge.me adds later that is not in the list below simply stays Romanian:
   add it here (exact Romanian text -> English). */
(function () {
  'use strict';

  var EN = {
    'Recenzii Clienți': 'Customer Reviews',
    'Fii primul care scrie o recenzie': 'Be the first to write a review',
    'Scrie o recenzie': 'Write a review',
    'Ați recenzat deja acest produs de pe acest dispozitiv. Doriți să scrieți o altă recenzie?': 'You have already reviewed this product from this device. Would you like to write another review?',
    'Scrieți o altă recenzie': 'Write another review',
    'Nu acum': 'Not now',
    'Cum ați evalua acest produs?': 'How would you rate this product?',
    'Ne-ar plăcea foarte mult dacă ați împărtăși puțin despre experiența dumneavoastră.': 'We would love it if you shared a bit about your experience.',
    'Conținutul recenziei (Obligatoriu)': 'Review content (Required)',
    'Vă vom contacta doar cu privire la recenzia dumneavoastră, dacă este necesar. Prin trimiterea recenziei, sunteți de acord cu': 'We will only contact you about your review, if needed. By submitting your review, you agree to our',
    'termenii și condițiile': 'terms and conditions',
    'și': 'and',
    'politica de confidențialitate': 'privacy policy',
    'noastră.': '.',
    'Despre tine': 'About you',
    'Te rugăm să ne spui mai multe despre tine.': 'Please tell us more about you.',
    'Nume de afișare (Obligatoriu)': 'Display name (Required)',
    'Aceasta nu va fi vizibilă pentru alți clienți.': 'This will not be visible to other customers.',
    'Recenzie anonimă': 'Anonymous review',
    'Partajați o fotografie sau un videoclip': 'Share a photo or video',
    'Încărcați o fotografie sau un videoclip pentru a susține recenzia dvs.': 'Upload a photo or video to support your review.',
    'Clic pentru a încărca': 'Click to upload',
    'sau trage și lasă': 'or drag and drop',
    'Înapoi': 'Back',
    'Următorul': 'Next',
    'Mulțumim pentru recenzia ta!': 'Thank you for your review!',
    'O procesăm și va apărea în magazin în curând.': 'We are processing it and it will appear in the store soon.',
    'Ați dori să vă împărtășiți experiența de cumpărături cu noi?': 'Would you like to share your shopping experience with us?',
    'Apreciem feedback-ul tău și îl folosim pentru a ne îmbunătăți. Te rugăm să împărtășești orice gânduri sau sugestii pe care le ai.': 'We value your feedback and use it to improve. Please share any thoughts or suggestions you have.',
    'Închide': 'Close',
    'Începe să scrii aici...': 'Start writing here...',
    'Nume de afișare': 'Display name',
    'Lipiți aici URL-ul dvs. Youtube': 'Paste your YouTube URL here',
    'Verificat': 'Verified',
    'Cele mai recente': 'Most recent'
  };
  var RO = {};
  Object.keys(EN).forEach(function (k) { RO[EN[k]] = k; });

  var ROOTS = '.ma-reviews, .pdp-stars, .jdgm-write-review-modal';
  var ATTRS = ['placeholder', 'aria-label'];
  var busy = false;

  function swap(root, map) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, t;
    while ((n = w.nextNode())) {
      t = n.nodeValue.trim();
      if (t && map[t] !== undefined) n.nodeValue = n.nodeValue.replace(t, map[t]);
    }
    root.querySelectorAll('[placeholder], [aria-label]').forEach(function (el) {
      ATTRS.forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && map[v] !== undefined) el.setAttribute(a, map[v]);
      });
    });
  }

  function apply() {
    if (busy) return;
    busy = true;
    var map = window.MA_LANG === 'en' ? EN : RO;
    document.querySelectorAll(ROOTS).forEach(function (r) { swap(r, map); });
    busy = false;
  }

  // Judge.me renders after load and re-renders on interaction (modal steps).
  var queued = false;
  var mo = new MutationObserver(function () {
    if (busy || queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; apply(); });
  });

  function start() {
    if (!document.querySelector('.ma-reviews')) return;
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    apply();
    document.addEventListener('ma:lang', apply);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
