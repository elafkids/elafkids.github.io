(function(){
var ALL=window.YTS||[],D=ALL,feed=document.getElementById('ytfeed'),cur=-1,player=null,ready=false,pending=-1,sound=false,timer=null;
var host=document.createElement('div');host.className='ys-player';host.innerHTML='<div id="ysp"></div><div class="ys-tap" id="ystap"><span>🔊 اضغط عشان الصوت</span></div>';
document.body.appendChild(host);
function render(){feed.innerHTML='';D.forEach(function(v,i){var s=document.createElement('section');s.className='ys-slide';s.dataset.i=i;
s.innerHTML='<div class="ys-box"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg"></div><div class="ys-cap"><b></b><span></span><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/shorts/'+v.id+'">YouTube</a></div>';
s.querySelector('b').textContent=v.t;s.querySelector('span').textContent='القناة: '+v.c+' (يوتيوب)';feed.appendChild(s)})}
render();
var bar=document.createElement('div');bar.className='ys-filter';bar.innerHTML='<button data-f="all" class="on">الكل</button><button data-f="ar">عربي</button><button data-f="en">English</button>';
feed.parentNode.insertBefore(bar,feed);
bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var f=b.dataset.f;
Array.prototype.forEach.call(bar.children,function(x){x.classList.toggle('on',x===b)});
D=f==='all'?ALL:ALL.filter(function(v){return v.l===f});render();feed.scrollTop=0;cur=-1;load(0)});
function place(){var f=feed.getBoundingClientRect(),sl=feed.children[Math.max(cur,0)];if(!sl)return;var b=sl.querySelector('.ys-box').getBoundingClientRect();
host.style.left=b.left+'px';host.style.width=b.width+'px';host.style.height=b.height+'px';host.style.top=(f.top+(b.top-sl.getBoundingClientRect().top)+0)+'px'}
function unmute(){if(!player||!ready)return;try{player.unMute();player.setVolume(100);player.playVideo();sound=true;host.classList.add('snd')}catch(e){}}
function load(i){cur=i;place();host.classList.remove('hide');var v=D[i];if(!ready){pending=i;return}
player.loadVideoById(v.id);if(sound){try{player.unMute();player.setVolume(100)}catch(e){}}else{player.mute()}}
window.onYouTubeIframeAPIReady=function(){var v=D[Math.max(pending,0)]||D[0];
player=new YT.Player('ysp',{width:'100%',height:'100%',videoId:v.id,playerVars:{playsinline:1,autoplay:1,mute:1,rel:0,controls:1,fs:1},
events:{onReady:function(){ready=true;player.mute();player.playVideo();setTimeout(function(){try{player.unMute();player.setVolume(100)}catch(e){}},300);if(pending>=0&&pending!==0)load(pending)},
onStateChange:function(e){if(e.data===0){try{player.seekTo(0);player.playVideo()}catch(x){}}if(e.data===1&&sound){try{if(player.isMuted())host.classList.remove('snd')}catch(x){}}}}});};
var t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t);
var tap=document.getElementById('ystap');
['touchend','click'].forEach(function(ev){tap.addEventListener(ev,function(e){unmute();host.classList.add('snd')},{passive:true})});
['touchend','click','pointerup'].forEach(function(ev){document.addEventListener(ev,function(){if(sound&&ready){try{player.unMute();player.setVolume(100)}catch(e){}}},{passive:true,capture:true})});
feed.addEventListener('scroll',function(){host.classList.add('hide');clearTimeout(timer);timer=setTimeout(function(){var i=Math.round(feed.scrollTop/feed.clientHeight);if(i!==cur||host.classList.contains('hide')){if(i!==cur)load(i);else{place();host.classList.remove('hide')}}},180)},{passive:true});
window.addEventListener('resize',place);
cur=0;place();pending=0;
})();
