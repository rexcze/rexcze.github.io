// CZ/EN switch for every page. Loaded in <head> without defer, so the right language is set before the first paint.
(function () {
  var root = document.documentElement;
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var lang = (q === 'cs' || q === 'en') ? q : saved || ((navigator.language || 'cs').slice(0, 2) === 'cs' ? 'cs' : 'en');

  function mark(l) { root.classList.toggle('en', l === 'en'); root.lang = l; }
  function set(l) {
    mark(l);
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.set === l)); });
    document.querySelectorAll('[data-cs]').forEach(function (e) {
      var t = e.getAttribute('data-' + l);
      if (e.matches('a, title')) e.textContent = t;
      else if (e.matches('meta')) e.setAttribute('content', t);
      else e.setAttribute('aria-label', t);
    });
    try { localStorage.setItem('lang', l); } catch (e) {}
  }

  mark(lang);
  document.addEventListener('DOMContentLoaded', function () {
    set(lang);
    document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.set); }); });
    document.querySelectorAll('.year').forEach(function (e) { e.textContent = new Date().getFullYear(); });
    // the address is put together here so that it is not in the page source
    var addr = ['rexcze', 'gmail.com'].join('@');
    document.querySelectorAll('a.mail').forEach(function (a) {
      a.href = 'mailto:' + addr;
      if (!a.hasAttribute('data-keep')) a.textContent = addr;
      a.closest('[hidden]') && (a.closest('[hidden]').hidden = false);
    });
  });
})();
