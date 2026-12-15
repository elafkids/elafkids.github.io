// Draw dominoes: local state only. Double-six, seven tiles each, no spinner.
export function newDomino(rng=Math.random){
 const deck=[]; for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)deck.push({a,b,id:`${a}-${b}`});
 for(let i=deck.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
 const hands=[deck.splice(0,7),deck.splice(0,7)];
 let best=-1,turn=0,opener='';
 for(let p=0;p<=1;p++) for(const t of hands[p]){const rank=t.a===t.b?100+t.a:t.a+t.b;if(rank>best){best=rank;turn=p;opener=t.id;}}
 return {hands,stock:deck,turn,opener,chain:[],passes:0,ended:false,winner:null,reason:''};
}
export const pips=hand=>hand.reduce((n,t)=>n+t.a+t.b,0);
export function sides(s,t){
 if(!t||s.ended) return [];
 if(!s.chain.length)return t.id===s.opener?['right']:[];
 const l=s.chain[0].a,r=s.chain.at(-1).b, out=[];
 if(t.a===l||t.b===l)out.push('left'); if(t.a===r||t.b===r)out.push('right');return out;
}
export const hasMove=s=>s.hands[s.turn].some(t=>sides(s,t).length);
export function place(s,id,side){
 const h=s.hands[s.turn],i=h.findIndex(q=>q.id===id),t=h[i];if(!sides(s,t).includes(side))return false;
 const [a,b]=[t.a,t.b];
 if(!s.chain.length)s.chain.push({id,a,b});
 else if(side==='left')s.chain.unshift(b===s.chain[0].a?{id,a,b}:{id,a:b,b:a});
 else s.chain.push(a===s.chain.at(-1).b?{id,a,b}:{id,a:b,b:a});
 s.passes=0;h.splice(i,1);
 if(!h.length){s.ended=true;s.winner=s.turn;s.reason='empty';}else s.turn=1-s.turn;
 return true;
}
export function take(s){if(s.ended||hasMove(s)||!s.stock.length)return false;s.hands[s.turn].push(s.stock.pop());return true;}
export function pass(s){
 if(s.ended||hasMove(s)||s.stock.length)return false;
 if(++s.passes===2){const [a,b]=s.hands.map(pips);s.ended=true;s.winner=a===b?null:a<b?0:1;s.reason='blocked';}else s.turn=1-s.turn;return true;
}
