(function(){
var D=window.YTS||[],feed=document.getElementById('ytfeed'),cur=null;
D.forEach(function(v,i){var s=document.createElement('section');s.className='ys-slide';s.dataset.i=i;
s.innerHTML='<div class="ys-box"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg"><div class="ys-frame"></div></div><div class="ys-cap"><b></b><span></span><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/shorts/'+v.id+'">YouTube</a></div>';
s.querySelector('b').textContent=v.t;s.querySelector('span').textContent='القناة: '+v.c+' (يوتيوب)';feed.appendChild(s)});
function play(s){if(cur===s)return;stop();cur=s;var v=D[s.dataset.i];var f=document.createElement('iframe');
f.src='https://www.youtube.com/embed/'+v.id+'?playsinline=1&autoplay=1&mute=1&rel=0&loop=1&playlist='+v.id;
f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.setAttribute('allowfullscreen','');f.title=v.t;s.querySelector('.ys-frame').appendChild(f)}
function stop(){if(cur){var fr=cur.querySelector('.ys-frame');fr.innerHTML=''}cur=null}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&e.intersectionRatio>=.7)play(e.target)})},{root:feed,threshold:[.7]});
Array.prototype.forEach.call(feed.children,function(s){io.observe(s)});
})();
