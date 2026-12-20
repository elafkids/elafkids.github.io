const $=s=>document.querySelector(s),canvas=$('canvas'),gl=canvas.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true}),ctx=gl?null:canvas.getContext('2d'),cache={},locator=$('#pointer'),tag=$('#tag')
const neuro=systems[0].ids, temporal=neuro.slice(8,16).concat('temporal-lobe','hippocampus','amygdala')
const internal=['insula','hippocampus','amygdala','parahippocampal','heschl','temporal-plane','white-matter','callosum','thalamus','fusiform','inferior-temporal']
const palette={heart:'d46050',atria:'b53240','left-ventricle':'c54536','right-ventricle':'d2514a',aorta:'f25137',arteries:'ff6755',veins:'5286bf',lungs:'e29489',trachea:'f5d6b9',spleen:'92364a',thymus:'e3a872',liver:'a94836',gallbladder:'87a94f',pancreas:'fbb872',colon:'e99278','small-intestine':'feb093',kidneys:'ae4335',ureters:'f6cc7c',bladder:'e49365',uterus:'db726e',ovaries:'e49b95',prostate:'db9379',muscle:'c55541',ligaments:'ebe3c3',eye:'efe5d1',retina:'dc785a',iris:'5299a2',lens:'a6cadd',optic:'e5bf6d',skin:'718799'}
let models=[],selected=[],bounds,zoom,yaw,pitch,dx,dy,frame,rendered,low=false
const lengths7={"organs": 3710450, "F": 7752103, "fibres": 3038580, "vessels": 1509989, "brain": 3907952, "M": 7794391, "frame": 3769956, "innerM": 1283193, "innerF": 1012895, "tracts": 1419917, "body100": 2871110, "body101": 2161126, "body102": 2400653, "body103": 967219, "body104": 1677570, "body105": 760078}
const bodyFiles9=["body100", "body101", "body102", "body103", "body104", "body105"]
const received7=Object.create(null)
let pending7=[],progressHook7=null
async function readAsset7(group,res){
 const size=lengths7[group]
 if(!res.body||!size)return res.arrayBuffer()
 const stream=res.body.getReader(),chunks=[]
 let total=0
 for(;;){
  const {done,value}=await stream.read()
  if(done)break
  chunks.push(value);total+=value.length;received7[group]=Math.min(total,size)
  progressHook7?.()
 }
 const data=new Uint8Array(total)
 let offset=0
 for(const chunk of chunks){data.set(chunk,offset);offset+=chunk.length}
 received7[group]=size;progressHook7?.()
 return data.buffer
}
// Deinterleave delta-coded integer arrays. The original vertex positions and
// triangle order are restored before any section, vessel animation or picking.
function unpackBody9(bytes,start,n,t){
 const src=new Uint8Array(bytes,start),a=new Uint16Array(3*n),b=new Int8Array(4*n)
 const ind=n<65536?new Uint16Array(t):new Uint32Array(t)
 for(let k=0;k<3;k++){
  let v=0,j=k*n
  for(let i=0;i<n;i++,j++)a[i*3+k]=v=(v+src[j]+(src[j+3*n]<<8))&65535
 }
 for(let k=0;k<4;k++)for(let i=0,j=(6+k)*n;i<n;i++,j++)b[4*i+k]=src[j]
 let v=0
 if(n<65536){
  for(let i=0,j=n*10;i<t;i++,j++)ind[i]=v=(v+src[j]+(src[j+t]<<8))&65535
 }else{
  for(let i=0,j=n*10;i<t;i++,j++)ind[i]=v=(v+src[j]+(src[j+t]<<8)+(src[j+t*2]<<16)+(src[j+t*3]<<24))>>>0
 }
 return [a,b,ind]
}
async function dataset(group){
 if(!cache[group])cache[group]=(async()=>{
  let res=await fetch('v10/'+group+'.bin'+(document.baseURI?(bodyFiles9.includes(group)?'?v=10':'?v=8'):''))
  if(!res.ok)throw Error('model')
  let bytes=await readAsset7(group,res)
  if(new Uint8Array(bytes)[0]===31)bytes=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  let size=new DataView(bytes).getUint32(0,true),idx=4+size
  return JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,4,size))).map(([id,count,len,base,scale])=>{
   let coords,norms,mesh,segment
   if(bodyFiles9.includes(group)){
    ;[coords,norms,mesh]=unpackBody9(bytes,idx,count,len)
    ;[id,segment]=id.split('@')
    idx+=10*count
   }else{
    coords=new Uint16Array(bytes,idx,3*count);idx+=6*count
    norms=new Int8Array(bytes,idx,4*count);idx+=4*count
    mesh=count>=65536&&idx%4?new Uint32Array(bytes.slice(idx,idx+len*4)):new (count>=65536?Uint32Array:Uint16Array)(bytes,idx,len)
   }
   idx=(idx+mesh.byteLength+3)&~3
   let pts=new Float32Array(count*3)
   for(let i=0;i<pts.length;i++)pts[i]=base[i%3]+coords[i]*scale[i%3]
   let lipid=new Uint8Array(count)
   if(heartIds.includes(id)&&['M','F'].includes(group)){
    for(let i=0;i<count;i++){
     let j=i*4+3;lipid[i]=(norms[j]>>4)*36;norms[j]=Math.round((norms[j]&15)*127/15)
    }
   }
   return {lipid,id,segment,count,pts,norms,mesh,base,end:base.map((x,i)=>x+scale[i]*65535),proj:new Float32Array(6*count)}
  })
 })().catch(e=>{delete cache[group];delete received7[group];throw e})
 return cache[group]
}
function usingReference8(){return cut&&['kidneys','liver'].includes(active)}
function setup(){
 if(active==='body')return openBody4()
 if(bodyTypes.has(active)&&!usingReference8()){
  selected=[active]
  let ids=({skin:['skin','ear','brows','lips','eye','iris','pupil'],ribs:['ribs','sternum','costal','clavicle','scapula','spine'],skull:['skull','jaw','tooth','nose'],arteries:['arteries','limbA','aorta','ca'],veins:['veins','limbV','cv'],spine:['spine','discs','l12'],discs:['discs','l12'],arms:['arms','hands'],shin:['shin','feet','patella'],cord:['cord','stem'],lymph:['duct','lymph','nodes']})[active]||[active]
  if(active==='liver')ids=['liver','gallbladder']
  if(active==='pericardium')ids=['heart','atria','ca','cv','pericardium','aorta','svc','archBranches','pulmonaryA','pulmonaryV']
  if(sheet7.includes(active))ids=sheet7
  if(active==='lungs')ids=cut?['bronchi','trachea','larynx']:['lungs','trachea','bronchi']
  models=bodyData.filter(m=>ids.includes(m.id))
  let v=[0,1,2],lo=v.map(k=>Math.min(...models.map(m=>m.base[k]))),hi=v.map(k=>Math.max(...models.map(m=>m.end[k])))
  bounds={mid:v.map(k=>(lo[k]+hi[k])/2),span:v.map(k=>hi[k]-lo[k])}
  return reset()
 }
 let b=neuro.includes(active), pool=b?brainData:bodyData
 selected=active==='temporal-lobe'?temporal:active==='heart'?systems[1].ids.slice(0,4):active==='eye'?['eye','iris','lens','retina']: [active]
 if(active==='body'||active==='brain')selected=[]
 models=pool.filter(m=>!selected.length||selected.includes(m.id)||!solo&&(b||active==='eye'&&m.id==='optic'||active==='heart'&&m.id==='arteries'))
 if(active==='body'){
  models=models.filter(m=>!['eye','iris','lens','optic','retina','thymus'].includes(m.id))
  const offset=sex==='M'?[6.3,46,63]:[0,0,0]
  models=models.filter(m=>m.id!=='skin').concat(brainData.filter(m=>['frontal-lobe','parietal-lobe','occipital-lobe','superior-temporal','middle-temporal','inferior-temporal','cerebellum'].includes(m.id)).map(m=>({...m,id:'brain',offset})),bodyData.find(m=>m.id==='skin'))
  models.sort((a,b)=>layerOrder(a)-layerOrder(b))
 }
 if(!solo&&active==='heart')models=pool.filter(m=>selected.includes(m.id)||['aorta','arteries','veins'].includes(m.id))
 if(!solo&&['left-ventricle','right-ventricle','atria'].includes(active))models=pool.filter(m=>systems[1].ids.slice(0,4).includes(m.id))
 if(!solo&&systems[5].ids.includes(active))models=pool.filter(m=>systems[5].ids.includes(m.id))
 if(!solo&&['kidneys','ureters','bladder'].includes(active))models=pool.filter(m=>systems[4].ids.includes(m.id))
 if(!solo&&['lungs','trachea'].includes(active))models=pool.filter(m=>['trachea','lungs'].includes(m.id))
 if(!solo&&['liver','gallbladder'].includes(active))models=pool.filter(m=>['liver','gallbladder'].includes(m.id))
 if(!solo&&['femur','patella','muscle','ligaments','shin'].includes(active))models=pool.filter(m=>['femur','patella','ligaments','shin',...(active==='muscle'?['muscle']:[])].includes(m.id))
 if(!solo&&['colon','small-intestine'].includes(active))models=pool.filter(m=>['colon','small-intestine'].includes(m.id))
 if(!solo&&['uterus','ovaries'].includes(active))models=pool.filter(m=>['uterus','ovaries'].includes(m.id))
 if(!solo&&selected.length)models.sort((a,c)=>Number(selected.includes(c.id))-Number(selected.includes(a.id)))
 configureReference(pool)
 let lo=[0,1,2].map(k=>Math.min(...models.map(m=>m.base[k]+(m.offset?.[k]||0))))
 let hi=[0,1,2].map(k=>Math.max(...models.map(m=>m.end[k]+(m.offset?.[k]||0))))
 bounds={mid:lo.map((v,i)=>(v+hi[i])/2),span:hi.map((v,i)=>v-lo[i])}
 if(active==='heart'&&!solo&&!cut)bounds={mid:sex==='M'?[16,500,32]:[18,470,-51],span:[162,196,150]}
 if(active==='heart'||active==='body'){

  if(active==='heart'){
   const lowY=bounds.mid[1]-86,hiY=bounds.mid[1]+86
   models=models.map(m=>{
    if(!['arteries','veins','aorta'].includes(m.id)||solo)return m
    if(!m.trimmed){
     let pts=m.pts.slice()
     for(let i=1;i<pts.length;i+=3)pts[i]=Math.min(hiY,Math.max(lowY,pts[i]))
     m.trimmed={...m,pts}
    }
    return m.trimmed
   })

  }else renderPins()
 }
 reset()
}
function reset(){
 zoom=1;dx=dy=0;rotateOn=false;syncControls()
 if(micro){yaw=0;pitch=0;schedule();return}
 yaw=neuro.includes(active)?1.69:active==='body'?0:active==='heart'?-.25:0
 pitch=neuro.includes(active)?0.06:0
 if(sheet7.includes(active)){yaw=Math.PI-.32;pitch=.95}
 if(solo&&['fusiform','inferior-temporal','parahippocampal'].includes(active))pitch=-.83
 if(solo&&['temporal-plane','heschl'].includes(active))pitch=1.05
 if(solo&&['callosum','white-matter','thalamus'].includes(active))yaw=.68
 schedule()
}
function schedule(fast=false){low=fast;if(!frame)frame=requestAnimationFrame(paint)}
const boneIds=['ribs','arms','spine'],heartIds=systems[1].ids.slice(0,4),pulm=['lungs','trachea','bronchi','ribs']
const layerOrder=m=>m.id==='skin'?3:['ribs','skull'].includes(m.id)?2:0
for(let [id,which] of Object.entries(redirects))palette[id]=which==='arteries'?'bc3935':'456f9c'
Object.assign(palette,{ca:'bb2924',cv:'445881',heart:'a03739',atria:'a53b47','left-ventricle':'b74139','right-ventricle':'b94740',skull:'abd5e7',valves:'efd1a6',larynx:'cd9782',rings:'f1d4af',trachea:'bc7871',bronchi:'d28975',cartilage:'f7d3aa',pyramids:'d0745a',stomach:'d68071',esophagus:'bd6b5a','hepatic-ligaments':'efce94',aorta:'ee5242',arteries:'e44a39',veins:'507ec6',arterial:'ee5144',venous:'4c9eee',ribs:'a6dcf5',spine:'a2bfd1',arms:'8eaec8',muscle:'b04445',skin:'6298c7',lungs:'db8c90',liver:'963c3b',brain:'edaf9a',colon:'df9277','small-intestine':'efa186'})
let ticks=0,lastTime=0,rotateOn=false,playing=!matchMedia('(prefers-reduced-motion:reduce)').matches,rate=1,wide=false,labelsOn=true,anatomy=true,breath=0,pulse=0,beat=0,atrial=0,cam
const bpm9=72,rpm9=12
function animate(now){
 const elapsed=Math.min(.18,(now-(lastTime||now))*.001)
 if(playing){
  ticks+=elapsed*rate;beat=ticks*(bpm9/60)%1
  let t=ticks*(rpm9/60)%1
  breath=.5-.5*Math.cos(Math.PI*(t<.4?t/.4:(1-t)/.6))
  pulse=Math.exp(-(((beat-.32)/.155)**2))
  atrial=Math.exp(-(((beat-.108)/.066)**2))
 }
 if(rotateOn&&!pointers.size)yaw+=elapsed*.34*rate
 lastTime=now
}
function view(w,h){
 let [sx,sy,sz]=bounds.span,mid=bounds.mid,side=neuro.includes(active),body=active==='body'
 let width=side?Math.max(sz,sx*.8):Math.max(sx,sz*.7)
 let sc=Math.min(w*(side?.86:.87)/width,h*(body?.92:.81)/Math.max(sy,sz*.48))
 if(body)({mid,sc}=frame4(w,h))
 if(micro){mid=[0,0,0];sc=Math.min(w,h*1.09)/specimen.span}
 const c=Math.cos(yaw),s=Math.sin(yaw),u=Math.cos(pitch),v=Math.sin(pitch)
 return {mid,c,s,u,v,scale:sc*zoom,x0:w*.5+dx,y0:h*.5+dy,w,h}
}
function project([x,y,z]){
 let {mid,c,s,u,v,scale,x0,y0}=cam
 x-=mid[0];y-=mid[1];z-=mid[2]
 return [x0+(x*c+z*s)*scale,y0-(y*u-(z*c-x*s)*v)*scale]
}
function appearance(m){
 if(micro)return microAppearance(m)
 if(m.atlas)return rgba4(m)
 const {id}=m,body=active==='body',sel=selected.includes(id),multi=models.length>1&&selected.length>0
 const ghost=multi&&!sel&&!solo&&(internal.includes(active)||['valves','ca','retina','lens','optic','ligaments','gallbladder'].includes(active))
 const side=neuro.includes(active)
 let color=side?(sel?'ff844c':multi?'c5988b':'e5a696'):palette[id]||'e2cfb2'
 if(body&&['femur','patella','shin','pelvis','ligaments'].includes(id))color='a8c6d5'
 if(!body&&['arms','ribs','spine','skull'].includes(id))color='e4d2ae'
 let contrast=ghost?.65:multi&&!sel&&active!=='heart'?.68:1
 const type=body&&id==='skin'?1:body&&['skull','ribs'].includes(id)?2:ghost?3:body&&boneIds.includes(id)?4:0
 const rgb=color.match(/../g).map(x=>parseInt(x,16)*contrast)
 const f=sex==='F',center=f?[24,472,-52]:[16,506,37],thorax=f?[0,590,-72]:[0,615,0]
 let base=[0,0,0],scale=[1,1,1],offset=m.offset||[0,0,0],turn=0
 if(heartIds.includes(id)||id==='ca'||id==='cv'||id==='valves'){
  let k=id==='atria'?atrial*.8+pulse*.2:pulse
  base=center;scale=[1-.111*k,1-.108*k,1-.135*k];turn=-.065*k
 }else if(['lungs','bronchi','cartilage'].includes(id)){
  base=thorax;scale=[1+.064*breath,1+.093*breath,1+.09*breath]
 }else if(id==='ribs'){
  base=thorax;scale=[1+.04*breath,1-.024*breath,1+.06*breath]
 }else if(body&&['liver','spleen','gallbladder','kidneys','pancreas'].includes(id))offset=[0,-10*breath,0]
 else if(['trachea','rings'].includes(id))offset=[0,-2*breath,0]
 else if(id==='lens'&&active==='lens'){base=m.base.map((b,i)=>(b+m.end[i])/2);scale=[1,1,1+.17*breath]}
 let shift=base.map((q,i)=>q+offset[i]-cam.mid[i])
 return {rgb,type,base,scale,shift,turn,sel,ghost}
}
let lastBodyDraw=0,stamp4=''
function apex10(m,y){
 if(active!=='body'||!m.atlas||!['heart','ca','cv'].includes(m.id))return 0
 const u=Math.max(0,Math.min(1,(1244-y/(sex==='F'?.944:1))/63))
 return u*u*(3-2*u)*pulse
}
function arterial6(m){
 if(!m.atlas)return 0
 if(active==='body'){
  if(m.id==='aorta')return .58
  if(m.id==='pulmonaryA')return .43
  if(m.id==='archBranches')return .2
  if(['svc','ivc','pulmonaryV'].includes(m.id))return .085
 }
 return m.id==='aorta'?.65:m.id==='arteries'?.32:m.id==='limbA'?.23:m.id==='ca'?.13:0
}
function outside4(m){
 if(!m.atlas)return false
 const {mid,c,s,u,v,scale,x0,y0,w,h}=cam
 let x=(m.base[0]+m.end[0])*.5-mid[0],y=(m.base[1]+m.end[1])*.5-mid[1],z=(m.base[2]+m.end[2])*.5-mid[2]
 let a=(m.end[0]-m.base[0])*.5+18,b=(m.end[1]-m.base[1])*.5+22,f=(m.end[2]-m.base[2])*.5+16
 let mx=x0+(x*c+z*s)*scale,my=y0-(y*u-(z*c-x*s)*v)*scale
 let ex=(Math.abs(c)*a+Math.abs(s)*f)*scale,ey=(Math.abs(u)*b+Math.abs(v)*(Math.abs(c)*f+Math.abs(s)*a))*scale
 return mx+ex<0||mx-ex>w||my+ey<0||my-ey>h
}
function paint(now){
 frame=null;if(!models.length)return
 let cw=canvas.clientWidth,ch=canvas.clientHeight;if(!cw||!ch)return
 animate(now);cam=view(cw,ch)
 let d=gl?Math.min(Math.max(1.45,devicePixelRatio),1820/cw,1800/ch):low?.75:Math.min(1.38,1250/cw,1230/ch)
 if(active==='body'&&gl&&cw<640)d=Math.min(d,low?1.2:2)
 let w=Math.round(cw*d),h=Math.round(ch*d)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const pose=[w,h,dx,dy,zoom,yaw,pitch,region4,sex,labelsOn].join(',')
 if(active==='body'&&rendered&&pose===stamp4&&!rotateOn&&playing){
   const still=([7,9,16].includes(region4)&&focus4===-1||[0,4,5,8,9,10,11,12].includes(focus4)&&!depth4[1]&&!depth4[2]&&!depth4[6]&&!depth4[7]&&!depth4[13])
   if(still||now-lastBodyDraw<(gl?33:54)){if(still&&now-lastBodyDraw>=33){updateWaves();lastBodyDraw=now}frame=requestAnimationFrame(paint);return}
 }
 if(active==='body'){lastBodyDraw=now;stamp4=pose}
 if(gl){
  if(active==='body'&&labelsOn&&load.hidden){
   const f=Math.min(1,(low?560:810)/h,(low?620:980)/w),iw=Math.ceil(w*f),ih=Math.ceil(h*f)
   drawGL(2,iw,ih)
  }
  drawGL(false)
 }else software(w,h,d)
 positionPins();updateCallouts()
 updateWaves()
 const live=micro?micro===1||micro===2&&microKind==='heart':active==='body'||systems[1].ids.includes(active)||pulm.includes(active)||sheet7.includes(active)||neuro.includes(active)||active==='lens'
 if(rotateOn||playing&&live)frame=requestAnimationFrame(paint)
}
const vertex=`#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec4 normals;
layout(location=2) in float surface;
out float lipid;
uniform vec3 origin,shift,stretch;
uniform vec4 rot,screen;
uniform float twist,apex,respire,beat6,artery6,sex6;
out vec3 local,normal;
out float occlusion;
vec3 rotate3(vec3 p){
 p.xz=mat2(cos(twist),-sin(twist),sin(twist),cos(twist))*p.xz;
 return p;
}
vec3 world(vec3 p){
 p.xz=mat2(rot.x,-rot.y,rot.y,rot.x)*p.xz;
 p.yz=mat2(rot.z,rot.w,-rot.w,rot.z)*p.yz;
 return p;
}
void main(){
 local=position;lipid=surface;
 vec3 pos=position;
 if(apex>0.)pos+=apex*(1.-smoothstep(1181.,1244.,pos.y/sex6))*vec3(-2.8,4.2,1.7);
 if(artery6>0.){
  float phase=fract(beat6-.32-abs(pos.y/sex6-1222.)*.00017+2.);
  float pressure=exp(-pow(min(phase,1.-phase)/.112,2.));
  pos+=normals.xyz*pressure*artery6;
 }
 if(respire>0.){
  float a=exp(-pow(abs(pos.y/sex6-1195.)/162.,2.)),b=exp(-pow(abs(pos.y/sex6-988.)/152.,2.));
  float t=respire*(1.-smoothstep(148.,210.,abs(pos.x)));
  pos.x+=t*a*pos.x*.044;pos.y+=t*a*6.;
  pos.z+=t*(a*10.+b*12.)*smoothstep(-45.,90.,pos.z);
 }
 vec3 p=world(rotate3((pos-origin)*stretch)+shift);
 gl_Position=vec4(p.xy*screen.xy+screen.zw,-p.z*.0006,1.);
 normal=world(rotate3(normals.xyz/stretch));occlusion=normals.w;
}`
const fragment=`#version 300 es
precision highp float;
in vec3 local,normal;
in float occlusion;
in float lipid;uniform float tissueType;
uniform vec3 pigment;
uniform int material;
uniform float sex6,opacity,bodyKind,wave,fade,glow,soloAO,pick;
out vec4 result;
float hash(vec3 p){
 p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
}
float noise(vec3 p){
 vec3 a=floor(p),b=fract(p); b=b*b*(3.-2.*b);
 vec2 d=vec2(1.,0.);
 return mix(mix(mix(hash(a),hash(a+d.xyy),b.x),mix(hash(a+d.yxy),hash(a+d.xxy),b.x),b.y),
 mix(mix(hash(a+d.yyx),hash(a+d.xyx),b.x),mix(hash(a+d.yxx),hash(a+1.),b.x),b.y),b.z);
}
void main(){
 if(fade>0. && abs(local.y-fade)>102.)discard;
 if(pick>0.){result=vec4(mod(pick,256.),floor(pick/256.),mod(pick*pick,251.),255.)/255.;return;}
 vec3 n=normalize(normal);float face=clamp(abs(n.z),0.,1.);
 float rim=pow(1.-face,2.2);
 float ao=mix(clamp(occlusion,0.,1.),1.,soloAO);
 float lit=max(0.,dot(n,vec3(-.49,.66,.57)));
 float fill=max(0.,dot(n,vec3(.87,.38,.3)));
 float spec=max(0.,dot(n,normalize(vec3(-.29,.39,.86))));
 float fine=noise(local*.75);
 float tissue=(noise(local*.072)-.5)*.076+(noise(local*.24)-.5)*.016+(fine-.5)*.007;
 float sheen=(pow(spec,11.)*.031+pow(spec,42.)*.012)*(.82+.3*fine);
 vec3 base=pigment;
 if(tissueType==1.){
  float fat=smoothstep(.15,.93,lipid+tissue*2.);
  float fibers=sin(local.y*4.1+local.x*1.6+noise(local*.18)*9.);
  base=mix(base,vec3(.98,.706,.393),fat*.90);
  tissue+=fibers*.022+(noise(local*.16)-.5)*.17;
  sheen*=.88;
 }else if(tissueType==2.){
  float septa=abs(noise(local*.115+noise(local*.22)*.36)-.48);
  base*=.99-.083*(1.-smoothstep(.005,.047,septa))-.079*smoothstep(.68,.85,noise(local*.29));
  sheen*=.65;
 }else if(tissueType==3.){sheen*=.82;tissue+=.032*(noise(local*.094)-.5);}
 if(tissueType==4.){
  float ang=atan(local.z-22.,local.x*.71);
  float strand=sin(ang*172.+.068*local.y+noise(local*.06)*2.);
  tissue+=strand*.033;
  base*=.93+smoothstep(1060.,1185.,local.y)*.1;
 }else if(tissueType==5.){tissue+=.048*noise(local*.31);}
 vec3 rgb=base*(.34+.65*lit+.19*fill+.10*face+tissue);
 rgb+=vec3(.069,.009,.008)*(1.-lit);
 rgb+=vec3(.98,.92,.90)*sheen+rim*mix(vec3(.15,.14,.19),vec3(.41,.51,.65),fill);
 rgb*=.29+.75*ao;
 if(bodyKind>0.){
  rgb=mix(rgb,vec3(dot(rgb,vec3(.3,.58,.12))),.097);
  if(bodyKind==2.){
    float bundle=noise(vec3(local.x*.12,local.y*.022,local.z*.095)+noise(local*.035));
    rgb=mix(rgb,vec3(.49,.32,.29)*(.59+.5*lit),.17)*(.958+.077*bundle);
   }
  if(bodyKind==4.)rgb*=.94+.106*noise(local*.31);
  if(bodyKind==5.)rgb+=vec3(.025,.02,.014)*rim;
  if(bodyKind==3.){
   float localTint=noise(local*.035);
   rgb+=vec3(.04,.016,.012)*(localTint-.5);
   rgb+=vec3(.12,.078,.046)*rim;
   if(opacity<.6)rgb*=.86+.21*lit;
  }
 }
 float a=opacity;
 if(bodyKind==3.){
  float limbs=max(smoothstep(151.,204.,abs(local.x)),1.-smoothstep(614.,829.,local.y/sex6));
  if(opacity>.20&&opacity<.24)a+=limbs*.245;
  a=min(1.,a+rim*.48*a*(1.-a)*3.);
 }
 if(tissueType==6.){
  rgb=mix(rgb,vec3(.87,.75,.65)*(.55+.44*lit),.29);
  a*=.62+.37*rim;
 }
 if(tissueType==7.){
  rgb=mix(rgb,pigment*(.77+.18*lit),.71);
 }
 if(material==1){
  rgb=vec3(.12,.38,.57)*(.55+lit*.6)+vec3(.39,.72,.96)*(rim+sheen)+vec3(.09,.19,.23)*fill;
  a=.075+.72*rim+.14*lit+.12*fill+.26*smoothstep(650.,704.,local.y)*(1.-smoothstep(787.,850.,local.y));
 }else if(material==2){
  a=.13+.22*rim+.05*lit;
 }else if(material==3)a=.42;
 else if(material==4){rgb*=.62;}
 else if(material>=5){
   a=(material==5?.295:.2)+.65*rim+.11*sheen;
   rgb+=vec3(.17,.24,.25)*rim;
 }
 if(wave>0.){
  float signal=exp(-pow(abs(local.z+160.-wave*215.)/11.,2.));
  rgb+=vec3(.28,.14,.045)*signal*(.35+rim);
 }
 rgb+=vec3(.086,.018,.012)*glow;
 if(fade>0.)a*=1.-smoothstep(76.,102.,abs(local.y-fade));
 result=vec4(rgb*a,a);
}`
let prog,uniforms={},buffers=new WeakMap()
function initGL(){
 prog=gl.createProgram()
 for(let [mode,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  let shader=gl.createShader(mode);gl.shaderSource(shader,source);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(prog,shader)
 }
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
 gl.useProgram(prog)
 for(let name of 'origin shift stretch rot screen twist apex beat6 artery6 sex6 pigment material respire opacity bodyKind wave fade glow soloAO pick tissueType'.split(' '))uniforms[name]=gl.getUniformLocation(prog,name)
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE)
 gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
}
// Keep surface IDs out of the multisampled canvas. Resolving an antialiased
// silhouette can otherwise create the ID of an unrelated part at its edge.
let surfaceTarget=null
function beginSurfaceRead(width,height){
 if(!surfaceTarget)surfaceTarget={fb:gl.createFramebuffer(),color:gl.createRenderbuffer(),depth:gl.createRenderbuffer(),width:0,height:0}
 const t=surfaceTarget
 gl.bindFramebuffer(gl.FRAMEBUFFER,t.fb)
 if(t.width<width||t.height<height){
  t.width=Math.max(t.width,width);t.height=Math.max(t.height,height)
  for(const [buffer,format,slot] of [[t.color,gl.RGBA8,gl.COLOR_ATTACHMENT0],[t.depth,gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]]){
   gl.bindRenderbuffer(gl.RENDERBUFFER,buffer)
   gl.renderbufferStorage(gl.RENDERBUFFER,format,t.width,t.height)
   gl.framebufferRenderbuffer(gl.FRAMEBUFFER,slot,gl.RENDERBUFFER,buffer)
  }
  gl.bindRenderbuffer(gl.RENDERBUFFER,null)
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);t.width=t.height=0;return false
  }
 }
 gl.disable(gl.DITHER);gl.disable(gl.BLEND)
 return true
}
function endSurfaceRead(){
 gl.bindFramebuffer(gl.FRAMEBUFFER,null)
 gl.viewport(0,0,canvas.width,canvas.height)
 gl.enable(gl.DITHER)
}
function surfaceNumber(a,i){
 if(a[i+3]!==255)return 0
 const n=a[i]+256*a[i+1]
 return a[i+2]===n*n%251?n:0
}
function pickedOrgan9(m){return m?.segment==='bc'?'veins':m?.id}
function drawGL(picking,x,y){
 if(!prog)initGL()
 let {w,h,scale,c,s,u,v,x0,y0}=cam,U=uniforms
 if(picking){
  const map=picking===2
  if(!beginSurfaceRead(map?x:1,map?y:1)){if(map)idPass=null;return}
  if(map)gl.viewport(0,0,x,y)
  else{
   gl.viewport(-x,-y,canvas.width,canvas.height)
   gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,1,1)
  }
 }else gl.viewport(0,0,canvas.width,canvas.height)
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
 gl.uniform4f(U.screen,2*scale/w,2*scale/h,2*x0/w-1,1-2*y0/h)
 gl.uniform4f(U.rot,c,s,u,v)
 gl.uniform1f(U.sex6,sex==='F'?.944:1)
 gl.uniform1f(U.beat6,beat)
 gl.uniform1f(U.soloAO,solo?.5:0)
 let prev=0
 for(let i=0;i<models.length;i++){
  let m=models[i],{id,mesh}=m,{base,shift,scale:stretch,turn,rgb,type,sel,opacity=1}=appearance(m)
  if(outside4(m))continue
  if(picking&&opacity<.38||picking&&(type===1||type===2||type===3||type>=5))continue
  if((type===1||type===2||type===3)&&prev!==type)gl.clear(gl.DEPTH_BUFFER_BIT)
  prev=type
  if(!picking&&(type>0||active==='heart'||opacity<1))gl.enable(gl.BLEND);else gl.disable(gl.BLEND)
  let vao=buffers.get(m.pts)
  if(!vao){
   vao=gl.createVertexArray();buffers.set(m.pts,vao);gl.bindVertexArray(vao)
   for(let j=0;j<3;j++){
    let target=j===2?gl.ELEMENT_ARRAY_BUFFER:gl.ARRAY_BUFFER
    gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,[m.pts,m.norms,m.mesh][j],gl.STATIC_DRAW)
    if(j!==2){gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,j?4:3,j?gl.BYTE:gl.FLOAT,!!j,0,0)}
   }
   if(heartIds.includes(id)){
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,m.lipid,gl.STATIC_DRAW)
    gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,1,gl.UNSIGNED_BYTE,true,0,0)
   }
  }else gl.bindVertexArray(vao)
  gl.uniform1f(U.artery6,arterial6(m))
  gl.uniform1f(U.apex,active==='body'&&m.atlas&&['heart','ca','cv'].includes(id)?pulse:0)
  gl.uniform1f(U.respire,m.atlas&&['skin','fat'].includes(id)?breath:0)
  gl.uniform1f(U.soloAO,m.section8?.69:solo?.5:0);gl.uniform1f(U.opacity,opacity);gl.uniform1f(U.bodyKind,!m.atlas?0:id==='skin'?3:id==='fat'?4:['nerves','cord','cauda','arteries','limbA','veins','limbV'].includes(id)?5:layerSets[6].includes(id)?2:1)
  gl.uniform1f(U.tissueType,m.section8&&sheet7.includes(id)?7:heartIds.includes(id)?1:id==='lungs'?2:['kidneys','stomach','liver','spleen','colon','small-intestine'].includes(id)?3:id==='diaphragm'?4:id==='centralTendon'?5:id==='pericardium'?6:0)
  gl.uniform3fv(U.origin,base);gl.uniform3fv(U.shift,shift);gl.uniform3fv(U.stretch,stretch);gl.uniform1f(U.twist,turn)
  gl.uniform3fv(U.pigment,rgb.map(c=>c/255));gl.uniform1i(U.material,type)
  gl.uniform1f(U.wave,!micro&&neuro.includes(active)&&(sel||!selected.length)?(ticks*.33)%1:0)
  gl.uniform1f(U.pick,picking?i+1:0)
  gl.uniform1f(U.fade,!micro&&active==='heart'&&!solo&&!cut&&['arteries','veins','aorta'].includes(id)?cam.mid[1]:0)
  gl.uniform1f(U.glow,heartIds.includes(id)?pulse:systems[1].ids.includes(id)||['arterial','venous'].includes(id)?pulse*.62:0)
  gl.drawElements(gl.TRIANGLES,mesh.length,mesh.BYTES_PER_ELEMENT===4?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,0)
 }
 if(picking===2){
  let arr=idPass?.rgba&&idPass.labels.length===x*y*4?idPass.labels:new Uint8Array(x*y*4)
  gl.readPixels(0,0,x,y,gl.RGBA,gl.UNSIGNED_BYTE,arr)
  endSurfaceRead()
  idPass={w:x,h:y,labels:arr,models,rgba:true};return
 }
 if(picking){
  let data=new Uint8Array(4);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,data)
  gl.disable(gl.SCISSOR_TEST);endSurfaceRead()
  return pickedOrgan9(models[surfaceNumber(data,0)-1])
 }
 rendered={w:canvas.width,h:canvas.height,models}
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);frame=null})
canvas.addEventListener('webglcontextrestored',()=>{prog=null;surfaceTarget=null;idPass=null;rendered=null;buffers=new WeakMap();schedule()})
function software(w,h,d){
 const im=ctx.createImageData(w,h),pixels=im.data,zbuf=new Float32Array(w*h).fill(-1e6),labels=new Uint8Array(w*h)
 const {c,s,u,v}=cam,scale=cam.scale*d,x0=cam.x0*d,y0=cam.y0*d
 let prev=0
 for(let mi=0;mi<models.length;mi++){
  let m=models[mi],{pts,norms,proj:p,count,mesh,id}=m
  let {base,shift,scale:stretch,turn,rgb:[R,G,B],type,sel,ghost,opacity=1}=appearance(m)
  if(outside4(m))continue
  const shell=m.atlas&&(id==='skin'||id==='fat'),flesh=m.atlas&&layerSets[6].includes(id)
  if((type===1||type===2)&&prev!==type)zbuf.fill(-1e6)
  prev=type
  const faces=type>=5||shell?(m.faces??=new Float32Array(count)):null
  const tissueKind=active==='body'?0:id==='lungs'?1:heartIds.includes(id)?2:['kidneys','stomach','liver','spleen','colon','small-intestine'].includes(id)?3:0
  let contrast=type===4?.74:1,skin=type===1,ct=Math.cos(turn),st=Math.sin(turn),pulseGlow=heartIds.includes(id)?pulse*40:0
  const art=arterial6(m),sexF=sex==='F'?.944:1
  const movingTip=active==="body"&&m.atlas&&["heart","ca","cv"].includes(id)
  const viewKey=m.atlas&&!movingTip&&!shell&&!art?[scale,x0,y0,c,s,u,v,...shift,...stretch,turn].join(','):''
  if(!viewKey||viewKey!==m.cachedView)for(let i=0,j=0,k=0,l=0;i<count;i++,j+=3,k+=4,l+=6){
   let X=(pts[j]-base[0])*stretch[0],Y=(pts[j+1]-base[1])*stretch[1],Z=(pts[j+2]-base[2])*stretch[2]
   if(art){
    const phase=(beat-.32-Math.abs(pts[j+1]/sexF-1222)*.00017+2)%1
    let delta=art*Math.exp(-((Math.min(phase,1-phase)/.112)**2))/127
    X+=norms[k]*delta*stretch[0];Y+=norms[k+1]*delta*stretch[1];Z+=norms[k+2]*delta*stretch[2]
   }
   if(movingTip){
    const k=apex10(m,pts[j+1])
    X-=2.8*k*stretch[0];Y+=4.2*k*stretch[1];Z+=1.7*k*stretch[2]
   }
   if(shell&&breath>0&&Math.abs(X)<210){
    const a=Math.exp(-(((Y/sexF-1195)/162)**2)),b=Math.exp(-(((Y/sexF-988)/152)**2)),q=breath*Math.min(1,(210-Math.abs(X))/62)
    X+=q*a*X*.044;Y+=q*a*6;Z+=q*(a*10+b*12)*Math.min(1,Math.max(0,(Z+45)/135))
   }
   let x=X*ct+Z*st+shift[0],y=Y+shift[1],z=Z*ct-X*st+shift[2],zz=z*c-x*s
   p[l]=x0+(x*c+z*s)*scale;p[l+1]=y0-(y*u-zz*v)*scale;p[l+2]=zz*u+y*v
   let nx=norms[k]/127,ny=norms[k+1]/127,nz=norms[k+2]/127,t=nz*c-nx*s
   let a=nx*c+nz*s,b=ny*u-t*v,f=t*u+ny*v,ao=norms[k+3]/127
   if(faces)faces[i]=f
   if(solo||internal.includes(active)&&sel)ao=.54+.46*ao
   let diffuse=Math.max(0,(-.48*a+.72*b+.51*f)),fill=Math.max(0,.83*a+.45*b+.29*f)
   let shine=Math.max(0,-.29*a+.43*b+.85*f),gloss=shine**16*14+shine**56*7
   let rim=(1-Math.min(1,Math.abs(f)))**3
   let L=(.40+.61*diffuse+.14*fill+.115*f)*(.39+.61*ao)*contrast
   let E=(gloss+rim*(23+35*fill))*ao*contrast
   if(!micro&&neuro.includes(active)&&(sel||!selected.length))E+=Math.max(0,1-Math.abs(pts[j+2]+160-(ticks*.33%1)*215)/15)*26
   if(heartIds.includes(id)||id==='lungs'){
    const tissue=.055*Math.sin(x*.4+Math.sin(y*.18)*2.8)*Math.cos(z*.43+y*.31)+.035*Math.sin(y*.89+x*.52)*Math.sin(z*.93)
    L+=tissue;E+=gloss*(.27+2.5*tissue)
   }
   if(m.atlas){E*=.43;L+=.04;if(flesh)L+=.018*Math.sin(x*.48+Math.sin(z*.22)*3+y*.12)}
   if(skin){E=162*rim+gloss;L=.41+diffuse*.66}
   let fat=m.lipid[i]/255
   p[l+3]=(R+fat*69)*(L+.08*(1-ao))+E+pulseGlow*.72
   p[l+4]=(G+fat*101)*L+E*.96
   p[l+5]=(B+fat*39)*L+E*.94+rim*12
  }
  m.cachedView=viewKey
  for(let j=0;j<mesh.length;j+=3){
   let i0=mesh[j]*6,i1=mesh[j+1]*6,i2=mesh[j+2]*6

   const ax=p[i0],ay=p[i0+1],bx=p[i1],by=p[i1+1],cx=p[i2],cy=p[i2+1]
   if(ax<0&&bx<0&&cx<0||ax>w&&bx>w&&cx>w||ay<0&&by<0&&cy<0||ay>h&&by>h&&cy>h)continue
   const X1=bx-ax,Y1=by-ay,X2=cx-ax,Y2=cy-ay,det=X1*Y2-X2*Y1
   if(det>=-0.00001)continue
   let left=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),right=Math.min(w-1,Math.floor(Math.max(ax,bx,cx)))
   let top=Math.max(0,Math.ceil(Math.min(ay,by,cy))),bottom=Math.min(h-1,Math.floor(Math.max(ay,by,cy)))
   let ux=Y2/det,vx=-Y1/det,uy=-X2/det,vy=X1/det
   for(let y=top;y<=bottom;y++){
    let U=(left-ax)*ux+(y-ay)*uy,V=(left-ax)*vx+(y-ay)*vy
    for(let x=left,idx=y*w+left;x<=right;x++,idx++,U+=ux,V+=vx){
     let A=1-U-V
     if(U<0||V<0||A<0)continue
     let dep=A*p[i0+2]+U*p[i1+2]+V*p[i2+2]
     if(dep<=zbuf[idx]||ghost&&labels[idx]&&selected.includes(models[labels[idx]-1].id))continue
     let m=idx*4
     zbuf[idx]=dep
     let noise=((((Math.imul(idx^idx>>>7,0x45d9f3b)>>>16)^idx)&255)-128)*.011
     if(tissueKind){
      let j0=i0>>1,j1=i1>>1,j2=i2>>1
      let tx=A*pts[j0]+U*pts[j1]+V*pts[j2],ty=A*pts[j0+1]+U*pts[j1+1]+V*pts[j2+1],tz=A*pts[j0+2]+U*pts[j1+2]+V*pts[j2+2]
      const grain=sampleTissue(tx+tz*.53,ty+tz*.77)
      noise+=grain*(tissueKind===1?1.25:.75)
      if(tissueKind===2)noise+=3.4*Math.sin(ty*3.2+tx*1.8+grain*.29)
     }
     let r=A*p[i0+3]+U*p[i1+3]+V*p[i2+3]+noise,g=A*p[i0+4]+U*p[i1+4]+V*p[i2+4]+noise,b=A*p[i0+5]+U*p[i1+5]+V*p[i2+5]+noise
     if(type===1||type===2||type>=5||opacity<1){
      let facePart=skin&&pts[i0/2+1]>(sex==='M'?674:642)&&pts[i0/2+1]<(sex==='M'?835:790)
      let alpha=skin?Math.min(.97,(facePart?.34:.105)+Math.max(0,b-125)*.004):.17
      if(opacity<1){
       alpha=opacity
       if(shell){
        let edge=1-Math.min(1,Math.abs(A*faces[i0/6]+U*faces[i1/6]+V*faces[i2/6]))
        alpha=Math.min(1,alpha+edge*edge*1.68*alpha*(1-alpha))
       }
       if(opacity>=.38)labels[idx]=mi+1
      }
      if(type>=5){
       let edge=1-Math.min(1,Math.abs(A*faces[i0/6]+U*faces[i1/6]+V*faces[i2/6]))
       alpha=(type===5?.32:.22)+.64*edge*edge
       if(!labels[idx])labels[idx]=mi+1
      }
      let under=pixels[m+3]/255*(1-alpha),total=alpha+under
      pixels[m]=(r*alpha+pixels[m]*under)/total;pixels[m+1]=(g*alpha+pixels[m+1]*under)/total;pixels[m+2]=(b*alpha+pixels[m+2]*under)/total;pixels[m+3]=total*255
     }else{
      labels[idx]=mi+1;pixels[m]=r;pixels[m+1]=g;pixels[m+2]=b;pixels[m+3]=ghost?162:type===4?145:255
     }
    }
   }
  }
 }
 ctx.putImageData(im,0,0);rendered={labels,w,h,models}
}

const grainMap=new Float32Array(512*512)
for(let i=0;i<grainMap.length;i++){
 const x=i%512,y=i>>9
 const a=Math.sin(x*.11+1.57*Math.cos(y*.064))+Math.sin(y*.137+1.65*Math.cos(x*.071))+Math.sin((x+y)*.066+Math.sin(y*.17)*.4)
 grainMap[i]=Math.sin(x*.44+Math.sin(y*.38))*3.5+Math.cos(y*.63+Math.cos(x*.34))*3.5+Math.sin(x*.042-y*.055)*4+Math.sin(a*3.4)*4-16*Math.exp(-a*a*62)
}
function sampleTissue(x,y){
 x*=3.6;y*=3.6;let i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j
 let a=i&511,b=(i+1)&511,c=(j&511)*512,d=((j+1)&511)*512
 return (1-v)*((1-u)*grainMap[c+a]+u*grainMap[c+b])+v*((1-u)*grainMap[d+a]+u*grainMap[d+b])
}
