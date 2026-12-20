let curated4=true,context4=true,master,bodies={},depth4=[],focus4=-1,region4=0,mark4='',pan4=false,alpha4={},atlasPose=null,hidden4=new Set()
const adjusted4=new Set()
const visibleSex=id=>sex==='M'?!['ovaries','uterus'].includes(id):!['prostate','testes','urethra'].includes(id)
const defaults4=[1,1,1,1,1,1,.34,.86,1,0,0,1,.56,.22,.065]
const quick4=['brain','heart','lungs','liver','stomach','feet','patella','hands','pelvis','colon','small-intestine','diaphragm','shin','calf','femur','bladder','eye','jaw','clavicle','ribs']
function shape4(m){
 if(m.id==='muscle')m={...m,id:'deep'}
 if(sex==='M')return m
 const pts=m.pts.slice(),base=[Infinity,Infinity,Infinity],end=[-Infinity,-Infinity,-Infinity]
 for(let j=0;j<pts.length;j+=3){
  let x=pts[j],y=pts[j+1],z=pts[j+2]
  const sq=(a,b)=>Math.exp(-(((y-a)/b)**2))
  const pelvis=sq(802,139),waist=sq(1022,102),shoulder=sq(1315,151)
  let sx=.945+.077*pelvis-.05*waist-.046*shoulder,sz=.933+.031*pelvis-.031*waist
  if(Math.abs(x)>174){sx=.93-.021*shoulder;sz=.925}
  if(m.id==='bladder'){z=.73*z+13;y=791+(y-791)*.83}
  if(m.id==='ureters'){let r=Math.max(0,Math.min(1,(861-y)/50));z+=(13-.27*z)*r;y-=3*r}
  if(m.id==='rectum'){z=.84*z-13}
  if(m.id==='pelvis'){sx+=.058*sq(814,70);y-=.052*(y-810)}
  if(m.id==='skin'||m.id==='fat'){
   const outer=m.id==='skin'||j<pts.length/2
   const deposit=(outer?1:.16)*Math.max(0,Math.min(1,(189-Math.abs(x))/26))
   sx+=deposit*(.062*sq(764,121)+.032*sq(601,109))
   z+=deposit*(Math.min(0,z/100)*8*sq(777,105)+Math.max(0,z/120)*4*sq(943,86))

   let mask=Math.max(0,Math.min(1,(z-63)/32))
   z+=mask*sq(1197,52)*Math.exp(-(((Math.abs(x)-65)/46)**2))*23
   if(y<820&&y>637&&z>24&&Math.abs(x)<51)z=Math.min(z,32+.78*Math.abs(x)+Math.max(0,y-737)*.58)
  }
  pts[j]=x*sx;pts[j+1]=y*.944;pts[j+2]=z*sz
  for(let k=0;k<3;k++){base[k]=Math.min(base[k],pts[j+k]);end[k]=Math.max(end[k],pts[j+k])}
 }
 return {...m,pts,base,end,proj:new Float32Array(pts.length*2)}
}
// Only fetch the packs needed for this view. Surfaces keep their identity across views.
const loaded10=new Set(),transformed10={M:new WeakMap(),F:new WeakMap()}
function required10(){
 if(!mark4&&focus4===-1){
  if([11,12,13,14,17,19].includes(region4))return [bodyFiles9[0]]
  if([15,16,18].includes(region4))return [bodyFiles9[0],bodyFiles9[5]]
  if([7,8,9,10].includes(region4))return bodyFiles9.slice(0,2)
  if(curated4&&!adjusted4.size)return bodyFiles9.slice(0,4)
 }
 return bodyFiles9.slice(0,5)
}
async function load4(requested=required10()){
 const full9=active==='body',cacheKey9=full9?'body9'+sex:sex
 if(bodies[cacheKey9]&&(!full9||requested.every(f=>bodies[cacheKey9].packs.has(f))))return bodies[cacheKey9]
 let key=sex
 const files=full9?bodyFiles9.filter(f=>loaded10.has(f)||requested.includes(f)):['organs','frame','vessels','tracts','fibres']
 const set=await Promise.all(files.map(dataset))
 if(full9)for(const f of files)loaded10.add(f)
 if(sex!==key)return []
 function cachedShape(m){
  if(!full9)return shape4(m)
  const cache=transformed10[key]
  if(!cache.has(m))cache.set(m,shape4(m))
  return cache.get(m)
 }
 const data=set.flat(), normal=data.filter(m=>!m.id.includes('_')&&visibleSex(m.id)).map(cachedShape).map(m=>({...m,atlas:true}))
 const cuts={}
 for(const m of data){
  if(!m.id.includes('_'))continue
  const [prefix,id]=m.id.split('_')
  if(!visibleSex(id))continue
  const part=shape4({...m,id})
  ;(cuts[prefix]??=[]).push({...part,atlas:true,section8:prefix})
 }
 cuts.window=cuts.win8?.[0]
 if(full9)Object.defineProperty(normal,"packs",{value:new Set(files)})
 Object.defineProperty(normal,'cuts8',{value:cuts})
 return bodies[cacheKey9]=normal
}
function choose4(key='',hold=false){
 if(hold)return
 curated4=true;context4=true;pan4=false;mark4='';focus4=-1;region4=0;hidden4.clear();adjusted4.clear()
 depth4=defaults4.slice()
 let i=catalog4.indexOf(key),j=regions4.findIndex(x=>x[0]===key)
 if(i>=0){curated4=false;depth4.fill(0);depth4[i]=1;focus4=i}
 if(j>=0)region4=j
}
const studies6={
 7:{skin:.038,pelvis:.14,spine:.24,bladder:1,ureters:1,rectum:1,prostate:.54,urethra:1,uterus:1,ovaries:1},
 8:{skin:.04,spine:.37,ribs:.105,stomach:.09,liver:.12,pancreas:1,gallbladder:1,duodenum:1,adrenal:1,kidneys:1,ureters:.82,spleen:1,aorta:.42},
 9:{skin:.036,spine:.16,discs:.23,l12:.82,cord:1,cauda:1,nerves:.39,pelvis:.16},
 10:{skin:.032,ribs:.12,sternum:.11,costal:.09,heart:1,atria:1,ca:1,cv:.86,pericardium:.19,aorta:1,veins:.095,arteries:.095,diaphragm:.44,lungs:.10,trachea:.63,bronchi:.29,spine:.17},
 11:{diaphragm:1},
 12:{pericardium:.4,heart:1,atria:1,ca:1,cv:.97,aorta:1,lungs:.05,diaphragm:.13},
 13:{diaphragm:.9,esophagus:1,ivc:1,aorta:1},
 14:{diaphragm:1,liver:.16,stomach:.14,lungs:.065,ribs:.07},
 15:{diaphragm:1,heart:1,atria:1,lungs:1,liver:1,stomach:1},
 16:{bladder:1,prostate:1,rectum:1,uterus:1,urethra:1,pelvis:.52,spine:.72},
 17:{stomach:1,liver:1,colon:1,'small-intestine':1,diaphragm:1,pancreas:1,duodenum:1,kidneys:1,adrenal:1,ureters:.86,rectum:1,bladder:1,spleen:1,gallbladder:1,appendix:1,spine:.08,pelvis:.09},
 19:{aorta:1,heart:.10,atria:.34},
 18:{heart:1,atria:1,ca:1,cv:.9,pericardium:.86,aorta:1,lungs:.04}
}
for(const i of [10,12,18,19])for(const id of great7)studies6[i][id]=1
function studyAngle6(){
 if(region4===7)yaw=1.25
 if(region4===15){yaw=0;pitch=0}
 if(region4===16){yaw=Math.PI/2;pitch=0}
 if(region4===17){yaw=0;pitch=0}
 if(region4===18){yaw=.1;pitch=0}
 if(region4===19){yaw=Math.PI-.29;pitch=.12}
 if(region4===8)yaw=-.13
 if(region4===9)yaw=Math.PI-.56
 if(region4===10||region4===12)yaw=.12
 if(region4===11){yaw=Math.PI-.29;pitch=.96}
 if(region4===13){yaw=Math.PI-.34;pitch=.64}
 if(region4===14){yaw=.1;pitch=.035}
}
function applyLayers4(){
 const normal=curated4
 alpha4={}
 for(let i=0;i<layerSets.length;i++)for(const id of layerSets[i]){
  let opacity=depth4[i]||0
  if(normal&&!adjusted4.has(i)){
   if(i===12&&id==='costal')opacity=0
   if(i===6&&['chest','abs','deep','back','neck','glutes'].includes(id))opacity=0
   if(i===7&&['skull','ribs','sternum','costal','clavicle','scapula','jaw'].includes(id))opacity*=(id==='sternum'?.23:id==='costal'?.31:id==='ribs'?.49:.34)
   if(i===1&&['arteries','veins'].includes(id))opacity*=.52
   if(i===2&&id==='bronchi')opacity*=.48
   if(sheet7.includes(id))opacity*=.72
   if(great7.includes(id))opacity*=.79
   if(['nasal','sinuses'].includes(id)&&focus4!==5)opacity=0
   if(['cord','cauda','nerves','vagus'].includes(id))opacity*=.42
   if(i===8&&['thymus','pituitary'].includes(id))opacity=0
   if(id==='testes')opacity=0
  }
  alpha4[id]=Math.max(opacity,alpha4[id]||0)
 }
 if(normal&&focus4===-1&&!adjusted4.has(9)&&!adjusted4.has(10))alpha4.spleen=Math.max(alpha4.spleen,depth4[3]||0)
 if(!adjusted4.has(1))alpha4.pericardium*=normal?.105:.23
 if(normal){
  if(!adjusted4.has(7)){alpha4.spine=depth4[7]*.8;alpha4.pelvis=depth4[7]*.73}
  if(!adjusted4.has(5))alpha4.ear=Math.max(depth4[5]*.85,depth4[13])
  alpha4.brows=adjusted4.has(13)?depth4[13]:depth4[13]?Math.min(1,depth4[13]*3):0;alpha4.lips=alpha4.brows
  if(focus4===6&&depth4[6])for(let k of layerSets[6])alpha4[k]=depth4[6]
 }
 else if(!depth4[13]&&context4)alpha4.skin=.10
 if(region4>=7&&focus4===-1&&!mark4){
  const study=studies6[region4]
  for(const id in alpha4)alpha4[id]=study[id]||0
 }
 if(mark4){
  for(let id in alpha4)alpha4[id]=chosenName(id)===mark4?1:id==='skin'?.105:Math.min(alpha4[id],.11)
 }
 if(!mark4||mark4==='diaphragm'){
  for(const id of sheet7.slice(1))alpha4[id]=alpha4.diaphragm
 }
 for(let id of hidden4)alpha4[id]=0
 if(!master)return
 if(active==='body'&&bodies['body9'+sex]&&required10().some(f=>!bodies['body9'+sex].packs.has(f))){
  atlasPose={zoom,dx,dy,yaw,pitch};master=null;update();return
 }
 let rank=id=>alpha4[id]>.995?0:id==='skin'?9:id==='fat'?8:layerSets[6].includes(id)?7:layerSets[7].includes(id)?6:4
 let scene8=master
 const cuts=bodies['body9'+sex]?.cuts8
 if(cuts&&focus4===-1&&!mark4){
  if(region4===15)scene8=cuts.slice8
  if(region4===16)scene8=[...cuts.pel8,...master.filter(m=>m.segment==='sacrum')]
  if(region4===18)scene8=master.map(m=>m.id==='pericardium'?cuts.window:m)
 }
 models=scene8.filter(m=>alpha4[m.id]>.002).sort((a,b)=>rank(a.id)-rank(b.id))
 if(!models.length){models=master.filter(m=>m.id==='skin');alpha4.skin=.06}
 selected=[];rendered=null;renderPins();schedule()
}
function openBody4(){
 master=bodyData
 bounds={mid:[0,780,0],span:[688,1725,340]}
 applyLayers4();reset();studyAngle6()
 if(atlasPose){({zoom,dx,dy,yaw,pitch}=atlasPose);atlasPose=null}
 syncControls()
}
function rgba4(m){
 const id=m.id,b=active==='body',f=sex==='F'?.944:1
 let opacity=b?(alpha4[id]??1):active==='pericardium'&&id==='pericardium'?.44:1
 let tint=b&&[11,13,14].includes(region4)&&id==='cavalHole'?'7fb8ce':b&&region4===9&&id==='l12'?'6ed4c8':tint4[id]||'e0c5a5',base=[0,0,0],scale=[1,1,1],off=[0,0,0],turn=0
 if(b||active==='pericardium'||sheet7.includes(active)||active==='lungs'||active==='ribs'){
 const t=breath
 if(b&&[10,12,18,19].includes(region4)){
  if(m.segment==='bc')opacity=Math.min(opacity,.22)
  if(id==='pulmonaryA')tint='659fbb'
  if(id==='pulmonaryV')tint='cd736a'
  if(id==='svc'||id==='ivc')tint='425e93'
  if(id==='aorta')tint='b44037'
 }
 if(m.section8==='slice8'){
   if(id==='diaphragm')tint='f98969'
   if(id==='centralTendon')tint='fff5cd'
 }
 if(b&&curated4&&focus4===-1&&!mark4&&region4<4&&opacity>0&&cam){
  if(!adjusted4.has(7)&&['ribs','scapula','pelvis'].includes(id)&&cam.c<.25)opacity=Math.max(opacity,.61)
  if(!adjusted4.has(6)&&region4===0&&!['diaphragm','centralTendon'].includes(id)&&layerSets[6].includes(id))opacity=Math.min(opacity,.28)
 }
 if(['heart','atria','ca','cv'].includes(id)){
  const k=id==='atria'?atrial*.77+pulse*.23:pulse
  base=[9,1254*f,4];scale=[1-.095*k,1-.109*k,1-.1*k];turn=-.117*k;off=b?[1.6*k,-8.3*t-.9*k,2.1*k]:[3.4*k,-8.3*t-2.4*k,3.8*k]
  if(b&&id!=='atria'){scale=[1-.082*k,1-.102*k,1-.081*k];turn=-.093*k}
 }else if(id==='pericardium'){off=[0,-8.1*t,0]
 }else if(id==='aorta'){
  base=[15,1250*f,-12];scale=b?[1+.012*pulse,1,1+.008*pulse]:[1+.042*pulse,1,1+.022*pulse];off=[0,-2*t,0]
 }else if(b&&['pulmonaryA','pulmonaryV','svc','archBranches'].includes(id)){
  base=[0,1278*f,0];off=[0,-(id==='svc'||id==='archBranches'?2:4.2)*t,0]
 }else if(['lungs','bronchi'].includes(id)){
  base=[0,1366*f,-27];scale=[1+.041*t,1+.089*t,1+.073*t]
 }else if(['ribs','costal','sternum','chest'].includes(id)){
  base=[0,1160*f,-84];scale=b?[1+.038*t,1,1+.044*t]:[1+.045*t,1,1+.051*t];off=[0,(b?7.6:7)*t,0]
 }else if(sheet7.includes(id)){
  base=[0,1000*f,0];scale=[1+.018*t,1-.099*t,1+.022*t]
 }else if(['stomach','liver','spleen','gallbladder','kidneys','pancreas','duodenum','adrenal'].includes(id))off=[0,-(id==='liver'||b&&id==='gallbladder'?18.8:id==='stomach'?16.7:12.1)*t,2.5*t]
 else if(b&&id==='ureters'){base=[0,819*f,0];scale=[1,1-.052*t,1];off=[0,0,1.1*t]}
 else if(id==='esophagus'){base=[0,1375*f,0];scale=[1,1+.063*t,1];off=[0,0,2*t]}
 else if(id==='ivc'){base=[0,954*f,0];scale=[1,1-.033*t,1]}
 else if(['colon','small-intestine','abs'].includes(id))off=[0,-4*t,(b?9:6.5)*t]
 }
 let shift=base.map((v,k)=>v+off[k]-cam.mid[k])
 return {rgb:tint.match(/../g).map(x=>parseInt(x,16)),base,scale,turn,shift,type:0,sel:true,ghost:false,opacity}
}
function frame4(w,h){
 let [, ,y,height,width]=regions4[region4],factor=sex==='F'?.944:1
 if(region4===2)width=Math.max(404,Math.min(width,w*height/h))
 if(region4===3)width=Math.max(407,Math.min(width,w*height/h))
 if([11,13,14].includes(region4)&&Math.abs(pitch)>.45)y=1156
 const sc=Math.min(w/width,h/height)/factor
 if(region4===6)y=Math.max(y,Math.min(195,h*.33/(sc*factor)-62))
 return {mid:[0,y*factor,region4===6?20:region4===7||region4===16?-34:region4===9?-47:0],sc}
}
const eyeSvg4='<svg viewBox="0 0 24 24"><path d="M2.3 12Q12-3 21.7 12Q12 27 2.3 12Z"/><circle cx="12" cy="12" r="3.4"/><path class="slash" d="M3 3l18 18"/></svg>'
function panel4(){
 let rows=systems.map((s,i)=>'<div class="layerRow"><button class="system" data-system="'+i+'" aria-pressed="'+(i===focus4)+'">'+systemIcon(Math.min(i,13))+'<span>'+s.title+'</span></button><button class="eye4" data-eye="'+i+'" aria-pressed="'+(depth4[i]>0)+'" aria-label="إظهار أو إخفاء '+s.title+'">'+eyeSvg4+'</button></div>').join('')
 let sub=focus4<0?'':layerSets[focus4].filter(id=>parts[id]&&visibleSex(id)).map(id=>'<button class="member4" data-locate="'+id+'" aria-pressed="'+(id===mark4)+'">'+parts[id].ar+'</button>').join('')
 return '<div class="toprow"><span class="category">طبقات الجسم</span><button id="fold" aria-label="اقفل القائمة">'+icon(mobile.matches?'x':'panel')+'</button></div><div class="controller4"><div class="cap4"><button data-preset="all" class="all4">العرض الأساسي</button><button id="mix4">إخفاء الكل</button></div>'+
 (focus4>=0?'<div class="level4"><label for="alpha4">'+systems[focus4].title+'</label><b id="num4">'+Math.round(depth4[focus4]*100)+'٪</b></div><input dir="ltr" id="alpha4" type="range" min="0" max="100" value="'+Math.round(depth4[focus4]*100)+'"><div class="sub4">'+sub+'</div>':'<small>دوس على الجهاز لوحده أو على العين لدمج الطبقات</small>')+'</div>'+rows
}
function orient4(n){
 yaw=n*Math.PI/2;pitch=0;rotateOn=false;dx=dy=0;syncControls();schedule()
}
function sync4(){
 $('#dir4').hidden=active!=='body';const bar=$('#zones4')
 const study=$('#study6')
 bar.hidden=active!=='body';study.hidden=true
 if(bar.hidden){$('#guide8').hidden=true;return}
 let group=({7:3,8:3,9:9,10:2,11:2,12:2,13:2,14:2,15:2,16:3,17:3,18:2,19:2})[region4]??region4
 if([11,13,14,15].includes(region4))group=11
 let choices=group===11?[2,11,13,14,15]:group===2?[2,10,12,19,18,11]:group===3?[3,17,8,7,16]:group===9?[0,9]:[]
 const caption=$('#guide8')
 const text8=({19:'من ورا · لف الأوعية عشان تشوف التفرعات من كل ناحية',11:'من فوق · اضغط «مقطع» عشان تشوف سمك الصفيحة',13:'مسارات المريء والأورطي والأجوف السفلي',14:'من قدام · القبة اليمين فوق الكبد',15:'مقطع أمامي · الشريط الرفيع هو الحجاب الحاجز',16:'مقطع طولي · دوس «جنب» عشان تشوف سطح القطع',17:'لف الأحشاء عشان تشوف الأعضاء اللي ورا',18:'نافذة تعليمية في الغشاء بتكشف سطح القلب'})[region4]
 caption.hidden=focus4!==-1||!!mark4||!text8
 caption.textContent=text8||''
 if(!mark4&&focus4===-1&&choices.length){
  study.hidden=false
  if(study.dataset.group!==String(group)){
   study.dataset.group=group
   study.innerHTML=choices.map(i=>'<button data-study="'+i+'">'+({0:'الجسم كله',2:'الصدر',3:'البطن',8:'العمق',18:'نافذة',11:group===11?'الفتحات':'الحجاب الحاجز',13:'مع الأوعية',14:'من قدام'}[i]||regions4[i][1])+'</button>').join('')
  }
  for(let el of study.children)el.setAttribute('aria-pressed',+el.dataset.study===region4)
 }
 $('#lumbar6').hidden=focus4!==0||!!mark4
 let link='#body'
 if(focus4>=0&&!curated4&&!mark4&&depth4[focus4]===1&&depth4.filter(Boolean).length===1)link+='/'+catalog4[focus4]
 if(region4)link+='/'+regions4[region4][0]
 if(location.hash!==link)history.replaceState(null,'',link)
 for(const e of $('#dir4').children)e.setAttribute('aria-pressed',!rotateOn&&Math.cos(yaw-Number(e.dataset.view)*Math.PI/2)>.998&&Math.abs(pitch)<.08)
 for(let b of bar.querySelectorAll('button'))b.setAttribute('aria-pressed',+b.dataset.region===(group===11?2:group))
 $('#pan4').setAttribute('aria-pressed',pan4)
 $('#pan4').hidden=false
 $('#bones').setAttribute('aria-pressed',navOpen)
 $('#extent').hidden=true
 $('#showNav span').textContent='الطبقات'
 $('#active4').hidden=focus4<0&&!mark4
 const text=mark4?parts[mark4]?.ar:systems[focus4]?.title
 $('#current4').textContent=text||'الطبقات'
 $('#current4').dataset.go=mark4||''
 $('#hint').textContent=pan4?'اسحب لتحريك الجسم في أي اتجاه':'اسحب عشان تلف الجسم · كبّر بعجلة الماوس أو بإصبعين'
}
function updatePanel4(){
 let scroll=nav.scrollTop
 nav.innerHTML=panel4();nav.scrollTop=scroll;sync4()
}
function refresh4(rebuild=true){
 if(rebuild)updatePanel4()
 if(master&&active==='body')applyLayers4()
 sync4()
}
function changeSystem4(i,soloLayer){
 mark4='';hidden4.clear()
 if(focus4<0&&focus4!==-2&&!soloLayer)depth4=defaults4.slice()
 if(soloLayer){if(region4>=7)yaw=0;curated4=false;context4=i!==13;depth4.fill(0);depth4[i]=1;region4=0;pitch=0;dx=dy=0;zoom=1}
 else {depth4[i]=depth4[i]?0:1;if(i===13)context4=false}
 adjusted4.add(i)
 focus4=i
 if(mobile.matches&&soloLayer)toggleNav(false)
 refresh4()
 nav.scrollTop=0
}
function regionJump4(index){
 const prev=region4
 if(prev>=7||index>=7)yaw=0
 if(index>=7&&focus4===-1)mark4=''
 region4=index;studyAngle6();pan4=false;zoom=1;dx=dy=0;if(![11,13,14].includes(index))pitch=0;rotateOn=false
 if(master&&(prev>=7||index>=7))applyLayers4()
 syncControls();schedule()
}
function handle4(btn){
 const {system,eye,preset,region,locate}=btn.dataset
 if(btn.dataset.study!=null){
  if(focus4!==-1){choose4();updatePanel4()}
  regionJump4(+btn.dataset.study);return true
 }
 if(btn.dataset.view!=null){orient4(+btn.dataset.view);return true}
 if(system!=null){changeSystem4(+system,true);return true}
 if(eye!=null){changeSystem4(+eye,false);return true}
 if(locate){
  mark4=mark4===locate?'':locate
  if(mark4&&master){
   const m=master.find(x=>x.id===mark4)
   if(m){
    let y=(m.base[1]+m.end[1])*.5/(sex==='F'?.944:1)
    regionJump4(sheet7.includes(mark4)?11:great7.includes(mark4)?12:mark4==='urethra'?7:['cauda','l12'].includes(mark4)?9:mark4==='pericardium'?12:['hands','arms','biceps','triceps','forearm'].includes(mark4)?4:m.end[1]-m.base[1]>550?0:y>1420?1:y>1140?2:y<100?6:y<685?5:3)
   }
  }
  if(mobile.matches)toggleNav(false);refresh4();return true
 }
 if(preset){choose4();reset();refresh4();if(mobile.matches)toggleNav(false);return true}
 if(region!=null){if(mark4){mark4='';applyLayers4()}regionJump4(+region);btn.scrollIntoView({block:'nearest',inline:'nearest'});return true}
 switch(btn.id){
 case 'mix4':curated4=false;context4=true;depth4.fill(0);focus4=-2;mark4='';refresh4();return true
 case 'pan4':pan4=!pan4;sync4();return true
 case 'bones':toggleNav(!navOpen);sync4();return true
 case 'home':region4=0;mark4='';pan4=false;reset();applyLayers4();sync4();return true
 case 'current4':if(!mark4){toggleNav(true);nav.scrollTop=0;return true}break
 case 'clear4':if(mark4){mark4='';refresh4()}else{choose4();reset();refresh4()}return true
 }
 return false
}
document.addEventListener('input',e=>{
 if(e.target.id!=='alpha4')return
 adjusted4.add(focus4);depth4[focus4]=+e.target.value/100;mark4='';if(focus4===13)context4=false
 $('#num4').textContent=e.target.value+'٪'
 nav.querySelector('[data-eye="'+focus4+'"]').setAttribute('aria-pressed',+e.target.value>0)
 refresh4(false)
})
