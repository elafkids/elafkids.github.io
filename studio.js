// Elaf Kids Studio: login + upload + manage videos on Supabase
const $ = id => document.getElementById(id);
let TOK = JSON.parse(localStorage.getItem('ek-st') || 'null');
let editId = null;

function api(path, opts = {}) {
  return fetch(SUPA_URL + path, {
    ...opts,
    headers: {
      apikey: SUPA_KEY,
      Authorization: 'Bearer ' + (TOK ? TOK.access_token : SUPA_KEY),
      ...(opts.headers || {})
    }
  });
}
const pubUrl = p => SUPA_URL + '/storage/v1/object/public/videos/' + p;

async function boot() {
  if (TOK) {
    try {
      const u = await api('/auth/v1/user');
      if (!u.ok) { TOK = null; localStorage.removeItem('ek-st'); }
    } catch (e) { /* network hiccup: keep token */ }
  }
  paint();
}

function paint() {
  $('loginbox').style.display = TOK ? 'none' : '';
  $('dash').style.display = TOK ? '' : 'none';
  if (TOK) {
    $('stHello').textContent = 'أهلًا بيك يا بطل إيلاف 👋 ارفع فيديو جديد أو عدّل الموجود';
    if (!$('fCat').options.length) {
      CATS.filter(c => c !== 'الكل').forEach(c => {
        const o = document.createElement('option');
        o.value = c; o.textContent = (CAT_ICONS[c] || '') + ' ' + c;
        $('fCat').appendChild(o);
      });
      $('fCat').value = 'حواديت إيلاف';
    }
    loadList();
  }
}

// ---------- login / logout ----------
$('stLogin').addEventListener('click', async () => {
  $('stMsg').textContent = 'بنسجّل دخولك...';
  try {
    const res = await fetch(SUPA_URL + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { apikey: SUPA_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: $('stEmail').value.trim(), password: $('stPass').value })
    });
    if (!res.ok) { $('stMsg').textContent = 'الإيميل أو الباسورد غلط ❌'; return; }
    TOK = await res.json();
    localStorage.setItem('ek-st', JSON.stringify(TOK));
    $('stMsg').textContent = '';
    paint();
  } catch (e) { $('stMsg').textContent = 'مشكلة في الاتصال.. جرّب تاني'; }
});
$('stPass').addEventListener('keydown', e => { if (e.key === 'Enter') $('stLogin').click(); });
$('stLogout').addEventListener('click', () => {
  TOK = null; localStorage.removeItem('ek-st'); location.reload();
});

// ---------- helpers ----------
function uploadFile(path, blob, type, onprog) {
  return new Promise((resolve, reject) => {
    const x = new XMLHttpRequest();
    x.open('POST', SUPA_URL + '/storage/v1/object/videos/' + path);
    x.setRequestHeader('apikey', SUPA_KEY);
    x.setRequestHeader('Authorization', 'Bearer ' + TOK.access_token);
    x.setRequestHeader('Content-Type', type);
    x.setRequestHeader('x-upsert', 'true');
    x.upload.onprogress = e => { if (e.lengthComputable && onprog) onprog(e.loaded / e.total); };
    x.onload = () => x.status < 300 ? resolve() : reject(new Error('رفع فشل (' + x.status + ')'));
    x.onerror = () => reject(new Error('مشكلة في الاتصال أثناء الرفع'));
    x.send(blob);
  });
}

function videoDur(file) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(file);
    const v = document.createElement('video');
    v.preload = 'metadata'; v.src = url;
    v.onloadedmetadata = () => {
      const s = Math.round(v.duration || 0);
      URL.revokeObjectURL(url);
      resolve(Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'));
    };
    v.onerror = () => { URL.revokeObjectURL(url); resolve(''); };
  });
}

function captureThumb(file) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(file);
    const v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url;
    v.onloadeddata = () => { v.currentTime = Math.min(1.2, (v.duration || 3) / 2); };
    v.onseeked = () => {
      const c = document.createElement('canvas');
      c.width = 540; c.height = 960;
      const s = Math.max(540 / v.videoWidth, 960 / v.videoHeight);
      const w = v.videoWidth * s, h = v.videoHeight * s;
      c.getContext('2d').drawImage(v, (540 - w) / 2, (960 - h) / 2, w, h);
      c.toBlob(b => { URL.revokeObjectURL(url); resolve(b); }, 'image/jpeg', 0.85);
    };
    v.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    setTimeout(() => resolve(null), 8000);
  });
}

