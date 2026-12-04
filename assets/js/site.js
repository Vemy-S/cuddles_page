// Idioma y tema. Se carga en <head> (sin defer) para que no parpadee nada al abrir.
// Idioma: ?lang=es|en → elección guardada → idioma del navegador → español.
// Tema:   elección guardada → celeste ("sky", predeterminado). Opción: rosa ("rose").
(function () {
  var root = document.documentElement;

  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, v) { try { localStorage.setItem(key, v); } catch (e) { /* modo privado */ } }

  // ---------- Idioma ----------
  var LANG_KEY = 'cuddles-lang';
  function validLang(v) { return v === 'es' || v === 'en' ? v : null; }

  var fromUrl = validLang(new URLSearchParams(location.search).get('lang'));
  var fromBrowser = (navigator.language || 'es').toLowerCase().indexOf('en') === 0 ? 'en' : 'es';
  var lang = fromUrl || validLang(read(LANG_KEY)) || fromBrowser;
  if (fromUrl) save(LANG_KEY, fromUrl);

  function applyLang(v) {
    root.setAttribute('data-lang', v);
    root.setAttribute('lang', v);
    var title = root.getAttribute('data-title-' + v);
    if (title) document.title = title;
    var desc = document.querySelector('meta[name="description"]');
    var d = root.getAttribute('data-desc-' + v);
    if (desc && d) desc.setAttribute('content', d);
  }
  applyLang(lang);

  // ---------- Tema ----------
  var THEME_KEY = 'cuddles-theme';
  var BAR = { sky: '#F5F9FF', rose: '#FFF7F8' };

  function applyTheme(v) {
    if (v === 'rose') root.setAttribute('data-theme', 'rose');
    else root.removeAttribute('data-theme');
    var bar = document.querySelector('meta[name="theme-color"]');
    if (bar) bar.setAttribute('content', BAR[v] || BAR.sky);
  }
  applyTheme(read(THEME_KEY) === 'rose' ? 'rose' : 'sky');

  // ---------- Botones ----------
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var langBtn = e.target.closest('[data-set-lang]');
    if (langBtn) {
      var l = validLang(langBtn.getAttribute('data-set-lang'));
      if (l) { save(LANG_KEY, l); applyLang(l); }
      return;
    }
    var themeBtn = e.target.closest('[data-set-theme]');
    if (themeBtn) {
      var t = themeBtn.getAttribute('data-set-theme') === 'rose' ? 'rose' : 'sky';
      save(THEME_KEY, t);
      applyTheme(t);
    }
  });
})();
