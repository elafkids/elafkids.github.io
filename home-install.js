(() => {
  const standalone = matchMedia('(display-mode: standalone)');
  let offer, installed = false;
  const ua = navigator.userAgent;
  const ios = /iP(hone|ad|od)/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const wrapper = android && (/; wv\)/i.test(ua) || !!window.ElafNative);
  addEventListener('beforeinstallprompt', e => {e.preventDefault(); offer = e;});
  addEventListener('appinstalled', () => {installed = true; offer = null; update();});
  const en = () => document.documentElement.lang === 'en';
  const copy = (ar, eng) => en() ? eng : ar;
  const get = id => document.getElementById(id);
  function update() {
    const row = get('ek-home-install');
    if (!row) return;
    row.hidden = installed || standalone.matches || navigator.standalone === true || wrapper || get('herobox')?.dataset.ekHome !== '1';
    get('ek-install-label').textContent = copy('ثبّت إيلاف كيدز مجاناً للأيفون', 'Install Elaf Kids free on iPhone');
    get('ek-android-label').textContent = copy('تحميل للأندرويد', 'Android download');
  }
  function instructions(chromeHelp = false) {
    const dialog = get('ek-install-help');
    dialog.dir = en() ? 'ltr' : 'rtl';
    dialog.lang = en() ? 'en' : 'ar';
    get('ek-install-title').textContent = chromeHelp
      ? copy('ثبّت إيلاف كيدز في Chrome','Install Elaf Kids in Chrome')
      : copy('ثبّت إيلاف كيدز مجاناً للأيفون','Install Elaf Kids free on iPhone');
    get('ek-install-steps').textContent = !chromeHelp
      ? copy('افتح الموقع في سفاري. اضغط مشاركة (أو قائمة الصفحة ثم مشاركة)، وبعدها «إضافة إلى الشاشة الرئيسية». فعّل «فتح كتطبيق ويب» لو ظهر، وبعدها اضغط «إضافة».', 'Open this site in Safari. Tap Share (or Page Menu, then Share), then Add to Home Screen. Turn on Open as Web App if shown, then tap Add.')
      : android
      ? copy('افتح الموقع في Chrome. اضغط قائمة النقط، ثم «تثبيت وإنشاء اختصار» أو «إضافة إلى الشاشة الرئيسية»، واختار «تثبيت».', 'Open this site in Chrome. Tap the three dots, then Install and create shortcut or Add to Home screen, and choose Install.')
      : copy('في Chrome، اختار أيقونة التثبيت جنب شريط العنوان لو ظهرت. أو افتح قائمة النقط ← «البث والحفظ والمشاركة» ← «تثبيت الصفحة كتطبيق».', 'In Chrome, click the install icon by the address bar if shown. Or open the three-dot menu → Cast, save, and share → Install page as app.');
    get('ek-install-chrome').hidden = ios || chromeHelp;
    get('ek-install-chrome').textContent = copy('التثبيت في Chrome','Install in Chrome');
    get('ek-install-close').textContent = copy('تمام', 'Done');
    if (!dialog.open) dialog.showModal();
  }
  async function install() {
    if (!offer) { instructions(true); return; }
    const ready = offer;
    offer = null;
    try {
      await ready.prompt();
      if ((await ready.userChoice)?.outcome === 'accepted') {installed = true; get('ek-install-help').close(); update();}
    } catch (_) {instructions(true);}
  }
  document.addEventListener('DOMContentLoaded', () => {
    get('ek-install-button').addEventListener('click', () => {
      if (window.EKGate) window.EKGate(() => instructions(), null, {msg:copy('التثبيت للكبار بس','Ask a grown-up to install')});
      else instructions();
    });
    get('ek-install-chrome').addEventListener('click', install);
    get('ek-install-close').addEventListener('click', () => get('ek-install-help').close());
    new MutationObserver(update).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
    standalone.addEventListener?.('change', update);
    document.addEventListener('ek-home-render',update);
    update();
  });
})();
