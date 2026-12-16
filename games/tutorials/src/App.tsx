import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from './chess-engine.mjs';
declare const ELAFTUTORIAL_CHESS_LICENSE:string;
import {chess,domino} from './lessons.js';
import {BOARD_W,BOARD_H,camera,corners,Scene,PieceGallery} from './chess3d';
const guide='/games/tutorials/elaf-guide.png';

const nums='٠١٢٣٤٥٦٧٨٩';
const digit=(n:number)=>String(n).replace(/\d/g,c=>nums[+c]);
const symbols={p:'♟︎',n:'♞',b:'♝',r:'♜',q:'♛',k:'♚'};
const pieces={p:'العسكري',n:'الحصان',b:'الفيل',r:'الطابية',q:'الوزير',k:'الملك'};
const pipMap=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
const title={chess:'الشطرنج',domino:'الدومينو'};
const labels={chess:'العسكري، الحصان، الطابية، والخروج من الكش.',domino:'الدَبِل، مطابقة النقط، اختيار الطرف، والسحب من المخزون.'};
function Piece({p}:any){return <span aria-hidden="true" className={'gt-piece '+(p.color==='w'?'white':'black')}>{symbols[p.type as keyof typeof symbols]}</span>}
function Half({n}:any){return <span className="gt-half" aria-hidden="true">{Array.from({length:9},(_,i)=><i key={i} className={pipMap[n].includes(i)?'gt-dot':''}/>)}</span>}
function Tile({tile}:any){return <><Half n={tile[0]}/><Half n={tile[1]}/></>}
const tileLabel=(p:number[])=>`${digit(p[0])} و${digit(p[1])}`;
const act=(key:string)=>({type:'button' as const,'data-act':key});
const worlds={chess:[['حديقة العسكري','♟︎'],['جسر الحصان','♞'],['برج الطابية','♜'],['ساحة الملك','♚']],domino:[['رصيف النقط','✦'],['ممر الخمسة','⠟'],['جسر الطرفين','▦'],['صندوق القطع','◇']]};
function AdventureMap({kind,count,onOpen}:any){
 const steps=kind==='chess'?chess:domino;
 const path=worlds[kind as keyof typeof worlds];
 const finished=count>=steps.length;
 return <section className="gt-map" aria-label={'خريطة '+title[kind as keyof typeof title]}>
   <div className="gt-hero"><img src={guide} alt="إيلاف" width="104" height="104"/><div><span className="gt-world-tag">{kind==='chess'?'مغامرة الشطرنج':'مغامرة الدومينو'}</span><h2>يلا نلعب مع إيلاف!</h2><p>{kind==='chess'?'من حديقة العسكري لساحة الملك، كل حركة بتفتح مكان جديد.':'في جزيرة النقط، كل قطعة صح بتقرّبك من وسام بطل الدومينو.'}</p></div></div>
   <div className="gt-map-head"><h3>خريطة المغامرة</h3><p aria-live="polite">★ {digit(count)} من {digit(steps.length)}</p></div>
   <ol className="gt-trail">
    {steps.map((e,i)=>{const status=i<count?'won':i===count?'current':'locked';return <li key={e.id} className={'gt-stop '+status}><button type="button" data-stage={i} aria-label={`${path[i][0]}، ${e.title}، ${status==='won'?'خلصت':status==='current'?'جاهزة للعب':'مقفولة'}`} disabled={status==='locked'} onClick={()=>onOpen(i)}><span className="gt-island" aria-hidden="true">{path[i][1]}</span><span className="gt-stop-text"><strong>{path[i][0]}</strong><small>{e.title}</small></span><span className="gt-stop-status" aria-hidden="true">{status==='won'?'★':status==='current'?'ابدأ':'بعدها'}</span></button></li>})}
   </ol>
   <button className="gt-action gt-strong gt-start" {...act('start')} onClick={()=>onOpen(finished?0:count)}>{finished?'العب المغامرة تاني':count===0?'ابدأ المغامرة':'كمّل المغامرة'}</button>
 </section>;
}