function prog(p) {
  $('fProgWrap').style.display = p > 0 ? '' : 'none';
  $('fProg').style.width = Math.round(p * 100) + '%';
}

// ---------- publish / save ----------
$('fPub').addEventListener('click', async () => {
  const title = $('fTitle').value.trim();
  const fields = {
    title,
    descr: $('fDesc').value.trim(),
    cat: $('fCat').value,
    age: $('fAge').value.trim() || '3-8',
    badge: $('fBadge').value.trim()
  };

  if (editId) { // save edits only
    $('fPub').disabled = true; $('fMsg').textContent = 'بنحفظ التعديل...';
    const res = await api('/rest/v1/videos?id=eq.' + encodeURIComponent(editId), {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fields)
    });
    $('fPub').disabled = false;
    if (res.ok) {
      $('fMsg').textContent = 'اتحفظ ✅';
      editId = null; $('fPub').textContent = 'انشر الفيديو 🚀';
      ['fTitle', 'fDesc', 'fBadge'].forEach(i => $(i).value = '');
      loadList();
    } else $('fMsg').textContent = 'الحفظ فشل.. جرّب تاني';
    return;
  }

  const file = $('fVideo').files[0];
  if (!file || !title) { $('fMsg').textContent = 'اختار الفيديو واكتب العنوان الأول 👆'; return; }
  $('fPub').disabled = true;
  try {
    const id = 'r' + Date.now().toString(36);
    $('fMsg').textContent = 'بنجهّز الصورة والمدة...';
    const [dur, autoThumb] = await Promise.all([videoDur(file), captureThumb(file)]);
    const thumbBlob = $('fThumb').files[0] || autoThumb;

    $('fMsg').textContent = 'بنرفع الفيديو...';
    await uploadFile('videos/' + id + '.mp4', file, file.type || 'video/mp4', p => prog(p * 0.75));
    let thumbUrl = '';
    if (thumbBlob) {
      await uploadFile('thumbs/' + id + '.jpg', thumbBlob, 'image/jpeg', p => prog(0.75 + p * 0.05));
      thumbUrl = pubUrl('thumbs/' + id + '.jpg');
    }
    let shortUrl = '';
    const sf = $('fShort').files[0];
    if (sf) {
      $('fMsg').textContent = 'بنرفع مقطع الشورتس...';
      await uploadFile('shorts/' + id + '.mp4', sf, sf.type || 'video/mp4', p => prog(0.8 + p * 0.18));
      shortUrl = pubUrl('shorts/' + id + '.mp4');
    }

    $('fMsg').textContent = 'بننشر...';
    prog(0.99);
    const res = await api('/rest/v1/videos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({
        id, ...fields, dur,
        src: pubUrl('videos/' + id + '.mp4'),
        thumb: thumbUrl, short_src: shortUrl
      })
    });
    if (!res.ok) throw new Error('insert ' + res.status);
    prog(1);
    $('fMsg').textContent = 'اتنشر ✅ شغال على الموقع دلوقتي';
    ['fTitle', 'fDesc', 'fBadge'].forEach(i => $(i).value = '');
    $('fVideo').value = ''; $('fThumb').value = ''; $('fShort').value = '';
    setTimeout(() => prog(0), 1500);
    loadList();
  } catch (e) {
    $('fMsg').textContent = 'حصل خطأ: ' + e.message;
  }
  $('fPub').disabled = false;
});

