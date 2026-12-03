// Elaf Kids parental settings page logic (Phase 6)
const $ = id => document.getElementById(id);
let settingPin = !EK.parent.pinHash; // first time: create PIN

function paintGate() {
  if (settingPin) {
    $('pGateSub').textContent = 'أول مرة هنا: اعمل بين كود من 4 أرقام يبقى سرك انت، بيه تدخل الإعدادات وتفتح المشاهدة وقت الحظر.';
    $('pGateLabel').textContent = 'اختار بين كود (4 أرقام)';
    $('pGatePin2Wrap').style.display = '';
    $('pGateGo').textContent = 'اعمل البين كود';
  }
}
$('pGateGo').addEventListener('click', () => {
  const p1 = $('pGatePin').value.trim();
  if (!/^\d{4,8}$/.test(p1)) { $('pGateMsg').textContent = 'البين كود من 4 لـ 8 أرقام'; return; }
  if (settingPin) {
    if (p1 !== $('pGatePin2').value.trim()) { $('pGateMsg').textContent = 'الرقمين مش زي بعض ❌'; return; }
    EK.pSetPin(p1);
    settingPin = false;
    openPanel();
  } else if (EK.pCheckPin(p1)) {
    openPanel();
  } else $('pGateMsg').textContent = 'البين كود غلط ❌';
});

function sw(el, on) { el.querySelector('.ek-switch').classList.toggle('on', on); }

function paintPanel() {
  $('pAge').value = EK.parent.age || '';
  $('pLimit').value = String(EK.parent.limitMin || 0);
  $('pBedFrom').value = EK.parent.bedFrom;
  $('pBedTo').value = EK.parent.bedTo;
  sw($('pBedBtn'), EK.parent.bedOn);
  sw($('pAutoplayBtn'), EK.parent.autoplay !== false);
  sw($('pShortsBtn'), EK.parent.shorts !== false);
  sw($('pApprovedBtn'), !!EK.parent.approvedOnly);
  const mins = Math.floor(EK.usage.secs / 60);
  $('pUsageToday').textContent = EK.parent.limitMin
    ? `النهاردة اتشاف ${mins} من ${EK.parent.limitMin} دقيقة`
    : `النهاردة اتشاف ${mins} دقيقة`;
  const kid = EK.kids.find(k => k.id === EK.activeKid);
  $('pSummary').textContent = kid
    ? `بيتفرج دلوقتي: ${kid.avatar} ${kid.name} (${kid.age} سنين) — سنه هو اللي بيحدد المحتوى`
    : 'مفيش طفل مختار من صفحة حسابي — الفئة العمرية اللي فوق هي اللي بتتطبق';
  paintVids();
}

function paintVids() {
  $('pVidList').innerHTML = VIDEOS.map(v => `
    <div class="st-row">
      ${v.thumb ? `<img src="${v.thumb}" alt="">` : '<span class="st-noth">🎬</span>'}
      <div class="st-info"><b>${v.title}</b><span>${v.cat || ''} · ${v.age || ''}</span></div>
      <button class="ek-pill${EK.parent.approved[v.id] ? ' on' : ''}" data-ok="${v.id}">معتمد ✅</button>
      <button class="ek-pill${EK.parent.blocked[v.id] ? ' danger' : ''}" data-no="${v.id}">${EK.parent.blocked[v.id] ? 'محظور 🚫' : 'احظر'}</button>
    </div>`).join('');
  $('pVidList').querySelectorAll('[data-ok]').forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.ok;
    if (EK.parent.approved[id]) delete EK.parent.approved[id]; else EK.parent.approved[id] = true;
    EK.pSave(); paintVids();
  }));
  $('pVidList').querySelectorAll('[data-no]').forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.no;
    if (EK.parent.blocked[id]) delete EK.parent.blocked[id]; else { EK.parent.blocked[id] = true; delete EK.parent.approved[id]; }
    EK.pSave(); paintVids();
  }));
}

[['pBedBtn', 'bedOn'], ['pAutoplayBtn', 'autoplay'], ['pShortsBtn', 'shorts'], ['pApprovedBtn', 'approvedOnly']]
  .forEach(([id, key]) => $(id).addEventListener('click', () => {
    const defTrue = key === 'autoplay' || key === 'shorts';
    const cur = defTrue ? EK.parent[key] !== false : !!EK.parent[key];
    EK.parent[key] = !cur;
    sw($(id), !cur);
  }));

$('pSaveBtn').addEventListener('click', () => {
  EK.parent.age = $('pAge').value;
  EK.parent.limitMin = +$('pLimit').value;
  EK.parent.bedFrom = $('pBedFrom').value || '20:00';
  EK.parent.bedTo = $('pBedTo').value || '07:00';
  if (EK.parent.autoplay === false) localStorage.setItem('ek-autonext', 'off');
  else localStorage.setItem('ek-autonext', 'on');
  EK.pSave();
  $('pMsg').textContent = 'اتحفظ ✅ بيتطبق على طول على كل أجهزتك';
});

$('pChangePin').addEventListener('click', () => {
  settingPin = true;
  $('pPanel').style.display = 'none';
  $('pGate').style.display = '';
  $('pGatePin').value = ''; $('pGatePin2').value = ''; $('pGateMsg').textContent = '';
  paintGate();
});

function openPanel() {
  $('pGate').style.display = 'none';
  $('pPanel').style.display = '';
  paintPanel();
}

paintGate();
// remote videos merge into the approvals list when the catalog arrives
document.addEventListener('ek-catalog', () => { if ($('pPanel').style.display !== 'none') paintVids(); });
