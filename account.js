// Elaf Kids account page (Phase 5): parent auth + child profiles
const $ = id => document.getElementById(id);
const AVATARS = ['🐰', '🦊', '🦁', '🐼', '🦄', '🐸', '🐯', '🐵'];
let mode = 'in', pickedAvatar = 0;

// ---------- tabs ----------
function setMode(m) {
  mode = m;
  $('tabIn').classList.toggle('on', m === 'in');
  $('tabUp').classList.toggle('on', m === 'up');
  $('acGo').textContent = m === 'in' ? 'ادخل' : 'اعمل الحساب 🚀';
  $('acMsg').textContent = '';
}
$('tabIn').addEventListener('click', () => setMode('in'));
$('tabUp').addEventListener('click', () => setMode('up'));

// ---------- auth ----------
async function authCall(path, body) {
  const res = await fetch(SUPA_URL + path, {
    method: 'POST',
    headers: { apikey: SUPA_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, data };
}

$('acGo').addEventListener('click', async () => {
  const email = $('acEmail').value.trim(), pass = $('acPass').value;
  if (!email || !pass) { $('acMsg').textContent = 'اكتب الإيميل والباسورد 👆'; return; }
  if (mode === 'up' && pass.length < 6) { $('acMsg').textContent = 'الباسورد 6 حروف على الأقل'; return; }
  $('acGo').disabled = true;
  $('acMsg').textContent = 'لحظة...';
  try {
    const r = mode === 'in'
      ? await authCall('/auth/v1/token?grant_type=password', { email, password: pass })
      : await authCall('/auth/v1/signup', { email, password: pass });
    if (!r.ok || !r.data.access_token) {
      $('acMsg').textContent = mode === 'in' ? 'الإيميل أو الباسورد غلط ❌' : 'الحساب ده موجود قبل كده أو الإيميل مش صحيح ❌';
      $('acGo').disabled = false;
      return;
    }
    EK.acct = { access_token: r.data.access_token, refresh_token: r.data.refresh_token, user: { id: r.data.user.id, email: r.data.user.email } };
    localStorage.setItem('ek-acct', JSON.stringify(EK.acct));
    const pulled = await EK.cloudPull(true);
    if (!pulled) EK.cloudPush(); // first device: upload local state
    paint();
  } catch (e) { $('acMsg').textContent = 'مشكلة في الاتصال.. جرّب تاني'; }
  $('acGo').disabled = false;
});
$('acPass').addEventListener('keydown', e => { if (e.key === 'Enter') $('acGo').click(); });

$('acLogout').addEventListener('click', () => {
  EK.acct = null;
  localStorage.removeItem('ek-acct');
  localStorage.removeItem('ek-sync-ts');
  location.reload();
});

// ---------- kids ----------
function saveKids() {
  localStorage.setItem('ek-kids', JSON.stringify(EK.kids));
  localStorage.setItem('ek-active-kid', EK.activeKid);
  EK.cloudPush();
}

function paintKids() {
  $('kidAvatars').innerHTML = AVATARS.map((a, i) =>
    `<button class="st-av${i === pickedAvatar ? ' on' : ''}" data-i="${i}">${a}</button>`).join('');
  $('kidAvatars').querySelectorAll('.st-av').forEach(b =>
    b.addEventListener('click', () => { pickedAvatar = +b.dataset.i; paintKids(); }));

  $('kidList').innerHTML = EK.kids.length ? EK.kids.map(k => `
    <div class="st-row">
      <span class="st-kidav">${k.avatar}</span>
      <div class="st-info"><b>${k.name}</b><span>${k.age} سنين</span></div>
      ${EK.activeKid === k.id
        ? '<span class="ek-pill on">بيتفرج 👀</span>'
        : `<button class="ek-pill" data-pick="${k.id}">اختار</button>`}
      <button class="ek-pill danger" data-del="${k.id}">امسح</button>
    </div>`).join('') : '<div class="ek-empty sm">لسه مفيش ملفات أطفال.. ضيف أول واحد تحت 👇</div>';

  $('kidList').querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => {
    EK.activeKid = b.dataset.pick; saveKids();
    // Reload to load the new child's data
    location.reload();
  }));
  $('kidList').querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
    const k = EK.kids.find(x => x.id === b.dataset.del);
    if (!k || !confirm('تمسح ملف "' + k.name + '"؟')) return;
    EK.kids = EK.kids.filter(x => x.id !== k.id);
    if (EK.activeKid === k.id) EK.activeKid = '';
    saveKids(); paintKids();
  }));
}

$('kidAdd').addEventListener('click', () => {
  const name = $('kidName').value.trim();
  if (!name) { $('kidMsg').textContent = 'اكتب اسم الطفل الأول 👆'; return; }
  EK.kids.push({ id: 'k' + Date.now().toString(36), name, age: $('kidAge').value, avatar: AVATARS[pickedAvatar] });
  $('kidName').value = '';
  $('kidMsg').textContent = 'اتضاف ✅';
  saveKids(); paintKids(); paintSync();
});

function paintSync() {
  const ts = +($('acSync').dataset.ts = localStorage.getItem('ek-sync-ts') || 0);
  const kid = EK.kids.find(k => k.id === EK.activeKid);
  $('acSync').textContent =
    (ts ? 'آخر مزامنة: ' + new Date(ts).toLocaleString('ar-EG') : 'لسه مفيش مزامنة') +
    (kid ? ' · بيتفرج دلوقتي: ' + kid.avatar + ' ' + kid.name : '');
}
document.addEventListener('ek-synced', paintSync);

function paint() {
  const in_ = !!EK.acct;
  $('acctOut').style.display = in_ ? 'none' : '';
  $('acctIn').style.display = in_ ? '' : 'none';
  if (in_) {
    $('acHello').textContent = EK.acct.user.email;
    paintSync();
    paintKids();
    EK.cloudPull(true).then(changed => { if (changed) { paintKids(); paintSync(); } });
  }
}
paint();
