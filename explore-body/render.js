const $=s=>document.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d'),cache={},locator=$('#pointer'),tag=$('#tag')
const neuro=systems[0].ids, temporal=neuro.slice(8,16).concat('temporal-lobe','hippocampus','amygdala')
const internal=['insula','hippocampus','amygdala','parahippocampal','heschl','temporal-plane','white-matter','callosum','thalamus','fusiform','inferior-temporal']
const palette={heart:'d46050',atria:'b53240','left-ventricle':'c54536','right-ventricle':'d2514a',aorta:'f25137',arteries:'ff6755',veins:'5286bf',lungs:'e29489',trachea:'f5d6b9',spleen:'92364a',thymus:'e3a872',liver:'a94836',gallbladder:'87a94f',pancreas:'fbb872',colon:'e99278','small-intestine':'feb093',kidneys:'ae4335',ureters:'f6cc7c',bladder:'e49365',uterus:'db726e',ovaries:'e49b95',prostate:'db9379',muscle:'c55541',ligaments:'ebe3c3',eye:'efe5d1',retina:'dc785a',iris:'5299a2',lens:'a6cadd',optic:'e5bf6d',skin:'718799'}
let models=[],selected=[],bounds,zoom,yaw,pitch,dx,dy,frame,rendered,low=false
async function dataset(group){
 if(!cache[group])cache[group]=(async()=>{
  let res=await fetch(group+'.bin')
  if(!res.ok)throw Error('model')
  let bytes=await res.arrayBuffer()
  if(new Uint8Array(bytes)[0]===31)bytes=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  let size=new DataView(bytes).getUint32(0,true),idx=4+size
  return JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,4,size))).map(([id,count,len,base,scale])=>{
   let coords=new Uint16Array(bytes,idx,3*count);idx+=6*count
   let norms=new Int8Array(bytes,idx,4*count);idx+=4*count
   let mesh=new (count>=65536?Uint32Array:Uint16Array)(bytes,idx,len);idx=(idx+mesh.byteLength+3)&~3
   let pts=new Float32Array(count*3)
   for(let i=0;i<pts.length;i++)pts[i]=base[i%3]+coords[i]*scale[i%3]
   return {id,count,pts,norms,mesh,base,end:base.map((x,i)=>x+scale[i]*65535),proj:new Float32Array(6*count)}
  })
 })().catch(e=>{delete cache[group];throw e})
 return cache[group]
}
function setup(){
 let b=neuro.includes(active), pool=b?brainData:bodyData
 selected=active==='temporal-lobe'?temporal:active==='heart'?systems[1].ids.slice(0,4):active==='eye'?['eye','iris','lens','retina']: [active]
 if(active==='body'||active==='brain')selected=[]
 models=pool.filter(m=>!selected.length||selected.includes(m.id)||!solo&&(b||active==='eye'&&m.id==='optic'||active==='heart'&&m.id==='arteries'))
 if(active==='body'){
  const offset=sex==='M'?[6.3,46,63]:[0,0,0]
  models=models.filter(m=>m.id!=='skin').concat(brainData.filter(m=>['frontal-lobe','parietal-lobe','occipital-lobe','superior-temporal','middle-temporal','inferior-temporal','cerebellum'].includes(m.id)).map(m=>({...m,id:'brain',offset})),bodyData.find(m=>m.id==='skin'))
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
 let lo=[0,1,2].map(k=>Math.min(...models.map(m=>m.base[k]+(m.offset?.[k]||0))))
 let hi=[0,1,2].map(k=>Math.max(...models.map(m=>m.end[k]+(m.offset?.[k]||0))))
 bounds={mid:lo.map((v,i)=>(v+hi[i])/2),span:hi.map((v,i)=>v-lo[i])}
 reset()
}
function reset(){
 zoom=1;dx=dy=0
 yaw=neuro.includes(active)?1.69:0
 pitch=neuro.includes(active)?0.06:0
 if(solo&&['fusiform','inferior-temporal','parahippocampal'].includes(active))pitch=-.83
 if(solo&&['temporal-plane','heschl'].includes(active))pitch=1.05
 if(solo&&['callosum','white-matter','thalamus'].includes(active))yaw=.68
 schedule()
}
function schedule(fast=false){low=fast;if(!frame)frame=requestAnimationFrame(paint)}
function paint(){
 frame=null;if(!models.length)return
 let cw=canvas.clientWidth,ch=canvas.clientHeight
 if(!cw||!ch)return
 let d=low?Math.min(1,475/cw,500/ch):Math.min(Math.max(devicePixelRatio,1.7),1650/cw,1700/ch)
 const w=canvas.width=Math.round(cw*d),h=canvas.height=Math.round(ch*d)
 const im=ctx.createImageData(w,h),pixels=im.data,zbuf=new Float32Array(w*h).fill(-1e6),labels=new Uint8Array(w*h)
 const c=Math.cos(yaw),s=Math.sin(yaw),u=Math.cos(pitch),v=Math.sin(pitch),[sx,sy,sz]=bounds.span
 const side=neuro.includes(active)
 const width=side?Math.max(sz,sx*.8):Math.max(sx,sz*.7)
 const scale=zoom*Math.min(w*(side?.915:.89)/width,h*(active==='body'?.97:.86)/Math.max(sy,sz*.48))
 const x0=w*.5+dx*d,y0=h*(side&&!solo?.51:.5)+dy*d
 let multi=models.length>1&&selected.length>0
 for(let mi=0;mi<models.length;mi++){
  const {pts,norms,proj:p,count,mesh,id,offset}=models[mi],sel=selected.includes(id)
  const ghost=multi&&!sel&&!solo&&(internal.includes(active)||['retina','lens','optic','ligaments','gallbladder'].includes(active))
  const skin=active==='body'&&id==='skin'
  let col=side?(sel?'ff8757':multi?'c69f8d':'ddad98'):palette[id]||'ead4b6'
  if(id==='brain'&&!side)col='e3a28f'
  if(id==='skin'&&active==='skin')col='92adbf'
  const R=parseInt(col.slice(0,2),16),G=parseInt(col.slice(2,4),16),B=parseInt(col.slice(4),16)
  let contrast=ghost?.58:!side&&multi&&!sel?.67:1
  const X=bounds.mid[0]-(offset?.[0]||0),Y=bounds.mid[1]-(offset?.[1]||0),Z=bounds.mid[2]-(offset?.[2]||0)
  for(let i=0,j=0,k=0,l=0;i<count;i++,j+=3,k+=4,l+=6){
   let x=pts[j]-X,y=pts[j+1]-Y,z=pts[j+2]-Z,zz=z*c-x*s
   p[l]=x0+(x*c+z*s)*scale;p[l+1]=y0-(y*u-zz*v)*scale;p[l+2]=zz*u+y*v
   let nx=norms[k]/127,ny=norms[k+1]/127,nz=norms[k+2]/127,t=nz*c-nx*s
   let a=nx*c+nz*s,b=ny*u-t*v,f=t*u+ny*v,ao=norms[k+3]/127
   if(solo||internal.includes(active)&&sel)ao=.54+.46*ao
   let diffuse=Math.max(0,(-.48*a+.72*b+.51*f)),fill=Math.max(0,.83*a+.45*b+.29*f)
   let shine=Math.max(0,-.29*a+.43*b+.85*f),gloss=shine**20*35+shine**70*16
   let rim=(1-Math.min(1,Math.abs(f)))**3
   let L=(.40+.61*diffuse+.14*fill+.115*f)*(.39+.61*ao)*contrast
   let E=(gloss+rim*(23+35*fill))*ao*contrast
   p[l+3]=R*(L+.08*(1-ao))+E
   p[l+4]=G*L+E*.96
   p[l+5]=B*L+E*.94+rim*12
  }
  for(let j=0;j<mesh.length;j+=3){
   let i0=mesh[j]*6,i1=mesh[j+1]*6,i2=mesh[j+2]*6
   const ax=p[i0],ay=p[i0+1],bx=p[i1],by=p[i1+1],cx=p[i2],cy=p[i2+1]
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
     if(skin&&labels[idx]&&labels[idx]!==mi+1)continue
     zbuf[idx]=dep;labels[idx]=mi+1
     let noise=(((idx*16807^(idx*85913>>>4))&255)-128)*.045
     pixels[m]=A*p[i0+3]+U*p[i1+3]+V*p[i2+3]+noise
     pixels[m+1]=A*p[i0+4]+U*p[i1+4]+V*p[i2+4]+noise
     pixels[m+2]=A*p[i0+5]+U*p[i1+5]+V*p[i2+5]+noise
     pixels[m+3]=skin?142:ghost?162:255
    }
   }
  }
 }
 ctx.putImageData(im,0,0);rendered={labels,w,h,models}
 tag.hidden=true;locator.style.display="none"
 if(!low&&multi&&!solo&&zoom<1.45&&ch>230){
  const chosen=models.map(m=>active==='temporal-lobe'?m.id==='middle-temporal':selected.includes(m.id))
  let tx=0,ty=0,n=0
  for(let i=0;i<labels.length;i+=11)if(chosen[labels[i]-1]){tx+=i%w;ty+=Math.floor(i/w);n++}
  if(!n)return
  let x=tx/n/d,y=ty/n/d,best=Infinity
  for(let k=0;k<labels.length;k+=23)if(chosen[labels[k]-1]){
   let X=k%w/d,Y=Math.floor(k/w)/d,dist=(X-tx/n/d)**2+(Y-ty/n/d)**2
   if(dist<best){best=dist;x=X;y=Y}
  }
  tag.textContent=parts[active].ar;tag.hidden=false
  let ty2=Math.min(ch-22,y+Math.min(ch*.24,cw*.23)),tx2=Math.max(10,cw*.055)
  if(tag.offsetWidth+tx2+30>x||ty2-y<22){tag.hidden=true;return}
  tag.style.left=tx2+'px';tag.style.top=ty2+'px';locator.style.display="block"
  locator.querySelector('path').setAttribute('d','M'+x+' '+y+' L'+(x-Math.min(x-tag.offsetWidth-tx2-18,(ty2-y)*.78))+' '+ty2+' H'+(tx2+tag.offsetWidth+9))
  locator.querySelectorAll('circle').forEach(el=>{el.setAttribute('cx',x);el.setAttribute('cy',y)})
 }
}
