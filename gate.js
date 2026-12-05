(function(){
var PROT=/\/(parent|account|studio|pair|android)\.html$/;
var AD='٠١٢٣٤٥٦٧٨٩';function ar(n){return String(n).replace(/\d/g,function(d){return AD[d]})}
function passed(){try{return Date.now()-parseInt(sessionStorage.getItem('ek-gate-ok')||'0',10)<90000}catch(e){return false}}
function mark(){try{sessionStorage.setItem('ek-gate-ok',String(Date.now()))}catch(e){}}
var el=null;
function close(){if(el){el.remove();el=null}}
function gate(onPass,onCancel,opts){
close();opts=opts||{};
var a=12+Math.floor(Math.random()*18),b=11+Math.floor(Math.random()*9),ans=a+b,set={};set[ans]=1;
while(Object.keys(set).length<4){var w=ans+[-10,-3,-2,2,3,10,11][Math.floor(Math.random()*7)];if(w>0)set[w]=1}
var ch=Object.keys(set).map(Number).sort(function(){return Math.random()-.5});
el=document.createElement('div');el.className='ek-gate';el.setAttribute('role','dialog');
el.innerHTML='<div class="gt-card"><div class="gt-lock">🔒</div><h3>للكبار بس</h3><p>'+(opts.msg||'حل المسألة عشان تكمّل')+'</p><div class="gt-q">'+ar(a)+' + '+ar(b)+' = ؟</div><div class="gt-opts"></div><button class="gt-cancel" type="button">رجوع</button></div>';
var box=el.querySelector('.gt-opts');
ch.forEach(function(n){var bt=document.createElement('button');bt.type='button';bt.textContent=ar(n);
bt.addEventListener('click',function(e){e.stopPropagation();if(n===ans){mark();close();onPass&&onPass()}else{bt.classList.add('bad');el.querySelector('.gt-card').classList.add('shake');setTimeout(function(){gate(onPass,onCancel,opts)},450)}});box.appendChild(bt)});
el.querySelector('.gt-cancel').addEventListener('click',function(){close();onCancel&&onCancel()});
document.body.appendChild(el)}
window.EKGate=gate;
function standalone(){return window.navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)}
function install(){
var d=document.createElement('div');d.className='ek-gate';
d.innerHTML='<div class="gt-card gt-inst"><h3>ثبّت إيلاف كيدز كتطبيق 📲</h3><p><b>آيفون (Safari):</b> زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية».</p><p><b>أندرويد (Chrome):</b> القائمة ⋮ ثم «تثبيت التطبيق».</p><p>بعد كده افتحه من الأيقونة: بيفتح بملء الشاشة من غير شريط المتصفح.</p><p><b>عشان الطفل ما يخرجش من التطبيق:</b> فعّل «الوصول الموجّه» في آيفون (الإعدادات ← تسهيلات الاستخدام ← الوصول الموجّه) أو «تثبيت الشاشة» في أندرويد. دي إعدادات من الموبايل نفسه، والموقع مش قادر يعملها.</p><button class="gt-cancel" type="button">تمام</button></div>';
d.querySelector('button').addEventListener('click',function(){d.remove()});document.body.appendChild(d)}
document.addEventListener('click',function(e){
var inst=e.target.closest&&e.target.closest('[data-gate="install"]');
if(inst){e.preventDefault();e.stopPropagation();gate(install,null,{msg:'التثبيت للكبار بس'});return}
var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.dataset.gateOk)return;
var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||/^javascript:/i.test(h))return;
var u;try{u=new URL(a.href,location.href)}catch(x){return}
var ext=(u.protocol!=='http:'&&u.protocol!=='https:')||u.origin!==location.origin;
var prot=!ext&&PROT.test(u.pathname);
if(!ext&&!prot)return;
if(prot&&passed())return;
e.preventDefault();e.stopPropagation();
gate(function(){if(ext){window.open(u.href,'_blank','noopener')}else{location.href=u.href}},null,{msg:ext?'الرابط ده بيفتح برّه إيلاف كيدز':'الإعدادات للكبار بس'})
},true);
if(PROT.test(location.pathname)&&!passed()){gate(null,function(){location.replace('index.html')},{msg:'الإعدادات للكبار بس'})}
// back guard: only the first page of the visit
try{
if(!sessionStorage.getItem('ek-hg')){sessionStorage.setItem('ek-hg','1');history.replaceState({ekroot:1},'');history.pushState({ekt:1},'')}
window.addEventListener('popstate',function(e){
if(e.state&&e.state.ekroot){
gate(function(){history.back()},function(){history.pushState({ekt:1},'')},{msg:'عشان تخرج من التطبيق'});
history.pushState({ekt:1},'');
}});
}catch(e){}
})();
