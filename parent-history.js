(function(){
  var en=false; try{en=localStorage.getItem('ek-lang')==='en';}catch(e){}
  function T(a,b){return en?b:a;}
  function paint(){
    var kid=localStorage.getItem('ek-active-kid')||'_shared', lg={};
    try{lg=JSON.parse(localStorage.getItem('ek-ulog-'+kid)||'{}');}catch(e){}
    if(EK.usage&&EK.usage.d) lg[EK.usage.d]=Math.max(lg[EK.usage.d]||0,EK.usage.secs||0);
    var days=[],mx=60,i,d,k,m;
    for(i=6;i>=0;i--){ d=new Date(Date.now()-i*864e5); k=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); m=Math.round((lg[k]||0)/60); if(m>mx)mx=m; days.push([d.toLocaleDateString(en?'en-US':'ar-EG',{weekday:'short'}),m]); }
    document.getElementById('phBars').innerHTML=days.map(function(x){return '<div class="ph-b"><span>'+x[1]+T(' د',' m')+'</span><i style="height:'+Math.max(4,Math.round(x[1]/mx*90))+'px"></i><em>'+x[0]+'</em></div>';}).join('');
    var h=EK.hist||{}, ids=Object.keys(h).sort(function(a,b){return h[b]-h[a];}).slice(0,20), out=[];
    ids.forEach(function(id){ var v=VIDEOS.find(function(x){return x.id===id;}); if(!v)return; var dt=new Date(h[id]); out.push('<div class="ph-r"><img src="'+v.thumb+'" alt=""><div><b>'+v.title+'</b><small>'+dt.toLocaleString(en?'en-US':'ar-EG',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})+'</small></div></div>'); });
    document.getElementById('phList').innerHTML=out.join('')||'<div class="st-hint">'+T('لسه مفيش مشاهدات.','Nothing watched yet.')+'</div>';
  }
  document.getElementById('phClear').onclick=function(){ if(!confirm(T('تمسح سجل المشاهدة؟','Clear watch history?')))return; EK.hist={}; EK.save('hist'); paint(); };
  paint(); setInterval(paint,20000); document.addEventListener('ek-catalog',paint);
})();
