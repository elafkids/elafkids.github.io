// Names for the distinct source surfaces, with a link back to their parent study.
const subs9={
 pt:['pulmonaryA','الجذع الرئوي'],rpa:['pulmonaryA','الشريان الرئوي الأيمن'],lpa:['pulmonaryA','الشريان الرئوي الأيسر'],
 rspv:['pulmonaryV','الوريد الرئوي الأيمن العلوي'],ripv:['pulmonaryV','الوريد الرئوي الأيمن السفلي'],
 lspv:['pulmonaryV','الوريد الرئوي الأيسر العلوي'],lipv:['pulmonaryV','الوريد الرئوي الأيسر السفلي'],
 sacrum:['spine','العجز'],pubis:['pelvis','عظمة العانة']
}
const chest9=()=>[10,12,18,19].includes(region4)&&focus4===-1&&!mark4
// Surface patches in millimetres in BP3D patient coordinates, x left, z anterior.
// Centre and bounds restrict each label to a visible part of the named segment.
const patches10={
 svc:[-16,1289,10,-25,-8,1281,1298,-4,23],
 asc:[8,1276,19,0,18,1270,1281,6,34],
 arch:[10,1301,2,-2,31,1289,1319,-45,32],
 pt:[25,1276,35,17,33,1269,1283,23,55],
 rpa:[-43,1256,-23,-53,-34,1240,1272,-40,-7],
 lpa:[55,1268,-32,47,66,1248,1285,-48,-6],
 rspv:[-27,1246,-12,-32,-19,1238,1253,-21,-4],
 ripv:[-21,1222,-27,-27,-12,1216,1229,-34,-19],
 lspv:[44,1255,-18,36,50,1248,1265,-26,-8],
 lipv:[46,1229,-32,38,53,1221,1236,-39,-24]
}
function key9(m){
 if(m.segment==='bc'||m.segment==='sacrum'&&region4!==16)return null
 if(chest9()){
  if(m.segment==='desc')return null
  if(m.id==='pulmonaryA'||m.id==='pulmonaryV')return m.segment
 }
 if(region4===16&&!mark4&&focus4===-1){
  if(m.segment==='sacrum')return 'sacrum'
  if(m.id==='pelvis')return 'pubis'
 }
 return chosenName(m.id)
}
// Project the visible surface IDs, so a label never targets an occluding organ.
let pinMap={},idPass=null,anchorStamp='',seenAnchors=[],lastMap=0
function renderPins(){
 pins.replaceChildren();pinMap={};kept6.clear();anchorStamp='';idPass=null;lastMap=null;seenAnchors=[]
}
const ankleNames=new Set('feet shin calf legMuscle tendons joint arteries veins nerves lymph nodes skin fat'.split(' '))
const legNames=new Set([...ankleNames,'joint','ligaments','thigh','femur','patella','pelvis','glutes'])
function anchorList(){
 const high=mark4?[mark4]:focus4>=0?layerSets[focus4].map(chosenName):[]
 let local=[
 quick4,
 'brain eye ear jaw tooth nasal nose sinuses skull cord trachea larynx neck optic thyroid'.split(' '),
 'heart lungs diaphragm trachea larynx ribs sternum clavicle costal scapula spine liver stomach aorta ca thyroid'.split(' '),
 'liver stomach colon small-intestine kidneys pancreas spleen bladder gallbladder pelvis appendix duodenum adrenal rectum ureters diaphragm ovaries uterus prostate'.split(' '),
 'arms shoulder biceps triceps forearm hands ribs scapula clavicle'.split(' '),
 'pelvis femur patella shin feet thigh calf legMuscle arteries nerves'.split(' '),
 'feet shin tendons calf arteries veins'.split(' '),
 'uterus bladder rectum urethra prostate ovaries ureters pelvis'.split(' '),
 'pancreas gallbladder spleen kidneys adrenal duodenum ureters'.split(' '),
 'cord l12 cauda nerves spine discs'.split(' '),
 'heart aorta pulmonaryA svc trachea pulmonaryV'.split(' '),
 'centralTendon cavalHole esophagealHole aorticArchway diaphragm'.split(' '),
 'aorta pericardium svc pulmonaryA archBranches'.split(' '),
 'ivc esophagus aorta centralTendon diaphragm'.split(' '),
 'diaphragm centralTendon'.split(' '),
 'diaphragm centralTendon lungs liver stomach heart'.split(' '),
 'urethra prostate bladder rectum uterus'.split(' '),
 'liver stomach kidneys spleen colon small-intestine diaphragm gallbladder adrenal bladder pancreas rectum duodenum'.split(' '),
 'heart pericardium aorta svc pulmonaryA archBranches'.split(' ')
 ][region4]||[]
 if(chest9())return ['aorta','svc','pt','rpa','lpa','rspv','ripv','lspv','lipv',...local.filter(id=>!['svc','aorta','pulmonaryA','pulmonaryV'].includes(id))]
 if(region4===16&&focus4===-1&&!mark4)return [...local.filter(visibleSex),'sacrum','pubis']
 if(region4===4&&!mark4&&focus4<0)return 'arms hands shoulder biceps forearm clavicle'.split(' ')
 if(region4>=7&&focus4<0&&!mark4)return local.filter(id=>parts[id]&&visibleSex(id))
 if(region4===6||region4===5){
  const allowedHere=region4===6?ankleNames:legNames
  return [...new Set([...high,...local,...allowedHere])].filter(id=>parts[id]&&allowedHere.has(id))
 }
 if(!mark4&&focus4===-1&&[0,2,3].includes(region4)){
  if(cam.c<-.52){
   return (region4===3?'kidneys spine pelvis ribs spleen':region4===2?'scapula ribs spine lungs':'brain spine scapula ribs kidneys pelvis hands calf feet lungs').split(' ')
  }
  if(Math.abs(cam.c)<=.52){
   return (region4===3?'ribs pelvis spine arms hands':region4===2?'ribs arms scapula clavicle spine trachea':'brain ear jaw shoulder arms forearm hands pelvis calf shin feet ribs').split(' ')
  }
  if(region4===2)return 'heart lungs trachea ribs sternum costal thyroid larynx liver'.split(' ')
  if(region4===3)return 'liver stomach colon small-intestine'.split(' ')
 }
 if(Math.cos(yaw)<-.25)local=['spine','kidneys','scapula','spleen','pelvis','ribs','calf',...local]
 return [...new Set([...high,...local,...quick4,'spine','ribs','kidneys','spleen','pancreas','gallbladder','scapula','arm','cord','arteries','veins','nerves','calf','thigh','clavicle','adrenal','ureters','duodenum','appendix','rectum'])].filter(x=>parts[x]&&x!=='skin')
}
// The anchor is a vertex of a specific mesh, in the original model coordinates.
// The ID buffer is solely a line-of-sight test, never the source of screen positions.
const kept6 = new Map()
const needsArea7=new Set('heart lungs diaphragm stomach liver kidneys colon small-intestine pelvis spleen gallbladder rectum bladder pancreas patella'.split(' '))
const offCenter7=new Set('lungs ribs diaphragm kidneys colon pelvis scapula'.split(' '))
const jointLabels7=new Set('patella femur hands feet shin'.split(' '))
function surfaceAnchor6(m,number,im,id,placed=[]){
 const {w,h,labels,rgba}=im,{c,s,u,v,x0,y0,scale:sc,w:cw,h:ch}=cam
 const {base,shift,scale,turn}=rgba4(m),ct=Math.cos(turn),st=Math.sin(turn)
 const pts=m.pts,ns=m.norms,art=arterial6(m),f6=sex==="F"?.944:1
 const tx=w/cw,ty=h/ch
 const ox=(m.base[0]+m.end[0])*.5,oy=(m.base[1]+m.end[1])*.5,oz=(m.base[2]+m.end[2])*.5
 const paired=['lungs','hands','feet','kidneys','eye','ribs','patella','femur','shin','thigh','calf','scapula','clavicle','ovaries'].includes(id)
 const side=['feet','patella','kidneys','eye','thigh','clavicle'].includes(id)?1:-1
 const rr=Math.max(15,m.end[1]-m.base[1]),rx=Math.max(15,m.end[0]-m.base[0])
 let best=null,cost=1e6
 const old=kept6.get(m)
 const plain=focus4===-1&&!mark4&&(region4<7||region4===17)
 const cross8=region4===15&&m.section8
 const lateral=plain&&Math.abs(c)<.52
 const rear=plain&&c<-.52
 const rearMin=({kidneys:59,pelvis:101,ribs:102,lungs:80})[id]||57
 const rearGoal=rear&&({ribs:[117,1215],pelvis:[-119,901],lungs:[-94,1260],kidneys:[72,1024]})[id]
 const chestVessel=id==='aorta'&&chest9()
 const greatPin=chest9()&&(chestVessel||id==='svc'||subs9[id])
 const patch=greatPin?patches10[m.segment]:null
 if(greatPin&&!patch)return null
 if(greatPin&&m.id==='pulmonaryV'&&region4!==19&&c>.26)return null
 if(greatPin&&id==='pt'&&c<-.48)return null
 const fx=sex==='F'?.91:1,fz=sex==='F'?.932:1
 const bonePin=region4===16&&(id==='sacrum'||id==='pubis')
 const aperture=sheet7.includes(id)&&region4===11||region4===16
 const padX=Math.max(1,Math.round(tx*Math.min(3,Math.max(1.45,sc*3.8))))
 const padY=Math.max(1,Math.round(ty*Math.min(3,Math.max(1.45,sc*3.8))))
 const wide=(needsArea7.has(id)||['hands','feet','ribs','arms','shin'].includes(id))&&plain
 const limbs=jointLabels7.has(id)&&plain
 const pairedSide=paired&&Math.abs(s)>.67?(s<0?1:-1):side
 const read=rgba?(j)=>surfaceNumber(labels,4*j):(j)=>labels[j]
 const attempt=i=>{
  const j=i*3,k=i*4
  const vx=pts[j],vy=pts[j+1],vz=pts[j+2]
  let patchCost=0
  if(patch){
   const X=vx/fx,Y=vy/f6,Z=vz/fz
   if(X<patch[3]||X>patch[4]||Y<patch[5]||Y>patch[6]||Z<patch[7]||Z>patch[8])return
   patchCost=.40*(((X-patch[0])/(patch[4]-patch[3]))**2+((Y-patch[1])/(patch[6]-patch[5]))**2+((Z-patch[2])/(patch[8]-patch[7]))**2)
  }
  if(id==='sacrum'&&(vy<817*f6||vy>905*f6||Math.abs(vx)>32))return
  if(id==='pubis'&&(vy<775*f6||vy>821*f6||Math.abs(vx)>29||vz<11))return
  if(region4===13&&(id==='aorta'&&vy>1105*f6||id==='ivc'&&vy<1128*f6||id==='esophagus'&&(vy<1120*f6||vy>1240*f6)))return
  if(cross8&&id==='diaphragm'&&vx> -49&&Math.abs(c)>.81)return
  if(region4===16&&id==='urethra'&&vy>767*f6)return
  if(region4===16&&id==='prostate'&&Math.abs(vz+21)<5.2)return
  if(region4===17&&c>.4&&['adrenal','pancreas','kidneys','bladder','gallbladder','rectum','duodenum'].includes(id))return
  if(region4===17&&c<-.45&&['stomach','liver','small-intestine','bladder','gallbladder','duodenum'].includes(id))return
  if(plain&&id==='patella'&&Math.abs(c)<.64)return
  if(plain&&id==='hands'&&vy>813*f6)return
  if(lateral&&id==='hands'&&(vz<56||vy>739*f6))return
  if(region4===16&&!bonePin&&s>.82&&id!=='urethra'){
   if(Math.abs(vx)>.92)return
   if(id==='bladder'&&(Math.abs(vy/f6-820)>10||Math.abs(vz-(sex==='M'?-11:5))>12))return
   if(id==='uterus'&&(Math.abs(vy/f6-827)>11||vz> -10||vz< -36))return
   if(id==='rectum'&&(Math.abs(vy/f6-802)>14||vz> -76))return
  }
  if(id==='uterus'&&Math.abs(vx)>19)return
  if(plain&&['liver','heart','stomach','small-intestine','colon'].includes(id)&&region4!==17&&(c<.68||Math.abs(v)>.69))return
  if(plain&&id==='heart'&&(vx<0||vy<1183*f6||vy>1252*f6))return
  if(plain&&id==='liver'&&(vx> -24||vy<1066*f6))return
  if(plain&&id==='stomach'&&(vx<24||vy<1060*f6))return
  if(plain&&id==='colon'&&Math.abs(vx)<51&&vy<980*f6)return
  if(plain&&id==='small-intestine'&&(Math.abs(vx)>64||vy>984*f6||vy<860*f6))return
  if(plain&&id==='hands'&&Math.abs(vx)<213)return
  if(plain&&paired&&Math.abs(s)>.66&&vx*s>0)return
  if(plain&&id==='colon'&&Math.abs(vx)<53&&region4===3)return
  if(rear&&offCenter7.has(id)&&Math.abs(vx)<rearMin*f6)return
  if(rear&&id==='lungs'&&(vy<1149*f6||vy>1327*f6||vz>0))return
  if(rear&&id==='kidneys'&&(vy<988*f6||vy>1077*f6||vz> -33*f6))return
  if(rear&&id==='pelvis'&&(vy<867*f6||vy>929*f6))return
  if(rear&&id==='ribs'&&(vy<1110*f6||vy>1310*f6))return
  if(id==='diaphragm'&&vy<1111*f6&&region4!==11)return
  const phase=(beat-.32-Math.abs(vy/f6-1222)*.00017+2)%1
  const shiftA=art?art*Math.exp(-((Math.min(phase,1-phase)/.112)**2))/127:0
  const apex=apex10(m,vy)
  const X=(vx-2.8*apex+ns[k]*shiftA-base[0])*scale[0],Y=(vy+4.2*apex+ns[k+1]*shiftA-base[1])*scale[1],Z=(vz+1.7*apex+ns[k+2]*shiftA-base[2])*scale[2]
  const a=X*ct+Z*st+shift[0],b=Y+shift[1],d=Z*ct-X*st+shift[2]
  let x=x0+(a*c+d*s)*sc,y=y0-(b*u-(d*c-a*s)*v)*sc
  if(x<5||y<6||x>cw-5||y>ch-6)return
  if(rear&&offCenter7.has(id)&&Math.abs(x-x0)<Math.max(9,sc*(rearMin*.84*f6)))return
  const px=Math.floor(x*tx),py=rgba?h-1-Math.floor(y*ty):Math.floor(y*ty)
  const idx=py*w+px
  if(read(idx)!==number)return
  if(rearGoal&&placed.some(p=>(p.x-x)**2+(p.y-y)**2<(cw<500?13:19)**2))return
  const nx=ns[k]*ct+ns[k+2]*st,nz=ns[k+2]*ct-ns[k]*st
  let face=(ns[k+1]*v+(nz*c-nx*s)*u)/127
  if(face<.055)return
  let stable=(read(idx-1)===number)+(read(idx+1)===number)+(read(idx-w)===number)+(read(idx+w)===number)
  let spread=0
  if(wide||limbs||greatPin||bonePin){
   if(stable<2)return
   for(let da=-1;da<=1;da++)for(let db=-1;db<=1;db++){
    if(!da&&!db)continue
    const qx=px+da*padX,qy=py+db*padY
    if(qx>=0&&qx<w&&qy>=0&&qy<h&&read(qy*w+qx)===number)spread++
   }
   if(bonePin&&(stable<3||spread<5))return
   if(greatPin&&(face<.29||stable<4||spread<(id==='lpa'?6:7)))return
   if(rear&&id==='lungs'&&stable<3)return
   if(spread<(rear&&id==='lungs'?4:wide?(['patella','hands','feet','ribs','shin','arms'].includes(id)?3:6):lateral?3:2))return
  }
  const goalX=rearGoal?rearGoal[0]*f6:region4===16&&s>.82?-.78:paired?ox+pairedSide*rx*.32:id==='liver'?-61:id==='stomach'?65:id==='colon'?-88:id==='diaphragm'?-87:ox
  const goalY=rearGoal?rearGoal[1]*f6:chestVessel?1296*f6:id==='brain'?oy+rr*.14:id==='cord'?(region4===9?m.base[1]+11:oy+rr*.18):id==='nerves'?oy-rr*.14:id==='diaphragm'?oy+rr*.33:oy
  const score=(rearGoal?.12*((vx-goalX)**2/400+(vy-goalY)**2/900):0)+.065*(8-spread)+(patch?patchCost:((vx-goalX)/rx)**2+((vy-goalY)/rr)**2)+(patch?.65:.32)*(1-face)+.076*(4-stable)+.32*((x/cw-.5)**2+(y/ch-.5)**2)-(old===i?.13:0)
  if(score<cost){cost=score;best={x,y,i,stable}}
 }
 if(old!=null)attempt(old)
 // Reuse only a still-visible, front-facing vertex. Search again after a camera turn.
 if(!best||best.stable<3||cost>.16&&!sameView9){
  let stride=Math.max(1,Math.floor(m.count/1800))
  for(let i=0;i<m.count;i+=stride)attempt(i)
  if(!best&&stride>1&&(id===mark4||greatPin||bonePin||aperture||limbs||rearGoal))for(let i=0;i<m.count;i++)attempt(i)
 }
 if(best)kept6.set(m,best.i)
 return best
}
let sameView9=false
function measure4(im){
 const {models:ms}=im,{w:cw,h:ch}=cam
 const key=[cam.c,cam.s,cam.u,cam.v,cam.x0,cam.y0,cam.scale,cw,ch].join(',')
 sameView9=key===anchorStamp
 anchorStamp=key
 const grouped=new Map()
 for(let i=0;i<ms.length;i++){
  let m=ms[i],id=key9(m)
  if(!id)continue
  if(!m.atlas||outside4(m)||alpha4[m.id]<.38||id==='skin'||id==='fat'&&!mark4)continue
  if(!grouped.has(id))grouped.set(id,[])
  grouped.get(id).push([m,i+1])
 }
 let arr=[],count=[0,0],used=new Set()
 const maxSide=Math.min(cw<430?5:6,Math.floor((ch-4)/(cw<500?36:43)))
 for(let id of anchorList()){
  if(!grouped.has(id)||used.has(id)||mark4&&mark4!==id)continue
  if(focus4<0&&region4===0&&!quick4.includes(id)&&Math.cos(yaw)>.52)continue
  if(focus4<0&&region4===2&&['brain','eye','kidneys','spine','small-intestine','colon','aorta','pancreas','gallbladder','pelvis'].includes(id)&&Math.cos(yaw)>.3)continue
  let hit=null
  const choices=grouped.get(id)
  if(chest9()&&id==='aorta')choices.sort(([a],[b])=>Number(b.segment==='arch')-Number(a.segment==='arch'))
  for(const [mesh,num] of choices){
   hit=surfaceAnchor6(mesh,num,im,id,arr)
   if(hit)break
  }
  if(!hit)continue
  // A tiny gap between loops does not give enough context to identify a kidney from the front.
  if(region4===3&&focus4===-1&&!mark4&&cam.c>.32&&['kidneys','adrenal','pancreas','spleen','ureters','rectum','spine'].includes(id))continue
  if(!mark4&&focus4<0&&region4<=3&&hit.stable<3&&['kidneys','pancreas','gallbladder','spleen','rectum','adrenal','duodenum','appendix','ca'].includes(id))continue
  const {x,y}=hit
  let dir=x<cw*.5?-1:1
  if(Math.abs(x-cw/2)<cw*.03)dir=count[0]<count[1]?-1:1
  if(chest9()&&Math.abs(cam.c)>.68){
   if(id==='svc')dir=cam.c>0?-1:1
   if(id==='aorta')dir=cam.c>0?1:-1
   if(id==='trachea'&&cam.c>0)dir=-1
   if(id==='pt')dir=cam.c>0?1:-1
  }
  if(region4===15&&Math.abs(cam.c)>.78){
   if(['centralTendon','heart','stomach'].includes(id))dir=cam.c>0?1:-1
   else if(['diaphragm','liver'].includes(id))dir=cam.c>0?-1:1
  }
  if(region4===16&&id==='prostate'&&Math.abs(x-cw/2)<cw*.16)dir=x>cw*.5?1:-1
  if(region4===16&&id==='urethra'&&Math.abs(x-cw/2)<cw*.16)dir=x>cw*.5?-1:1
  if(region4===7&&id==='prostate'&&Math.abs(x-cw/2)<cw*.13)dir=x>cw*.5?-1:1
  if(region4===11&&cam.c<-.4){if(id==='cavalHole'||id==='centralTendon')dir=1;else dir=-1}
  if(x<68||x>cw-68){
   if(!mark4&&(region4<7||chest9()))continue
   dir=x<68?1:-1
  }
  if(chest9()&&subs9[id]&&cw<525&&((dir<0?x:cw-x)<138)){
    if((dir<0?x:cw-x)<111)continue
  }
  if(count[+(dir>0)]>=maxSide){if(Math.abs(x-cw*.5)>cw*.13||count[+(dir<0)]>=maxSide)continue;dir=-dir}
  if(arr.some(p=>Math.hypot(p.x-x,p.y-y)<(region4===11?10:chest9()?Math.min(14,cw*.029):cw<500?13:19)))continue
  count[+(dir>0)]++
  arr.push({x,y,id,dir});used.add(id)
  if(id==='heart')used.add('atria')
  if(id==='brain')used.add('brainstem')
  if(mark4||arr.length===2*maxSide)break
 }
 return arr
}
let overlay6
function positionPins(){
 pins.hidden=active!=='body'||!labelsOn||!rendered||!load.hidden
 if(pins.hidden)return
 const {w,h}=cam
 const rr8=canvas.getBoundingClientRect(),pr8=pins.getBoundingClientRect()
 if(!rr8.width||!rr8.height||w!==canvas.clientWidth||h!==canvas.clientHeight){pins.hidden=true;return}
 const xo8=rr8.left-pr8.left,yo8=rr8.top-pr8.top
 if(!gl)idPass=rendered
 if(!idPass||idPass.models!==models){pins.hidden=true;return}
 if(!overlay6||overlay6.parentNode!==pins){
  overlay6=document.createElement('canvas');overlay6.setAttribute('aria-hidden','true')
  pins.prepend(overlay6)
 }
 // Share the exact backing dimensions and CSS box with the shaded WebGL canvas.
 if(overlay6.width!==canvas.width)overlay6.width=canvas.width
 if(overlay6.height!==canvas.height)overlay6.height=canvas.height
 if(Math.abs(xo8)>.1||Math.abs(yo8)>.1||overlay6.style.left){
  overlay6.style.left=xo8+'px';overlay6.style.top=yo8+'px'
 }
 const g=overlay6.getContext('2d')
 g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
 g.clearRect(0,0,w,h)
 const gap=w<520?(chest9()?38:34):40
 if(idPass!==lastMap){seenAnchors=measure4(idPass);lastMap=idPass}
 const shown=new Set()
 for(let d of [-1,1]){
  let row=seenAnchors.filter(a=>a.dir===d).sort((a,b)=>a.y-b.y),prev=18-gap
  if(chest9()&&row.length){
   let center=row.reduce((s,p)=>s+p.y,0)/row.length
   prev=Math.max(18-gap,Math.min(h-18-row.length*gap,center-(row.length+1)*gap/2))
  }
  for(let a of row){a.by=Math.max(a.y-(chest9()?Math.max(0,row.length-1)*gap*.33:0),prev+gap);prev=a.by}
  let max=h-18
  for(let a of row.reverse()){
   let {x,y,id}=a,by=Math.min(a.by,max);max=by-gap
   if(!pinMap[id]){
    const b=document.createElement('button')
    b.className='pin';b.dataset.go=subs9[id]?.[0]||id;b.textContent=subs9[id]?subs9[id][1]:chest9()&&id==='aorta'?'الأورطي':id==='colon'?'القولون':id==='l12'?'L1 – L2':parts[id].ar
    pinMap[id]=b;pins.append(b)
   }
   let b=pinMap[id];b.hidden=false
   if(id==='cord')b.textContent=region4===9?'نهاية الحبل الشوكي':parts[id].ar
   let pad=Math.max(4,(w-Math.min(w,h*.91))/2),bw=b.offsetWidth
   pad=Math.max(4,Math.min(pad,(d===-1?x:w-x)-bw-25))
   let left=d<0?pad:w-pad-bw,ex=left+(d<0?bw+5:-5),dist=(ex-x)*d
   if(dist<6||by<12){b.hidden=true;continue}
   shown.add(id)
   b.style.left=(left+xo8)+'px';b.style.top=(by+yo8)+'px'
   g.lineWidth=1;g.strokeStyle='#8edbdfc2';g.beginPath();g.moveTo(x,y);g.lineTo(x+d*Math.min(dist*.65,Math.abs(by-y)),by);g.lineTo(ex,by);g.stroke()
   g.beginPath();g.arc(x,y,w<480?3.8:4.7,0,Math.PI*2);g.fillStyle='#123b45c0';g.fill();g.strokeStyle='#82f0df';g.stroke()
   g.beginPath();g.arc(x,y,2.05,0,Math.PI*2);g.fillStyle='white';g.fill()
  }
 }
 for(let id in pinMap)pinMap[id].hidden=!shown.has(id)
}