// ---------- manage list ----------
async function loadList() {
  const res = await api('/rest/v1/videos?select=*&order=created_at.desc');
  const rows = res.ok ? await res.json() : [];
  $('stList').innerHTML = rows.length ? rows.map(r => `
    <div class="st-row">
      ${r.thumb ? `<img src="${r.thumb}" alt="">` : '<span class="st-noth">🎬</span>'}
      <div class="st-info"><b>${r.title}</b><span>${r.cat || ''} · ${r.published || ''}</span></div>
      <button class="ek-pill" data-edit="${r.id}">عدّل</button>
      <button class="ek-pill danger" data-del="${r.id}">امسح</button>
    </div>`).join('') : '<div class="ek-empty sm">مفيش فيديوهات مرفوعة من الستوديو لسه</div>';

  $('stList').querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', async () => {
    const r = rows.find(x => x.id === b.dataset.edit);
    if (!r) return;
    editId = r.id;
    $('fTitle').value = r.title || '';
    $('fDesc').value = r.descr || '';
    $('fCat').value = r.cat || 'حواديت إيلاف';
    $('fAge').value = r.age || '3-8';
    $('fBadge').value = r.badge || '';
    $('fPub').textContent = 'احفظ التعديل 💾';
    $('fMsg').textContent = 'وضع التعديل: ' + r.title;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }));

  $('stList').querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', async () => {
    const r = rows.find(x => x.id === b.dataset.del);
    if (!r || !confirm('تمسح "' + r.title + '" نهائي؟')) return;
    const res = await api('/rest/v1/videos?id=eq.' + encodeURIComponent(r.id), { method: 'DELETE' });
    if (res.ok) {
      // best-effort storage cleanup
      ['videos/' + r.id + '.mp4', 'thumbs/' + r.id + '.jpg', 'shorts/' + r.id + '.mp4']
        .forEach(p => api('/storage/v1/object/videos/' + p, { method: 'DELETE' }).catch(() => {}));
      loadList();
    }
  }));
}

boot();

// ---------- change password ----------
$('stPassBtn').addEventListener('click', async () => {
  const p1 = $('stNewPass').value, p2 = $('stNewPass2').value;
  if (p1.length < 8) { $('stPassMsg').textContent = 'الباسورد لازم يكون 8 حروف على الأقل'; return; }
  if (p1 !== p2) { $('stPassMsg').textContent = 'الباسوردين مش زي بعض ❌'; return; }
  $('stPassBtn').disabled = true;
  $('stPassMsg').textContent = 'بنغيّر الباسورد...';
  try {
    const res = await api('/auth/v1/user', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: p1 })
    });
    $('stPassMsg').textContent = res.ok ? 'اتغيّر الباسورد ✅ استخدمه في الدخول الجاية' : 'التغيير فشل.. سجّل خروج وادخل تاني وجرّب';
    if (res.ok) { $('stNewPass').value = ''; $('stNewPass2').value = ''; }
  } catch (e) { $('stPassMsg').textContent = 'مشكلة في الاتصال.. جرّب تاني'; }
  $('stPassBtn').disabled = false;
});


// ---------- comment moderation ----------
async function loadComments() {
  const box = $('stComments'); if (!box) return;
  const res = await api('/rest/v1/comments?select=*&status=eq.pending&order=created_at.desc&limit=100');
  const rows = res.ok ? await res.json() : [];
  const esc = x => String(x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  box.innerHTML = rows.length ? rows.map(r => `
    <div class="st-row">
      <div class="st-info"><b>${esc(r.author)}</b><span>${esc(r.body)}</span><span>على: ${esc(r.video_id)}</span></div>
      <button class="ek-pill" data-ok="${r.id}">اعتمد ✅</button>
      <button class="ek-pill danger" data-no="${r.id}">امسح</button>
    </div>`).join('') : '<div class="ek-empty sm">مفيش تعليقات مستنية 🎉</div>';
  box.querySelectorAll('[data-ok]').forEach(b => b.addEventListener('click', async () => {
    await api('/rest/v1/comments?id=eq.' + b.dataset.ok, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'approved' }) });
    loadComments();
  }));
  box.querySelectorAll('[data-no]').forEach(b => b.addEventListener('click', async () => {
    await api('/rest/v1/comments?id=eq.' + b.dataset.no, { method: 'DELETE' });
    loadComments();
  }));
}
const _paint = paint;
paint = function () { _paint(); if (TOK) loadComments(); };
if (TOK) loadComments();

