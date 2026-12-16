import { Chess } from './chess-engine.js?v=264';
import {newDomino,pips,sides,hasMove,place,take,pass} from './domino.js?v=264';
const names={p:'العسكري',n:'الحصان',b:'الفيل',r:'الطابية',q:'الوزير',k:'الملك'};
const symbols={p:'♟︎',n:'♞',b:'♝',r:'♜',q:'♛',k:'♚'};
const arab=n=>String(n).replace(/[0-9]/g,x=>'٠١٢٣٤٥٦٧٨٩'[+x]);
const options=['مع الكمبيوتر','لاعبين على نفس الجهاز'];
const value={p:100,n:315,b:330,r:500,q:900,k:0};
function score(c){let v=0;for(const row of c.board())for(const x of row){if(!x)continue;const f=x.square.charCodeAt(0)-97,r=+x.square[1]-1;v+=(x.color==='b'?1:-1)*(value[x.type]+(x.type==='k'?0:6-2*(Math.abs(f-3.5)+Math.abs(r-3.5))));}return v;}
function computerMove(c){
 let result=null, best=-Infinity;
 for(const m of c.moves({verbose:true})){
  c.move(m); let s;
  if(c.isCheckmate())s=100000;
  else if(c.isDraw())s=0;
  else{
   let worst=Infinity;
   for(const q of c.moves({verbose:true})){c.move(q);const t=c.isCheckmate()?-100000:score(c)-(c.isCheck()?13:0);c.undo();if(t<worst)worst=t;}
   s=worst*.77+score(c)*.23+(c.isCheck()?6:0);
  }
  c.undo();s+=Math.random()*3;if(s>best){result=m;best=s;}
 }
 return result;
}
function chessStatus(c){const white=c.turn()==='w';if(c.isCheckmate())return ['كش مات',white?'الأسود كسب الجولة!':'الأبيض كسب الجولة!','win'];if(c.isStalemate())return ['تعادل','مفيش حركة مسموحة، والملك مش في كش.','win'];if(c.isThreefoldRepetition())return ['تعادل','نفس الوضع اتكرر تلات مرات.','win'];if(c.isInsufficientMaterial())return ['تعادل','القطع الباقية مش كفاية لكش مات.','win'];if(c.isDraw())return ['تعادل','اللعبة وصلت لحد النقلات من غير أسر ولا حركة للعسكري.','win'];return [white?'دور الأبيض':'دور الأسود',c.isCheck()?'كش! احمِ الملك في النقلة دي.':'اختار قطعة، وبعدها دوس على مربع منوّر.',c.isCheck()?'warn':''];}
const button=(label,actions,classes='')=>`<button type="button" class="eb-action ${classes}" ${actions}>${label}</button>`;
const modes=mode=>`<div class="eb-modes" role="group" aria-label="طريقة اللعب">${options.map((x,i)=>button(x,`data-mode="${i}" aria-pressed="${i===mode}"`,i===mode?'eb-hot':'')).join('')}</div>`;
const panel=(top,detail,tag='')=>`<div class="eb-status ${tag}" aria-live="polite"><strong>${top}</strong><span>${detail}</span></div>`;
const glyph=(color,type)=>`<span class="eb-piece ${color==='w'?'eb-ivory':'eb-ink'}" aria-hidden="true">${symbols[type]}</span>`;
const grid={0:[],1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const half=v=>`<span class="eb-half" aria-hidden="true">${Array.from({length:9},(_,i)=>`<i class="${grid[v].includes(i)?'eb-pip':''}"></i>`).join('')}</span>`;
const domino=(t,attrs='',selected=false)=>attrs?`<button type="button" class="eb-tile ${selected?'eb-picked':''}" ${attrs} aria-label="دومينو ${arab(t.a)} و${arab(t.b)}">${half(t.a)}${half(t.b)}</button>`:`<span class="eb-tile" role="img" aria-label="${arab(t.a)} و${arab(t.b)}">${half(t.a)}${half(t.b)}</span>`;
const participants=(a,b)=>`<div class="eb-people"><span>${a}</span><span>${b}</span></div>`;
export function mountBoards(root, initial='chess', withSwitcher=true,localize=null){
 let kind=initial,mode=0,ch=new Chess(),sel='',promo=null,dom=newDomino(),dsel='',handoff=false,focusSquare='',resetAsk=false,timer;
 function restart(){clearTimeout(timer);sel='';dsel='';promo=null;resetAsk=false;if(kind==='chess'){ch=new Chess();focusSquare='e2';}else{dom=newDomino();handoff=mode===1;}render();}
 function nextDom(){dsel='';handoff=mode===1&&!dom.ended;render();}
 function schedule(){clearTimeout(timer);if(mode!==0||resetAsk)return;
  if(kind==='chess'&&!ch.isGameOver()&&ch.turn()==='b'){timer=setTimeout(()=>{const m=computerMove(ch);if(m)ch.move(m);render();},440);}
  if(kind==='domino'&&!dom.ended&&dom.turn===1){timer=setTimeout(()=>{const can=dom.hands[1].filter(t=>sides(dom,t).length).sort((a,b)=>b.a+b.b-a.a-a.b);if(can.length){place(dom,can[0].id,sides(dom,can[0])[0]);nextDom();}else if(take(dom))render();else {pass(dom);nextDom();}},390);}
 }
 function chessView(){
  const blocked=mode===0&&ch.turn()==='b'&&!ch.isGameOver(), last=ch.history({verbose:true}).at(-1), targets=sel?ch.moves({square:sel,verbose:true}):[], to=new Set(targets.map(m=>m.to));
  const [title,sub,tag]=chessStatus(ch);
  const rows=ch.board(); let board='<div class="eb-board" dir="ltr" aria-label="رقعة الشطرنج">';
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){
   const p=rows[r][f],s='abcdefgh'[f]+(8-r),tone=(r+f)%2?'dark':'light', picked=sel===s, legal=to.has(s), check=p?.type==='k'&&p.color===ch.turn()&&ch.isCheck();
   const hint=p?names[p.type]+(p.type==='r'?(p.color==='w'?' البيضا':' السودة'):(p.color==='w'?' الأبيض':' الأسود')):'مربع فاضي';
   board+=`<button type="button" class="eb-square ${tone} ${picked?'picked':''} ${legal?(p?'taking':'target'):''} ${last&&(last.from===s||last.to===s)?'recent':''} ${check?'check':''}" data-square="${s}" tabindex="${(focusSquare||'e2')===s?0:-1}" aria-label="${s}، ${hint}${legal?'، نقلة متاحة':''}" aria-pressed="${picked}" ${blocked||promo||ch.isGameOver()?'aria-disabled="true"':''}>${p?glyph(p.color,p.type):''}${f===0?`<small class="eb-rank">${8-r}</small>`:''}${r===7?`<small class="eb-file">${'abcdefgh'[f]}</small>`:''}</button>`;
  }
  board+='</div>';
  if(promo)board+=`<div class="eb-layer"><div class="eb-popup"><b>العسكري وصل للآخر!</b><p>اختار قطعة يترقّى ليها.</p><div class="eb-promote">${['q','r','b','n'].map(t=>button(glyph(ch.turn(),t)+`<small>${names[t]}</small>`,`data-promote="${t}"`)).join('')}</div>${button('إلغاء','data-act="cancel-promo"')}</div></div>`;
  return `${panel(blocked?'الكمبيوتر بيلعب…':title,blocked?'استنى النقلة الجاية.':sub,tag)}${participants('الأبيض · أنت',mode===0?'الأسود · الكمبيوتر':'الأسود · اللاعب التاني')}<div class="eb-arena chess-arena">${board}</div><div class="eb-tools">${button('↶ ارجع نقلة','data-act="undo"'+(ch.history().length?'':' disabled'))}${button('جولة جديدة','data-act="reset"')}</div><details><summary>إزاي نلعب الشطرنج؟</summary><p>اختار قطعة من لونك. المربعات المعلَّمة هي النقلات المسموحة. الأبيض يبدأ. ما ينفعش تسيب ملكك في كش. اللعبة بتشمل التبييت وترقية العسكري والأخذ بالتجاوز، وبتعلن الكش مات أو التعادل تلقائيًا.</p></details>`;
 }
 function dominoView(){
  const p=dom.turn, cpu=mode===0&&p===1&&!dom.ended, privateHand=handoff&&!dom.ended, isMove=hasMove(dom), h=dom.hands[p], target=sides(dom,h.find(t=>t.id===dsel));
  const players=mode===0?['أنت','الكمبيوتر']:['اللاعب الأول','اللاعب التاني'];
  const points=dom.hands.map(x=>arab(pips(x)));
  const title=dom.ended?(dom.winner==null?'تعادل!':players[dom.winner]+' كسب!'):cpu?'الكمبيوتر بيلعب…':mode===0?'دورك':'دور '+players[p];
  const note=dom.ended?(dom.reason==='empty'?'خلص القطع اللي في إيده.':`الجولة وقفت. النقط الباقية: ${points[0]} للأول و${points[1]} للتاني.`):privateHand?'سلّم الجهاز للاعب اللي عليه الدور.':cpu?'الدور هيرجع لك بعد حركته.':!dom.chain.length?'ابدأ بالقطعة المنوّرة: أكبر دبل، أو أعلى مجموع لو مفيش دبل.':isMove?(dsel?'اختار الطرف اللي هتركّب عليه القطعة.':'اختار قطعة منوّرة تطابق واحد من الطرفين.'):dom.stock.length?'مفيش قطعة مناسبة. اسحب قطعة من المخزون.':'المخزون خلص. مرّر دورك.';
  return `${panel(title,note,dom.ended?'win':'')}${participants(`${players[0]} · ${arab(dom.hands[0].length)} قطع`,`${players[1]} · ${arab(dom.hands[1].length)} قطع`)}<div class="eb-table"><div class="eb-table-label"><strong>طاولة الدومينو</strong><span>المخزون: ${arab(dom.stock.length)}</span></div><div class="eb-chain" role="region" tabindex="0" aria-label="القطع على الطاولة" dir="ltr">${dom.chain.length?dom.chain.map(t=>domino(t)).join(''):'<p dir="rtl">لسه مفيش قطع على الطاولة</p>'}</div>${dom.chain.length?`<div class="eb-ends" dir="ltr"><span dir="rtl">الطرف الشمال: ${arab(dom.chain[0].a)}</span><span dir="rtl">الطرف اليمين: ${arab(dom.chain.at(-1).b)}</span></div>`:''}</div>${privateHand?`<div class="eb-cover"><strong>إيدك مستخبية لحد ما تستلم الجهاز</strong>${button('أنا جاهز، ورّيني قطعي','data-act="ready"','eb-hot')}</div>`:cpu?'<div class="eb-cover" aria-live="polite">قطع الكمبيوتر مستخبية</div>':dom.ended?'<div class="eb-cover">ابدأ جولة جديدة لو حابب تلعب تاني.</div>':`<div class="eb-hand" aria-label="قطعك"><strong>قطعك</strong><div class="eb-rack" dir="ltr">${h.map(t=>domino(t,`data-tile="${t.id}" ${sides(dom,t).length?'':' disabled'}`,t.id===dsel)).join('')}</div></div>${target.length===2?`<div class="eb-tools">${button('ركّب شمال','data-side="left"','eb-hot')}${button('ركّب يمين','data-side="right"','eb-hot')}</div>`:''}${!isMove?`<div class="eb-tools">${dom.stock.length?button('اسحب قطعة','data-act="take"','eb-hot'):button('مرّر الدور','data-act="pass"','eb-hot')}</div>`:''}`}<div class="eb-tools">${button('جولة جديدة','data-act="reset"')}</div><details><summary>إزاي نلعب الدومينو؟</summary><p>كل لاعب بياخد سبع قطع. أكبر دبل يبدأ، ولو مفيش دبل تبدأ أعلى قطعة في المجموع. طابق رقم قطعة مع واحد من طرفين السلسلة. لو مفيش حركة اسحب، ولو المخزون خلص مرّر. أول واحد يخلّص قطعه يكسب، ولو الاتنين مرّروا، الأقل في مجموع النقط يكسب.</p></details>`;
 }
 function render(focus){root.innerHTML=`<div class="eb-game" lang="ar-EG" dir="rtl">${withSwitcher?`<div class="eb-switch" role="group" aria-label="اختار لعبة">${button('♞ الشطرنج','data-game="chess" aria-pressed="'+(kind==='chess')+'"',kind==='chess'?'eb-hot':'')}${button('▦ الدومينو','data-game="domino" aria-pressed="'+(kind==='domino')+'"',kind==='domino'?'eb-hot':'')}</div>`:''}${modes(mode)}${kind==='chess'?chessView():dominoView()}${resetAsk?`<div class="eb-reset"><b>نبدأ جولة جديدة؟</b>${button('ابدأ من جديد','data-act="restart"','eb-hot')}${button('كمّل الجولة','data-act="cancel-reset"')}</div>`:''}</div>`;
  if(localize)localize(root);
  if(focus){const old=root.querySelector(focus);if(old)old.focus({preventScroll:true});}
  schedule();
 }
 function choose(s){
  if((mode===0&&ch.turn()==='b')||ch.isGameOver()||promo||resetAsk)return;
  const m=sel?ch.moves({square:sel,verbose:true}).filter(x=>x.to===s):[];
  focusSquare=s;
  if(m.length){if(m[0].promotion){promo={from:sel,to:s};render('[data-promote]');return;}
   ch.move(m[0]);sel='';render(`[data-square="${s}"]`);return;
  }
  const p=ch.get(s);sel=p&&p.color===ch.turn()&&sel!==s?s:'';render(`[data-square="${s}"]`);
 }
 function onClick(ev){const b=ev.target.closest('button');if(!b||!root.contains(b)||b.disabled)return;const {game,mode:m,square,tile,side,act,promote}=b.dataset;
  if(game&&game!==kind){kind=game;restart();root.querySelector(`[data-game="${game}"]`)?.focus();return;}
  if(m!=null&&+m!==mode){mode=+m;restart();root.querySelector(`[data-mode="${m}"]`)?.focus();return;}
  if(square){choose(square);return;}
  if(promote&&promo){ch.move({...promo,promotion:promote});focusSquare=promo.to;sel='';promo=null;render(`[data-square="${focusSquare}"]`);return;}
  if(tile&&!handoff&&!resetAsk){const t=dom.hands[dom.turn].find(q=>q.id===tile), v=sides(dom,t);if(v.length===1){place(dom,tile,v[0]);nextDom();}else if(v.length>1){dsel=tile;render('[data-side]');}return;}
  if(side&&dsel&&!resetAsk&&place(dom,dsel,side)){nextDom();return;}
  if(act==='reset'){resetAsk=true;render('[data-act=restart]');}
  if(act==='restart'){restart();root.querySelector('[data-act=reset]')?.focus();}
  if(act==='cancel-reset'){resetAsk=false;render('[data-act=reset]');}
  if(act==='cancel-promo'){promo=null;render(`[data-square="${focusSquare}"]`);}
  if(act==='undo'&&kind==='chess'&&!promo&&!resetAsk){clearTimeout(timer);const m=ch.undo();const q=mode===0&&ch.turn()==='b'?ch.undo():null;sel='';focusSquare=q?.from||m?.from||'e2';render(`[data-square="${focusSquare}"]`);}
  if(act==='ready'){handoff=false;render('[data-tile]:not([disabled])');}
  if(act==='take'&&!handoff&&!resetAsk){take(dom);render('[data-tile]:not([disabled]),[data-act=take],[data-act=pass]');}
  if(act==='pass'&&!handoff&&!resetAsk&&pass(dom))nextDom();
 }
 function onKey(ev){const s=ev.target.dataset.square;if(!s||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(ev.key))return;
  ev.preventDefault();const x=s.charCodeAt(0)-97,y=+s[1];const dx=ev.key==='ArrowLeft'?-1:ev.key==='ArrowRight'?1:0,dy=ev.key==='ArrowUp'?1:ev.key==='ArrowDown'?-1:0;
  focusSquare='abcdefgh'[Math.max(0,Math.min(7,x+dx))]+Math.max(1,Math.min(8,y+dy));root.querySelector(`[data-square="${s}"]`).tabIndex=-1;const t=root.querySelector(`[data-square="${focusSquare}"]`);t.tabIndex=0;t.focus();
 }
 root.addEventListener('click',onClick);root.addEventListener('keydown',onKey);render();return ()=>{clearTimeout(timer);root.removeEventListener('click',onClick);root.removeEventListener('keydown',onKey);root.textContent='';};
}
