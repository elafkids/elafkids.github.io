import React from 'react';

type P=[number,number,number];
type Face={pts:P[],fill:string,square?:string,layer?:number,outline?:string};
export const BOARD_W=480, BOARD_H=375;
const foot:[number,number][]=[[0,.308],[.034,.313],[.061,.305],[.081,.296],[.110,.30],[.135,.281],[.168,.250],[.205,.220],[.239,.206]];
const ring:Record<string,[number,number][]>= {
 p:[...foot,[.26,.204],[.30,.181],[.40,.118],[.46,.103],[.478,.146],[.505,.172],[.528,.163],[.55,.11],[.574,.135],[.62,.177],[.675,.19],[.727,.163],[.772,.103],[.788,0]],
 r:[...foot,[.265,.225],[.291,.208],[.47,.148],[.64,.133],[.69,.153],[.714,.199],[.744,.214],[.785,.225]],
 b:[...foot,[.27,.222],[.293,.187],[.46,.103],[.58,.10],[.614,.147],[.652,.182],[.676,.173],[.708,.122],[.746,.137],[.80,.177],[.855,.182],[.92,.161],[.991,.107],[1.058,.038]],
 n:[...foot,[.26,.220],[.284,.198],[.301,.182]],
 q:[...foot,[.26,.235],[.30,.214],[.48,.155],[.68,.108],[.78,.111],[.815,.18],[.847,.225],[.88,.218],[.904,.168],[.99,.129],[1.052,.172],[1.107,.227],[1.134,.247],[1.14,.198],[1.17,.152],[1.221,.095],[1.245,.073],[1.270,.078],[1.293,.071],[1.304,0]],
 k:[...foot,[.268,.244],[.308,.216],[.55,.154],[.76,.107],[.87,.115],[.898,.19],[.925,.225],[.958,.213],[.982,.165],[1.038,.130],[1.117,.178],[1.216,.248],[1.242,.255],[1.263,.204],[1.270,.08]],
};
export function camera(angle:number){
 const az=angle*Math.PI/180, pitch=0.77, cp=Math.cos(pitch), sp=Math.sin(pitch), ca=Math.cos(az),sa=Math.sin(az);
 return ([x,y,z]:P)=>{const a=x-4,b=z-4,side=a*ca+b*sa, depth=-a*sa+b*ca, d=14-depth*cp-y*sp, scale=582/d; return [240+side*scale,167+(depth*sp-y*cp)*scale,d] as P;};
}
export const corners=(x:number,z:number,y=0):P[]=>[[x,y,z],[x+1,y,z],[x+1,y,z+1],[x,y,z+1]];
const shade=(base:number[], ratio:number)=>`rgb(${base.map(c=>Math.min(255,Math.round(c*ratio))).join(',')})`;
const fmt=(p:P)=>`${p[0].toFixed(1)},${p[1].toFixed(1)}`;
function piece(f:Face[],x:number,z:number,type:string,color:string,square:string){
 const base=color==='w'?[235,231,220]:[62,59,69], n=14;
 const ink=color==='w'?'#767074':'#24232a';
 const push=(pts:P[],light:number,layer=0,outline?:string)=>f.push({pts,fill:shade(base,light),square,layer,outline});
 const c=(r:number,h:number,t:number):P=>[x+r*Math.cos(t),h,z+r*Math.sin(t)];
 const profile=ring[type]||ring.p;
 for(let j=1;j<profile.length;j++)for(let a=0;a<n;a++){
  const t=a*2*Math.PI/n,u=(a+1)*2*Math.PI/n;
  const [h0,r0]=profile[j-1],[h1,r1]=profile[j];
  push([c(r0,h0,t),c(r0,h0,u),c(r1,h1,u),c(r1,h1,t)],.83+.29*Math.cos(t+2.25)+(r1<r0?.14:0));
 }
 const [h,r]=profile.at(-1)!;
 push(Array.from({length:n},(_,i)=>c(r,h,i*2*Math.PI/n)),1.08);
 function extrude(out:[number,number][],w:number,facelight=1.04){
  const k=type==='n'?-1:1; const near=out.map(([a,b])=>[x+k*a,b,z+w] as P),far=out.map(([a,b])=>[x+k*a,b,z-w] as P);
  push(far,.77);
  for(let i=0;i<near.length;i++){const j=(i+1)%near.length;push([near[i],near[j],far[j],far[i]],i%2?.83:.95);}
  push(near,facelight,1,ink);
 }
 function detail(out:[number,number][],w:number,fill:string){f.push({pts:out.map(([a,b])=>[x+(type==='n'?-a:a),b,z+w]),fill,square,layer:2});}
 if(type==='n'){
  // Broad side profile: two tall ears, sloping forehead, a squared muzzle and a curved mane.
  extrude([[.31,.30],[.27,.38],[.245,.56],[.262,.72],[.24,.88],[.19,1.015],[.10,1.1],[.027,1.13],[-.038,1.24],[-.078,1.253],[-.115,1.13],[-.236,1.132],[-.255,1.06],[-.236,1.009],[-.29,.935],[-.34,.875],[-.43,.795],[-.467,.728],[-.45,.664],[-.401,.629],[-.338,.649],[-.30,.686],[-.205,.73],[-.145,.731],[-.123,.677],[-.137,.632],[-.185,.56],[-.224,.475],[-.232,.399],[-.195,.319],[-.105,.29],[.1,.285]],.08);
  detail([[.20,.34],[.18,.49],[.18,.66],[.177,.84],[.13,.985],[.053,1.08],[.125,1.053],[.198,.96],[.23,.844],[.246,.68],[.225,.56],[.257,.37],[.282,.315]],.084,shade(base,.74));
  detail([[-.231,.989],[-.186,1.02],[-.123,.996],[-.144,.947],[-.199,.953]],.085,ink);
  detail([[-.423,.733],[-.393,.757],[-.36,.74],[-.382,.705],[-.416,.70]],.085,ink);
  detail([[-.045,1.124],[-.032,1.166],[-.065,1.229],[-.083,1.196],[-.089,1.122]],.086,shade(base,.75));
 }
 if(type==='k')extrude([[-.061,1.25],[.061,1.25],[.061,1.355],[.158,1.355],[.158,1.456],[.061,1.456],[.061,1.557],[-.061,1.557],[-.061,1.456],[-.158,1.456],[-.158,1.355],[-.061,1.355]],.070);
 if(type==='b'){
  detail([[-.138,.854],[-.112,.913],[.084,1.009],[.120,.965],[-.104,.84]],.165,ink);
  const cy=1.082, rr=.044; const ball=Array.from({length:12},(_,i)=>{const t=i*Math.PI/6;return [Math.cos(t)*rr,cy+Math.sin(t)*rr] as [number,number];});extrude(ball,.051,1.12);
 }
 if(type==='r'){
  for(let i=0;i<6;i++){
   const t=(i+.28)*Math.PI*2/6,u=t+.66,v=t+Math.PI/3;
   for(const [s,e,h] of [[t,u,1.043],[u,v,.838]]){
    push([c(.225,.769,s),c(.225,.769,e),c(.225,h,e),c(.225,h,s)],.85+.22*Math.cos(s+2));
    push([c(.225,h,s),c(.225,h,e),c(.151,h,e),c(.151,h,s)],1.14,0,ink);
    push([c(.151,.777,s),c(.151,.777,e),c(.151,h,e),c(.151,h,s)],.74);
   }
   push([c(.225,.838,t),c(.225,1.043,t),c(.151,1.043,t),c(.151,.838,t)],.87);
   push([c(.225,.838,u),c(.225,1.043,u),c(.151,1.043,u),c(.151,.838,u)],.71);
  }
 }
 if(type==='q')for(let i=0;i<7;i++){
  const t=i*2*Math.PI/7,u=t+.63,m=(t+u)/2;
  push([c(.225,1.105,t),c(.225,1.105,u),c(.265,1.174,m)],.94+.17*Math.cos(t+2),0,ink);
 }

}
export function Scene({cells,angle,onPiece}:{cells:any[],angle:number,onPiece:(s:string)=>void}){
 const project=camera(angle), points=(p:P[])=>p.map(x=>fmt(project(x))).join(' ');
 const meshes:Face[]=[];
 const a:P[]=[[-.105,0,-.105],[8.105,0,-.105],[8.105,0,8.105],[-.105,0,8.105]];
 for(let i=0;i<4;i++){
  const p=a[i],q=a[(i+1)%4];
  if(i===2||(i===1&&angle>0)||(i===3&&angle<0)) meshes.push({pts:[p,q,[q[0],-.30,q[2]],[p[0],-.30,p[2]]],fill:i===2?'#4b2c6f':'#392150'});
 }
 const ordered=paintPieces(cells,project);
 const interactive=new Set(cells.filter(c=>c.cue||c.dest).map(c=>c.s));
 const tiles=cells.map(c=>{const [x,y]=project([c.x+.5,.025,c.y+.5]);const color=c.check?'#f7b0b4':c.selected||c.arrive?'#a9d8be':c.cue?'#ffdf82':(c.x+c.y)%2?'#9b80c1':'#efe3f9';return <g key={c.s}><polygon points={points(corners(c.x,c.y))} fill={color} stroke={c.check?'#ad3852':c.cue?'#835521':'#615074'} strokeWidth={c.cue?2.3:.65}/>{c.dest&&<ellipse cx={x} cy={y} rx={c.p?13:5} ry={c.p?9:3.6} fill={c.p?'none':'#225e47'} stroke="#225e47" strokeWidth={c.p?3:0}/>}</g>});
 return <><svg className="gt3-base" viewBox={`0 0 ${BOARD_W} ${BOARD_H}`} aria-hidden="true"><ellipse cx="240" cy="312" rx="193" ry="31" fill="#593b7a" opacity=".14"/>{meshes.map((f,i)=><polygon key={i} points={points(f.pts)} fill={f.fill}/>)}<polygon points={points(a)} fill="#614481"/>{tiles}</svg><svg className="gt3-mesh" viewBox={`0 0 ${BOARD_W} ${BOARD_H}`} aria-hidden="true">{ordered.map(({f,pts},i)=><polygon key={i} className={f.square&&interactive.has(f.square)?"gt3-face gt3-tap":"gt3-face"} points={pts.map(fmt).join(' ')} fill={f.fill} stroke={f.outline||f.fill} strokeWidth={f.outline?1.15:.65} strokeLinejoin="round" onClick={()=>f.square&&onPiece(f.square)}/>)}</svg></>;
}

