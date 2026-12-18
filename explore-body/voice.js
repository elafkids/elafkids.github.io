'use strict';
const atlasVoice=(()=>{
 const audioVersion='328';
 const player=new Audio();player.preload='none';let id='',button,status,seq=0;
 const paint=(state,text='')=>{if(!button?.isConnected)return;button.dataset.state=state;button.setAttribute('aria-pressed',String(state==='playing'));button.querySelector('.atlas-voice-label').textContent=state==='playing'?'وقّف الشرح':state==='loading'?'الصوت بيحمّل…':'اسمع الشرح بصوت إيلاف';status.textContent=text;};
 const stop=()=>{seq++;if(!player.paused)player.pause();if(player.hasAttribute('src')){player.removeAttribute('src');player.load()}id='';paint('idle');};
 function bind(part,root){
  stop();button=root.querySelector('.atlas-voice-button');status=root.querySelector('.atlas-voice-status');
  if(!button||!status||!/^[a-z][a-z0-9-]+$/.test(part))return;
  button.addEventListener('click',()=>{if(id===part){stop();return}id=part;const token=++seq;player.src=new URL('voice/'+part+'.m4a?v='+encodeURIComponent(audioVersion),location.href).href;paint('loading');player.play().then(()=>{if(seq===token)paint('playing');}).catch(()=>{if(seq===token){stop();paint('idle','الصوت مش متاح دلوقتي. جرّب تاني.');}});});
 }
 player.addEventListener('ended',stop);player.addEventListener('error',()=>{if(id){stop();paint('idle','الصوت مش متاح دلوقتي. جرّب تاني.');}});
 addEventListener('pagehide',stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 return {bind,stop};
})();
