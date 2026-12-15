import { mountBoards } from './boards.js?v=264';
import { translateBoard } from './english.js?v=264';
const host=document.querySelector('[data-elaf-board]');
let english=false;
try{english=localStorage.getItem('ek-lang')==='en';}catch{}
if(host)mountBoards(host,host.dataset.elafBoard,false,english?translateBoard:null);
