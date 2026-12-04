// Elaf Kids Live: official YouTube live embeds of useful Arabic kids channels
const wrap = document.getElementById('livewrap');
const params = new URLSearchParams(location.search);
const cur = LIVE.find(c => c.id === params.get('c'));

function lcard(c) {
  return `<a class="ek-card" href="live.html?c=${c.id}">
    <div class="ek-thumb ek-lthumb" style="background:${c.g}">
      <span class="ek-lemoji">${c.emoji}</span>
      <span class="ek-live-badge"><span class="dot"></span>${c.edu ? 'حسب الجدول' : 'مباشر'}</span>
      ${c.en ? '<span class="ek-en-badge">English 🔤</span>' : ''}
    </div>
    <div class="ek-cmeta">
      <div>
        <div class="ek-title">${c.name}</div>
        <div class="ek-sub">${c.desc}</div>
      </div>
    </div>
  </a>`;
}

if (!cur) {
  wrap.innerHTML = `<h1 class="ek-lh">بث مباشر 📺</h1>
    <p class="ek-lsub">قنوات أطفال عربية مفيدة شغالة دلوقتي — اختار قناة واتفرج</p>
    <div class="ek-grid ek-lgrid">${LIVE.map(lcard).join('')}</div>`;
} else {
  const others = LIVE.filter(c => c.id !== cur.id);
  wrap.innerHTML = `
    <a class="ek-lback" href="live.html">→ كل البثوث</a>
    <div class="ek-lplayer">
      <iframe id="lframe" src="${cur.ch ? 'https://www.youtube.com/embed/live_stream?channel=' + cur.ch + '&autoplay=1&rel=0' : 'https://www.youtube.com/embed/' + cur.yt + '?autoplay=1&rel=0'}" title="${cur.name} - بث مباشر" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
    </div>
    ${cur.ch ? `<div class="ek-lnote">لو مفيش بث شغال دلوقتي، البث بيبدأ في مواعيد الحصص. <a class="ek-lalt" href="#" id="lalt">شاهد آخر الدروس ▶</a></div>` : ''}
    <div class="ek-lhead">
      <span class="ek-lava" style="background:${cur.g}">${cur.emoji}</span>
      <div>
        <div class="ek-title">${cur.name} <span class="ek-live-badge inl"><span class="dot"></span>${cur.edu ? 'حسب الجدول' : 'مباشر'}</span></div>
        <div class="ek-sub">${cur.desc} · بث مباشر من قناة ${cur.name} على يوتيوب</div>
      </div>
    </div>
    <h2 class="ek-lh2">بثوث تانية 📺</h2>
    <div class="ek-grid ek-lgrid small">${others.map(lcard).join('')}</div>`;
}

(function(){var a=document.getElementById('lalt');if(a&&cur&&cur.ch){a.addEventListener('click',function(e){e.preventDefault();document.getElementById('lframe').src='https://www.youtube.com/embed?listType=playlist&list=UU'+cur.ch.slice(2)+'&autoplay=1&rel=0';a.style.display='none';});}})();
