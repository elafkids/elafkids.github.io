/* Welcome decoration and voice, once per homepage visit. No animation in reduced motion. */
(function(){
  try { if (sessionStorage.getItem('ek-bigwelcome')) return; } catch(e){}
  if (!/(^|\/)(index\.html)?$/.test(location.pathname)) return;
  var q = location.search;
  if (q.indexOf('series=') > -1 || q.indexOf('v=') > -1) return;
  try { sessionStorage.setItem('ek-bigwelcome', '1'); sessionStorage.setItem('ek-av-seen', '1'); } catch(e){}
  var motion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  var HEARTS = ['#f777a5','#e85485','#f49ec7','#f69094','#e86c9d','#f179b8'];
  var HEART_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"/></svg>';
  function fireworks(box, wide){
    var blooms=wide?[[19,47,0,'#d38f26','#f1aa36'],[82,49,360,'#cd438a','#a559cb']]:[[20,48,0,'#d38f26','#ebb641'],[80,52,360,'#cd438a','#a559cb']];
    blooms.forEach(function(b,j){
      var flower=document.createElement('span');flower.className='wl-firework';flower.style.left=b[0]+'%';flower.style.top=b[1]+'%';flower.style.setProperty('--wait',b[2]+'ms');flower.style.color=b[3];
      var trail=document.createElement('span');trail.className='wl-trail';trail.style.setProperty('--lift',(wide?132:101)+'px');flower.appendChild(trail);
      for(var i=0;i<24;i++){
        var spark=document.createElement('span');var inner=i>=16;spark.className='wl-spark'+(inner?' wl-spark-inner':'');var angle=inner?((i-16)*45+22):i*22.5;
        var a=(angle+j*12)*Math.PI/180;var r=(wide?(inner?36:64):(inner?26:46))+(i%3)*3;
        spark.style.setProperty('--sx',Math.round(Math.cos(a)*r)+'px');spark.style.setProperty('--sy',Math.round(Math.sin(a)*r)+'px');spark.style.setProperty('--angle',(angle+j*12+90)+'deg');
        if(inner) spark.style.color=b[4];flower.appendChild(spark);
      }
      box.appendChild(flower);
    });
  }
  function burst(n, fire){
    if ((motion && motion.matches)||document.hidden) return;
    var w = innerWidth, h = innerHeight;
    var box = document.createElement('div');
    box.className = 'wl-hearts';box.setAttribute('aria-hidden','true');
    if(fire) fireworks(box,w>=650);
    var f = document.createDocumentFragment();
    for (var i = 0; i < n; i++) {
      var s = document.createElement('i');
      s.innerHTML=HEART_SVG;s.style.color=HEARTS[i%HEARTS.length];
      var x0 = w * (0.1 + Math.random() * 0.8);
      s.style.left = x0 + 'px';
      s.style.top = (h * (0.55 + Math.random() * 0.4)) + 'px';
      s.style.fontSize = (15 + Math.random() * 18) + 'px';
      s.style.setProperty('--dx', ((Math.random() - 0.5) * 120) + 'px');
      s.style.setProperty('--dy', (-(h * (0.45 + Math.random() * 0.5))) + 'px');
      s.style.setProperty('--r', ((Math.random() - 0.5) * 50) + 'deg');
      s.style.animationDelay = (Math.random() * 0.55) + 's';
      s.style.animationDuration = (2.1 + Math.random() * 1) + 's';
      f.appendChild(s);
    }
    box.appendChild(f);
    document.body.appendChild(box);
    setTimeout(function(){ if (box.parentNode) box.parentNode.removeChild(box); }, 3800);
  }
  var played = false, openingSound = null, heardOpening = false, visualTimer;
  var fxUrl = '/welcome-fireworks.mp3?v=270';
  var fxWithVoice = '/welcome-fireworks-elaf.mp3?v=270';
  var welcomeVoice = '/welcome-elaf6.mp3';
  var evs = ['pointerup', 'touchend', 'click', 'keydown'];
  function off(){ evs.forEach(function(e){ document.removeEventListener(e, onTap, true); }); }
  function playAudio(url){ try { var a = new Audio(url); var p = a.play(); if (p && p.catch) p.catch(function(){}); } catch(e){} }
  function motionAllowed(){return !document.hidden && !(motion && motion.matches);}
  function opening(){if(!played)burst(innerWidth<650?15:21,true);}
  function tapBurst(){
    Array.prototype.forEach.call(document.querySelectorAll('.wl-firework'),function(b){b.remove();});
    burst(innerWidth<650?12:16,true);
  }
  function onTap(e){
    if (played || !e.isTrusted || (navigator.userActivation && !navigator.userActivation.isActive)) return;
    played = true; off();clearTimeout(visualTimer);
    var completedSound=heardOpening && (!openingSound || openingSound.ended || openingSound.currentTime>.86);
    if (openingSound) { openingSound.pause(); openingSound=null; }
    if(motionAllowed() && !completedSound){
      try {
        var a=new Audio(fxWithVoice);a.addEventListener('playing',tapBurst,{once:true});
        var p=a.play();if(p && p.catch)p.catch(function(){burst(innerWidth<650?10:14,false);playAudio(welcomeVoice);});
      } catch(e){burst(innerWidth<650?10:14,false);playAudio(welcomeVoice);}
    }else{
      burst(innerWidth<650?10:14,false);
      playAudio(welcomeVoice);
    }
  }
  evs.forEach(function(e){ document.addEventListener(e, onTap, { capture: true, passive: true }); });
  function go(){ setTimeout(function(){
    if (played || !motionAllowed()) return;
    try {
      var a=new Audio(fxUrl);openingSound=a;
      function silent(){if(openingSound!==a)return;clearTimeout(visualTimer);a.pause();openingSound=null;opening();}
      a.addEventListener('playing', function(){if(openingSound!==a)return;clearTimeout(visualTimer);heardOpening=true;opening();}, {once:true});
      visualTimer=setTimeout(silent,500);
      var p = a.play(); if(p && p.catch) p.catch(silent);
    } catch(e){clearTimeout(visualTimer);opening();}
  }, 350); }
  if (document.readyState === 'complete') go(); else addEventListener('load', go, {once:true});
})();
