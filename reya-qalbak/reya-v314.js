(() => {
  'use strict';
  const $ = (id) => document.getElementById('rq-' + id);
  const audio = $('audio'), dialog = $('dialog'), seek = $('seek');
  const EPISODES = [
    { id:'salman', art:'salman.svg', ref:'https://sunnah.com/bukhari:1968', n:'1968', ar:{title:'سلمان وأبو الدرداء', kind:'من حياة الصحابة', summary:'حكاية عن الصحبة، وإزاي ندي وقت للصلاة والراحة والناس اللي بنحبهم.', file:'salman-ar.mp4', seconds:418.929}, en:{title:'Salman and Abu al-Darda', kind:'From the lives of the Companions', summary:'A story about friendship and making time for prayer, rest, and the people we love.', file:'salman-en.mp4', seconds:368.400} },
    { id:'jabir', art:'jabir.svg', ref:'https://sunnah.com/bukhari:4102', n:'4102', ar:{title:'جابر وأكل الخندق', kind:'من السيرة · الخندق', summary:'حكاية عن كرم جابر وبركة الأكل لما شاركه مع غيره.', file:'jabir-ar.mp4', seconds:418.502}, en:{title:'Jabir’s Meal at al-Khandaq', kind:'From the Seerah · The Trench', summary:'A story about Jabir’s generosity and the blessing of a shared meal.', file:'jabir-en.mp4', seconds:349.520} },
    {"id":"bilal", "art":"bilal.svg", "ref":"https://sunnah.com/bukhari:1149", "n":"1149", "ar":{"title":"بلال والصلاة بعد الوضوء", "kind":"من حياة الصحابة", "summary":"حكاية عن بلال، وإزاي حافظ على الصلاة بعد الوضوء.", "file":"bilal-ar.mp4", "seconds":323.52}, "en":{"title":"Bilal’s Prayer After Wudu", "kind":"From the lives of the Companions", "summary":"A story about Bilal’s quiet habit of praying after wudu.", "file":"bilal-en.mp4", "seconds":317.68}},
    {"id":"dawud", "art":"dawud.svg", "ref":"https://sunnah.com/bukhari:2072", "n":"2072", "ar":{"title":"داود وعمل إيده", "kind":"من حياة الأنبياء", "summary":"حكاية عن قيمة الشغل والكسب من عمل الإيد.", "file":"dawud-ar.mp4", "seconds":351.68}, "en":{"title":"Dawud and the Work of His Hands", "kind":"From the lives of the Prophets", "summary":"A story about the dignity of earning a living through your own work.", "file":"dawud-en.mp4", "seconds":336.72}},
    {"id":"abu-umayr", "art":"abu-umayr.svg", "ref":"https://sunnah.com/bukhari:6203", "n":"6203", "ar":{"title":"أبو عُمير والعصفور", "kind":"من السيرة", "summary":"حكاية عن اهتمام النبي ﷺ بطفل وبالعصفور اللي كان بيلعب معاه.", "file":"abu-umayr-ar.mp4", "seconds":361.4}, "en":{"title":"Abu Umayr and the Little Bird", "kind":"From the Seerah", "summary":"A story about how the Prophet ﷺ took an interest in a child and his little bird.", "file":"abu-umayr-en.mp4", "seconds":365.12}},
    {"id": "kab", "art": "kab.svg", "ref": "https://sunnah.com/bukhari:4418", "n": "4418", "ar": {"title": "كعب بن مالك والصدق بعد تبوك", "kind": "من السيرة · بعد تبوك", "summary": "حكاية عن اختيار الصدق لما الاعتذار يكون صعب.", "file": "kab-ar.mp4", "seconds": 365.48}, "en": {"title": "Ka'b ibn Malik tells the truth after Tabuk", "kind": "From the Seerah · After Tabuk", "summary": "A story about choosing to tell the truth when an excuse might feel easier.", "file": "kab-en.mp4", "seconds": 378.665}},
    {"id": "hunayn", "art": "hunayn.svg", "ref": "https://sunnah.com/bukhari:4331", "n": "4331", "ar": {"title": "الأنصار بعد حُنين", "kind": "من السيرة · حُنين", "summary": "حكاية عن الأنصار، وإزاي سمع النبي ﷺ سؤالهم وطمّن قلوبهم بعد حُنين.", "file": "hunayn-ar.mp4", "seconds": 353.68}, "en": {"title": "The Ansar after Hunayn", "kind": "From the Seerah · Hunayn", "summary": "A story about how the Prophet listened to the Ansar’s concern and reassured them after Hunayn.", "file": "hunayn-en.mp4", "seconds": 354.32}},
    {"id": "hudaybiyyah", "art": "hudaybiyyah.svg", "ref": "https://sunnah.com/bukhari:2731", "n": "2731–2732", "ar": {"title": "نصيحة أم سلمة يوم الحُديبية", "kind": "من السيرة · الحُديبية", "summary": "حكاية عن نصيحة أم سلمة، وإزاي النبي ﷺ بدأ بنفسه بعد الصلح.", "file": "hudaybiyyah-ar.mp4", "seconds": 348.36}, "en": {"title": "Umm Salama's advice at al-Hudaybiyyah", "kind": "From the Seerah · al-Hudaybiyyah", "summary": "A story about Umm Salama’s advice and how the Prophet led by example after the truce.", "file": "hudaybiyyah-en.mp4", "seconds": 383.36}},
    {"id": "two-smiles", "art": "two-smiles.svg", "ref": "https://sunnah.com/muslim:2310a", "n": "2310a", "refBook": "muslim", "ar": {"title": "موقفان من ابتسامة النبي ﷺ", "kind": "من السيرة · مواقف خفيفة", "summary": "حكاية عن ابتسامة النبي ﷺ في موقف مع أنس وموقف تاني مع عمر.", "file": "two-smiles-ar.mp4", "seconds": 371.4}, "en": {"title": "Two moments the Prophet smiled", "kind": "From the Seerah · Gentle humor", "summary": "Two gentle surprises from accounts involving Anas and Umar.", "file": "two-smiles-en.mp4", "seconds": 381.73}},
    {"id": "childhood-memories", "art": "childhood-memories.svg", "ref": "https://sunnah.com/bukhari:77", "n": "77", "ar": {"title": "ذكريات محمود وأم خالد", "kind": "من السيرة · مواقف خفيفة", "summary": "حكاية عن دلو ميّة وخَميصة مطرّزة وكلمة حلوة فضلوا في بال طفلين.", "file": "childhood-memories-ar.mp4", "seconds": 358.03}, "en": {"title": "Two childhood memories", "kind": "From the Seerah · Gentle humor", "summary": "Mahmud remembers a splash of water, and Umm Khalid remembers a kind word about her new garment.", "file": "childhood-memories-en.mp4", "seconds": 359.58}},
    {"id": "abu-talha", "art": "abu-talha.svg", "ref": "https://sunnah.com/bukhari:1461", "n": "1461", "ar": {"title": "أبو طلحة وبستان بَيْرُحاء", "kind": "من حياة الصحابة", "summary": "حكاية عن أبو طلحة، وبستانه المفضل، وإزاي خلّى خيره يوصل لأهله.", "file": "abu-talha-ar.mp4", "seconds": 331.97}, "en": {"title": "Abu Talha and the garden of Bayruha", "kind": "From the lives of the Companions", "summary": "Abu Talha gives from what he loves and asks how his gift can help others.", "file": "v284/abu-talha-en.mp4", "seconds": 354.64}},
    {"id": "why-pray", "section": "why", "art": "why-pray.svg", "sources": [["quran", "20:14", "https://quran.com/20/14", {"ar": "سورة طه", "en": "Surah Taha"}], ["quran", "29:45", "https://quran.com/29/45", {"ar": "سورة العنكبوت", "en": "Surah Al-Ankabut"}], ["bukhari", "46", "https://sunnah.com/bukhari:46"]], "ar": {"title": "لماذا نصلي؟", "kind": "حكاية من الخيال", "summary": "سامي بيعمل مركب ورق، ولما ييجي وقت المغرب بيسأل: ليه بنصلّي كل يوم؟", "file": "why-pray-ar.mp4", "seconds": 379.76}, "en": {"title": "Why do we pray?", "kind": "An imagined story", "summary": "Sami can’t wait to finish his paper boat. When it’s time for Maghrib, he wonders why we pray every day.", "file": "why-pray-en.mp4", "seconds": 417.28}},
    {"id": "why-fast", "art": "why-fast.svg", "sources": [["quran", "2:183–187", "https://quran.com/2/183-187", {"ar": "سورة البقرة", "en": "Surah Al-Baqarah"}], ["bukhari", "1894", "https://sunnah.com/bukhari:1894"]], "section": "why", "ar": {"title": "لماذا نصوم؟", "kind": "حكاية من الخيال", "summary": "لين بتجهّز طبق التمر في رمضان، وبتسأل أبوها ليه بنصوم.", "file": "why-fast-ar.mp4", "seconds": 375.64}, "en": {"title": "Why do we fast?", "kind": "An imagined story", "summary": "While setting out a plate of dates in Ramadan, Leen asks why Muslims fast.", "file": "why-fast-en.mp4", "seconds": 388.56}},
    {"id": "why-zakat", "art": "why-zakat.svg", "sources": [["quran", "9:60", "https://quran.com/9/60", {"ar": "سورة التوبة", "en": "Surah At-Tawbah"}], ["bukhari", "1395", "https://sunnah.com/bukhari:1395"]], "section": "why", "ar": {"title": "لماذا نزكّي؟", "kind": "حكاية من الخيال", "summary": "في المكتبة، يونس بيسأل خالته إيه الفرق بين الزكاة والهدية اللي عايز يسيبها.", "file": "why-zakat-ar.mp4", "seconds": 364.212}, "en": {"title": "Why do we give zakat?", "kind": "An imagined story", "summary": "A blue bookmark at the library helps Younes learn the difference between a gift and zakat.", "file": "why-zakat-en.mp4", "seconds": 415.44}},
    {"id": "why-father", "art": "why-father.svg", "sources": [["quran", "17:23–24", "https://quran.com/17/23-24", {"ar": "سورة الإسراء", "en": "Surah Al-Isra"}], ["bukhari", "5971", "https://sunnah.com/bukhari:5971"]], "section": "why", "ar": {"title": "لماذا نحترم الأب؟", "kind": "حكاية من الخيال", "summary": "كريم بيجهّز طيّارة ورق، ولما الخطة بتتغيّر بيتعلّم إزاي يتكلم مع أبوه بصدق ولطف.", "file": "why-father-ar.mp4", "seconds": 361.122}, "en": {"title": "Why do we respect our fathers?", "kind": "An imagined story", "summary": "When their plans to fly a kite change, Karim and his dad learn to listen to each other.", "file": "why-father-en.mp4", "seconds": 404.95}},
    {"id": "why-mother", "art": "why-mother.svg", "sources": [["quran", "31:14", "https://quran.com/31/14", {"ar": "سورة لقمان", "en": "Surah Luqman"}], ["bukhari", "5971", "https://sunnah.com/bukhari:5971"]], "section": "why", "ar": {"title": "لماذا نحترم الأم؟", "kind": "حكاية من الخيال", "summary": "مريم بتسمع المطر على شباك الأتوبيس، وبتكتشف إن ماما كمان بتحب ترسم في هدوء.", "file": "why-mother-ar.mp4", "seconds": 359.207}, "en": {"title": "Why do we respect our mothers?", "kind": "An imagined story", "summary": "On a rainy bus ride, Mariam finds out her mom likes to draw and learns to give her some quiet time.", "file": "why-mother-en.mp4", "seconds": 397.36}},
    {"id": "why-thanks", "art": "why-thanks.svg", "sources": [["quran", "31:12", "https://quran.com/31/12", {"ar": "سورة لقمان", "en": "Surah Luqman"}]], "section": "why", "ar": {"title": "لماذا نشكر؟", "kind": "حكاية من الخيال", "summary": "ورقة بتضيع من جيب جاكيت سلمى، ولما جدتها بتصلّح الجيب، سلمى بتعرف معنى الشكر.", "file": "why-thanks-ar.mp4", "seconds": 364.8}, "en": {"title": "Why do we give thanks?", "kind": "An imagined story", "summary": "When Salma's grandmother fixes a hole in her jacket pocket, Salma learns what it means to give thanks.", "file": "why-thanks-en.mp4", "seconds": 396.76}},
    {"id": "why-truth", "art": "why-truth.svg", "sources": [["quran", "9:119", "https://quran.com/9/119", {"ar": "سورة التوبة", "en": "Surah At-Tawbah"}], ["bukhari", "6094", "https://sunnah.com/bukhari:6094"]], "section": "why", "ar": {"title": "لماذا نقول الصدق؟", "kind": "حكاية من الخيال", "summary": "شباك بيت من الكرتون بيتني، ونور بتتعلّم إزاي تقول اللي حصل من غير ما تكبّر المشكلة.", "file": "why-truth-ar.mp4", "seconds": 379.72}, "en": {"title": "Why do we tell the truth?", "kind": "An imagined story", "summary": "A bent window on a cardboard house helps Nour learn how telling the truth can make it easier to put things right.", "file": "why-truth-en.mp4", "seconds": 404.441}},
    {"id": "why-salam", "art": "why-salam.svg", "sources": [["quran", "4:86", "https://quran.com/4/86", {"ar": "سورة النساء", "en": "Surah An-Nisa"}], ["bukhari", "12", "https://sunnah.com/bukhari:12"]], "section": "why", "ar": {"title": "لماذا نقول السلام عليكم؟", "kind": "حكاية من الخيال", "summary": "جنى بتتخيّل إنها ماشية في مدينة من الورق، وبتكتشف معنى تحية السلام وإزاي تردّ عليها.", "file": "why-salam-ar.mp4", "seconds": 364.08}, "en": {"title": "Why do we say Assalamu alaykum?", "kind": "An imagined story", "summary": "In a town made of paper, Jana learns what a greeting of peace means and how to return it.", "file": "why-salam-en.mp4", "seconds": 395.92}},
    {"id": "date-palm", "art": "date-palm.svg", "sources": [["bukhari", "61", "https://sunnah.com/bukhari:61"], ["bukhari", "72", "https://sunnah.com/bukhari:72"], ["bukhari", "6144", "https://sunnah.com/bukhari:6144"]], "ar": {"title": "عبد الله بن عمر وسؤال النخلة", "kind": "حكاية من الحديث", "summary": "عبد الله بن عمر عرف إجابة سؤال النخلة، لكنه استحى يتكلم وحكى لأبوه بعدها.", "file": "date-palm-ar.mp4", "seconds": 368.333}, "en": {"title": "Abdullah ibn Umar and the Date-Palm Question", "kind": "A story from the hadith", "summary": "Abdullah ibn Umar thought of the answer to the Prophet's question about a tree, then told his father afterward.", "file": "date-palm-en.mp4", "seconds": 407.32}},
    {"id": "sheep-field", "art": "sheep-field.svg", "sources": [["quran", "21:78–79", "https://quran.com/21/78-79", {"ar": "سورة الأنبياء", "en": "Surah Al-Anbiya"}]], "ar": {"title": "داود وسليمان وحكاية الزرع", "kind": "حكاية من القرآن", "summary": "حكاية من سورة الأنبياء عن داود وسليمان عليهما السلام، والغنم اللي دخلت الزرع بالليل.", "file": "sheep-field-ar.mp4", "seconds": 352.12}, "en": {"title": "Dawud, Sulayman and the Field", "kind": "A story from the Quran", "summary": "Surah Al-Anbiya tells of a judgment by Dawud and Sulayman about a field where sheep wandered at night.", "file": "sheep-field-en.mp4", "seconds": 411.16}},
    {"id": "asma-visit", "art": "asma-visit.svg", "sources": [["bukhari", "2620", "https://sunnah.com/bukhari:2620"], ["bukhari", "3183", "https://sunnah.com/bukhari:3183"]], "ar": {"title": "أسماء وزيارة أمّها", "kind": "حكاية من الحديث", "summary": "لما أمّ أسماء بنت أبي بكر جت تزورها، أسماء سألت النبي ﷺ عن صلة أمّها.", "file": "asma-visit-ar.mp4", "seconds": 365.08}, "en": {"title": "Asma and Her Mother's Visit", "kind": "A story from the hadith", "summary": "When her mother visits, Asma bint Abu Bakr asks the Prophet about keeping good relations with her.", "file": "asma-visit-en.mp4", "seconds": 398.8}},
    {"id": "why-animals", "art": "why-animals.svg", "sources": [["quran", "6:38", "https://quran.com/6/38", {"ar": "سورة الأنعام", "en": "Surah Al-An'am"}], ["bukhari", "2363", "https://sunnah.com/bukhari:2363"]], "section": "why", "ar": {"title": "لماذا نرفق بالحيوان؟", "kind": "حكاية من الخيال", "summary": "هنا بتشوف عصفور في ضل الشجرة، وبتتعلّم إن الرفق ساعات معناه نسيب للحيوان مساحة.", "file": "why-animals-ar.mp4", "seconds": 359.16}, "en": {"title": "Why are we kind to animals?", "kind": "An imagined story", "summary": "Hana spots a bird in the shade and learns why kindness can mean giving an animal space.", "file": "why-animals-en.mp4", "seconds": 381.68}},
    {"id": "abu-musa-boat", "art": "abu-musa-boat.svg", "sources": [["bukhari", "4230", "https://sunnah.com/bukhari:4230"]], "ar": {"title": "أبو موسى وأهل السفينة", "kind": "حكاية من الحديث", "summary": "أبو موسى الأشعري بيحكي عن رحلة أهل السفينة إلى الحبشة، وعن الهجرتين اللي ذكرهما النبي ﷺ.", "file": "abu-musa-boat-ar.mp4", "seconds": 322.4}, "en": {"title": "Abu Musa and the People of the Ship", "kind": "A story from the hadith", "summary": "Abu Musa recalls the sea journey to Abyssinia and how the Prophet recognized the passengers' two migrations.", "file": "abu-musa-boat-en.mp4", "seconds": 417.75}},
    {"id": "how-honey", "art": "how-honey.svg", "sources": [["science", null, "https://news.ncsu.edu/2013/06/how-do-bees-make-honey/", {"ar": "جامعة ولاية كارولاينا الشمالية: إزاي النحل بيعمل العسل؟", "en": "NC State University: How do bees make honey?"}], ["science", null, "https://askdruniverse.wsu.edu/2018/06/01/bees-make-honey/", {"ar": "جامعة ولاية واشنطن: رحلة الرحيق", "en": "Washington State University: The journey from nectar to honey"}], ["quran", "16:68–69", "https://quran.com/16/68-69", {"ar": "سورة النحل", "en": "Surah An-Nahl"}]], "section": "how", "ar": {"title": "إزاي النحلة بتعمل العسل؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "يارا بتتخيّل رحلة قطرة رحيق من الزهرة للخلية، وبتعرف إزاي نحل العسل بيحوّلها لعسل.", "file": "how-honey-ar.mp4", "seconds": 383.0}, "en": {"title": "How do bees make honey?", "kind": "An imagined story · Science and reflection", "summary": "Yara imagines a drop of nectar traveling from a flower to the hive and learns how honeybees turn it into honey.", "file": "how-honey-en.mp4", "seconds": 397.32}},
    {"id": "how-ants", "art": "how-ants.svg", "sources": [["science", null, "https://www.mpg.de/232056/ants-orientation", {"ar": "معهد ماكس بلانك: آثار الروائح عند النمل", "en": "Max Planck Institute: How ants use scent trails"}], ["science", null, "https://www.mpg.de/5187096/orientation_ants", {"ar": "معهد ماكس بلانك: إزاي نمل الصحراء بيعرف طريقه؟", "en": "Max Planck Institute: How desert ants find their way"}], ["quran", "27:18–19", "https://quran.com/27/18-19", {"ar": "سورة النمل", "en": "Surah An-Naml"}]], "section": "how", "ar": {"title": "إزاي النملة بتعرف طريق بيتها؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "زين بيعمل طريق بين مخدّتين، وبيعرف إن أنواع النمل بتستدل على الطريق بطرق مختلفة.", "file": "how-ants-ar.mp4", "seconds": 340.16}, "en": {"title": "How do ants find their way home?", "kind": "An imagined story · Science and reflection", "summary": "Zain makes a path between two cushions and learns that different ants use different clues to find their way.", "file": "how-ants-en.mp4", "seconds": 380.44}},
    {"id": "how-fish", "art": "how-fish.svg", "sources": [["science", null, "https://www.amnh.org/learn-teach/resources-for-learning/hall-of-ocean-life/water-vertebrates-breathing", {"ar": "المتحف الأمريكي للتاريخ الطبيعي: التنفّس تحت الميّة", "en": "American Museum of Natural History: Breathing in water"}], ["science", null, "https://manoa.hawaii.edu/exploringourfluidearth/biological/fish/structure-and-function-fish", {"ar": "جامعة هاواي: إزاي جسم السمكة بيشتغل؟", "en": "University of Hawaiʻi: How fish bodies work"}], ["quran", "6:38", "https://quran.com/6/38", {"ar": "سورة الأنعام", "en": "Surah Al-An'am"}]], "section": "how", "ar": {"title": "إزاي السمكة بتتنفّس تحت الميّة؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "عمر بيراقب سمكة من ورا الإزاز، وبيعرف إزاي الخياشيم بتاخد الأكسجين المذاب في الميّة.", "file": "how-fish-ar.mp4", "seconds": 362.12}, "en": {"title": "How do fish breathe underwater?", "kind": "An imagined story · Science and reflection", "summary": "Omar watches a fish through the glass and learns how gills take in oxygen dissolved in the water.", "file": "how-fish-en.mp4", "seconds": 358.72}},
    {"id": "how-moon", "art": "how-moon.svg", "sources": [["science", null, "https://science.nasa.gov/moon/moon-phases/", {"ar": "ناسا: أطوار القمر", "en": "NASA: Moon phases"}], ["quran", "36:39–40", "https://quran.com/36/39-40", {"ar": "سورة يس", "en": "Surah Ya-Sin"}]], "section": "how", "ar": {"title": "ليه القمر شكله بيتغيّر؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "سلمى بتتفرّج على القمر وبتعرف ليه ساعات بنشوف جزء منوّر صغير وساعات بنشوفه بدر.", "file": "how-moon-ar.mp4", "seconds": 382.88}, "en": {"title": "Why does the Moon look like it changes shape?", "kind": "An imagined story · Science and reflection", "summary": "Salma notices a crescent and learns why we see different amounts of the Moon’s sunlit side.", "file": "how-moon-en.mp4", "seconds": 365.02}},
    {"id": "how-birds", "art": "how-birds.svg", "sources": [["science", null, "https://howthingsfly.si.edu/ask-an-explainer/how-do-birds-fly", {"ar": "سميثسونيان: إزاي الطيور بتطير؟", "en": "Smithsonian: How do birds fly?"}], ["science", null, "https://askabiologist.asu.edu/how-do-birds-fly", {"ar": "جامعة ولاية أريزونا: جناحات الطيور والطيران", "en": "Arizona State University: Bird flight"}], ["quran", "67:19", "https://quran.com/67/19", {"ar": "سورة الملك", "en": "Surah Al-Mulk"}]], "section": "how", "ar": {"title": "إزاي العصفور بيطير؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "ندى بتراقب الطيور من الجنينة وبتعرف إزاي الجناحات والهوا بيساعدوها تطير.", "file": "how-birds-ar.mp4", "seconds": 397.96}, "en": {"title": "How do birds fly?", "kind": "An imagined story · Science and reflection", "summary": "Nada watches birds from a garden bench and learns how wings and air help them fly.", "file": "how-birds-en.mp4", "seconds": 393.16}},
    {"id": "how-seed", "art": "how-seed.svg", "sources": [["science", null, "https://open.lib.umn.edu/horticulture/chapter/9-2-seed-physiology/", {"ar": "جامعة مينيسوتا: إزاي البذرة بتنبت؟", "en": "University of Minnesota: Seed germination"}], ["science", null, "https://ssec.si.edu/stemvisions-blog/what-photosynthesis", {"ar": "سميثسونيان: البناء الضوئي", "en": "Smithsonian: What is photosynthesis?"}], ["quran", "6:95", "https://quran.com/6/95", {"ar": "سورة الأنعام", "en": "Surah Al-An'am"}]], "section": "how", "ar": {"title": "إزاي البذرة بتبقى شجرة؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "ليلى بتقلّب في ألبوم الصور مع جدّها وبتعرف إزاي بذرة صغيرة ممكن تبقى شجرة مع الوقت.", "file": "how-seed-ar.mp4", "seconds": 371.12}, "en": {"title": "How does a seed become a tree?", "kind": "An imagined story · Science and reflection", "summary": "Layla looks through an album with her grandfather and learns how a tiny seed can become a tree over time.", "file": "how-seed-en.mp4", "seconds": 396.56}},
    {"id": "how-sea", "art": "how-sea.svg", "sources": [["science", null, "https://oceanservice.noaa.gov/facts/whysalty.html", {"ar": "نوا: ليه المحيط مالح؟", "en": "NOAA: Why is the ocean salty?"}], ["science", null, "https://www.usgs.gov/faqs/why-ocean-salty", {"ar": "هيئة المسح الجيولوجي الأمريكية: الأملاح في المحيط", "en": "USGS: Why is the ocean salty?"}], ["quran", "35:12", "https://quran.com/35/12", {"ar": "سورة فاطر", "en": "Surah Fatir"}]], "section": "how", "ar": {"title": "ليه البحر مالح؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "آسر بيتتبّع رحلة الميه على الخريطة من المطر لحد البحر، وبيكتشف الملح بيوصل إزاي.", "file": "how-sea-ar.mp4", "seconds": 366.92}, "en": {"title": "Why is the sea salty?", "kind": "An imagined story · Science and reflection", "summary": "Asser follows water on a map from rain to the sea and learns how salts get there.", "file": "how-sea-en.mp4", "seconds": 350.36}},
    {"id": "how-rain", "art": "how-rain.svg", "sources": [["science", null, "https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/what-makes-it-rain", {"ar": "نوا: إيه اللي بيخلّي المطر ينزل؟", "en": "NOAA: What makes it rain?"}], ["science", null, "https://www.usgs.gov/water-science-school/science/precipitation-and-water-cycle", {"ar": "هيئة المسح الجيولوجي الأمريكية: المطر ودورة الميه", "en": "USGS: Precipitation and the water cycle"}], ["quran", "30:48", "https://quran.com/30/48", {"ar": "سورة الروم", "en": "Surah Ar-Rum"}]], "section": "how", "ar": {"title": "إزاي المطر بينزل من السما؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "ياسين بيسمع صوت المطر من البيت وبيعرف مع ماما إزاي بخار الميه بيتحوّل لسحاب وقطرات مطر.", "file": "how-rain-ar.mp4", "seconds": 371.32}, "en": {"title": "How does rain fall from the sky?", "kind": "An imagined story · Science and reflection", "summary": "Yassin listens to the rain from home and learns with his mom how water vapor becomes clouds and raindrops.", "file": "how-rain-en.mp4", "seconds": 380.96}},
    {"id": "how-stars", "art": "how-stars.svg", "sources": [["science", null, "https://science.nasa.gov/universe/stars/", {"ar": "ناسا: النجوم", "en": "NASA: Stars"}], ["science", null, "https://starchild.gsfc.nasa.gov/docs/StarChild/questions/question13.html", {"ar": "ناسا للأطفال: إيه اللي بيخلّي النجوم تنوّر؟", "en": "NASA StarChild: What makes stars shine?"}], ["quran", "6:97", "https://quran.com/6/97", {"ar": "سورة الأنعام", "en": "Surah Al-An’am"}]], "section": "how", "ar": {"title": "ليه النجوم بتنور؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "مروان بيشوف نقط نور على سقف القاعة، وبيسأل عمّه النور في النجوم الحقيقية بييجي منين.", "file": "how-stars-ar.mp4", "seconds": 349.44}, "en": {"title": "Why do stars shine?", "kind": "An imagined story · Science and reflection", "summary": "Marwan sees points of light on a ceiling and asks his uncle where real starlight comes from.", "file": "how-stars-en.mp4", "seconds": 393.8}},
    {"id": "how-camel", "art": "how-camel.svg", "sources": [["science", null, "https://animals.sandiegozoo.org/animals/camel", {"ar": "حديقة حيوان سان دييغو: الجمل", "en": "San Diego Zoo: Camel"}], ["science", null, "https://www.nhm.ac.uk/discover/how-do-camels-survive-in-deserts.html", {"ar": "متحف التاريخ الطبيعي: إزاي الجمال بتعيش في الصحرا؟", "en": "Natural History Museum: How do camels survive in deserts?"}], ["quran", "88:17", "https://quran.com/88/17", {"ar": "سورة الغاشية", "en": "Surah Al-Ghashiyah"}]], "section": "how", "ar": {"title": "إزاي الجمل بيستحمل العطش؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "تميم وأخته بيتأملوا رسمة جمل، وبيعرفوا إزاي جسمه بيحافظ على الميّة في الجو الجاف.", "file": "how-camel-ar.mp4", "seconds": 359.88}, "en": {"title": "How does a camel go so long without a drink?", "kind": "An imagined story · Science and reflection", "summary": "Tamim and his sister look at a picture of a camel and learn how its body saves water in dry places.", "file": "how-camel-en.mp4", "seconds": 355.8}},
    {"id": "how-heart", "art": "how-heart.svg", "sources": [["science", null, "https://www.nhlbi.nih.gov/health/heart/heart-beats", {"ar": "المعهد القومي للقلب والرئة والدم: إزاي القلب بيدقّ؟", "en": "NHLBI: How the heart beats"}], ["science", null, "https://www.harvardhealth.org/blog/how-does-sleep-affect-your-heart-rate-2021012921846", {"ar": "هارفارد هيلث: النبض أثناء النوم", "en": "Harvard Health: Heart rate during sleep"}], ["quran", "25:47", "https://quran.com/25/47", {"ar": "سورة الفرقان", "en": "Surah Al-Furqan"}]], "section": "how", "ar": {"title": "إزاي القلب بيفضل شغّال وإحنا نايمين؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "ليلى بتسمع خبطتين على الباب قبل النوم، وبتسأل بابا مين بيفكّر القلب يدقّ وإحنا نايمين.", "file": "how-heart-ar.mp4", "seconds": 327.24}, "en": {"title": "How does the heart keep working while we sleep?", "kind": "An imagined story · Science and reflection", "summary": "Two knocks at the door before bedtime make Layla wonder what keeps her heart beating while she sleeps.", "file": "how-heart-en.mp4", "seconds": 362.28}},
    {"id": "how-baby", "art": "how-baby.svg", "sources": [["science", null, "https://medlineplus.gov/ency/article/002398.htm", {"ar": "ميدلاين بلس: نمو الطفل قبل الولادة", "en": "MedlinePlus: Fetal development"}], ["science", null, "https://my.clevelandclinic.org/health/body/22337-placenta", {"ar": "كليفلاند كلينك: وظيفة المشيمة", "en": "Cleveland Clinic: How the placenta works"}], ["quran", "39:6", "https://quran.com/39/6", {"ar": "سورة الزمر", "en": "Surah Az-Zumar"}]], "section": "how", "ar": {"title": "إزاي الطفل بيكبر قبل ما يتولد؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "سلمى بترسم نجمة على كارت لطفل لسه ما اتولدش، وبتعرف من ماما إزاي الطفل بينمو في الرحم.", "file": "how-baby-ar.mp4", "seconds": 341.44}, "en": {"title": "How does a baby grow before it's born?", "kind": "An imagined story · Science and reflection", "summary": "Salma draws a star on a card for a baby in her family and learns how a baby grows in the womb.", "file": "how-baby-en.mp4", "seconds": 363.72}},
    {"id": "how-fingerprints", "art": "how-fingerprints.svg", "sources": [["science", null, "https://medlineplus.gov/genetics/understanding/traits/fingerprints/", {"ar": "ميدلاين بلس: الجينات وبصمات الصوابع", "en": "MedlinePlus: Genetics and fingerprints"}], ["science", null, "https://wstwinregistry.org/twin-faqs/identical-fingerprints/", {"ar": "سجلّ التوائم بولاية واشنطن: بصمات التوائم", "en": "Washington State Twin Registry: Twin fingerprints"}], ["quran", "95:4", "https://quran.com/95/4", {"ar": "سورة التين", "en": "Surah At-Tin"}]], "section": "how", "ar": {"title": "ليه بصمات الصوابع بتختلف؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "يونس وجدّته بيتأملوا خطوط مرسومة وبيكتشفوا إزاي الاختلافات الصغيرة بتظهر في بصمات الصوابع.", "file": "how-fingerprints-ar.mp4", "seconds": 349.48}, "en": {"title": "Why are fingerprints different?", "kind": "An imagined story · Science and reflection", "summary": "Younes and his grandmother look at drawn patterns and learn why the tiny details of fingerprints differ.", "file": "how-fingerprints-en.mp4", "seconds": 377.76}},
    {"id": "how-migration", "art": "how-migration.svg", "sources": [["science", null, "https://www.allaboutbirds.org/news/the-basics-migration-navigation/", {"ar": "مختبر كورنيل: إزاي الطيور بتعرف الطريق؟", "en": "Cornell Lab: How migrating birds find their way"}], ["science", null, "https://www.allaboutbirds.org/news/the-basics-how-why-and-where-of-bird-migration/", {"ar": "مختبر كورنيل: أساسيات هجرة الطيور", "en": "Cornell Lab: The basics of bird migration"}], ["quran", "67:19", "https://quran.com/67/19", {"ar": "سورة الملك", "en": "Surah Al-Mulk"}]], "section": "how", "ar": {"title": "إزاي الطيور المهاجرة بتعرف طريقها؟", "kind": "حكاية من الخيال · علم وتأمّل", "summary": "ندى وخالتها بيرسموا طريق بين بحيرتين وبيتعرفوا على العلامات اللي بتساعد الطيور في الهجرة.", "file": "how-migration-ar.mp4", "seconds": 359.16}, "en": {"title": "How do migrating birds find their way?", "kind": "An imagined story · Science and reflection", "summary": "Nada and her aunt draw a route between two lakes and learn what clues help birds find their way.", "file": "how-migration-en.mp4", "seconds": 374.96}},
    {"id": "body-lungs", "art": "body-lungs.svg", "sources": [["science", null, "https://www.nhlbi.nih.gov/health/lungs/respiratory-system", {"ar": "المعهد القومي للقلب والرئة والدم: الجهاز التنفسي", "en": "NHLBI: The respiratory system"}], ["science", null, "https://www.nhlbi.nih.gov/health/lungs/breathing-benefits", {"ar": "المعهد القومي للقلب والرئة والدم: التنفّس وتبادل الغازات", "en": "NHLBI: What breathing does for the body"}], ["science", null, "https://www.nhlbi.nih.gov/health/lungs/body-controls-breathing", {"ar": "المعهد القومي للقلب والرئة والدم: إزاي الجسم بيتحكم في التنفّس", "en": "NHLBI: How your body controls breathing"}], ["science", null, "https://kidshealth.org/en/kids/lungs.html?WT.ac=ctg", {"ar": "كيدز هيلث: الرئتين والجهاز التنفسي", "en": "KidsHealth: Lungs and respiratory system"}]], "section": "body", "ar": {"title": "الرئتين بتشتغل إزاي؟", "kind": "حكاية من الخيال · جسمك", "summary": "هَنا وخالها بيقلبوا رسمة شجرة علشان يتخيّلوا طريق الهوا جوّه الرئتين ويعرفوا إزاي الأكسجين بيوصل للدم.", "file": "body-lungs-ar.mp4", "seconds": 343.64}, "en": {"title": "How Do Your Lungs Work?", "kind": "An imagined story · Your Body", "summary": "Hana and her uncle turn a tree drawing upside down to picture the airways and learn how oxygen gets into the blood.", "file": "body-lungs-en.mp4", "seconds": 367.96}},
    {"id": "body-heart", "art": "body-heart.svg", "sources": [["science", null, "https://www.nhlbi.nih.gov/health/heart/blood-flow", {"ar": "المعهد القومي للقلب والرئة والدم: تدفّق الدم", "en": "NHLBI: How blood flows through the heart"}], ["science", null, "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy", {"ar": "أوبن ستاكس: تركيب القلب", "en": "OpenStax: Heart anatomy"}], ["science", null, "https://www.chop.edu/pages/how-normal-heart-works", {"ar": "مستشفى الأطفال في فيلادلفيا: إزاي القلب بيشتغل؟", "en": "Children’s Hospital of Philadelphia: How the heart works"}]], "section": "body", "ar": {"title": "القلب بيوصّل الدم إزاي؟", "kind": "حكاية من الخيال · جسمك", "summary": "عُمَر وخالته بيرسموا طريقين من الورق، وبيتتبّعوا رحلة الدم من القلب للرئتين ولباقي الجسم.", "file": "body-heart-ar.mp4", "seconds": 350.109}, "en": {"title": "How Does the Heart Pump Blood?", "kind": "An imagined story · Your Body", "summary": "Omar and his aunt make two loops from a strip of paper and trace how the heart sends blood to the lungs and the rest of the body.", "file": "body-heart-en.mp4", "seconds": 360.4}},
    {"id": "body-brain", "art": "body-brain.svg", "sources": [["science", null, "https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-know-your-brain", {"ar": "المعهد القومي للاضطرابات العصبية: اتعرّف على الدماغ", "en": "NINDS: Know your brain"}], ["science", null, "https://kidshealth.org/en/parents/nervous-system.html", {"ar": "كيدز هيلث: الدماغ والجهاز العصبي", "en": "KidsHealth: The brain and nervous system"}]], "section": "body", "ar": {"title": "الدماغ بيشتغل إزاي؟", "kind": "حكاية من الخيال · جسمك", "summary": "ريم بتحس بملمس شال ناعم، وبتعرف مع جدّها إزاي الدماغ بيستقبل الإشارات وبيساعدنا نتحرّك ونفتكر.", "file": "body-brain-ar.mp4", "seconds": 334.0}, "en": {"title": "How Does the Brain Work?", "kind": "An imagined story · Your Body", "summary": "Reem finds a soft scarf and learns with her grandfather how the brain receives signals and helps us move and remember.", "file": "body-brain-en.mp4", "seconds": 377.08}}
  ];
  const SECTIONS = ['why','how','body'];
  const I18N = {
    ar:{body:'جسمك',bodyNote:'حكايات هادية عن أعضاء جسمك وإزاي بتشتغل.',how:'إزاي؟',howNote:'حكايات من الخيال فيها علم بسيط وتأمّل في خلق ربنا.',why:'لماذا؟',whyNote:'حكايات من الخيال عن أسئلة بنسألها كل يوم.',home:'إيلاف كيدز', prophets:'قصص الأنبياء', kicker:'حكايات صوتية قبل النوم', title:'ريح قلبك', intro:'حكايات هادية من حياة الأنبياء والسيرة والصحابة، بصوت مصري.', library:'مكتبة الحكايات', all:'الكل', saved:'المفضلة', filter:'عرض الحكايات', empty:'لسه مافيش حكايات في المفضلة. دوس على القلب جنب الحكاية عشان تحفظها.', store:'المفضلة بتتحفظ في نفس المتصفح بس.', sessionStore:'المفضلة هتفضل موجودة طول ما الصفحة مفتوحة.', footer:'فيديوهات قصص الأنبياء', player:'المشغّل المصغّر', close:'ارجع للمكتبة', seek:'موضع التشغيل', back:'ارجع ١٥ ثانية', forward:'قدّم ١٥ ثانية', progress:'تقدّم الحكاية', timer:'مؤقت إيقاف الصوت', timerGroup:'اختيار مدة المؤقت', minutes:['مقفول','٥ دقايق','١٠ دقايق','١٥ دقيقة','٣٠ دقيقة','٤٥ دقيقة','ساعة'], armed:'المؤقت شغّال', pending:'المؤقت هيبدأ لما تشغّل الحكاية.', sleepQuestion:'عايز تنام إمتى؟', sleepNote:'اختار بعد قد إيه الصوت يقف. العدّ يبدأ لما تشغّل حكاية.', stopped:'الصوت وقف بالمؤقت.', finished:'الحكاية خلصت.', next:'شغّل الحكاية الجاية من زر التشغيل.', source:'مصادر الحكاية', transcript:'اقرا الحكاية', book:'صحيح البخاري', muslim:'صحيح مسلم', play:'شغّل', pause:'وقّف مؤقتًا:', save:'احفظ في المفضلة:', unsave:'شيل من المفضلة:', audioError:'ما قدرناش نشغّل الصوت. جرّب تاني.'},
    en:{body:'Your Body',bodyNote:'Gentle stories about the organs in your body and how they work.',how:'How?',howNote:'Imagined stories that explore simple science and reflect on Allah’s creation.',why:'Why?',whyNote:'Imagined stories about questions we ask every day.',home:'Elaf Kids', prophets:'Prophet Stories', kicker:'Bedtime audio stories', title:'Reyah Qalbak', intro:'Gentle stories from the lives of the prophets, the Seerah, and the Companions.', library:'Story library', all:'All stories', saved:'Favorites', filter:'Filter stories', empty:'No favorites yet. Tap the heart next to a story to save it.', store:'Favorites are saved only in this browser.', sessionStore:'Favorites will stay until you close this page.', footer:'Prophet Stories videos', player:'Mini player', close:'Back to the library', seek:'Playback position', back:'Back 15 seconds', forward:'Forward 15 seconds', progress:'Story progress', timer:'Sleep timer', timerGroup:'Choose a sleep timer', minutes:['Off','5 min','10 min','15 min','30 min','45 min','1 hour'], armed:'Sleep timer is on', pending:'The timer will start when you press Play.', sleepQuestion:'When do you want to sleep?', sleepNote:'Choose when the sound should stop. The timer starts when you press Play.', stopped:'The sleep timer paused the story.', finished:'The story is finished.', next:'Tap play to start the next story.', source:'Story sources', transcript:'Read the story', book:'Sahih al-Bukhari', muslim:'Sahih Muslim', play:'Play', pause:'Pause', save:'Add to favorites:', unsave:'Remove from favorites:', audioError:'Audio could not play. Try again.'}
  };
  const available = (code) => EPISODES.every(ep => ep[code]?.file && ep[code]?.seconds >= 300);
  const key = 'ek-reya-favorites-v1';
  let canStore = true, saved = new Set();
  try { const stored = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(stored)) saved = new Set(stored); } catch { canStore = false; }
  let lang = null, current = null, detail = null, onlySaved = false, sleeper = null, ticker = null, deadline = 0, sleepMin = 0, timerStatus = '', opener = null, queue = [], sleepStopped = false;
  const position = new Map(), clock = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2,'0')}`;
  const t = () => I18N[lang || 'ar'];
  const byId = (id) => EPISODES.find(ep => ep.id === id);
  const posKey = (ep) => `${lang}/${ep.id}`;
  function playLabel(btn, on, title) { btn.textContent = on ? 'Ⅱ' : '▶'; btn.setAttribute('aria-label', `${on ? t().pause : t().play} ${title}`); }
  function localize() {
    for(const section of SECTIONS){
      $(`${section}-title`).textContent=$(`${section}-jump`).textContent=t()[section];
      $(`${section}-note`).textContent=t()[`${section}Note`];
    }
    for(const [id, k] of Object.entries({kicker:'kicker',title:'title',intro:'intro',library:'library',all:'all',saved:'saved',empty:'empty',prophets:'prophets','timer-label':'timer','source-label':'source','transcript-label':'transcript'})) $(id).textContent = t()[k];
    document.querySelector('.rq-home').lastChild.textContent = t().home;
    $('footer').querySelector('a').textContent = t().footer;
    $('store').textContent = canStore ? t().store : t().sessionStore;
    for(const [id, k] of Object.entries({mini:'player',close:'close',seek:'seek',back:'back',forward:'forward',progress:'progress',timer:'timerGroup'})) $(id).setAttribute('aria-label',t()[k]);
    document.querySelector('.rq-filters').setAttribute('aria-label',t().filter);
    $('sleep-question').textContent=t().sleepQuestion; $('sleep-note').textContent=t().sleepNote; $('sleep-note-en').hidden=lang!==null;
    $('sleep-question-en').hidden=lang!==null; $('sleep-question').lang=lang||'ar';
    const initial=['من غير مؤقت / Off', ...I18N.en.minutes.slice(1)];
    [...$('entry-timer').children].forEach((b,i)=>{b.textContent=lang?t().minutes[i]:initial[i];b.dir=lang==='en'||(!lang&&i>0)?'ltr':'rtl';b.setAttribute('aria-label',lang?t().minutes[i]:`${I18N.ar.minutes[i]} / ${I18N.en.minutes[i]}`);});
    [...$('timer').children].forEach((b,i) => b.textContent=t().minutes[i]);
    paintTimer();
  }
  function save(ep) {
    if (saved.has(ep.id)) saved.delete(ep.id); else saved.add(ep.id);
    if (canStore) try {localStorage.setItem(key,JSON.stringify([...saved]));} catch {canStore=false;}
    $('store').textContent=canStore?t().store:t().sessionStore;
    renderRows();
    const button = $('library-section').querySelector(`[data-favorite="${ep.id}"]`);
    (button || $('saved')).focus({preventScroll:true});
  }
  function orderedEpisodes() {
    return [...EPISODES.filter(ep=>!ep.section),...SECTIONS.flatMap(section=>EPISODES.filter(ep=>ep.section===section))];
  }
  function renderRows() {
    const box=$('rows'); box.replaceChildren();
    $('all').setAttribute('aria-pressed', String(!onlySaved));
    $('saved').setAttribute('aria-pressed', String(onlySaved));
    const rows=orderedEpisodes().filter(ep => ep[lang] && (!onlySaved || saved.has(ep.id)));
    for(const section of SECTIONS){
      $(`${section}-rows`).replaceChildren();
      const hide=!rows.some(ep=>ep.section===section);
      $(`${section}-section`).hidden=$(`${section}-jump`).hidden=hide;
    }
    $('empty').hidden=rows.length!==0;
    for(const ep of rows) {
      const d=ep[lang], row=document.createElement('article'); row.className='rq-row'; row.dataset.episode=ep.id; row.setAttribute('aria-label',d.title);
      const img=document.createElement('img'); img.src=`reya-qalbak/${ep.art}`; img.alt=''; img.width=64; img.height=64;
      const meta=document.createElement('div'); const name=document.createElement('button'); name.type='button'; name.className='rq-title'; name.textContent=d.title; name.addEventListener('click', () => openDetail(ep,name));
      const sub=document.createElement('p'); sub.className='rq-meta'; sub.append(`${d.kind} · `); const len=document.createElement('bdi'); len.dir='ltr'; len.textContent=clock(Math.round(d.seconds)); sub.append(len); meta.append(name,sub);
      const actions=document.createElement('div'); actions.className='rq-actions'; const play=document.createElement('button'); play.type='button'; play.className='rq-round rq-play'; play.dataset.play=ep.id; playLabel(play,current===ep&&!audio.paused,d.title); play.addEventListener('click',()=>toggle(ep));
      const favorite=document.createElement('button'); favorite.type='button'; favorite.className='rq-round'; favorite.dataset.favorite=ep.id; const on=saved.has(ep.id); favorite.textContent=on?'♥':'♡'; favorite.setAttribute('aria-pressed',String(on)); favorite.setAttribute('aria-label',`${on?t().unsave:t().save} ${d.title}`); favorite.addEventListener('click',()=>save(ep));
      actions.append(play,favorite); row.append(img,meta,actions); (ep.section?$(`${ep.section}-rows`):box).append(row);
    }
  }
  function setLanguage(code) {
    if(!available(code)) return;
    lang=code; onlySaved=false;
    document.documentElement.lang=lang; document.documentElement.dir=lang==='ar'?'rtl':'ltr'; localize();
    $('choices').hidden=true; $('switch').hidden=false; $('library-section').hidden=false; $('footer').hidden=false;
    renderRows(); $('library').tabIndex=-1; $('library').focus();
  }
  function changeLanguage() {
    if (current) {position.set(posKey(current),audio.currentTime); audio.pause();}
    if (dialog.open) dialog.close();
    current=null; detail=null; queue=[]; audio.removeAttribute('src'); audio.load(); lang=null; onlySaved=false;
    $('mini').hidden=true; $('library-section').hidden=true; $('footer').hidden=true; $('switch').hidden=true; $('choices').hidden=false; $('message').hidden=true;
    document.documentElement.lang='ar'; document.documentElement.dir='rtl'; localize(); $('intro').textContent='حكايات هادية من حياة الأنبياء والسيرة والصحابة.';
    $('choose-title').tabIndex=-1; $('choose-title').focus();
  }
  function setEpisode(ep) {
    if(ep===current) return;
    if(current){position.set(posKey(current),audio.currentTime);audio.pause();}
    current=ep;
    audio.src=`reya-qalbak/${ep[lang].file}`;
    draw();
  }
  function showError(text) { $('message').textContent=text; $('message').hidden=false; }
  function startPlayback(ep, automatic=false) {
    setEpisode(ep); $('message').hidden=true;
    if (audio.ended) {audio.currentTime=0; position.delete(posKey(ep));}
    const thisLang=lang;
    audio.play().catch(err=>{if(err.name!=='AbortError'&&current===ep&&lang===thisLang) showError(automatic&&err.name==='NotAllowedError'?t().next:t().audioError);});
  }
  function toggle(ep) {
    if (!ep?.[lang]) return;
    if (ep===current && !audio.paused && !audio.ended) {audio.pause();draw();return;}
    sleepStopped=false;
    if (ep!==current || !queue.includes(ep) || audio.ended) queue=orderedEpisodes().filter(x=>x[lang]&&(!onlySaved||!saved.has(ep.id)||saved.has(x.id)));
    startPlayback(ep);
  }
  function openDetail(ep, from) {
    detail=ep; showDetail(ep); opener=from; dialog.showModal(); dialog.scrollTop=0; draw();
  }
  function showDetail(ep) {
    const d=ep[lang]; $('detail-title').textContent=d.title; $('summary').textContent=d.summary;
    $('art').src=`reya-qalbak/${ep.art}`;
    const extras={bilal:[['bukhari','3754']], 'abu-umayr':[['bukhari','6129'],['muslim','2150']], kab:[['quran','9:118–119','https://quran.com/9/118-119']], hunayn:[['muslim','1059a']], 'two-smiles':[['muslim','2396'],['bukhari','3683']], 'childhood-memories':[['bukhari','5845']], 'abu-talha':[['quran','3:92','https://quran.com/3/92',{ar:'سورة آل عمران',en:'Surah Ali Imran'}],['muslim','998a']]};
    const refs=ep.sources||[[ep.refBook||'bukhari',ep.n,ep.ref],...(extras[ep.id]||[])];
    const sources=$('source-links'); sources.replaceChildren(); sources.closest('details').open=false;
    for(const [book,n,url,label] of refs){const li=document.createElement('li'), a=document.createElement('a'); a.href=url||`https://sunnah.com/${book}:${n}`;a.target='_blank';a.rel='noopener noreferrer'; a.textContent=label?.[lang]||(book==='bukhari'?t().book:book==='muslim'?t().muslim:(lang==='ar'?'سورة التوبة':'Surah At-Tawbah'));if(n){const number=document.createElement('bdi');number.dir='ltr';number.textContent=n;a.append(' ',number);}li.append(a);sources.append(li);}
    const blocks=(typeof REYAH_TRANSCRIPTS==='object'?REYAH_TRANSCRIPTS[ep.id]?.[lang]:null)||[];
    $('transcript').hidden=blocks.length===0; $('transcript').open=false; const dest=$('transcript-body'); dest.replaceChildren();
    for(const text of blocks){const para=document.createElement('p'); para.textContent=text;dest.append(para);}
    paintTimer();
  }
  function draw() {
    if(!lang) return;
    const panel=detail?.[lang];
    if(panel){
      const active=detail===current, dTime=active?(audio.currentTime||0):(position.get(posKey(detail))||0), dLen=active&&Number.isFinite(audio.duration)?audio.duration:panel.seconds;
      const stamp=`${clock(Math.floor(dTime))} / ${clock(Math.round(dLen))}`;
      playLabel($('detail-play'),active&&!audio.paused&&!audio.ended,panel.title);
      $('time').textContent=stamp; seek.max=dLen; seek.value=dTime; seek.disabled=!active||!Number.isFinite(audio.duration); seek.setAttribute('aria-valuetext',stamp);
      $('forward').disabled=seek.disabled; $('back').disabled=seek.disabled;
    }
    if(!current) return;
    const d=current[lang], playing=!audio.paused && !audio.ended;
    const length=Number.isFinite(audio.duration)?audio.duration:d.seconds, elapsed=audio.currentTime||0;
    const stamp=`${clock(Math.min(Math.round(length),Math.floor(elapsed)))} / ${clock(Math.round(length))}`;
    const label=$('mini-title'); label.textContent=d.title; label.setAttribute('aria-label',d.title);
    playLabel($('mini-play'),playing,d.title);
    $('mini-time').textContent=stamp;
    $('progress').max=length; $('progress').value=elapsed;
    for(const b of $('library-section').querySelectorAll('[data-play]')) {const ep=byId(b.dataset.play);playLabel(b,ep===current&&playing,ep[lang].title);}
  }
  function jump(second) { if (Number.isFinite(audio.duration)) {audio.currentTime=Math.min(audio.duration,Math.max(0,second));draw();} }
  function paintTimer() {
    const remaining=deadline?clock(Math.max(0,Math.ceil((deadline-Date.now())/1000))):'';
    const words=timerStatus?t()[timerStatus]:'';
    const entryStatus=$('entry-timer-status'), englishStatus=$('entry-timer-status-en');
    if(entryStatus.textContent!==words) entryStatus.textContent=words;
    englishStatus.hidden=Boolean(lang||!timerStatus);const englishWords=timerStatus?I18N.en[timerStatus]:'';if(englishStatus.textContent!==englishWords)englishStatus.textContent=englishWords;
    if($('timer-status').textContent!==words) $('timer-status').textContent=words;
    $('entry-timer-clock').textContent=remaining; $('timer-clock').textContent=remaining;
    for(const group of [$('timer'),$('entry-timer')]) for(const b of group.children) b.setAttribute('aria-pressed',String(+b.dataset.min===sleepMin));
  }
  function clearTimer() {
    if(sleeper!==null)clearTimeout(sleeper); if(ticker!==null)clearInterval(ticker);
    sleeper=null; ticker=null; deadline=0;
  }
  function expireTimer() {
    if(!deadline)return;
    sleepStopped=true; clearTimer(); sleepMin=0; timerStatus='stopped'; audio.pause(); paintTimer();
  }
  function startSleepClock() {
    if(!sleepMin||deadline)return;
    const ms=sleepMin*60000; deadline=Date.now()+ms; timerStatus='armed';
    sleeper=setTimeout(expireTimer,ms);
    ticker=setInterval(()=>{if(deadline&&Date.now()>=deadline)expireTimer();else paintTimer();},1000);
    paintTimer();
  }
  function setTimer(minutes) {
    clearTimer(); sleepMin=minutes; timerStatus=minutes?'pending':'';
    if(minutes&&!audio.paused&&!audio.ended)startSleepClock();
    paintTimer();
  }
  for(const b of $('choices').querySelectorAll('[data-language]')) {
    const code=b.dataset.language; b.disabled=!available(code);
    b.addEventListener('click',()=>setLanguage(code));
  }
  if(!available('en')||!available('ar')) { $('unavailable').hidden=false; $('unavailable').textContent='اللغة غير المتاحة لسه بتتجهز. / An unavailable language is still being prepared.'; }
  $('switch').addEventListener('click',changeLanguage);
  $('all').addEventListener('click',()=>{onlySaved=false;renderRows();});
  $('saved').addEventListener('click',()=>{onlySaved=true;renderRows();});
  for(const section of SECTIONS) $(`${section}-jump`).addEventListener('click',e=>{
    e.preventDefault(); const title=$(`${section}-title`); title.focus({preventScroll:true}); title.scrollIntoView({block:'start'});
  });
  $('mini-play').addEventListener('click',()=>toggle(current));
  $('detail-play').addEventListener('click',()=>toggle(detail));
  $('mini-title').addEventListener('click',()=>{if(current)openDetail(current,$('mini-title'));});
  $('close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>opener?.isConnected&&opener.focus({preventScroll:true}));
  $('forward').addEventListener('click',()=>jump(audio.currentTime+15)); $('back').addEventListener('click',()=>jump(audio.currentTime-15));
  seek.addEventListener('input',()=>jump(+seek.value));
  for(const g of [$('timer'),$('entry-timer')])g.addEventListener('click',e=>{const b=e.target.closest('[data-min]');if(b)setTimer(+b.dataset.min);});
  audio.addEventListener('loadedmetadata',()=>{if(current&&lang){const p=position.get(posKey(current)); if(p>0&&p<audio.duration-1) jump(p); draw();}});
  audio.addEventListener('playing',()=>{if(deadline&&Date.now()>=deadline)expireTimer(); if(sleepStopped){audio.pause();return;} startSleepClock(); $('mini').hidden=false; draw();});
  for(const event of ['pause','seeked','timeupdate']) audio.addEventListener(event,draw);
  audio.addEventListener('ended',()=>{
    if(!current||!lang||!audio.ended) return;
    if(deadline&&Date.now()>=deadline)expireTimer();
    const previous=current, index=queue.indexOf(current), next=index>=0?queue[index+1]:null;
    position.delete(posKey(previous));
    if(next&&!sleepStopped){
      if(dialog.open&&detail===previous){detail=next;showDetail(next);dialog.scrollTop=0;}
      position.delete(posKey(next)); startPlayback(next,true); return;
    }
    if(!sleepStopped){setTimer(0);timerStatus='finished';paintTimer();}
    draw();
  });
  audio.addEventListener('error',()=>{if(current&&lang)showError(t().audioError);});
  localize();
})();
