(function(){
var ALL=window.YTS||[],D=ALL,stage=document.getElementById('ytfeed'),idx=0,sound=false,apiReady=false;
var P=[],ready=[false,false,false],panels=[],cued=[],mutedRetry=[],blocked=[];
window.elafQA=function(){const e=curP();const v=vid(idx);return {id:v?.id,idx,state:e?.getPlayerState?.(),time:e?.getCurrentTime?.(),duration:e?.getDuration?.(),loaded:e?.getVideoData?.().video_id,error:lastError[v?.id]||null}};var lastError={};var order=[0,1,2]; // order[0]=prev panel, order[1]=cur panel, order[2]=next panel
var H=0,busy=false,slideTimer=0,pendingPanel=-1;
function mk(n){var s=document.createElement('section');s.className='ys-slide';
s.innerHTML='<div class="ys-box"><img alt="" decoding="async"><div class="ys-pl"><div id="ysp'+n+'"></div></div></div><div class="ys-cap"><b></b><span></span><a target="_blank" rel="noopener noreferrer">YouTube</a></div>';
stage.appendChild(s);return s}
for(var n=0;n<3;n++)panels.push(mk(n));
var layer=document.createElement('div');layer.className='ys-tap';layer.innerHTML='<span class="ys-hint">🔊 اضغط عشان الصوت</span><span class="ys-ico"></span>';stage.appendChild(layer);
var hint=layer.firstChild,ico=layer.lastChild;
var mb=document.createElement('button');mb.className='ys-menu';mb.type='button';mb.setAttribute('aria-label','الشريط السفلي');mb.textContent='▲';var nt=null;
mb.addEventListener('click',function(){var on=document.body.classList.toggle('ys-nav');mb.textContent=on?'▼':'▲';clearTimeout(nt);if(on)nt=setTimeout(function(){document.body.classList.remove('ys-nav');mb.textContent='▲'},5000)});document.body.appendChild(mb);
var bar=document.createElement('div');bar.className='ys-filter';bar.innerHTML='<button data-f="all" class="on">الكل</button><button data-f="ar">عربي</button><button data-f="q">🧠 تفاعلي</button><button data-f="en">English</button>';
stage.parentNode.insertBefore(bar,stage);
function vid(i){return (i>=0&&i<D.length)?D[i]:null}
function fill(p,i){var v=vid(i),s=panels[p];s.style.visibility=v?'visible':'hidden';if(!v)return;
s.querySelector('img').src='https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg';s.querySelector('b').textContent=v.t;
s.querySelector('span').textContent='القناة: '+v.c+' (يوتيوب)';s.querySelector('a').href='https://www.youtube.com/shorts/'+v.id;s.dataset.i=i}
function cue(p,i,play){var v=vid(i);if(!v||!ready[p])return;var pl=P[p];
try{if(play){mutedRetry[p]=false;blocked[p]=false;if(sound){pl.unMute();pl.setVolume(100)}else pl.mute();pl.loadVideoById(v.id)}else{pl.mute();pl.cueVideoById(v.id)}cued[p]=v.id;}catch(e){}}
function pos(dy,anim){H=stage.clientHeight;stage.style.setProperty('--sh',H+'px');stage.style.setProperty('--sw',stage.clientWidth+'px');for(var k=0;k<3;k++){var s=panels[order[k]];s.style.transition=anim||'none';s.style.transform='translate3d(0,'+((k-1)*H+dy)+'px,0)'}}
function layout(){fill(order[0],idx-1);fill(order[1],idx);fill(order[2],idx+1);pos(0)}
function setup(){layout();for(var k=0;k<3;k++){cue(order[k],idx+k-1,k===1)}}
window.onYouTubeIframeAPIReady=function(){apiReady=true;
for(let n=0;n<3;n++){P[n]=new YT.Player('ysp'+n,{width:'100%',height:'100%',playerVars:{playsinline:1,autoplay:0,mute:1,rel:0,controls:0,fs:0,disablekb:1,iv_load_policy:3},
events:{onError:function(e){const k=order.indexOf(n);const v=vid(idx+k-1);if(v)lastError[v.id]=e.data;},onReady:function(){ready[n]=true;var k=order.indexOf(n);cue(n,idx+k-1,k===1);if(k===1)try{P[n].playVideo()}catch(e){}},
onStateChange:function(e){
 if(e.data!==0||order[1]!==n||busy||drag||document.hidden||!vid(idx+1))return;
 try{if(e.target.getVideoData().video_id!==vid(idx).id)return}catch(x){return}
 commit(1);
},onAutoplayBlocked:function(){
 if((busy?pendingPanel:order[1])!==n||document.hidden)return;
 if(sound&&!mutedRetry[n]){mutedRetry[n]=true;try{P[n].mute();P[n].playVideo();return}catch(e){}}
 blocked[n]=true;if(!busy)promptPlay();
}}})}};
var t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t);
function curP(){return P[order[1]]}
function unmuteAll(){sound=true;layer.classList.add('snd');for(var n=0;n<3;n++){try{P[n].unMute();P[n].setVolume(100)}catch(e){}}}
function flash(c){ico.textContent=c;ico.classList.remove('go');void ico.offsetWidth;ico.classList.add('go')}
function promptPlay(){hint.textContent='اضغط للتشغيل';hint.style.display='inline-block';flash('▶')}
function tapAct(){var n=order[1],p=curP();if(!p||!ready[n])return;var s=-1;try{s=p.getPlayerState()}catch(e){}
if(mutedRetry[n]||blocked[n]){blocked[n]=false;mutedRetry[n]=false;hint.textContent='🔊 اضغط عشان الصوت';hint.style.display='';unmuteAll();try{p.playVideo()}catch(e){}flash('▶');return}
if(!sound||(s!==1&&s!==3)){unmuteAll();try{p.playVideo()}catch(e){}flash('▶');return}
if(s===1){try{p.pauseVideo()}catch(e){}flash('⏸')}else{try{p.playVideo()}catch(e){}flash('▶')}}
function commit(dir){ // dir=1 next, -1 prev
if(busy)return;var ni=idx+dir;if(!vid(ni)){pos(0,'transform .25s cubic-bezier(.2,.8,.2,1)');return}
busy=true;H=stage.clientHeight;var oldCur=order[1],newCur=order[1+dir];pendingPanel=newCur;mutedRetry[newCur]=false;blocked[newCur]=false;
// gesture-time: start new short now
var started=false;
try{var np=P[newCur];if(ready[newCur]&&cued[newCur]===vid(ni).id){if(sound){np.unMute();np.setVolume(100)}else{np.mute()}np.playVideo();started=true;}}catch(e){}
try{P[oldCur].pauseVideo()}catch(e){}
pos(-dir*H,'transform .3s cubic-bezier(.2,.8,.2,1)');
slideTimer=setTimeout(function(){slideTimer=0;idx=ni;var recycled;
if(dir===1){recycled=order[0];order=[order[1],order[2],recycled];fill(recycled,idx+1);}else{recycled=order[2];order=[recycled,order[0],order[1]];fill(recycled,idx-1);}
pos(0);if(!started&&ready[newCur]&&!document.hidden)cue(newCur,idx,true);var rk=order.indexOf(recycled);cue(recycled,idx+rk-1,false);
hint.textContent='🔊 اضغط عشان الصوت';hint.style.display=mutedRetry[newCur]?'inline-block':'';busy=false;pendingPanel=-1;if(blocked[newCur])promptPlay()},320)}
// gestures
var sy=0,sx=0,st=0,dy=0,drag=false,moved=false;
function gs(x,y){if(busy)return;sy=y;sx=x;st=Date.now();dy=0;drag=true;moved=false;pos(0)}
function gm(x,y){if(!drag)return;dy=y-sy;if(Math.abs(dy)>8||Math.abs(x-sx)>8)moved=true;
var d=dy;if((d>0&&!vid(idx-1))||(d<0&&!vid(idx+1)))d=d*0.25;pos(d)}
function ge(){if(!drag)return;drag=false;var dt=Math.max(1,Date.now()-st),v=Math.abs(dy)/dt;H=stage.clientHeight;
if(moved&&(Math.abs(dy)>H*0.2||(v>0.45&&Math.abs(dy)>30))&&Math.abs(dy)>Math.abs(0)){commit(dy<0?1:-1)}
else if(moved){pos(0,'transform .25s cubic-bezier(.2,.8,.2,1)')}
else{pos(0);tapAct()}}
layer.addEventListener('touchstart',function(e){var t=e.touches[0];gs(t.clientX,t.clientY)},{passive:true});
layer.addEventListener('touchmove',function(e){var t=e.touches[0];gm(t.clientX,t.clientY);e.preventDefault()},{passive:false});
layer.addEventListener('touchend',function(e){e.preventDefault();ge()},{passive:false});
layer.addEventListener('touchcancel',function(){drag=false;pos(0,'transform .25s ease')},{passive:true});
var md=false;layer.addEventListener('mousedown',function(e){md=true;gs(e.clientX,e.clientY)});
window.addEventListener('mousemove',function(e){if(md)gm(e.clientX,e.clientY)});
window.addEventListener('mouseup',function(){if(md){md=false;ge()}});
layer.addEventListener('wheel',function(e){if(Math.abs(e.deltaY)>30&&!busy)commit(e.deltaY>0?1:-1)},{passive:true});
document.addEventListener('keydown',function(e){if(e.key==='ArrowDown')commit(1);if(e.key==='ArrowUp')commit(-1)});
bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var f=b.dataset.f;
Array.prototype.forEach.call(bar.children,function(x){x.classList.toggle('on',x===b)});
clearTimeout(slideTimer);slideTimer=0;pendingPanel=-1;drag=false;D=f==='all'?ALL:ALL.filter(function(v){return f==='q'?v.q:v.l===f});idx=0;order=[0,1,2];busy=false;setup()});
window.addEventListener('resize',function(){pos(0)});
layout();
})();
