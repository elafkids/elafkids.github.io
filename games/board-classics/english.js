const exact={
 'مع الكمبيوتر':'Play the computer','لاعبين على نفس الجهاز':'Two players','طريقة اللعب':'Play mode','اختار لعبة':'Choose a game','♞ الشطرنج':'♞ Chess','▦ الدومينو':'▦ Dominoes',
 'كش مات':'Checkmate','الأبيض كسب الجولة!':'White wins!','الأسود كسب الجولة!':'Black wins!','تعادل':'Draw','مفيش حركة مسموحة، والملك مش في كش.':'No legal moves and the king is not in check.','نفس الوضع اتكرر تلات مرات.':'The same position occurred three times.','القطع الباقية مش كفاية لكش مات.':'Not enough pieces remain to checkmate.','اللعبة وصلت لحد النقلات من غير أسر ولا حركة للعسكري.':'Fifty moves each without a capture or pawn move.','دور الأبيض':'White to move','دور الأسود':'Black to move','كش! احمِ الملك في النقلة دي.':'Check! Protect your king on this move.','اختار قطعة، وبعدها دوس على مربع منوّر.':'Tap a piece, then tap a marked square.','الكمبيوتر بيلعب…':'Computer is playing…','استنى النقلة الجاية.':'Wait for the next move.','الأبيض · أنت':'White · You','الأسود · الكمبيوتر':'Black · Computer','الأسود · اللاعب التاني':'Black · Player 2','الأبيض · اللاعب الأول':'White · Player 1','رقعة الشطرنج':'Chessboard',
 'العسكري وصل للآخر!':'Your pawn reached the far side!','اختار قطعة يترقّى ليها.':'Choose a piece for it to become.','الوزير':'Queen','الطابية':'Rook','الفيل':'Bishop','الحصان':'Knight','العسكري':'Pawn','الملك':'King','إلغاء':'Cancel','↶ ارجع نقلة':'↶ Undo','جولة جديدة':'New round','إزاي نلعب الشطرنج؟':'How to play chess','اختار قطعة من لونك. المربعات المعلَّمة هي النقلات المسموحة. الأبيض يبدأ. ما ينفعش تسيب ملكك في كش. اللعبة بتشمل التبييت وترقية العسكري والأخذ بالتجاوز، وبتعلن الكش مات أو التعادل تلقائيًا.':'Pick a piece of your color. The marked squares are legal moves. White goes first. You cannot leave your king in check. Castling, promotion and en passant are supported, and checkmate and draws are announced automatically.',
 'أنت':'You','الكمبيوتر':'Computer','اللاعب الأول':'Player 1','اللاعب التاني':'Player 2','تعادل!':'Tie!','أنت كسب!':'You win!','الكمبيوتر كسب!':'Computer wins!','اللاعب الأول كسب!':'Player 1 wins!','اللاعب التاني كسب!':'Player 2 wins!','دورك':'Your turn','دور اللاعب الأول':'Player 1 to play','دور اللاعب التاني':'Player 2 to play','خلص القطع اللي في إيده.':'The winner played all their tiles.','سلّم الجهاز للاعب اللي عليه الدور.':'Hand the device to the next player.','الدور هيرجع لك بعد حركته.':'Your turn comes after the computer moves.',
 'ابدأ بالقطعة المنوّرة: أكبر دبل، أو أعلى مجموع لو مفيش دبل.':'Play the marked tile: the highest double, or the highest total if there is no double.','اختار الطرف اللي هتركّب عليه القطعة.':'Pick the end where you want to place the tile.','اختار قطعة منوّرة تطابق واحد من الطرفين.':'Pick a marked tile that matches either end.','مفيش قطعة مناسبة. اسحب قطعة من المخزون.':'No matching tile. Draw one from the stock.','المخزون خلص. مرّر دورك.':'The stock is empty. Pass your turn.','طاولة الدومينو':'Domino table','القطع على الطاولة':'Tiles on the table','لسه مفيش قطع على الطاولة':'No tiles on the table yet.',
 'إيدك مستخبية لحد ما تستلم الجهاز':'Your hand is hidden until you take the device.','أنا جاهز، ورّيني قطعي':'I’m ready. Show my tiles.','قطع الكمبيوتر مستخبية':'The computer’s tiles are hidden.','ابدأ جولة جديدة لو حابب تلعب تاني.':'Start a new round to play again.','قطعك':'Your tiles','ركّب شمال':'Play on left','ركّب يمين':'Play on right','اسحب قطعة':'Draw a tile','مرّر الدور':'Pass turn','إزاي نلعب الدومينو؟':'How to play dominoes','كل لاعب بياخد سبع قطع. أكبر دبل يبدأ، ولو مفيش دبل تبدأ أعلى قطعة في المجموع. طابق رقم قطعة مع واحد من طرفين السلسلة. لو مفيش حركة اسحب، ولو المخزون خلص مرّر. أول واحد يخلّص قطعه يكسب، ولو الاتنين مرّروا، الأقل في مجموع النقط يكسب.':'Each player gets seven tiles. The highest double opens. If there are no doubles, the highest total opens. Match a tile to either end. Draw if you have no move, or pass if the stock runs out. The first player to use all their tiles wins. If both players pass, the lowest number of dots left wins.',
 'نبدأ جولة جديدة؟':'Start a new round?','ابدأ من جديد':'Start again','كمّل الجولة':'Keep playing'
};
function tr(value){
 const s=value.trim().replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));
 if(Object.prototype.hasOwnProperty.call(exact,s))return exact[s];
 let m;
 if(m=s.match(/^(أنت|الكمبيوتر|اللاعب الأول|اللاعب التاني) · (\d+) قطع$/))return `${exact[m[1]]} · ${m[2]} ${m[2]==='1'?'tile':'tiles'}`;
 if(m=s.match(/^المخزون: (\d+)$/))return `Stock: ${m[1]}`;
 if(m=s.match(/^الطرف (الشمال|اليمين): (\d+)$/))return `${m[1]==='الشمال'?'Left':'Right'} end: ${m[2]}`;
 if(m=s.match(/^الجولة وقفت\. النقط الباقية: (\d+) للأول و(\d+) للتاني\.$/))return `The round is blocked. Dots remaining: ${m[1]} for Player 1 and ${m[2]} for Player 2.`;
 if(m=s.match(/^(دومينو )?(\d+) و(\d+)$/))return `${m[1]?'Domino ':''}${m[2]} and ${m[3]}`;
 if(m=s.match(/^([a-h][1-8])، (مربع فاضي|(?:العسكري|الحصان|الفيل|الطابية|الوزير|الملك) (?:الأبيض|الأسود|البيضا|السودة))(، نقلة متاحة)?$/)){
  const [name,color]=m[2].split(' ');return `${m[1]}, ${name==='مربع'?'empty square':`${(color==='الأبيض'||color==='البيضا')?'white':'black'} ${exact[name].toLowerCase()}`}${m[3]?', legal move':''}`;
 }
 return value;
}
export function translateBoard(root){
 for(const n of root.querySelectorAll('[dir=rtl]'))n.dir='ltr';
 root.querySelector('.eb-game').lang='en';
 for(const n of root.querySelectorAll('[aria-label]'))n.setAttribute('aria-label',tr(n.getAttribute('aria-label')));
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);for(let n=w.nextNode();n;n=w.nextNode())if(/[؀-ۿ]/.test(n.nodeValue))n.nodeValue=tr(n.nodeValue);
}
