// BodyParts3D reference space, mm. The dissected views keep the high-detail reference specimens.
const added=new Set()
for(let row of `cord|الحبل الشوكي|Spinal cord|بيكمل من جذع المخ جوه القناة الفقرية. عند أغلب البالغين بينتهي قرب أول أو تاني فقرة قطنية، وبتكمل تحته جذور الأعصاب.
cauda|ذيل الفرس|Cauda equina|تحت نهاية الحبل الشوكي، جذور الأعصاب بتنزل جوه القناة الفقرية قبل ما كل جذر يخرج من فتحته. الحزمة دي اسمها ذيل الفرس. هنا فرقنا لونها عن الحبل الشوكي عشان تقدر تميز الاتنين.
pericardium|غشاء التامور|Pericardium|غلاف حوالين القلب في وسط الصدر بين الرئتين، في منطقة اسمها المنصف. بين طبقتين من الغشاء فيه كمية صغيرة من السائل بتقلل الاحتكاك وقت النبض. في عرض المنصف خلّينا الغلاف شفاف عشان تشوف القلب جواه.
nerves|الأعصاب الطرفية|Peripheral nerves|بتنقل الإحساس للمخ والحبل الشوكي، وبتوصل أوامر الحركة للعضلات. الخطوط هنا بتوضح أمثلة للمسارات الرئيسية.
vagus|العصب الحائر|Vagus nerve|بيمشي من جذع المخ للرقبة والصدر والبطن، وبيشارك في تنظيم ضربات القلب وحركة الهضم.
centralTendon|الوتر المركزي|Central tendon|ده الجزء الليفي الفاتح في نص الحجاب الحاجز. ألياف العضلة بتتجمع فيه، ومع الشهيق بينزل لتحت وبيزيد حجم تجويف الصدر.
cavalHole|فتحة الأجوف|Caval opening|فتحة جوه الوتر المركزي ناحية يمين الجسم، عند مستوى الفقرة الصدرية التامنة تقريبا. منها بيعدي الوريد الأجوف السفلي للقلب.
esophagealHole|فتحة المريء|Esophageal hiatus|فتحة في الجزء العضلي، عند مستوى الفقرة الصدرية العاشرة تقريبا. المريء بيعدّي منها في طريقه للمعدة.
aorticArchway|ممر الأورطي|Aortic hiatus|الأورطي بينزل ورا الحجاب الحاجز، تحت القوس اللي بين الساقين العضليتين، عند مستوى الفقرة الصدرية الاتناشر تقريبا.
ivc|الأجوف السفلي|Inferior vena cava|وريد كبير بيرجّع الدم من الجزء السفلي من الجسم للأذين اليمين. بيعدي من فتحة في الوتر المركزي للحجاب الحاجز.
svc|الأجوف العلوي|Superior vena cava|بيرجع الدم للأذين اليمين من الرأس والرقبة والدراعين وأعلى الصدر.
archBranches|فروع قوس الأورطي|Aortic arch branches|فروع خارجة من قوس الأورطي بتوصل الدم للرأس والرقبة والدراعين.
pulmonaryA|الشرايين الرئوية|Pulmonary trunk and arteries|الجذع الرئوي خارج من البطين اليمين وبيتفرع لشريانين بيوصلوا الدم للرئتين.
pulmonaryV|الأوردة الرئوية|Pulmonary veins|بتنقل الدم من الرئتين للأذين الشمال بعد ما ياخد الأكسجين.
urethra|مجرى البول|Prostatic and membranous urethra|ده الجزء الأول من مجرى البول عند الراجل. بيبدأ من عنق المثانة ويمر جوه البروستاتا، وبعدها بيكمل لتحت. الجزء المعروض هنا لحد أسفل البروستاتا.
diaphragm|الحجاب الحاجز|Diaphragm|صفيحة عضلية رفيعة فيها قبتين فوق الكبد والمعدة، وأليافها متصلة بوتر مركزي. تقدر تلفها عشان تشوف الفتحات والساقين من ورا. مع الشهيق بتنقبض وتنزل، فتزيد مساحة الصدر. مع الزفير بترجع لفوق.
appendix|الزائدة الدودية|Vermiform appendix|أنبوبة رفيعة متصلة بالأعور في أول الأمعاء الغليظة. مكان طرفها ممكن يختلف من شخص للتاني.
duodenum|الاثنا عشر|Duodenum|ده أول جزء من الأمعاء الدقيقة بعد المعدة. بيلف حوالين رأس البنكرياس، وبتوصله العصارة الصفراوية وإنزيمات الهضم.
rectum|المستقيم|Rectum|آخر جزء من الأمعاء الغليظة قبل القناة الشرجية. موجود في الحوض قدام العجز وبيخزن البراز لحد وقت الإخراج.
adrenal|الغدتين الكظريتين|Adrenal glands|فوق كل كلية غدة صغيرة بتفرز هرمونات منها الكورتيزول والأدرينالين.
thyroid|الغدة الدرقية|Thyroid gland|فصين قدام القصبة الهوائية وعلى جانبيها. هرموناتها بتشارك في تنظيم استهلاك الجسم للطاقة.
pituitary|الغدة النخامية|Pituitary gland|غدة صغيرة تحت المخ، وبتفرز هرمونات بتأثر على النمو وعلى شغل غدد تانية.
nodes|العقد الليمفاوية|Lymph nodes|بتفلتر الليمف وبتجمع خلايا مناعية. تقدر تلاحظ مجموعات منها في الرقبة وتحت الإبط وعند أعلى الفخذ.
lymph|الأوعية الليمفاوية|Lymphatic vessels|بتجمع السوائل الزايدة من الأنسجة وبترجعها للدورة الدموية. هنا شايف مسارات مختارة متصلة بمجموعات العقد.
duct|القناة الصدرية|Thoracic duct|بتجمع الليمف من معظم الجسم وبتصبه عند التقاء أوردة كبيرة قرب الترقوة الشمال.
testes|الخصيتين والقنوات|Testes and ducts|الخصيتين بيكوّنوا الحيوانات المنوية وبيفرزوا التستوستيرون. تقدر تتبع مسار القناة الناقلة ناحية الحوض.
ear|صيوان الأذن|Auricle|الجزء الخارجي من الأذن. بيجمع الصوت ويوجهه ناحية القناة السمعية.
nose|غضاريف الأنف|Nasal cartilages|الغضاريف بتدي الجزء الأمامي من الأنف شكله ومرونته.
nasal|تجويف الأنف|Nasal cavity|ده شكل تقريبي لممرات الهوا جوه الأنف. البطانة بتدفّي الهوا وترطبه قبل ما يوصل للرئتين.
sinuses|الجيوب الأنفية|Paranasal sinuses|فراغات فيها هوا جوه عظام حوالين الأنف. اللون هنا بيحدد أماكنها التقريبية.
tooth|الأسنان|Teeth|القواطع بتقطع الأكل والأنياب بتمزقه والضروس بتطحنه. هنا معروض ٢٨ سن من غير ضروس العقل.
jaw|الفك السفلي|Mandible|الجزء المتحرك من الفك. بيتصل بعظم الصدغ قدام الأذن عشان تقدر تفتح بقك وتمضغ.
sternum|عظمة القص|Sternum|عظمة مسطحة في نص الصدر من قدام، وراها القلب. الضلوع العلوية متصلة بيها عن طريق غضاريف.
costal|غضاريف الضلوع|Costal cartilages|بتربط أطراف الضلوع بالجزء الأمامي من القفص الصدري وبتسمح له يتمدد وقت التنفس. هنا شايف غضاريف أول سبعة أزواج.
clavicle|الترقوة|Clavicle|بتربط عظمة القص بلوح الكتف، وبتساعد تسند الكتف بعيد عن القفص الصدري.
scapula|لوح الكتف|Scapula|عظمة مسطحة على ضهرك. فيها تجويف بيتحرك جواه رأس عظمة العضد.
hands|عظام اليد|Hand bones|الرسغ والمشط والسلاميات بيسمحوا بحركة الإيد. الإبهام فيه سلاميتين وباقي الصوابع فيها تلاتة لكل صباع.
feet|عظام القدم|Foot bones|القدم فيها عظام الرصغ والمشط والسلاميات. الكعب بيسند الوزن وعظمة الكاحل بتتصل بعظام الساق.
l12|الغضروف بين L1 وL2|L1–L2 intervertebral disc|ده الغضروف بين أول وتاني فقرة قطنية، قدام القناة الفقرية. استخدمه كعلامة عشان تقارن مستوى نهاية الحبل الشوكي ببداية حزمة الجذور. مستوى النهاية ممكن يختلف شوية من شخص للتاني.
discs|الغضاريف بين الفقرات|Intervertebral discs|وسائد غضروفية بتوزع الأحمال بين أجسام الفقرات وبتسمح بحركة العمود الفقري.
tendons|الأوتار والأغشية|Tendons and membranes|الأوتار بتوصل العضلات بالعظام. من الأمثلة اللي باينة هنا وتر أخيل ورا الكاحل.
joint|غضاريف المفاصل|Joint surfaces|هنا شايف تقريب لأسطح المفاصل في الكتف والكوع والرسغ والفخذ والركبة والكاحل. الغضروف اللي بيغطي نهايات العضم بيقلل الاحتكاك.
fat|دهون تحت الجلد|Subcutaneous fat|الطبقة دي تحت الجلد مباشرة، وبتخزن طاقة وبتساعد في العزل الحراري. سمكها هنا تقريبي.
chest|عضلات الصدر|Pectoralis major|العضلة الصدرية الكبيرة بتسحب الدراع ناحية الجسم وبتساعد تلفه لجوه.
shoulder|العضلة الدالية|Deltoid|بتغطي مفصل الكتف وبتساعدك ترفع دراعك للجنب.
biceps|العضلة ذات الرأسين|Biceps brachii|موجودة قدام العضد، بتساعد تتني كوعك وتلف كف إيدك لفوق.
triceps|العضلة ثلاثية الرؤوس|Triceps brachii|ورا العضد وبتفرد الكوع.
thigh|عضلات الفخذ|Thigh muscles|قدام الفخذ هتلاقي عضلات بتفرد الركبة، ووراها عضلات بتساعد على ثنيها.
calf|عضلات السمانة|Calf muscles|ورا الساق وبتتصل بالكعب عن طريق وتر أخيل. بتساعدك ترفع كعبك وانت ماشي.
abs|عضلات البطن|Abdominal muscles|بتسند جدار البطن، وبتساعد في ثني الجذع ولفه وفي الزفير القوي.
back|عضلات الضهر|Back muscles|منها العضلة شبه المنحرفة اللي بتساعد في حركة لوح الكتف وتثبيته.
neck|عضلات الرقبة|Neck muscles|العضلة اللي على جنب الرقبة بتتصل بالقص والترقوة والعظمة اللي ورا الأذن. بتساعدك تلف راسك.
glutes|العضلات الألوية|Gluteal muscles|العضلة الألوية الكبيرة بتفرد مفصل الفخذ، زي لما تقوم من على كرسي.
forearm|عضلات الطرف العلوي|Upper limb muscles|من ضمنها العضلات اللي بتحرك الرسغ والأصابع وبتساعدك تمسك الأشياء.
legMuscle|عضلات الطرف السفلي|Lower limb muscles|بتحرك الفخذ والساق والقدم، وبتحافظ على توازنك وانت واقف أو بتمشي.
deep|عضلات تانية|Other muscles|مجموعة من عضلات الجذع والأطراف والرقبة. بينها عضلات بين الضلوع بتشارك في التنفس.`.split('\n')){
 const [id,ar,en,info]=row.split('|')
 added.add(id);parts[id]={id,ar,en,info,alias:({cord:'النخاع الشوكي',costal:'الغضاريف الضلعية',hands:'الإيد الرسغ الأصابع',feet:'الرجل الكاحل الكعب',adrenal:'الغدد الكظرية فوق الكلى',jaw:'الفك',abs:'البطن',calf:'السمانة'})[id]||''}
}
const muscles='chest shoulder biceps triceps thigh calf abs back glutes neck forearm legMuscle deep'
const skeleton='ribs costal sternum clavicle scapula spine pelvis skull jaw tooth arms hands femur patella shin feet'
const sheet7='diaphragm centralTendon cavalHole esophagealHole aorticArchway'.split(' ')
const great7='ivc svc archBranches pulmonaryA pulmonaryV'.split(' ')
const layerSets=[
 'brain cord cauda optic stem nerves vagus','heart atria pericardium arteries veins aorta ca cv limbA limbV ivc svc archBranches pulmonaryA pulmonaryV','lungs trachea larynx bronchi diaphragm centralTendon cavalHole esophagealHole aorticArchway nasal nose sinuses','liver stomach colon small-intestine pancreas gallbladder duodenum appendix rectum esophagus tooth','kidneys ureters bladder urethra','eye iris pupil optic ear nasal nose sinuses',muscles+' '+sheet7.join(' '),skeleton+' discs l12','thyroid pituitary adrenal pancreas ovaries testes','nodes lymph duct spleen thymus','thymus spleen nodes','uterus ovaries prostate testes','ligaments joint discs l12 tendons costal','skin ear lips brows','fat'
].map(a=>a.split(' '))
systems.push({title:'دهون تحت الجلد',ids:['fat']})
systems[6].ids=['muscle']
layerSets.forEach((set,i)=>{for(const k of set)if(added.has(k)&&!systems[i].ids.includes(k))systems[i].ids.push(k)})
systems[7].ids.push('joint')
const canonical={cv:'veins',ca:'ca',limbA:'arteries',limbV:'veins',stem:'brainstem',brows:'skin',lips:'skin',pupil:'iris'}
const chosenName=id=>canonical[id]||id
const bodyTypes=new Set([...added,...'lungs liver kidneys skin ribs skull arms spine pelvis femur patella shin gallbladder pancreas colon stomach esophagus small-intestine spleen thymus ureters bladder prostate uterus ovaries arteries veins aorta'.split(' ')])
const catalog4=['nervous','circulation','respiratory','digestive','urinary','senses','muscles','skeleton','endocrine','lymphatic','immune','reproductive','connective','skin','fat']
const regions4=[
 ['whole','الجسم كله',780,1810,740],['head','الرأس',1488,366,392],['thorax','الصدر',1220,427,545],['abdomen','البطن والحوض',949,553,536],['upper','الدراعات',990,850,800],['lower','الرجلين',344,915,508],['ankles','القدمين',32,282,461],
 ['pelvic','الحوض',818,267,303],['deep','الأعضاء العميقة',1036,360,351],['lumbar','نهاية الحبل الشوكي',984,345,245],
 ['mediastinum','المنصف',1222,289,346],['domes','الحجاب الحاجز',1144,268,362],['sac','التامور',1250,314,330],
 ['passages','الممرات',1144,282,362],['profile','سمك الحجاب',1144,272,365],
 ['section','مقطع',1189,390,350],['midpelvis','مقطع الحوض',816,201,232],['viscera','الأحشاء',967,494,392],['window','داخل التامور',1250,310,362],['great-vessels','الأوعية',1262,240,314]
]
const tint4={heart:'984338',atria:'90433f',brain:'d09a84',stem:'edb199',lungs:'c48780',liver:'824437',gallbladder:'798443',pancreas:'db9e67',stomach:'cc896e',colon:'bc7b64',rectum:'af7569',duodenum:'cc8861',appendix:'bd7772','small-intestine':'db9576',spleen:'7e4658',trachea:'d2b099',bronchi:'e9ba98',larynx:'cdb6a4',bladder:'ce8d6e',ureters:'ebb88c',kidneys:'924339',testes:'e1b18b',adrenal:'ce983f',diaphragm:'b46c5e',thyroid:'be624d',pituitary:'ce8255',skin:'cb936f',fat:'e7b75d',nose:'d7b49a',sinuses:'4eaab5',nasal:'6597b8',brows:'533a2a',lips:'b56b5a',pupil:'241812',ear:'d99b78',iris:'795338',tooth:'fff5de',eye:'eee5d9',costal:'bdc7bb',discs:'acc3be',ligaments:'e4dfc9',joint:'9ecbc2',tendons:'dcc6aa',nodes:'8fc759',lymph:'5fc09f',duct:'9fdf83',thymus:'dd987d',uterus:'b35e55',ovaries:'edbc97',prostate:'cf8861',esophagus:'d89475'}
for(const id of 'cord nerves vagus optic'.split(' '))tint4[id]='dabb75'
Object.assign(tint4,{l12:'acc3be',cord:'f0d89a',cauda:'ce965b',pericardium:'e2cbbb',costal:'91b9bb',diaphragm:'ae6157',bladder:'cf9b72',uterus:'a45162',rectum:'9f5c50',thyroid:'9e5c42',pancreas:'d3a368',spleen:'753f55',kidneys:'934943'})
for(const id of 'arteries limbA ca aorta'.split(' '))tint4[id]='b73c37'
for(const id of 'veins cv limbV'.split(' '))tint4[id]='456b88'
for(const [i,id] of muscles.split(' ').entries())tint4[id]=['885146','9b5e4e','905349','844e44'][i%4]
for(const id of skeleton.split(' '))tint4[id]??='e4d2b4'
tissue(muscles+' diaphragm','skeletal','parallel','شعيرات العضلة','الأوعية الدقيقة ماشية بين الألياف العضلية. بتوصل الأكسجين والغذاء للخلايا اللي بتستهلك طاقة وقت الانقباض.')
tissue('jaw hands feet scapula clavicle sternum','bone','canal','قنوات العضم','الشعيرات بتمر في قنوات العضم الكثيف وبتغذي النسيج العظمي.')
tissue('appendix','lymph','mesh','نسيج ليمفاوي','جدار الزائدة فيه تجمعات من الخلايا الليمفاوية وأوعية صغيرة بتوصلها بالدم.')
tissue('rectum','smooth','parallel','جدار المستقيم','الشعيرات بتغذي العضلات الملساء في جدار المستقيم.')
tissue('duodenum','epithelial','loops','خملات الاثنا عشر','جوه الخملات شعيرات بتنقل جزء من المغذيات اللي امتصتها الخلايا.')
tissue('cord','nerve','neural','شعيرات الحبل الشوكي','شبكة الأوعية الصغيرة بتنقل الغذاء والأكسجين للنسيج العصبي.')
tissue('nodes','lymph','mesh','داخل العقدة','الدم بيوصل لخلايا العقدة عن طريق شبكة أوعية دموية منفصلة عن مسار الليمف.')
tissue('nasal sinuses','ciliated','lining','بطانة تجويف الهوا','الشعيرات موجودة في النسيج تحت البطانة التنفسية.')
tissue('adrenal thyroid pituitary testes','endo','mesh','الشعيرات الدموية','هنا مثال لشبكة التغذية الدموية. كبّر عشان تشوف خلية من بطانة الشعيرة نفسها.')
tissue('ear nose tendons discs l12 costal joint','fibro','sparse','النسيج المحيط','ده مثال للأوعية في النسيج الضام المجاور، مش جوه الغضروف. الغضروف نفسه بياخد غذاءه بالانتشار.')
tissue('tooth','fibro','mesh','لب السن','الأوعية والأعصاب موجودة في اللب جوه السن، والمينا الخارجية مفيهاش أوعية.')
tissue('nerves vagus lymph duct fat cauda pericardium','endo','mesh','شعيرات النسيج المحيط','ده مثال لشعيرات دموية بتغذي المنطقة. الخلية الظاهرة مع التكبير من بطانة شعيرة دموية.')

Object.assign(tint4,{thyroid:'994c43',skin:'d19f7d',lungs:'c58d89',rectum:'ad7163',prostate:'ca8775',diaphragm:'b96958',centralTendon:'e0d3b6',cavalHole:'b0ccd2',esophagealHole:'d99e79',aorticArchway:'d39078',ivc:'456783',svc:'476984',archBranches:'ab453b',pulmonaryA:'557b96',pulmonaryV:'b6574d',pericardium:'d8b49a',thyroid:'90493e',urethra:'f3cc89',prostate:'bb8261',rectum:'9c6256',bladder:'c1876a',gallbladder:'77804a'})
tissue('centralTendon cavalHole','fibro','sparse','ألياف الوتر','التكبير بيوضح النسيج الليفي في الوتر حوالين الفتحة.')
tissue('esophagealHole aorticArchway','skeletal','parallel','ألياف عضلية','المثال هنا لعضلة الحجاب الحاجز جنب الممر.')
tissue('ivc svc archBranches pulmonaryA pulmonaryV','endo','mesh','جدار الوعاء','ده مثال لخلايا بطانة الأوعية الدموية.')
tissue('urethra','epithelial','lining','بطانة مجرى البول','مثال توضيحي للبطانة الداخلية لمجرى البول.')
