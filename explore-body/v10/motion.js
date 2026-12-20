function systemIcon(i){
 let paths=[
 'M12 5a4 4 0 0 0-8 1 4 4 0 0 0-1 7 4 4 0 0 0 2 6 4 4 0 0 0 7 0V5a4 4 0 0 1 8 1 4 4 0 0 1 1 7 4 4 0 0 1-2 6 4 4 0 0 1-7 0M4 6l3 2m10 8 3 2M8 12q-4 0-4 4m12-5q0-4 4-4',
 '','','M2 15Q3 4 9 5l12 1q3 0 0 3l-9 6q-4 6-9 4Q1 18 2 15Zm10 0-1-10',
 'M8 4Q1 3 2 14q2 5 6 0l1-3Q12 5 8 4Zm8 0q7-1 6 10-2 5-6 0l-1-3Q12 5 16 4ZM9 11q2 0 2 10m4-10q-2 0-2 10',
 'M1 12Q12-4 23 12 12 28 1 12ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 'M2 18 5 6l4-3 4 3-3 3-2-1-1 6q6-5 10-1l3-1 2 6Q14 25 2 18Z',
 'M6 13 13 6Q11 0 17 2l1 3q7 1 3 6l-3-1-8 8q2 6-4 4l-1-3q-6-1-3-6Z',
 'M11 9Q3 0 3 6q-1 15 6 13l3-4 3 4q7 2 6-13 0-6-8 3ZM10 2v4m4-4v4',
 'M7 7l5 6 5-6m-5 6v9M7 4a3 3 0 1 1-6 0 3 3 0 1 1 6 0m16 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0M3 15l9 3 9-3',
 'M12 2 3 6v6q0 6 9 10 9-4 9-10V6ZM8 12h8m-4-4v8',
 'M5 4q-6 2-1 7l3 1m12-8q6 2 1 7l-3 1M7 10q5-4 10 0l-4 7v5h-2v-5ZM4 6l4 4m12-4-4 4',
 'M2 4q10 0 14 16M8 3q6 13 14 13M2 16Q10 16 16 3M8 21Q14 6 22 6',
 'M2 7q3-4 7-1t7 0 6 0M2 13q3-4 7-1t7 0 6 0M2 19q3-4 7-1t7 0 6 0'
 ]
 return i===1?icon('heartIcon'):i===2?icon('lungIcon'):'<svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'
}
const pins=$('#pins'),monitor=$('#monitor')
let pinData=[],speaking
function setupLayers(){syncControls();schedule()}
function syncControls(){
 updateLevels();$('#pan4').hidden=active!=='body'
 const body=active==='body'
 if($('#reveal')){
  $('#reveal span').textContent=cut?'ارجع للشكل الخارجي':({heart:'شوف الصمامات والأوعية',lungs:'شوف تفرعات الشعب الهوائية',liver:'شوف الأوعية والمرارة',kidneys:'شوف الأهرامات الكلوية'})[active]
  $('#reveal').setAttribute('aria-pressed',cut)
 }
 const discover=$('#discover')
 if(body&&mobile.matches&&discover.parentElement!==$('main'))$('main').prepend(discover)
 if(body&&!mobile.matches&&discover.parentElement!==monitor)monitor.append(discover)
 document.body.classList.toggle('wide',wide);$('#extent').hidden=$('#pinsToggle').hidden=$('#bones').hidden=!body
 $('#extent span').textContent=wide?'الجزء العلوي':'الجسم كله'
 $('#motion').innerHTML=icon(playing?'pause':'play')+'<span>'+(playing?'وقّف الحركة':'شغّل الحركة')+'</span>'
 $('#motion').setAttribute('aria-label',playing?'وقّف الحركة':'شغّل الحركة')
 $('#speed').textContent=rate+'×'
 for(let [id,state] of [['spin',rotateOn],['pinsToggle',labelsOn],['bones',anatomy]])$('#'+id).setAttribute('aria-pressed',state)
 monitor.classList.toggle('mini',!body)
 monitor.hidden=micro?micro!==1&&!(micro===2&&microKind==='heart'):!body&&!neuro.includes(active)&&!systems[1].ids.includes(active)&&!pulm.includes(active)&&active!=='lens'
 if(!body&&monitor.parentElement!==$('#tools'))$('#tools').prepend(monitor)
 if(body&&monitor.parentElement!==$('main'))$('main').append(monitor)
 sync4()
}
function updateWaves(){
 if(active==='body'){
  let r='',a=''
  for(let i=0;i<=184;i++){
   let t=((ticks*bpm9/60-(184-i)/60+10)%1),b=((ticks*rpm9/60-(184-i)/101+10)%1)
   let g=(m,s)=>Math.exp(-(((t-m)/s)**2))
   let y=23-3*g(.11,.04)+5*g(.21,.024)-20*g(.245,.023)+11*g(.284,.025)-5.6*g(.52,.065)
   r+=(i?'L':'M')+i+' '+y.toFixed(1)
   a+=(i?'L':'M')+i+' '+(22+13*Math.cos(Math.PI*(b<.4?b/.4:(1-b)/.6))).toFixed(1)
  }
  $('#ecg').setAttribute('d',r);$('#air').setAttribute('d',a)
 }else if(!micro&&$('#phase')){
  let text=pulm.includes(active)?(ticks/5%1<.4?'شهيق':'زفير'):heartIds.includes(active)?(beat<.18?'انقباض الأذينين':beat<.5?'انقباض البطينين':'ارتخاء'):''
  if($('#phase').textContent!==text)$('#phase').textContent=text
 }
}
function voiceIds(){
 if(!micro)return [active];
 const t=tissueMap[active];
 const first=micro===1?atlasMicroMap[t.ar+'\u0000'+t.info]:'cell-'+microKind;
 return focusPart?[first,'detail-'+focusPart]:[first];
}
const atlasAudio=new Audio();atlasAudio.preload='none';let readEpoch=0;
function syncSpeech(){
 const btn=$('#say');if(!btn)return;
 const available=voiceIds().every(id=>!!id&&atlasVoiceAssets.has(id));
 btn.disabled=!available;btn.setAttribute('aria-pressed',String(!!speaking));
 btn.innerHTML=icon(speaking?'pause':'sound')+(speaking?'وقّف الشرح':'اسمع الشرح');
}
function stopSpeech(){
 readEpoch++; speaking=null; atlasAudio.onended=null;atlasAudio.onerror=null;
 if(!atlasAudio.paused)atlasAudio.pause();
 if(atlasAudio.hasAttribute('src')){atlasAudio.removeAttribute('src');atlasAudio.load();}
 if($('#speechNote'))$('#speechNote').textContent='';
 syncSpeech();
}
function speakPart(){
 if(speaking){stopSpeech();return;}
 const note=$('#speechNote'),ids=voiceIds();
 if(!note||!ids.every(id=>!!id&&atlasVoiceAssets.has(id)))return;
 const epoch=++readEpoch;speaking=ids;syncSpeech();
 const fail=()=>{if(epoch!==readEpoch)return;stopSpeech();if(note.isConnected)note.textContent='الصوت مش متاح دلوقتي. جرّب تاني.';};
 const one=(i)=>{
  if(epoch!==readEpoch)return;
  if(i>=ids.length){stopSpeech();return;}
  atlasAudio.onerror=fail;atlasAudio.onended=()=>one(i+1);
  atlasAudio.src='v10/voice/'+encodeURIComponent(ids[i])+'.m4a?v=atlas10';
  try { const playing=atlasAudio.play();if(playing&&playing.catch)playing.catch(fail); }catch(e){fail();}
 };
 one(0);
}
addEventListener('pagehide',stopSpeech);
document.addEventListener('visibilitychange',()=>{lastTime=0;if(document.hidden)stopSpeech()})
