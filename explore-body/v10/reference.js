const referenceViews={
 heart:['ca','cv','valves','arteries','veins','aorta'],valves:['heart','atria','left-ventricle','right-ventricle'],ca:['heart','atria','left-ventricle','right-ventricle','cv'],
 lungs:['larynx','trachea','rings','bronchi','cartilage'],trachea:['rings','bronchi','cartilage','larynx'],bronchi:['cartilage','trachea','rings'],larynx:['trachea','rings'],
 kidneys:['renalA','renalV'],pyramids:['renalA','renalV'],liver:['liverA','liverV','hepatic-ligaments','gallbladder'],spleen:['splenicA','splenicV'],stomach:['esophagus'],esophagus:['stomach'],
 ribs:['spine'],skull:[],spine:[],arms:[],arteries:['ca','aorta','gutA','renalA','liverA','splenicA','arterial','legA'],veins:['cv','gutV','renalV','liverV','splenicV','venous','legV']
}
const reveal={heart:['valves','ca','cv'],lungs:['trachea','rings','larynx','bronchi','cartilage'],kidneys:['pyramids','renalA','renalV'],liver:['liverA','liverV','gallbladder','hepatic-ligaments']}
const layerIds=['arms','ribs','spine','skull','venous','arterial','legA','legV']
const redirects={cv:'veins',rings:'trachea',cartilage:'bronchi','hepatic-ligaments':'liver',legA:'arteries',legV:'veins',gutA:'arteries',gutV:'veins',renalA:'arteries',renalV:'veins',splenicA:'arteries',splenicV:'veins',liverA:'arteries',liverV:'veins'}
let cut=false
const related={valves:1,ca:1,bronchi:2,larynx:2,stomach:3,esophagus:3,pyramids:4,ribs:7,skull:7,spine:7,arms:7}
for(let [id,i] of Object.entries(related))systems[i].ids.push(id)
systems[7].ids.unshift(systems[7].ids.splice(systems[7].ids.indexOf('ribs'),1)[0])
for(let line of `valves|صمامات القلب|Heart valves|جوه القلب أربع صمامات. بتفتح عشان الدم يعدي، وبتقفل عشان ما يرجعش لورا. جرب تلف المجموعة عشان تشوف ترتيبهم.
ca|الشرايين التاجية|Coronary arteries|حتى القلب نفسه محتاج دم فيه أكسجين. بص على الفروع اللي ماشية على سطحه. دي الشرايين اللي بتوصل الدم لعضلة القلب.
bronchi|الشعب الهوائية|Bronchi|تخيل شجرة مقلوبة. القصبة الهوائية بتتقسم لفرعين كبار، واحد لكل رئة. بعدها كل فرع بيتقسم لفروع أصغر توصل الهوا لجوه الرئة.
larynx|الحنجرة|Larynx|لما بتتكلم، الهوا بيعدي على الأحبال الصوتية جوه الحنجرة ويخليها تهتز. المجسم بيورّيك الغضاريف اللي بتدي الحنجرة شكلها.
stomach|المعدة|Stomach|بعد ما تبلع اللقمة بتوصل للمعدة. عضلات جدارها بتخلط الأكل بالعصارات الهاضمة، وبعد كده الأكل بيعدي شوية بشوية للأمعاء الدقيقة.
esophagus|المريء|Esophagus|اللقمة بتوصل للمعدة إزاي؟ عضلات المريء بتنقبض ورا اللقمة وتسترخي قدامها، فتزقها لتحت لحد ما توصل للمعدة.
pyramids|الأهرامات الكلوية|Renal pyramids|الأجزاء دي جوه الكلية وشكلها قريب من الهرم. فيها قنوات بتجمع البول وتنقله ناحية طرف الهرم، ومنه لأجزاء بتجمعه قبل ما ينزل للحالب.
ribs|القفص الصدري|Rib cage|الضلوع بتلف حوالين صدرك وبتحمي القلب والرئتين. مع الشهيق بتتحرك لفوق ولبره، وده بيدي الرئتين مساحة أكبر للتمدد.
skull|الجمجمة|Skull|عظام الجمجمة بتحمي المخ وبتدي وشك شكله. لف المجسم وشوف التجويفين اللي العينين بيقعدوا فيهم، والفك السفلي اللي بيتحرك لما بتاكل.
spine|العمود الفقري|Vertebral column|العمود الفقري مكوّن من عضمات اسمها فقرات. بتسند جسمك وبتحمي الحبل الشوكي. هنا تقدر تشوف فقرات الرقبة والصدر وأسفل الضهر.
arms|عظام الذراعين|Arm and forearm bones|من الكتف للكوع فيه عظمة واحدة اسمها العضد. ومن الكوع للرسغ فيه عظمتين، الكعبرة والزند، بيساعدوك تلف كف إيدك.`.split('\n')){
 const [id,ar,en,info]=line.split('|');parts[id]={id,ar,en,info}
}
function configureReference(pool){
 const extras=referenceViews[active]
 if(!extras)return
 let keep=[...selected,...(solo?[]:extras)]
 if(solo&&active==='bronchi')keep.push('cartilage')
 if(solo&&active==='trachea')keep.push('rings')
 if(active==='heart'&&solo)keep.push('ca','cv')
 if(cut&&reveal[active])keep=reveal[active]
 models=pool.filter(m=>keep.includes(m.id))
 if(!solo&&active==='stomach')models=models.filter(m=>m.id!=='esophagus')
 if(active==='trachea'||active==='bronchi')selected.push('rings','cartilage')
 if(active==='lungs'||active==='heart'||cut||active==='arteries'||active==='veins')selected=keep
 if(active==='valves'||active==='ca')models.sort((a,b)=>Number(selected.includes(b.id))-Number(selected.includes(a.id)))
}
