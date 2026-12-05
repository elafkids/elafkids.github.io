(function(){
var ALL=window.QUIZ||[],wrap=document.getElementById('quizwrap'),N=10,round=[],i=0,score=0,lock=false,ac=null;
function sh(a){a=a.slice();for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t}return a}
function beep(ok){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var n=ok?[523,659,784]:[220,170];
n.forEach(function(f,k){var o=ac.createOscillator(),g=ac.createGain();o.type=ok?'triangle':'sine';o.frequency.value=f;o.connect(g);g.connect(ac.destination);
var t=ac.currentTime+k*.13;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.25,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.start(t);o.stop(t+.22)})}catch(e){}}
var SN={};function snd(k){try{var a=SN[k];if(!a){a=SN[k]=new Audio('audio/'+k+'.mp3');a.preload='auto'}a.currentTime=0;a.volume=k==='applause'?.7:1;var p=a.play();if(p&&p.catch)p.catch(function(){})}catch(e){}}
function say(t){try{if(!window.speechSynthesis)return;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='ar-EG';u.rate=.85;
var v=speechSynthesis.getVoices().filter(function(x){return /^ar/i.test(x.lang)})[0];if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
function start(){round=sh(ALL).slice(0,N).map(function(q){var idx=q.o.map(function(_,k){return k});return {e:q.e,q:q.q,o:sh(idx).map(function(k){return {t:q.o[k],ok:k===q.a}})}});i=0;score=0;lock=false;show()}
function dots(){var h='';for(var k=0;k<N;k++)h+='<span class="qz-dot'+(k<i?' done':k===i?' now':'')+'">'+(k<i?'⭐':'')+'</span>';return h}
function show(){var q=round[i];
wrap.innerHTML='<div class="qz"><div class="qz-top"><div class="qz-dots">'+dots()+'</div></div><div class="qz-card"><div class="qz-emoji">'+q.e+'</div><div class="qz-q">'+q.q+'</div><button class="qz-say" type="button" aria-label="اسمع السؤال">🔊</button></div><div class="qz-opts"></div><div class="qz-msg" id="qzmsg"></div></div>';
var box=wrap.querySelector('.qz-opts');
q.o.forEach(function(o){var b=document.createElement('button');b.type='button';b.className='qz-opt';b.textContent=o.t;b.addEventListener('click',function(){pick(b,o)});box.appendChild(b)});
wrap.querySelector('.qz-say').addEventListener('click',function(){say(q.q+' '+q.o.map(function(o){return o.t}).join('، أو '))})}
var good=['برافو يا بطل! 🎉','شاطر أوي! ⭐','ممتاز! 👏','إجابة صح! 🌟'],bad=['حاول تاني يا بطل 💪','قربت! جرّب مرة كمان'];
var SONG='audio/trophy-song.mp3',song=null,primed=false; /* set SONG='audio/xxx.mp3' to play a song on the trophy screen */
function prime(){if(primed||!SONG)return;primed=true;try{song=new Audio(SONG);song.preload='auto';song.muted=true;var p=song.play();if(p&&p.then)p.then(function(){song.pause();song.currentTime=0;song.muted=false}).catch(function(){song.muted=false})}catch(e){}}
function stopSong(){try{if(song){song.pause();song.currentTime=0}}catch(e){}}
function pick(b,o){prime();if(lock)return;var m=document.getElementById('qzmsg');
if(o.ok){lock=true;score++;b.classList.add('ok');snd('applause');setTimeout(function(){snd('q-bravo')},250);m.textContent=good[Math.floor(Math.random()*good.length)];m.className='qz-msg good';
setTimeout(function(){i++;lock=false;if(i>=N)end();else show()},1100)}
else{b.classList.add('bad');b.disabled=true;snd('q-retry');m.textContent=bad[0];m.className='qz-msg'}}
function end(){wrap.innerHTML='<div class="qz"><div class="qz-card qz-end"><div class="qz-emoji">🏆</div><div class="qz-q">كفاية كده! أنت بطل!</div><div class="qz-stars">'+Array(N+1).join('⭐')+'</div><button class="qz-song" type="button">🎵 شغّل الأغنية</button><button class="qz-again" type="button">نلعب تاني 🔁</button></div></div>';
snd('applause');var sb=wrap.querySelector('.qz-song');if(!SONG){sb.remove();sb=null}
function upd(){if(!sb)return;sb.textContent=song&&!song.paused?'⏸ وقّف الأغنية':'🎵 شغّل الأغنية'}
function playSong(){try{if(!song){song=new Audio(SONG)}song.muted=false;song.currentTime=0;var p=song.play();if(p&&p.catch)p.catch(function(){if(sb)sb.classList.add('pulse');upd()});if(song.onended!==null)song.onended=upd;song.onplay=upd;song.onpause=upd}catch(e){}}
if(sb)sb.addEventListener('click',function(){if(song&&!song.paused){song.pause()}else{playSong()}upd()});
if(sb){setTimeout(playSong,1800);upd()}
wrap.querySelector('.qz-again').addEventListener('click',function(){stopSong();start()})}
start();
})();
