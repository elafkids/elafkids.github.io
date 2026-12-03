const id = new URLSearchParams(location.search).get('v') || VIDEOS[0].id;
const v = VIDEOS.find(x => x.id === id) || VIDEOS[0];
document.title = `${v.title} - إيلاف كيدز`;
const others = VIDEOS.filter(x => x.id !== v.id);
document.getElementById('watch').innerHTML = `
  <section>
    <a class="ek-back" href="index.html">→ رجوع للرئيسية</a>
    <div class="ek-stage">
      <div class="blur" style="background-image:url('${v.thumb}')"></div>
      <video src="${v.src}" poster="${v.thumb}" controls playsinline preload="metadata"></video>
    </div>
    <h1 class="ek-wtitle">${v.title}</h1>
    <div class="ek-wmeta">${v.cat} · ${v.dur}</div>
    <div class="ek-desc">${v.desc}</div>
  </section>
  <aside class="ek-next">
    <h2>حكايات تانية</h2>
    ${others.map(o => `<a class="ek-nitem" href="watch.html?v=${o.id}">
      <span class="nth"><img src="${o.thumb}" alt="${o.title}" loading="lazy"><span class="ek-dur">${o.dur}</span></span>
      <span><span class="nt">${o.title}</span><div class="ns">${o.cat}</div></span>
    </a>`).join('')}
  </aside>`;
