// Lo que se toca en la portada. Sin este archivo la página se lee igual.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
  var both = function (es, en) { return '<span lang="es">' + es + '</span><span lang="en">' + en + '</span>'; };
  var ART = 'assets/img/home/';
  document.querySelector('meta[name="theme-color"]').setAttribute('content', '#FF8DB4');

  // ---------- Tarea de la portada: enviar → en revisión → aprobada ----------
  var PAW = '<svg viewBox="-16 -17 32 32" aria-hidden="true"><g transform="rotate(90)"><ellipse cy="5" rx="8.5" ry="7"/><ellipse cx="-10" cy="-4" rx="3.4" ry="4.6"/><ellipse cx="-3.8" cy="-9.5" rx="3.5" ry="5"/><ellipse cx="3.8" cy="-9.5" rx="3.5" ry="5"/><ellipse cx="10" cy="-4" rx="3.4" ry="4.6"/></g></svg>';
  var send = $('demo-send'), stamp = $('demo-stamp'), fox = $('demo-fox'), sent = false;
  ['waiting', 'celebration'].forEach(function (n) { new Image().src = ART + n + '.webp'; });
  send.addEventListener('click', function () {
    if (sent) {
      sent = false;
      stamp.innerHTML = both('Por hacer', 'To do');
      send.innerHTML = both('Enviar', 'Submit');
      fox.src = ART + 'task.webp';
      return;
    }
    sent = true;
    send.style.minWidth = send.offsetWidth + 'px'; // que no cambie de ancho al cargar
    send.disabled = true;
    send.classList.add('waiting');
    send.setAttribute('aria-busy', 'true');
    send.innerHTML = '<span class="steps-wait">' + PAW + PAW + PAW + '</span>';
    stamp.classList.remove('hit');
    stamp.innerHTML = both('En revisión', 'In review');
    fox.src = ART + 'waiting.webp';
    setTimeout(function () {
      stamp.innerHTML = both('Aprobada', 'Approved');
      fox.src = ART + 'celebration.webp';
      stamp.classList.add('hit');
      send.disabled = false;
      send.classList.remove('waiting');
      send.removeAttribute('aria-busy');
      send.innerHTML = both('Otra vez', 'Again');
    }, 1200);
  });

  // ---------- Nombre de los puntos ----------
  var input = $('points');
  var spots = all('.pts').map(function (el) { return { el: el, html: el.innerHTML }; });
  function rename() {
    var name = input.value.trim();
    spots.forEach(function (s) { if (name) s.el.textContent = name; else s.el.innerHTML = s.html; });
  }
  input.addEventListener('input', rename);
  all('[data-name]').forEach(function (b) {
    b.addEventListener('click', function () { input.value = b.getAttribute('data-name'); rename(); });
  });
  var root = document.documentElement;
  function hint() { input.placeholder = root.getAttribute('data-lang') === 'en' ? 'sweets' : 'dulces'; }
  new MutationObserver(hint).observe(root, { attributes: true, attributeFilter: ['data-lang'] });
  hint();
  rename(); // el navegador puede recordar lo escrito al recargar

  // ---------- Cupones ----------
  var balance = 200, status = $('shop-status');
  all('.coupon').forEach(function (c) {
    c.addEventListener('click', function () {
      var cost = Number(c.getAttribute('data-cost'));
      var taken = c.getAttribute('aria-pressed') === 'true';
      if (!taken && cost > balance) {
        var miss = cost - balance;
        status.innerHTML = both('Te faltan ' + miss + '. Toca hacer más tareas.', 'You need ' + miss + ' more. Time for more tasks.');
        c.classList.remove('short'); void c.offsetWidth; c.classList.add('short');
        return;
      }
      balance += taken ? cost : -cost;
      c.setAttribute('aria-pressed', String(!taken));
      $('balance').textContent = balance;
      status.innerHTML = taken ? both('Cupón devuelto.', 'Coupon returned.') : both('Canjeado. Ahora le toca cumplirlo a quien manda.', 'Redeemed. Now it’s the owner’s turn to deliver.');
    });
  });

  // ---------- Ánimo del zorrito ----------
  var LEVELS = [['sad', 10], ['sleeping', 35], ['happy', 65], ['celebration', 100]];
  function press(list, on) { list.forEach(function (b) { b.setAttribute('aria-pressed', String(b === on)); }); }
  var levels = all('[data-level]');
  levels.forEach(function (b) {
    b.addEventListener('click', function () {
      var l = LEVELS[Number(b.getAttribute('data-level'))];
      $('meter-fox').src = ART + l[0] + '.webp';
      $('meter-pct').textContent = l[1] + '%';
      $('meter-bar').style.width = l[1] + '%';
      press(levels, b);
    });
  });

  // ---------- Huellas que se van marcando al bajar ----------
  var path = $('path'), queued = false;
  function walk() {
    queued = false;
    var r = path.getBoundingClientRect();
    var p = Math.max(0, Math.min(1, (innerHeight * 0.62 - r.top) / r.height));
    path.style.setProperty('--walk', (p * 100).toFixed(1) + '%');
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(walk); } }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  walk();
})();
