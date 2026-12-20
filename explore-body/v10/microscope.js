let micro=0,microKind='',specimen,focusPart='',levelWanted=0
const tau=Math.PI*2,cos=Math.cos,sin=Math.sin
const mvAdd=(a,b,r=1)=>a.map((v,i)=>v+r*b[i])
const mvSub=(a,b)=>mvAdd(a,b,-1)
const mvUnit=a=>{let l=Math.hypot(...a)||1;return a.map(x=>x/l)}
const mvCross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
function spline(points){
 return fraction=>{
 let p=Math.max(0,Math.min(.999999,fraction))*(points.length-1),i=Math.floor(p),t=p-i
 let [a,b,c,d]=[-1,0,1,2].map(k=>points[Math.min(points.length-1,Math.max(0,i+k))])
 return b.map((x,j)=>x+t*.5*((c[j]-a[j])+t*(2*a[j]-5*x+4*c[j]-d[j]+t*(3*x-a[j]-3*c[j]+d[j]))))
 }
}
function geometry(){
 const items=[]
 let seed=37419
 function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 // Surface of rings. The normal is calculated from the two surface tangents.
 function surface(name,color,mode,n,m,func,detail=0){
  const count=(m+1)*n,pts=new Float32Array(count*3),mesh=new Uint16Array(6*m*n),norms=new Int8Array(count*4)
  const pt=(i,j)=>Math.min(m,Math.max(0,i))*n+(j+n)%n
  for(let i=0;i<=m;i++)for(let j=0;j<n;j++)pts.set(func(i/m,tau*j/n,i),pt(i,j)*3)
  function diff(a,b){return [0,1,2].map(k=>pts[a*3+k]-pts[b*3+k])}
  for(let i=0;i<=m;i++)for(let j=0;j<n;j++){
   const k=pt(i,j),b=pt(i,j+1),c=pt(i+1,j),d=pt(i+1,j+1)
   let u=diff(b,pt(i,j-1)),v=diff(c,pt(i-1,j))
   const normal=mvUnit(mvCross(u,v))
   norms.set([...normal.map(x=>Math.round(127*x)),Math.round(117+8*sin(i*.63+j*.2))],k*4)
   if(i<m)mesh.set([k,b,c,b,d,c],k*6)
  }
  const obj={id:'micro-'+name,part:name,rgb:color.match(/../g).map(c=>parseInt(c,16)),type:mode,pts,mesh,norms,count,detail,proj:new Float32Array(count*6),lipid:new Uint8Array(count)}
  items.push(obj);return obj
 }
 function ell(name,color,p,r,mode=0,curve=1,angle=0,quality=16,irregular=0){
  let pow=v=>Math.sign(v)*Math.pow(Math.abs(v),curve)
  return surface(name,color,mode,quality,Math.max(8,quality/2),(t,a)=>{
   let b=(t-.5)*(Math.PI-.001),w=1+irregular*(.45*cos(a*5+2*b)*cos(b)+.35*sin(4*b+a*2)*cos(b)+.2*sin(b*7))
   let x=r[0]*pow(cos(b)*cos(a))*w,y=r[1]*pow(cos(b)*sin(a))*w,z=r[2]*pow(sin(b))*w
   return mvAdd(p,[x*cos(angle)-y*sin(angle),y*cos(angle)+x*sin(angle),z])
  })
 }
 function tube(name,color,points,r0,r1=r0,mode=0,n=10,step=6,wrinkle=0){
  const f=spline(points),m=(points.length-1)*step,axes=[]
  let prev=[0,0,1]
  for(let i=0;i<=m;i++){
   let t=i/m,dir=mvUnit(mvSub(f(t+.0001),f(t-.0001)))
   if(Math.abs(dir.reduce((s,v,j)=>s+v*prev[j],0))>.99)prev=[0,1,0]
   let side=mvUnit(mvCross(prev,dir));prev=mvUnit(mvCross(dir,side))
   axes.push([f(t),side,prev])
  }
  let wall=surface(name,color,mode,n,m,(t,a,i)=>{
   let [p,b,c]=axes[i]
   const r=(r0+(r1-r0)*t)*(1+wrinkle*(.6*sin(a*4+t*15)+.4*cos(t*34-a*3)))
   return mvAdd(mvAdd(p,b,r*cos(a)),c,r*sin(a))
  })
  return {wall,f}
 }
 function blood(size,n,theta){
  return surface('rbc','ee3436',0,n,n,(t,a)=>{
   let b=(t-.5)*(Math.PI-.002),u=cos(b),x=size*u*cos(a),y=size*u*sin(a)
   let z=size*sin(b)*(.13+1.03*u*u-.54*u**4)
   return [x,y*cos(theta)-z*sin(theta),y*sin(theta)+z*cos(theta)]
  })
 }
 return {ell,tube,blood,rand,items}
}
// Keep independently moving red cells, but submit static surfaces sharing the same material in one draw call.
function joinSurfaces(items){
 const groups=new Map(),out=[]
 for(let m of items){
  if(m.flow){out.push(m);continue}
  let key=[m.part,m.type,...m.rgb].join('/')
  if(!groups.has(key))groups.set(key,[])
  groups.get(key).push(m)
 }
 for(const group of groups.values()){
  if(group.length===1){out.push(group[0]);continue}
  const count=group.reduce((a,m)=>a+m.count,0),len=group.reduce((a,m)=>a+m.mesh.length,0)
  const pts=new Float32Array(count*3),norms=new Int8Array(count*4),mesh=count>65535?new Uint32Array(len):new Uint16Array(len)
  let offset=0,index=0
  for(let m of group){
   pts.set(m.pts,offset*3);norms.set(m.norms,offset*4)
   for(let i=0;i<m.mesh.length;i++)mesh[index++]=offset+m.mesh[i]
   offset+=m.count
  }
  out.push({...group[0],pts,norms,mesh,count,proj:new Float32Array(count*6),lipid:new Uint8Array(count)})
 }
 return out
}
function capillaryBed(bed){
 const {ell,tube,rand,blood,items}=geometry()
 const carriers=Array.from({length:4},(_,i)=>blood(4.7,12,.38+i*.22))
 items.length=0
 const shade=['d55051','e46a62','c55060','ae4962']
 function vessel(path,r=6,stage=0){
  let {f}=tube('wall',shade[stage%4],path,r,r*.98,5,16,9,.038)
  let len=path.slice(1).reduce((s,v,i)=>s+Math.hypot(...mvSub(v,path[i])),0)
  let num=Math.max(1,Math.floor(len/21)),offset=rand()
  for(let j=0;j<num;j++){
   let ob={...carriers[Math.floor(rand()*4)],flow:f,velocity:31/len,phase:(j+offset+rand()*.15)/num}
   items.push(ob)
  }
  for(let j=0;j<Math.floor(len/48);j++){
   let t=(.43+j)/Math.floor(len/48),p=f(t),d=mvUnit(mvSub(f(t+.01),f(t-.01)))
   let v=mvUnit(mvCross([0,0,1],d))
   let a=rand()*tau
   let q=mvAdd(mvAdd(p,v,r*cos(a)),mvCross(d,v),r*sin(a))
   ell('lining','a15789',q,[4.7,1.7,1.5],0,1,Math.atan2(d[1],d[0]),12)
  }
 }
 function field(x,y,z,s,wide=1){
  ell('tissue','527f96',[x,y,z],[s*wide,s,s*.76],6,.84,0,18,.09)
  ell('tissue','5966a5',[x+1,y,z],[s*.37,s*.36,s*.34],0,1,0,12)
 }
 if(bed==='knot'){
  vessel([[-86,39,0],[-67,38,1],[-50,27,1],[-39,19,0]],8)
  for(let k=0;k<5;k++){
   let a=-1.45+k*.7,rot=(x,y,z)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z]
   vessel([[-39,19,0],rot(4,6,-18+k*5),rot(32,16,6),rot(61,13,18),rot(71,-4,12),rot(57,-19,0),rot(28,-12,-12),rot(15,2,-24),[-41,-28,-8]],5.8,k)
  }
  vessel([[-41,-28,-8],[-55,-36,-4],[-78,-42,6]],6,2)
  ell('tissue','80b6cd',[0,0,-2],[83,80,53],6,1,0,42,.045)
 }else if(bed==='air'){
  for(let [x,y,z,r] of [[-40,26,-10,34],[24,32,-13,32],[-7,-25,1,34],[47,-19,-18,26],[-58,-29,-21,22]]){
   ell('tissue','73b4c2',[x,y,z],[r,r,r],6,1,0,32,.06)
   for(let i=0;i<3;i++){
    let angle=i*1.08+.18+x*.016,pts=[],tilt=[.15,.46,.83][i]
    for(let j=0;j<=12;j++){
     let a=tau*j/12
     pts.push([x+r*cos(a)*cos(angle)-r*sin(a)*sin(angle)*tilt,y+r*cos(a)*sin(angle)+r*sin(a)*cos(angle)*tilt,z+r*sin(a)*Math.sqrt(1-tilt*tilt)])
    }
    vessel(pts,4.95,i)
   }
  }
 }else if(bed==='sinus'||bed==='radial'){
  for(let i=0;i<9;i++){
   let a=i*tau/9,arm=(r,b,z)=>[cos(a+b)*r,sin(a+b)*r*.84,z]
   let path=[arm(87,.08,-4),arm(69,-.06,4),arm(48,.06,9),arm(32,.03,3),arm(bed==='sinus'?10:23,0,0)]
   vessel(path,bed==='sinus'?6.7:5.1,i)
   for(let r of [37,57,78])field(...arm(r,.36,-10),r*.14)
  }
  if(bed==='sinus')tube('wall','9e4367',[[0,0,-65],[0,0,0],[0,0,19]],15,15,5,26)
  else vessel(Array.from({length:13},(_,j)=>[23*cos(j*tau/12),19*sin(j*tau/12),0]),5,1)
 }else if(bed==='loops'){
  for(let j=0;j<5;j++){
   let x=(j-2)*34,h=46+12*cos(j*2),z=sin(j*2)*12
   vessel([[x-11,-62,z],[x-8,-39,z+2],[x-12,4,z-3],[x-10,h-8,z],[x,h,z+2],[x+10,h-10,z],[x+8,3,z+4],[x+11,-36,z],[x+9,-62,z]],5.6,j)
   if(bed==='loops')for(let k=0;k<4;k++)field(x,-37+24*k,z-14,11)
  }
 }else if(bed==='canal'){
  for(let j of [-1,1]){
   let x=j*39
   vessel([[x,-65,2],[x+3,-25,2],[x,10,-2],[x-2,62,1]],7,j+1)
   for(let i=0;i<7;i++){
    let y=-58+18*i
    for(let h of [17,26,34])tube('tissue','ba9a7d',Array.from({length:13},(_,l)=>[x+cos(l*tau/12)*h,y+sin(l*tau/12)*4,h*sin(l*tau/12)-3]),1.15,1.15,6,8,3)
   }
  }
  vessel([[-36,-20,2],[-12,-12,0],[10,3,-2],[39,10,-2]],5,2)
 }else if(['parallel','sparse','margin'].includes(bed)){
  let count=bed==='parallel'?5:3,prior
  for(let i=0;i<count;i++){
   let y=(i-(count-1)/2)*(count===5?28:49),z=sin(i*3.8)*10
   let row=Array.from({length:7},(_,j)=>[-87+j*29,y+sin(j*1.51+i)*4,z+cos(j*1.52+i)*5])
   vessel(row,5.8,i)
   if(i>0&&bed==='parallel'){
    const k=i%2?2:4
    vessel([row[k],[row[k][0]+7,y-10,z+3],[row[k][0]+4,y-21,z+4],prior[k]],5.3,i)
   }
   prior=row
   if(i<count-1){
    let t=y+(count===5?14:24)
    ell('tissue','b36e72',[0,t,-14],[85,count===5?11:18,13],6,.6,0,38,.04)
    for(let k=-2;k<=2;k++)ell('tissue','895884',[k*31+rand()*9-4,t+rand()*6-3,-10],[5.1,2.5,2.6],0,1,rand()*.25-.12,12)
    for(let k=0;k<7;k++){
     let ln=Array.from({length:9},(_,j)=>[-77+19*j,t+(k-3)*2.35+sin(.9*j+i+k*.1)*1.7,-13+sin(k*1.63)*5])
     tube('tissue',k%2?'be817f':'963e5c',ln,.68,.55,6,6,3)
    }
   }
  }
 }else{
  const grid=Array.from({length:5},(_,i)=>Array.from({length:6},(_,j)=>[-78+j*31+rand()*13-6,-57+i*28+rand()*15-7,rand()*32-16]))
  grid.forEach((row,i)=>{
   vessel(row,5.8,i)
   if(i>0)for(let j=i%2;j<6;j+=2){
    let p=grid[i-1][j],q=row[j]
    vessel([p,mvAdd(p,[rand()*14-7,13,3]),q],5.1,i+1)
   }
  })
  if(bed==='neural'){
   ell('tissue','b69a56',[0,0,0],[17,14,12],0,1,0,22,.15)
   for(let i=0;i<8;i++){
    let a=tau*i/8
    tube('tissue','e7b863',[[0,0,0],[20*cos(a+.15),20*sin(a+.15),4],[43*cos(a),43*sin(a),-12],[61*cos(a+.16),61*sin(a+.16),-14]],4,.6)
   }
  }else for(let j=-2;j<=2;j++)for(let i=-1;i<=1;i++)field(j*29,i*38,-30,15)
 }
 return {items:joinSurfaces(items),span:201,marks:[]}
}
function cellModel(kind){
 const {ell,tube,rand,blood,items}=geometry()
 const marks=[]
 const mark=(text,p,dir,dy,part)=>marks.push({text,p,dir,dy,part})
 const nucleus='a58beb',membrane='56cbbf',mito='ff984c'
 const nerve=['nerve','bone','glia','glomerulus'].includes(kind)
 const muscle=['heart','skeletal','smooth'].includes(kind)
 const column=['epithelial','ciliated','acinar'].includes(kind)
 let radius=nerve?27:muscle?14:column?33:46
 const angle=muscle?.22:0
 const turn=([x,y,z])=>[x*cos(angle)-y*sin(angle),x*sin(angle)+y*cos(angle),z]
 if(kind==='rbc'){
  blood(54,76,.53)
  mark('تقعّر في النص',[0,-3.5,6],-1,-.27,'shape')
  mark('الحافة',[38,25,28],1,.19,'edge')
  return {items,span:174,marks}
 }
 let center=[0,0,0],nr=[15,14,14],mColor=membrane
 if(nerve){
  let n=kind==='nerve'?6:kind==='glomerulus'?6:kind==='glia'?11:15
  mColor=kind==='bone'?'f3bf81':kind==='glomerulus'?'e69d84':kind==='nerve'?'61c6bd':'60aed0'
  ell('membrane',mColor,[0,0,0],[radius,24,21],6,1,0,44,.22)
  nr=[11.5,10.7,10.7]
  for(let i=0;i<n;i++){
   let a=tau*i/n+.14+rand()*.29
   let point=(d,b,z)=>[cos(a+b)*d,sin(a+b)*d*.91,z]
   let p=point(32,.1,rand()*9-5),q=point(51,-.07,rand()*14-7),end=point(72+rand()*8,.08,rand()*18-9)
   const thin=kind==='bone',foot=kind==='glomerulus'
   if(kind==='nerve'&&i===3){
    tube('branch',mColor,[point(14,0,1),p,q,end],3.3,1.3)
    for(let j=0;j<3;j++)ell('branch','83cdd6',point(42+11*j,-.025,0),[5.4,2.6,2.6],0,.8,a,14)
   }else{
    tube('branch',mColor,[point(11,0,1),point(21,0,0),p,q,end],thin?2.5:foot?7:5,foot?2.8:.64,0,12,8,.06)
    for(let side of [-1,1]){
     let r=side>0?q:p,b=side*(.18+rand()*.3),length=side>0?70:59
     tube('branch',mColor,[r,point(length-8,b*.59,4),point(length,b,7)],thin?1:2.1,.34,0,8)
     if(!thin&&!foot)tube('branch',mColor,[point(length-8,b*.59,4),point(length+6,b*.54,4),point(length+13,b*.47,1)],1.18,.32)
    }
    if(foot)for(let j=0;j<8;j++){
     let d=38+j*5,r=point(d,-.06+.06*sin(d*.2),0)
     tube('branch','ffb89b',[r,point(d+2,.12,3),point(d+1,.28,1)],1.65,1)
    }
   }
   if(!i)mark(kind==='nerve'?'تغصنات':foot?'زوائد قدمية':'زوائد',q,1,-.24,'branch')
  }
 }else if(muscle){
  let skeletal=kind==='skeletal',smooth=kind==='smooth'
  mColor=smooth?'e18a90':'ff8270'
  let length=smooth?79:66
  ell('membrane',mColor,[0,0,0],[length,16,15],6,smooth?1.12:.46,angle,56,.04)
  nr=[12.8,7.3,7]
  if(!smooth){
   for(let j=-3;j<=3;j++){
    let y=j*3.7
    const {wall}=tube('fibers',j%2?'ed7a61':'d96152',[turn([-64,y*.65,-5]),turn([-22,y,-6]),turn([22,y,-6]),turn([64,y*.69,-4])],1.96,1.9,0,10,80,.035)
    for(let i=0;i<wall.count;i++){
     let u=wall.pts[3*i]*cos(angle)+wall.pts[3*i+1]*sin(angle)
     wall.norms[i*4+3]=Math.round(92+30*cos(u*1.47+.12*j)+5*sin(u*2.94))
    }
   }
   for(let j=-14;j<=14;j++){
    let x=j*4.37
    let rr=16.1*(1-Math.pow(Math.abs(x/67),4.35))**.235
    tube('fibers',j%2?'ffa58a':'b34b4a',Array.from({length:17},(_,k)=>turn([x+.19*sin(k*.88+j*.22),rr*cos(k*tau/16),rr*sin(k*tau/16)])),.39,.39,5,7,2)
   }
   if(!skeletal){
    for(let sign of [-1,1]){
     let base=turn([27*sign,7*sign,0])
     tube('branch','e5705b',[base,turn([43*sign,15*sign,0]),turn([56*sign,29*sign,0]),turn([69*sign,33*sign,4])],8.9,6.5,0,18,8,.07)
     ell('branch','ad4343',turn([69*sign,33*sign,4]),[2,6.6,6.5],0,1,angle+.29,20)
    }
   }else{
    nr=[8.5,3.1,3.2];center=turn([-12,10,7])
    for(let x of [-45,26,46])ell('nucleus',nucleus,turn([x,x===26?10:-9,7]),nr,0,.92,angle,22)
   }
   mark('تخطيط عرضي',turn([44,0,15]),1,.27,'fibers')
  }
 }else{
  const dims=column?[29,51,27]:kind==='endo'?[65,35,10]:kind==='fibro'?[60,19,14]:kind==='lymph'?[45,44,44]:kind==='skin'?[55,43,27]:[48,43,41]
  const c=kind==='lymph'?1:kind==='liver'?.7:kind==='tubule'?.49:column?.53:kind==='endo'?1:.74
  if(kind==='liver'||kind==='acinar')mColor='ff936d'
  if(kind==='tubule'){mColor='f5b27b';dims.splice(0,3,44,44,43)}
  if(kind==='lens'){mColor='89d2ed';dims.splice(0,3,54,34,31)}
  if(kind==='skin')mColor='eda199'
  if(kind==='lung')mColor='67ccdc'
  if(kind==='fibro'||kind==='endo')mColor='e392ab'
  if(column)center=[0,-17,1]
  if(kind==='lymph')nr=[34,33,32]
  if(kind==='endo'||kind==='fibro')nr=[18,10,9]
  if(kind==='acinar'){
   tube('membrane',mColor,[[0,-45,0],[0,-8,0],[0,39,0]],38,18,6,36,15,.06)
   for(let d of [-1,1])ell('membrane',mColor,[0,d===1?39:-45,0],[d===1?18:38,6,d===1?18:38],6,1,0,36)
  }else ell('membrane',mColor,[0,0,0],dims,6,c,0,62,.063)
  if(kind==='fibro')for(let d of [-1,1])for(let j of [-1,1])tube('branch',mColor,[[30*d,6*j,0],[53*d,12*j,1],[71*d,27*j,3],[80*d,32*j,4]],4,.43)
  if(['ciliated','epithelial'].includes(kind)){
   for(let i=0;i<96;i++){
    let a=rand()*tau,r=Math.sqrt(rand()),x=22*r*cos(a),z=21*r*sin(a),h=kind==='ciliated'?17:7
    tube('fringe','86e1d6',[[x,46,z],[x,51,z],[x+1,51+h*.55,z],[x+3+rand()*3,51+h+rand()*5,z]],.98,.58,0,6,3)
   }
   mark(kind==='ciliated'?'أهداب':'خملات دقيقة',[8,57,13],1,-.05,'fringe')
  }
  if(kind==='acinar'||kind==='lung'){
   for(let i=0;i<22;i++){
    let a=rand()*tau,r=rand()*17
    let p=kind==='acinar'?[r*cos(a),10+rand()*23,r*sin(a)]:[23+cos(a)*10,sin(a)*18,rand()*21-5]
    ell('granules',i%2?'f8bb72':'e07695',p,[3.9,3.9,3.9],0,1,0,12)
   }
   mark('حبيبات إفرازية',kind==='acinar'?[7,25,12]:[29,6,12],1,-.21,'granules')
  }
 }
 ell('nucleus',nucleus,center,nr,0,.94,angle,42,.044)
 ell('nucleolus','6b469b',mvAdd(center,[nr[0]*.16,nr[1]*.22,nr[2]*.83]),nr.map(n=>n*.29),0,.98,angle,24)
 for(let i=0;i<56;i++){
  let z=rand()*2-1,a=tau*rand(),x=Math.sqrt(1-z*z)
  ell('pore','d5b4f5',mvAdd(center,[x*cos(a)*nr[0],x*sin(a)*nr[1],z*nr[2]]),[.56,.56,.56],0,1,0,8)
 }
 const mitoSize=nerve||muscle?2.65:kind==='lymph'?3.4:5.6
 let mitoMark
 for(let i=0;i<(muscle?14:nerve?6:kind==='lymph'?4:9);i++){
  let a=i*2.4+1.1
  let p=muscle?turn([(i%2?-1:1)*(15+Math.floor(i/2)*6.5),i%3===0?-8:6,8]):nerve?[16.7*cos(a),16*sin(a),6]:column?[(i%2?-1:1)*19.6,-32+7.7*i,5]:kind==='lymph'?[37*cos(a),36*sin(a),7]:kind==='endo'||kind==='fibro'?[40*cos(a),14*sin(a),3]:[30*cos(a),28*sin(a),11]
  if(kind==='lens')p[1]*=.77
  let ang=muscle?angle:column?1.4:a+1.57
  if(kind==='lung'&&p[0]>12||kind==='acinar'&&p[1]>8)continue
  if(kind==='smooth')p[2]*=.36
  if(kind==='fibro')p[1]*=.72
  let r=mitoSize
  ell('mito',mito,p,[r,r*.48,r*.5],0,.79,ang,18,.1)
  for(let j=-2;j<=2;j++){
   ell('mito','b94e27',mvAdd(p,[j*r*.303*cos(ang),j*r*.303*sin(ang),r*.417]),[r*.055,r*.23,r*.09],0,1,ang+.15*sin(j),8)
  }
  if(!mitoMark||p[1]<mitoMark[1]&&(!muscle||p[0]>-30))mitoMark=p
 }
 if(!nerve&&!muscle&&kind!=='lymph'&&!['endo','fibro'].includes(kind)){
  for(let i=0;i<5;i++)tube('er','8bbddd',Array.from({length:9},(_,j)=>{
   let a=2.1+j*.33,r=18+i*2.3
   return mvAdd(center,[r*cos(a),r*.69*sin(a),8+sin(j)*1.2])
  }),1.25,1.25)
 }
 for(let i=0;i<108;i++){
  let a=rand()*tau,z=rand()*2-1,w=Math.sqrt(1-z*z),k=.76+rand()*.16
  let p=muscle?turn([(rand()-.5)*106,11*cos(a),10*sin(a)]):[k*w*cos(a)*radius*.86,k*w*sin(a)*(nerve?22:kind==='lens'?32:kind==='endo'||kind==='fibro'?16:41),k*z*(nerve?20:column?23:kind==='endo'||kind==='fibro'?9:kind==='skin'?25:kind==='lens'?28:34)]
  if(kind==='acinar'||kind==='lymph')continue
  let r=.22+rand()*.62;ell('grain',i%2?'99ebde':'fcd297',p,[r,r,r],0,1,0,6)
 }
 mark(kind==='skeletal'?'إحدى الأنوية':'النواة',mvAdd(center,[-nr[0]*.35,0,nr[2]*.87]),-1,-.235,'nucleus')
 if(!marks.some(m=>m.dir>0))mark('غشاء الخلية',kind==='endo'||kind==='fibro'||muscle?[49,9,6]:[column?28:43,4,9],1,-.2,'membrane')
 if(mitoMark){
  const dir=muscle||nerve?-1:mitoMark[0]<-12?-1:1
  mark('ميتوكوندريا',mitoMark,dir,.16,'mito')
 }
 return {items:joinSurfaces(items),span:nerve?190:muscle?186:column?173:kind==='fibro'||kind==='endo'?184:153,marks}
}