function paintPieces(cells:any[],project:(p:P)=>P){
 const depth=(pts:P[])=>pts.reduce((s,p)=>s+p[2],0)/pts.length;
 return cells.filter(c=>c.p).sort((a,b)=>project([b.x+.5,0,b.y+.5])[2]-project([a.x+.5,0,a.y+.5])[2]).flatMap(c=>{
  const figures:Face[]=[];
  piece(figures,c.x+.5,c.y+.5,c.p.type,c.p.color,c.s);
  return figures.map(f=>({f,pts:f.pts.map(project)})).sort((a,b)=>(a.f.layer||0)-(b.f.layer||0)||depth(b.pts)-depth(a.pts));
 });
}
const galleryNames=[['k','الملك'],['q','الوزير'],['r','الطابية'],['b','الفيل'],['n','الحصان'],['p','العسكري']];
export function PieceGallery({angle}:{angle:number}){
 const spin=camera(angle);
 const [centerX,centerY]=spin([4,.72,4]);
 const projection=(p:P):P=>{const [a,b,d]=spin(p);return [43+1.42*(a-centerX),43+1.50*(b-centerY),d];};
 return <ul className="gt3-gallery" aria-label="أشكال قطع الشطرنج">{galleryNames.map(([type,name])=><li key={type}><svg viewBox="0 0 86 86" aria-hidden="true"><ellipse cx="43" cy="65" rx="22" ry="8" fill="#653f91" opacity=".16"/>{paintPieces([{x:3.5,y:3.5,s:type,p:{type,color:'w'}}],projection).map(({f,pts},i)=><polygon key={i} points={pts.map(fmt).join(' ')} fill={f.fill} stroke={f.outline||f.fill} strokeWidth={f.outline?1.55:.65} strokeLinejoin="round"/>)}</svg><strong>{name}</strong></li>)}</ul>
}