function ChessBoard({step,selected,placed,done,showHint,onSelect}:any){
 const ref=useRef<HTMLDivElement>(null);
 const [focus,setFocus]=useState(step.from);
 const [view,setView]=useState(0),[keyboard,setKeyboard]=useState(false),[gallery,setGallery]=useState(false);
 const angle=view===1?-8:8, project=camera(angle);
 const current=useMemo(()=>{
  const board=new Chess(step.fen);
  if(placed)board.move({from:step.from,to:placed});
  return board;
 },[step,placed]);
 const legal=useMemo(()=>new Chess(step.fen).moves({square:step.from,verbose:true}).map((m:any)=>m.to),[step]);
 function onKey(e:React.KeyboardEvent<HTMLButtonElement>,x:number,y:number){
  const steps:any={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
  const d=steps[e.key]; if(!d)return;e.preventDefault();
  const v='abcdefgh'[Math.max(0,Math.min(7,x+d[0]))]+(8-Math.max(0,Math.min(7,y+d[1])));
  setFocus(v);ref.current?.querySelector<HTMLButtonElement>(`[data-square=${v}]`)?.focus({preventScroll:true});
 }
 const cells=current.board().flat().map((p:any,i:number)=>{
   const x=i%8,y=i>>3,s='abcdefgh'[x]+(8-y),dest=(selected||showHint)&&!done&&legal.includes(s),bound=step.dest?.includes(s),cue=s===step.from&&!done,check=step.id==='c4'&&cue;
   const desc=p?`${pieces[p.type as keyof typeof pieces]} ${p.type==='r'?(p.color==='w'?'البيضا':'السودة'):(p.color==='w'?'الأبيض':'الأسود')}`:'مربع فاضي';
   return {p,x,y,s,dest,bound,cue,check,desc,selected:selected&&cue,arrive:s===placed};
 });
 const flat=view===2;
 return <div className="gt-board-shell">
 <div className="gt-views"><span>{flat?'عرض مسطّح':'عرض ثلاثي الأبعاد'}</span><button type="button" className="gt-action" onClick={()=>setView(v=>(v+1)%3)}>{flat?'ارجع للعرض الثلاثي':view===1?'اعرضها من فوق':'غيّر الزاوية'}</button></div>
 <div className={flat?'gt-board':'gt-board gt-board-3d'} ref={ref} dir="ltr" role="group" aria-label="رقعة الشطرنج" onKeyDown={()=>setKeyboard(true)} onPointerDown={()=>setKeyboard(false)}>
  {!flat&&<Scene cells={cells} angle={angle} onPiece={s=>onSelect(s,legal)}/>}
  {cells.map(({p,x,y,s,dest,bound,cue,check,desc,arrive})=>{
   const c=['gt-square',((x+y)%2?'dark':'light'),cue?'gt-cue':'',check?'gt-check':'',selected&&cue?'gt-selected':'',dest?'gt-land':'',dest&&bound&&showHint?'gt-aim':'',arrive?'gt-arrive':'',keyboard&&focus===s?'gt3-focus':''].join(' ');
   let style:React.CSSProperties|undefined;
   if(!flat){const pts=corners(x,y).map(project),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const l=Math.min(...xs),t=Math.min(...ys),w=Math.max(...xs)-l,h=Math.max(...ys)-t;
     style={left:l/BOARD_W*100+'%',top:t/BOARD_H*100+'%',width:w/BOARD_W*100+'%',height:h/BOARD_H*100+'%',clipPath:`polygon(${pts.map(([a,b])=>`${(a-l)/w*100}% ${(b-t)/h*100}%`).join(',')})`};}
   return <button type="button" key={s} style={style} className={c} data-square={s} tabIndex={focus===s?0:-1} aria-label={`${s}، ${desc}${dest?'، نقلة متاحة':''}`} aria-pressed={selected&&cue} aria-disabled={done||undefined} onFocus={e=>{setFocus(s);if(e.currentTarget.matches(':focus-visible'))setKeyboard(true);}} onBlur={e=>{if(!e.currentTarget.parentElement?.contains(e.relatedTarget))setKeyboard(false);}} onKeyDown={e=>onKey(e,x,y)} onClick={()=>onSelect(s,legal)}>{flat&&p?<Piece p={p}/>:null}</button>;
  })}
 </div><details className="gt3-guide" onToggle={e=>setGallery(e.currentTarget.open)}><summary>اتعرّف على أشكال القطع الستة</summary>{gallery&&<PieceGallery angle={angle}/>}</details></div>;
}
function DominoBoard({step,done,selected,showHint,onTile,onEnd,onDraw}:any){
 let chain=step.chain.slice(),hand=step.hand.slice();
 if(done){
  if(step.id==='d1')chain=[[3,3]];
  if(step.id==='d2')chain.push([5,2]);
  if(step.id==='d3')chain.unshift([5,3]);
  if(step.id==='d4')hand.push(step.draw);else hand.splice(step.pick,1);
 }
 return <div className="gt-domino">
    <div className="gt-table">
      <h3>طاولة الدومينو</h3>
      {chain.length?<div className="gt-chain" dir="ltr" aria-label="القطع على الطاولة">{chain.map((p:number[],i:number)=><span className={'gt-tile '+(done&&(step.id==='d3'?i===0:i===chain.length-1)?'gt-arrive':'')} key={i} role="img" aria-label={tileLabel(p)}><Tile tile={p}/></span>)}</div>:<p className="gt-empty">اختار أول قطعة وحُطّها على الطاولة</p>}
      {chain.length>0&&<div className="gt-ends" dir="ltr"><span dir="rtl">الشمال: {digit(chain[0][0])}</span><span dir="rtl">اليمين: {digit(chain.at(-1)[1])}</span></div>}
    </div>
    <div className="gt-rack"><h3>قطعك</h3><div className="gt-tiles" dir="ltr">
     {hand.map((p:number[],i:number)=><button type="button" key={p.join('-')} className={'gt-tile '+(selected===i?'gt-picked ':'')+(showHint&&!done&&step.pick===i?'gt-picked ':'')+(done&&step.draw&&i===hand.length-1?'gt-arrive':'')} data-tile={i} aria-pressed={selected===i} aria-label={'قطعة '+tileLabel(p)} disabled={done} onClick={()=>onTile(i)}><Tile tile={p}/></button>)}
    </div></div>
    {step.side&&selected!==null&&!done&&<div className="gt-ends gt-end-actions" dir="ltr"><button className="gt-action" type="button" data-side="left" onClick={()=>onEnd('left')}>ركّب شمال</button><button className="gt-action" type="button" data-side="right" onClick={()=>onEnd('right')}>ركّب يمين</button></div>}
    {step.draw&&!done&&<button className={'gt-action gt-draw '+(showHint?'gt-strong':'')} {...act('draw')} onClick={onDraw}>اسحب قطعة</button>}
 </div>;
}
function Lesson({kind,count,setCount,onSwitch}: {kind:'chess'|'domino',count:number,setCount:(n:number)=>void,onSwitch:(e:React.MouseEvent<HTMLAnchorElement>,next:'chess'|'domino')=>void}){
 const steps=kind==='chess'?chess:domino;
 const [map,setMap]=useState(true),[index,setIndex]=useState(0),[done,setDone]=useState(false),[ended,setEnded]=useState(false),[help,setHelp]=useState(false),[wrong,setWrong]=useState(''),[pick,setPick]=useState<number|null>(null),[chosen,setChosen]=useState(false),[placed,setPlaced]=useState(''),[playing,setPlaying]=useState(false),[soundMsg,setSoundMsg]=useState('');
 const audio=useRef<HTMLAudioElement>(null),focusNext=useRef(false),header=useRef<HTMLHeadingElement>(null);
 const step: any=steps[index];
 useEffect(()=>{if(focusNext.current){header.current?.focus({preventScroll:true});focusNext.current=false;}},[index,ended,map]);
 const [clip,setClip]=useState<{id:string,url:string}|null>(null);
 const [audioReady,setAudioReady]=useState(false);
 const [audioFailed,setAudioFailed]=useState(false);
 const [audioRetry,retryAudio]=useState(0);
 useEffect(()=>{
   if(map||ended)return;
   let active=true,url=''; const a=audio.current;
   setClip(null);setAudioReady(false);setAudioFailed(false);
   const controller=new AbortController();
   fetch(`/games/tutorials/voice/${step.id}.mp3`,{signal:controller.signal}).then(r=>{
     if(!r.ok)throw new Error('Audio unavailable');return r.blob();
   }).then(blob=>{
     if(!active)return;
     url=URL.createObjectURL(blob.type==='audio/mpeg'?blob:new Blob([blob],{type:'audio/mpeg'}));
     setClip({id:step.id,url});setAudioReady(true);
   }).catch(()=>{if(active)setAudioFailed(true);});
   return ()=>{active=false;controller.abort();a?.pause();if(url)URL.revokeObjectURL(url);};
 },[step.id,map,ended,audioRetry]);
 function stop(){if(audio.current){audio.current.pause();if(audio.current.currentTime>0)audio.current.currentTime=0;}setPlaying(false);}
 function play(){const a=audio.current;if(audioFailed){setSoundMsg('');setAudioFailed(false);retryAudio(n=>n+1);return;}if(!a||!audioReady||clip?.id!==step.id)return;if(playing){stop();return;}setSoundMsg('');if(a.currentTime>0)a.currentTime=0;a.play().catch(()=>{setPlaying(false);setSoundMsg('الصوت ما اشتغلش. جرّب تاني، أو اقرا الكلام هنا.');});}
 function clear(){stop();setDone(false);setHelp(false);setWrong('');setPick(null);setChosen(false);setPlaced('');setSoundMsg('');}
 function success(){setWrong('');setHelp(false);setDone(true);setCount(Math.max(count,index+1));}
 function open(i:number){clear();focusNext.current=true;setEnded(false);setIndex(i);setMap(false);}
 function back(){clear();setMap(true);setEnded(false);}
 function advance(){if(!done)return;clear();focusNext.current=true;if(index===steps.length-1){setEnded(true);}else setIndex(index+1);}
 function move(s:string,legal:string[]){
  if(done)return;
  if(s===step.from){setChosen(!chosen);setWrong('');return;}
  if(!chosen){setWrong('ابدأ بالقطعة اللي إطارها منوّر. دوس عليها الأول.');return;}
  if(!legal.includes(s)){setWrong(step.id==='c4'?'المربع ده مش آمن. جرّب مربع جنب الملك برّه خط الطابية.':'النقلة دي مش ممكنة. جرّب مربع منوّر.');return;}
  if(step.dest&&!step.dest.includes(s)){setWrong(step.id==='c1'?'دي نقلة مسموحة! بس في التمرين ده عدّ مربعين لقدّام.':'دي نقلة مسموحة، بس جرّب تاخد القطعة السودة.');return;}
  setPlaced(s);success();
 }
 function chooseTile(i:number){
  if(done)return;
  if(step.draw){setWrong('القطعة دي ما بتطابقش أي طرف. جرّب تسحب من المخزون.');return;}
  if(i!==step.pick){setWrong(step.id==='d1'?'عدّ على الناحيتين. إحنا بندوّر على تلات نقط في كل ناحية.':'دور على قطعة فيها نفس النقط المطلوبة.');setPick(null);return;}
  if(step.side){setPick(i);setWrong('');return;}
  success();
 }
 function chooseEnd(side:string){if(done||pick===null)return;if(side!==step.side){setWrong('تركب يمين كمان، بس إيلاف طالبة تركّبها شمال المرّة دي.');return;}success();}
 if(map)return <AdventureMap kind={kind} count={count} onOpen={open}/>;
 if(ended)return <section className="gt-finish" aria-live="polite"><span aria-hidden="true">★</span><h2 ref={header} tabIndex={-1}>برافو! خلّصت تدريب {title[kind]}</h2><p className="gt-medal">وسام بطل {title[kind]}</p><p>جرّبت الأربع خطوات: {labels[kind]}</p><button className="gt-action gt-strong" {...act('map')} onClick={back}>ارجع للخريطة</button><a className="gt-action" href={'games-tutorials.html?game='+(kind==='chess'?'domino':'chess')} onClick={e=>onSwitch(e,kind==='chess'?'domino':'chess')}>جرّب تدريب {kind==='chess'?'الدومينو':'الشطرنج'}</a></section>;
 return <section className="gt-lesson" aria-label={'تدريب '+title[kind]}>
    <div className="gt-progress"><button className="gt-action gt-map-btn" {...act('map')} onClick={back}>الخريطة</button><span>خطوة {digit(index+1)} من {digit(steps.length)}</span><div className="gt-steps" aria-hidden="true">{steps.map((s,i)=><i key={s.id} className={i===index?'active':i<index?'complete':''}/>)}</div></div>
    <div className="gt-instruction"><div className="gt-speaker"><img src={guide} alt="إيلاف" width="44" height="44"/><span>{worlds[kind][index][0]}</span></div><div className="gt-instruction-top"><h2 ref={header} tabIndex={-1}>{step.title}</h2><button className="gt-action gt-audio" {...act('listen')} aria-pressed={playing} disabled={(!audioReady||clip?.id!==step.id)&&!audioFailed} onClick={play}><span aria-hidden="true">{playing?'■':'▶'}</span> {playing?'وقّف الصوت':audioFailed?'جرّب الصوت تاني':audioReady&&clip?.id===step.id?'اسمع إيلاف':'بنجهّز الصوت…'}</button></div><p>{step.line}</p>{(soundMsg||audioFailed)&&<p role="status" className="gt-audio-error">{soundMsg||'الصوت ما اتحمّلش. جرّب تاني.'}</p>}<audio key={step.id} ref={audio} preload="auto" src={clip?.id===step.id?clip.url:undefined} onError={()=>{if(clip?.id===step.id){setAudioReady(false);setAudioFailed(true);}}} onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)}/></div>
    {kind==='chess'?<ChessBoard key={step.id} step={step} selected={chosen} placed={placed} done={done} showHint={help} onSelect={move}/>:<DominoBoard key={step.id} step={step} selected={pick} done={done} showHint={help} onTile={chooseTile} onEnd={chooseEnd} onDraw={success}/>}
    <div className={'gt-feedback '+(done?'gt-good':wrong||help?'gt-help':'')} role="status" aria-live="polite">{done?step.yes:wrong|| (help?step.hint:kind==='chess'?'دوس على القطعة وبعدين على المربع.':'اختار القطعة اللي تناسب الخطوة.')}</div>
    <div className="gt-tools">{done?<button {...act('next')} className="gt-action gt-strong" onClick={advance}>{index===steps.length-1?'خلّص التدريب':'الخطوة اللي بعدها'}</button>:<button {...act('hint')} aria-pressed={help} className="gt-action" onClick={()=>{setHelp(!help);setWrong('');}}>{help?'خبّي المساعدة':'عايز مساعدة'}</button>}<button {...act('reset')} className="gt-action" onClick={()=>open(index)}>جرّب من الأول</button></div>
  </section>;
}
export function App(){
 const [c,setC]=useState(0),[d,setD]=useState(0);
 const readKind=()=>new URLSearchParams(location.search).get('game')==='domino'?'domino':'chess';
 const [kind,setKind]=useState<'chess'|'domino'>(readKind);
 useEffect(()=>{const pop=()=>setKind(readKind());window.addEventListener('popstate',pop);return ()=>window.removeEventListener('popstate',pop);},[]);
 function go(e:React.MouseEvent<HTMLAnchorElement>,next:'chess'|'domino'){
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
  e.preventDefault();if(kind===next)return;window.history.pushState({},'',e.currentTarget.href);setKind(next);
 }
 return <article className="gt-shell" dir="rtl" lang="ar-EG">
  <header className="gt-page-head"><h1>مغامرات اللعب مع إيلاف</h1><p className="gt-kicker">الشطرنج والدومينو · ٤ مراحل لكل لعبة</p><p>اتبع الخريطة، اسمع إيلاف، وجرب الحركة بإيدك. كل خطوة صح هتفتح لك مكان جديد.</p></header>
  <nav className="gt-nav" aria-label="اختار التدريب"><a href="games-tutorials.html?game=chess" onClick={e=>go(e,'chess')} aria-current={kind==='chess'?'page':undefined}>♞ الشطرنج</a><a href="games-tutorials.html?game=domino" onClick={e=>go(e,'domino')} aria-current={kind==='domino'?'page':undefined}>▦ الدومينو</a></nav>
  {kind==='chess'?<Lesson key="chess" kind="chess" count={c} setCount={setC} onSwitch={go}/>:<Lesson key="domino" kind="domino" count={d} setCount={setD} onSwitch={go}/>}
  <p className="gt-footer">الصوت بيشتغل بس لما تدوس «اسمع إيلاف».</p>
  <details className="gt-credits"><summary>ترخيص محرّك الشطرنج</summary><pre dir="ltr" lang="en">{ELAFTUTORIAL_CHESS_LICENSE}</pre></details>
 </article>;
}
