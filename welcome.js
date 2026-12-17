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
    var blooms=wide?[[16,33,0,'#e9a836'],[84,33,280,'#dc64aa'],[19,55,560,'#7e86dc']]:[[16,36,0,'#e9a836'],[84,39,310,'#dc64aa']];
    blooms.forEach(function(b,j){
      var flower=document.createElement('span');flower.className='wl-firework';flower.style.left=b[0]+'%';flower.style.top=b[1]+'%';flower.style.setProperty('--wait',b[2]+'ms');flower.style.color=b[3];
      for(var i=0;i<8;i++){
        var spark=document.createElement('span');spark.className='wl-spark';var a=(i*45+j*12)*Math.PI/180;var r=(wide?47:33)+(i%2)*7;
        spark.style.setProperty('--sx',Math.round(Math.cos(a)*r)+'px');spark.style.setProperty('--sy',Math.round(Math.sin(a)*r)+'px');spark.style.setProperty('--angle',(i*45+j*12+90)+'deg');flower.appendChild(spark);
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
  var played = false;
  var evs = ['pointerdown', 'touchstart', 'click', 'keydown'];
  function off(){ evs.forEach(function(e){ document.removeEventListener(e, onTap, true); }); }
  function onTap(){
    if (played) return;
    played = true; off();
    burst(innerWidth<650?10:14,false);
    try { var a = new Audio('welcome-elaf6.mp3'); var p = a.play(); if (p && p.catch) p.catch(function(){}); } catch(e){}
  }
  evs.forEach(function(e){ document.addEventListener(e, onTap, { capture: true, passive: true }); });
  function go(){ setTimeout(function(){ burst(innerWidth<650?15:21,true); }, 350); }
  if (document.readyState === 'complete') go(); else addEventListener('load', go, {once:true});
})();
