// Elaf Kids parental controls (Phase 6): PIN-gated settings, age filter, daily limit, bedtime
EK.parent = Object.assign({
  pinHash: '', age: '', limitMin: 0,
  bedOn: false, bedFrom: '20:00', bedTo: '07:00',
  autoplay: true, shorts: true, approvedOnly: false,
  approved: {}, blocked: {}, unlockDate: ''
}, JSON.parse(localStorage.getItem('ek-parent') || '{}'));
EK.pSave = function () { localStorage.setItem('ek-parent', JSON.stringify(EK.parent)); EK.cloudPush(); };

function pHash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return 'h' + h; }
EK.pSetPin = p => { EK.parent.pinHash = pHash(p); EK.pSave(); };
EK.pCheckPin = p => EK.parent.pinHash && pHash(p) === EK.parent.pinHash;

// ---------- age filter ----------
function pParseAge(str) {
  if (!str) return null;
  const lat = String(str).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  const nums = lat.match(/\d+/g);
  if (!nums) return null;
  const a = +nums[0], b = nums[1] ? +nums[1] : a;
  return [Math.min(a, b), Math.max(a, b)];
}
EK.pAgeGroup = function () {
  const kid = EK.kids && EK.kids.find(k => k.id === EK.activeKid);
  return (kid && kid.age) || EK.parent.age || '';
};
EK.pAgeAllowed = function (v) {
  const g = EK.pAgeGroup();
  if (!g) return true;
  const va = pParseAge(v.age);
  if (!va) return true; // no age info: don't hide
  const ga = pParseAge(g);
  return va[0] <= ga[1] && va[1] >= ga[0]; // ranges overlap
};
EK.pAllowed = function (v) {
  if (EK.parent.blocked[v.id]) return false;
  if (EK.parent.approvedOnly && !EK.parent.approved[v.id]) return false;
  return EK.pAgeAllowed(v);
};

// ---------- bedtime / daily limit ----------
function pMinutesNow() { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
function pToMin(t) { const p = (t || '0:0').split(':'); return (+p[0]) * 60 + (+p[1]); }
EK.pBedtimeNow = function () {
  if (!EK.parent.bedOn) return false;
  const from = pToMin(EK.parent.bedFrom), to = pToMin(EK.parent.bedTo), now = pMinutesNow();
  return from <= to ? (now >= from && now < to) : (now >= from || now < to);
};
function pToday() { return new Date().toISOString().slice(0, 10); }
// Per-child usage tracking
function pUsageKey() {
  const kid = localStorage.getItem('ek-active-kid') || '_shared';
  return 'ek-usage-' + kid;
}

EK.usage = Object.assign({ d: pToday(), secs: 0 }, JSON.parse(localStorage.getItem(pUsageKey()) || '{}'));
if (EK.usage.d !== pToday()) EK.usage = { d: pToday(), secs: 0 };
function usageSave() { localStorage.setItem(pUsageKey(), JSON.stringify(EK.usage));
  try { var lk = 'ek-ulog-' + (localStorage.getItem('ek-active-kid') || '_shared'), lg = JSON.parse(localStorage.getItem(lk) || '{}'); lg[EK.usage.d] = EK.usage.secs; var ks = Object.keys(lg).sort(); while (ks.length > 14) delete lg[ks.shift()]; localStorage.setItem(lk, JSON.stringify(lg)); } catch (e) {} }

// Get per-child limit (falls back to global limit)
EK.pGetLimit = function() {
  const kid = EK.kids && EK.kids.find(k => k.id === EK.activeKid);
  return (kid && kid.limitMin) || EK.parent.limitMin || 0;
};

EK.pLimitHit = function () {
  const limit = EK.pGetLimit();
  if (!limit) return false;
  if (EK.parent.unlockDate === pToday()) return false;
  return EK.usage.secs >= limit * 60;
};
EK.pBlocked = function () {
  if (EK.parent.unlockDate === pToday()) return null;
  if (EK.pBedtimeNow()) return 'bedtime';
  if (EK.pLimitHit()) return 'limit';
  return null;
};

// count real watch time from any playing video on the page
setInterval(() => {
  const v = document.querySelector('video');
  if (v && !v.paused && !v.ended && v.currentTime > 0) {
    EK.usage.secs += 15;
    if (EK.usage.secs % 60 < 15) usageSave();
    if (EK.pBlocked()) pShowBlock();
  }
}, 15000);

// ---------- blocking overlay ----------
function pShowBlock() {
  if (document.getElementById('pblock')) return;
  const why = EK.pBlocked();
  if (!why) return;
  document.querySelectorAll('video,audio').forEach(v => { try { v.pause(); } catch (e) {} });
  const div = document.createElement('div');
  div.id = 'pblock';
  div.innerHTML = `
    <div class="p-card">
      <div class="p-emoji">${why === 'bedtime' ? '🌙' : '⏰'}</div>
      <h1>${why === 'bedtime' ? 'وقت النوم يا بطل' : 'خلص وقت المشاهدة النهاردة'}</h1>
      <p>${why === 'bedtime' ? 'دلوقتي وقت الراحة، هنكمل الحكايات بكرة إن شاء الله' : 'اخدت وقتك كله النهاردة، العب حاجة تانية شوية 💛'}</p>
      <button class="ek-pill" id="pParentBtn">أنا ولي الأمر 🔓</button>
      <div class="p-pin" id="pPinWrap" style="display:none">
        <input type="password" id="pPinIn" inputmode="numeric" maxlength="8" placeholder="البين كود" dir="ltr">
        <button class="st-btn" id="pPinGo">افتح</button>
        <div class="st-msg" id="pPinMsg"></div>
      </div>
    </div>`;
  document.body.appendChild(div);
  div.querySelector('#pParentBtn').addEventListener('click', () => {
    div.querySelector('#pPinWrap').style.display = '';
    div.querySelector('#pPinIn').focus();
  });
  const tryPin = () => {
    if (EK.pCheckPin(div.querySelector('#pPinIn').value)) {
      EK.parent.unlockDate = pToday(); EK.pSave();
      div.remove();
    } else div.querySelector('#pPinMsg').textContent = 'البين كود غلط ❌';
  };
  div.querySelector('#pPinGo').addEventListener('click', tryPin);
  div.querySelector('#pPinIn').addEventListener('keydown', e => { if (e.key === 'Enter') tryPin(); });
}

// ---------- apply on load ----------
(function pApply() {
  // parental autoplay-off wins over the watch-page toggle
  if (EK.parent.autoplay === false) localStorage.setItem('ek-autonext', 'off');
  // shorts disabled: hide links, block the shorts page
  if (EK.parent.shorts === false) {
    document.querySelectorAll('a[href*="shorts.html"]').forEach(a => { a.style.display = 'none'; });
    if (document.body.dataset.page === 'shorts') {
      const m = document.querySelector('main') || document.body;
      m.innerHTML = '<div class="ek-empty" style="padding:60px 20px">الشورتس مقفولة من إعدادات ولي الأمر 🛡️</div>';
    }
  }
  if (EK.pBlocked()) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pShowBlock);
    else pShowBlock();
  }
})();
