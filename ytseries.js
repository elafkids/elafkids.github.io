(function(){
var D=window.YTSER||[],root=document.getElementById('yser'),flt='all',cur=null,ei=0,player=null,apiReady=false,pend=null,apiReq=false;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function th(id){return 'https://i.ytimg.com/vi/'+id+'/mqdefault.jpg'}
function list(){
destroy();cur=null;
var h='<div class="ysr-top"><h1>📺 مسلسلات اليوتيوب</h1><p>مسلسلات أطفال من القنوات الرسمية، بتشتغل هنا جوه إيلاف كيدز.</p></div><div class="ysr-flt"><button data-f="all"'+(flt==='all'?' class="on"':'')+'>الكل</button><button data-f="ar"'+(flt==='ar'?' class="on"':'')+'>عربي</button><button data-f="en"'+(flt==='en'?' class="on"':'')+'>English</button></div><div class="ysr-grid">';
D.forEach(function(s,i){if(flt!=='all'&&s.l!==flt)return;
h+='<button class="ysr-card" data-i="'+i+'" type="button"><span class="ysr-th"><img loading="lazy" alt="" src="'+th(s.eps[0].id)+'"><i>'+s.eps.length+' حلقة</i></span><b>'+esc(s.t)+'</b><span>'+esc(s.c)+'</span></button>'});
root.innerHTML=h+'</div>';
}
function destroy(){if(player){try{player.destroy()}catch(e){}player=null}}
function open(i,ep){
cur=D[i];ei=ep||0;
var h='<div class="ysr-bar"><button class="ysr-back" type="button">← المسلسلات</button><b>'+esc(cur.t)+'</b></div><div class="ysr-stage"><div class="ysr-vid"><div id="ysrp"></div></div></div><div class="ysr-now"></div><div class="ysr-eps">';
cur.eps.forEach(function(e,k){h+='<button class="ysr-ep" data-k="'+k+'" type="button"><span class="ysr-eth"><img loading="lazy" alt="" src="'+th(e.id)+'"></span><span class="ysr-et"><em>'+(k+1)+'</em> '+esc(e.t)+'</span></button>'});
root.innerHTML=h+'</div>';window.scrollTo(0,0);
load(cur.eps[ei].id);mark();
}
function mark(){var n=root.querySelector('.ysr-now');if(n&&cur)n.textContent='▶ '+cur.eps[ei].t;var l=root.querySelectorAll('.ysr-ep');for(var k=0;k<l.length;k++)l[k].classList.toggle('on',k===ei)}
function api(cb){if(apiReady)return cb();pend=cb;if(apiReq)return;apiReq=true;window.onYouTubeIframeAPIReady=function(){apiReady=true;if(pend){var f=pend;pend=null;f()}};var t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t)}
function load(id){api(function(){destroy();
player=new YT.Player('ysrp',{width:'100%',height:'100%',videoId:id,playerVars:{playsinline:1,autoplay:1,rel:0,modestbranding:1,iv_load_policy:3,fs:1,origin:location.origin},
events:{onStateChange:function(e){if(e.data===0&&cur&&ei<cur.eps.length-1){ei++;mark();try{player.loadVideoById(cur.eps[ei].id)}catch(x){}}},
onError:function(){if(cur&&ei<cur.eps.length-1){ei++;mark();try{player.loadVideoById(cur.eps[ei].id)}catch(x){}}}}})})}
root.addEventListener('click',function(e){
var t=e.target.closest('button');if(!t)return;
if(t.dataset.f){flt=t.dataset.f;list();return}
if(t.classList.contains('ysr-card')){location.hash='s'+t.dataset.i;return}
if(t.classList.contains('ysr-back')){history.length>1&&location.hash?history.back():(location.hash='');return}
if(t.classList.contains('ysr-ep')){ei=+t.dataset.k;mark();if(player&&player.loadVideoById)player.loadVideoById(cur.eps[ei].id);else load(cur.eps[ei].id);window.scrollTo(0,0)}
});
function route(){var m=/^#s(\d+)$/.exec(location.hash);if(m&&D[+m[1]])open(+m[1]);else list()}
window.addEventListener('hashchange',route);route();
})();
