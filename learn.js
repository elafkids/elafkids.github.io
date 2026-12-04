(function(){
  var en = false; try{ en = localStorage.getItem('ek-lang')==='en'; }catch(e){}
  function T(a,b){ return en?b:a; }
  var LET=[['أ','🍎','أرنب','🐰'],['ب','🦆','بطة','🦆'],['ت','🍊','تفاحة','🍎'],['ج','🐪','جمل','🐪'],['د','🐻','دب','🐻'],['ف','🐘','فيل','🐘'],['ق','🐱','قطة','🐱'],['س','🐟','سمكة','🐟'],['ن','⭐','نجمة','⭐'],['و','🌹','وردة','🌹'],['ط','🦜','طائر','🐦'],['ع','🍇','عنب','🍇']];
  var LETQ=[['أ','أرنب','🐰'],['ب','بطة','🦆'],['ت','تفاحة','🍎'],['ج','جمل','🐪'],['د','دب','🐻'],['ف','فيل','🐘'],['ق','قطة','🐱'],['س','سمكة','🐟'],['ن','نجمة','⭐'],['و','وردة','🌹'],['ع','عنب','🍇'],['ز','زرافة','🦒']];
  var ANI=[['🐱','قطة','مياو'],['🐶','كلب','هوهو'],['🐮','بقرة','موو'],['🐑','خروف','ماااع'],['🐔','دجاجة','كوكو'],['🦆','بطة','كواك'],['🐴','حصان','ihihi'],['🦁','أسد','غرررر']];
  var ANIEN={'قطة':'Cat','كلب':'Dog','بقرة':'Cow','خروف':'Sheep','دجاجة':'Hen','بطة':'Duck','حصان':'Horse','أسد':'Lion'};
  var AR='٠١٢٣٤٥٦٧٨٩';
  function ar(n){ return en?String(n):String(n).split('').map(function(c){return AR[+c];}).join(''); }
  function say(t,l){ try{ if(!window.speechSynthesis) return; speechSynthesis.cancel(); var u=new SpeechSynthesisUtterance(t); u.lang=l||(en?'en-US':'ar-SA'); u.rate=.85; speechSynthesis.speak(u);}catch(e){} }
  function sh(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
  var box=document.getElementById('lbox'), score=0, mode='', tot=0;
  function menu(){
    mode=''; score=0; tot=0;
    box.innerHTML='<h1>🎓 '+T('العب واتعلم مع إيلاف','Play & learn with Elaf')+'</h1><p>'+T('اختار لعبة:','Pick a game:')+'</p><div class="ln-m">'+
      '<button data-m="let">🔤<b>'+T('الحروف','Letters')+'</b></button><button data-m="num">🔢<b>'+T('الأرقام','Numbers')+'</b></button><button data-m="col">🎨<b>'+T('الألوان','Colors')+'</b></button><button data-m="ani">🐮<b>'+T('أصوات الحيوانات','Animal sounds')+'</b></button></div>';
  }
  var COL=[['أحمر','Red','#e53935'],['أزرق','Blue','#1e88e5'],['أخضر','Green','#43a047'],['أصفر','Yellow','#fdd835'],['برتقالي','Orange','#fb8c00'],['بنفسجي','Purple','#8e24aa'],['وردي','Pink','#ec407a']];
  function q(){
    var prompt, big, opts, right, speak;
    if(mode==='let'){ var it=LETQ[Math.floor(Math.random()*LETQ.length)]; big=it[0]; prompt=T('أنهي صورة بتبدأ بحرف','Which picture starts with the letter')+(en?' '+big:''); right=it[2]; opts=sh([it[2]].concat(sh(LETQ.filter(function(x){return x[0]!==it[0];})).slice(0,2).map(function(x){return x[2];}))); speak=T('حرف '+big,'Letter '+big); }
    else if(mode==='num'){ var n=1+Math.floor(Math.random()*9), e=['🍎','⭐','🐥','🎈','🍓'][Math.floor(Math.random()*5)]; big=new Array(n+1).join(e+' '); prompt=T('عدّ معايا: كام واحد؟','Count with me: how many?'); right=ar(n); var o={}; o[n]=1; while(Object.keys(o).length<3){ o[1+Math.floor(Math.random()*9)]=1; } opts=sh(Object.keys(o).map(ar)); speak=''; }
    else if(mode==='col'){ var c=COL[Math.floor(Math.random()*COL.length)]; big='<span class="ln-dot" style="background:'+c[2]+'"></span>'; prompt=T('اللون ده اسمه إيه؟','What color is this?'); right=T(c[0],c[1]); opts=sh([right].concat(sh(COL.filter(function(x){return x!==c;})).slice(0,2).map(function(x){return T(x[0],x[1]);}))); speak=''; }
    else { var a=ANI[Math.floor(Math.random()*ANI.length)]; big='🔊'; prompt=T('سمعت الصوت؟ مين اللي بيقول ','Which animal says ')+(en?'':'"'+(a[2]==='ihihi'?'ihihi':a[2])+'"؟'); right=a[0]; opts=sh([a[0]].concat(sh(ANI.filter(function(x){return x!==a;})).slice(0,2).map(function(x){return x[0];}))); speak=a[2]==='ihihi'?'':a[2]; if(en) prompt='Which animal makes this sound: '+(ANIEN[a[1]]==='Dog'?'Woof':a[2])+'?'; }
    box.innerHTML='<div class="ln-top"><button id="lback">‹ '+T('رجوع','Back')+'</button><span>⭐ '+ar(score)+'</span></div><p class="ln-q">'+prompt+'</p><div class="ln-big" id="lbig">'+(mode==='let'?'<span>'+big+'</span>':big)+'</div><div class="ln-o">'+opts.map(function(x){return '<button data-a="'+x+'">'+x+'</button>';}).join('')+'</div><div id="lfb" class="ln-fb"></div>';
    box.__right=right; box.__speak=speak;
    if(speak) say(speak, mode==='ani'?'ar-SA':null);
    document.getElementById('lbig').onclick=function(){ if(box.__speak) say(box.__speak); };
  }
  box.addEventListener('click',function(e){
    var m=e.target.closest('[data-m]'), a=e.target.closest('[data-a]');
    if(m){ mode=m.dataset.m; q(); }
    else if(e.target.id==='lback') menu();
    else if(a){
      if(a.disabled) return;
      if(a.dataset.a===box.__right){ score++; tot++; a.classList.add('ok'); document.getElementById('lfb').textContent=T('برافو! 🎉','Great job! 🎉'); say(T('برافو','Great job')); setTimeout(q,1100); }
      else { a.classList.add('no'); a.disabled=true; document.getElementById('lfb').textContent=T('جرب تاني 💪','Try again 💪'); }
    }
  });
  menu();
})();
