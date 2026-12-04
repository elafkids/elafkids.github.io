// TV pairing: a signed-in phone confirms the code shown as a QR on the TV
const $ = id => document.getElementById(id);
const code = (new URLSearchParams(location.search).get('c') || '').replace(/[^a-z0-9]/gi, '');
function show(which) { ['pStat', 'pLogin', 'pConfirm'].forEach(k => { $(k).style.display = k === which ? '' : 'none'; }); }
function msg(t) { $('pMsg').textContent = t; show('pStat'); }
function ready() {
  if (!code || code.length < 12) return msg('الكود مش صحيح.. امسح الكود من شاشة التلفزيون تاني 📺');
  if (!EK.acct) return show('pLogin');
  $('pWho').textContent = 'الحساب: ' + EK.acct.user.email;
  show('pConfirm');
}
$('pGo').addEventListener('click', async () => {
  const email = $('pEmail').value.trim(), pass = $('pPass').value;
  if (!email || !pass) { $('pLMsg').textContent = 'اكتب الإيميل والباسورد 👆'; return; }
  $('pGo').disabled = true; $('pLMsg').textContent = 'لحظة...';
  try {
    const res = await fetch(SUPA_URL + '/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: SUPA_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password: pass }) });
    const d = await res.json().catch(() => ({}));
    if (!res.ok || !d.access_token) { $('pLMsg').textContent = 'الإيميل أو الباسورد غلط ❌'; $('pGo').disabled = false; return; }
    EK.acct = { access_token: d.access_token, refresh_token: d.refresh_token, user: { id: d.user.id, email: d.user.email } };
    localStorage.setItem('ek-acct', JSON.stringify(EK.acct));
    ready();
  } catch (e) { $('pLMsg').textContent = 'مشكلة في الاتصال.. جرّب تاني'; }
  $('pGo').disabled = false;
});
$('pPass').addEventListener('keydown', e => { if (e.key === 'Enter') $('pGo').click(); });
$('pNo').addEventListener('click', () => msg('تمام، اتلغى. التلفزيون مااتربطش.'));
$('pYes').addEventListener('click', async () => {
  $('pYes').disabled = true; msg('بنربط التلفزيون...');
  try {
    const res = await acctFetch('/rest/v1/rpc/tv_claim', { method: 'POST', body: JSON.stringify({ p_code: code }) });
    const ok = res.ok ? await res.json() : false;
    if (ok === true) msg('تم! التلفزيون اتربط بحسابك ✅ ارجع للشاشة.');
    else msg('الكود انتهى أو اتستخدم.. اعمل كود جديد من شاشة التلفزيون وامسحه تاني 📺');
  } catch (e) { msg('مشكلة في الاتصال.. جرّب تاني'); }
});
ready();
