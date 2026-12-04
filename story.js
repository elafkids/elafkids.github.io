// Elaf World story engine (client-side). ?s=bear or ?s=moon
(function () {
  var EN = localStorage.getItem('ek-lang') === 'en';
  var L = EN ? 1 : 0;
  var $ = function (id) { return document.getElementById(id); };
  var id = (location.search.match(/[?&]s=([a-z]+)/) || [])[1] || 'bear';
  var S = EK_STORIES[id] || EK_STORIES.bear; id = EK_STORIES[id] ? id : 'bear';
  var cur = S.start, hist = [];
  function found() { try { return JSON.parse(localStorage.getItem('ek-world-' + id) || '[]'); } catch (e) { return []; } }
  function mark(e) { var f = found(); if (f.indexOf(e) < 0) { f.push(e); try { localStorage.setItem('ek-world-' + id, JSON.stringify(f)); } catch (x) {} } }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  $('stitle').textContent = S.title[L];
  document.title = S.title[L] + ' - ' + (EN ? 'Elaf Kids' : 'إيلاف كيدز');
  function render() {
    var n = S.nodes[cur], img = $('simg'), body = $('sbody'), ch = $('schoices');
    img.style.opacity = 0;
    setTimeout(function () { img.style.backgroundImage = 'url(' + n.i + ')'; img.style.opacity = 1; }, 120);
    body.innerHTML = n.t[L].split('\n').map(function (p) { return p ? '<p>' + esc(p) + '</p>' : ''; }).join('');
    body.className = 'st-body fade';
    void body.offsetWidth; body.className = 'st-body fade in';
    ch.innerHTML = '';
    if (n.e) {
      mark(cur);
      var f = found().length;
      body.insertAdjacentHTML('beforeend', '<div class="st-end">' + (EN ? 'The End 🌟 You found ' + f + ' of ' + S.ends.length + ' endings' : 'النهاية 🌟 اكتشفت ' + f + ' من ' + S.ends.length + ' نهايات') + '</div>');
      ch.innerHTML = '<button class="st-ch" data-act="again">' + (EN ? 'Play again 🔄' : 'العب تاني 🔄') + '</button><a class="st-ch st-alt" href="world.html">' + (EN ? 'All stories' : 'كل القصص') + '</a>';
    } else {
      n.c.forEach(function (c, i) {
        var b = document.createElement('button'); b.className = 'st-ch'; b.setAttribute('data-to', c[2]);
        b.textContent = (i + 1) + '. ' + c[L]; ch.appendChild(b);
      });
    }
    $('sback').style.visibility = hist.length ? 'visible' : 'hidden';
    var fb = ch.querySelector('button'); if (fb && hist.length) fb.focus();
  }
  $('schoices').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.getAttribute('data-act') === 'again') { cur = S.start; hist = []; render(); window.scrollTo(0, 0); return; }
    hist.push(cur); cur = b.getAttribute('data-to'); render();
    var top = $('simg').getBoundingClientRect().top + window.pageYOffset - 70; window.scrollTo(0, top);
  });
  $('sback').addEventListener('click', function () { if (hist.length) { cur = hist.pop(); render(); } });
  $('srestart').addEventListener('click', function () { cur = S.start; hist = []; render(); });
  document.addEventListener('keydown', function (e) {
    if (e.key >= '1' && e.key <= '9') { var bs = $('schoices').querySelectorAll('button'); var b = bs[parseInt(e.key, 10) - 1]; if (b) b.click(); }
  });
  render();
})();
