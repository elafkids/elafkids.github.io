// Elaf Kids video catalog
const VIDEOS = [
  {
    id: "doctor",
    series: "elaf-adventures", season: 1, ep: 4,
    title: "إيلاف الدكتورة الشطورة",
    desc: "إيلاف بتحلم تبقى دكتورة لما تكبر، وبتحقق حلمها بالمذاكرة وحب الخير. حدوتة عن الطموح قبل النوم.",
    src: "videos/doctor.mp4",
    short: "shorts/doctor-short.mp4",
    thumb: "thumbs/doctor.jpg",
    dur: "3:57",
    cat: "قصص إيلاف",
    badge: "جديد",
    age: "٣-٦ سنوات",
    views: 64,
    published: "2026-12-03"
  },
  {
    id: "moon",
    series: "elaf-adventures", season: 1, ep: 1,
    title: "إيلاف وسر القمر المختفي",
    desc: "أطول حدوتة! خمس مغامرات مع إيلاف وهي بتدور على القمر المختفي مع أصحابها.",
    src: "videos/moon.mp4",
    short: "shorts/moon-short.mp4",
    thumb: "thumbs/moon.jpg",
    dur: "13:32",
    cat: "قصص إيلاف",
    badge: "جديد",
    age: "٣-٧ سنوات",
    views: 112,
    published: "2026-12-03"
  },
  {
    id: "magic-city",
    series: "elaf-adventures", season: 1, ep: 3,
    title: "إيلاف ومدينة الألعاب السحرية",
    desc: "إيلاف بتزور مدينة الألعاب السحرية وتعيش مغامرة مليانة ألوان ومرح.",
    src: "videos/magic-city.mp4",
    short: "shorts/magic-city-short.mp4",
    thumb: "thumbs/magic-city.jpg",
    dur: "3:58",
    cat: "قصص إيلاف",
    age: "٣-٦ سنوات",
    views: 38,
    published: "2026-12-03"
  },
  {
    id: "rabbit",
    series: "elaf-adventures", season: 1, ep: 2,
    title: "إيلاف والأرنب اللي مش بيسمع الكلام",
    desc: "الأرنب مش بيسمع الكلام، وإيلاف بتعلمه درس حلو عن السمع والطاعة بحب.",
    src: "videos/rabbit.mp4",
    short: "shorts/rabbit-short.mp4",
    thumb: "thumbs/rabbit.jpg",
    dur: "3:40",
    cat: "قصص إيلاف",
    age: "٢-٥ سنوات",
    views: 45,
    published: "2026-12-03"
  },
  {
    id: "prophet-adam",
    series: "prophets", season: 1, ep: 1,
    title: "قصة سيدنا آدم عليه السلام",
    desc: "النهارده هنحكي قصة أول إنسان خلقه الله، سيدنا آدم عليه السلام.",
    src: "videos/prophet-adam.mp4",
    short: "videos/prophet-adam.mp4",
    thumb: "thumbs/prophet-adam.jpg",
    dur: "2:51",
    cat: "قصص الأنبياء",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "prophet-idris",
    series: "prophets", season: 1, ep: 2,
    title: "قصة سيدنا إدريس عليه السلام",
    desc: "نبي كريم وصفه القرآن بالصدّيق والصابر.",
    src: "videos/prophet-idris.mp4",
    short: "videos/prophet-idris.mp4",
    thumb: "thumbs/prophet-idris.jpg",
    dur: "0:58",
    cat: "قصص الأنبياء",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "prophet-nuh",
    series: "prophets", season: 1, ep: 3,
    title: "قصة سيدنا نوح عليه السلام",
    desc: "قصة نبي صبر ألف سنة إلا خمسين عاماً على دعوة قومه.",
    src: "videos/prophet-nuh.mp4",
    short: "videos/prophet-nuh.mp4",
    thumb: "thumbs/prophet-nuh.jpg",
    dur: "2:50",
    cat: "قصص الأنبياء",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "prophet-hud",
    series: "prophets", season: 1, ep: 4,
    title: "قصة سيدنا هود عليه السلام",
    desc: "قصة نبي أرسله الله لقوم عاد الأقوياء.",
    src: "videos/prophet-hud.mp4",
    short: "videos/prophet-hud.mp4",
    thumb: "thumbs/prophet-hud.jpg",
    dur: "2:04",
    cat: "قصص الأنبياء",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "alphabet-az",
    title: "الحروف الإنجليزية من A إلى Z",
    desc: "نتعلم حروف الإنجليزي من A لحد Z مع الأمثلة والصوت.",
    src: "videos/alphabet-az.mp4",
    short: "videos/alphabet-az.mp4",
    thumb: "thumbs/alphabet-az.jpg",
    dur: "4:03",
    cat: "تعليم الإنجليزية",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "song-sahbetha",
    title: "إيلاف وصحبتها",
    desc: "أغنية حلوة عن إيلاف وصحابها.",
    src: "videos/song-sahbetha.mp4",
    short: "videos/song-sahbetha.mp4",
    thumb: "thumbs/song-sahbetha.jpg",
    dur: "1:57",
    cat: "أغاني أطفال",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "sleep-star",
    title: "النجمة الصغيرة اللي خافت من الضلمة",
    desc: "حدوتة قبل النوم عن نجمة صغيرة بتتغلب على خوفها من الضلمة.",
    src: "videos/sleep-star.mp4",
    short: "videos/sleep-star.mp4",
    thumb: "thumbs/sleep-star.jpg",
    dur: "1:13",
    cat: "قصص قبل النوم",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "sleep-teddy",
    title: "الدبدوب اللي مش عايز ينام",
    desc: "حدوتة قبل النوم عن دبدوب مش بيحب النوم.",
    src: "videos/sleep-teddy.mp4",
    short: "videos/sleep-teddy.mp4",
    thumb: "thumbs/sleep-teddy.jpg",
    dur: "1:10",
    cat: "قصص قبل النوم",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "sleep-train",
    title: "قطار الأحلام",
    desc: "رحلة سحرية في قطار الأحلام قبل النوم.",
    src: "videos/sleep-train.mp4",
    short: "videos/sleep-train.mp4",
    thumb: "thumbs/sleep-train.jpg",
    dur: "1:12",
    cat: "قصص قبل النوم",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "song-cleanup",
    title: "أغنية الترتيب",
    desc: "أغنية بتعلمنا نرتب ألعابنا وأوضتنا.",
    src: "videos/song-cleanup.mp4",
    short: "videos/song-cleanup.mp4",
    thumb: "thumbs/song-cleanup.jpg",
    dur: "1:12",
    cat: "أغاني أطفال",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "adv-sea",
    title: "إيلاف ومغامرة تحت البحر",
    desc: "إيلاف بتغوص في مغامرة حلوة تحت البحر.",
    src: "videos/adv-sea.mp4",
    short: "videos/adv-sea.mp4",
    thumb: "thumbs/adv-sea.jpg",
    dur: "0:53",
    cat: "مغامرات",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "adv-space",
    title: "إيلاف ورحلة للقمر",
    desc: "إيلاف بتسافر في رحلة للقمر.",
    src: "videos/adv-space.mp4",
    short: "videos/adv-space.mp4",
    thumb: "thumbs/adv-space.jpg",
    dur: "0:57",
    cat: "مغامرات",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "song-colors",
    title: "أغنية الألوان",
    desc: "أغنية بتعلمنا الألوان بشكل ممتع.",
    src: "videos/song-colors.mp4",
    short: "videos/song-colors.mp4",
    thumb: "thumbs/song-colors.jpg",
    dur: "1:28",
    cat: "أغاني أطفال",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "adv-forest",
    title: "إيلاف وكنز الغابة",
    desc: "إيلاف بتدور على كنز الغابة.",
    src: "videos/adv-forest.mp4",
    short: "videos/adv-forest.mp4",
    thumb: "thumbs/adv-forest.jpg",
    dur: "0:54",
    cat: "مغامرات",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "draw-cat",
    title: "نرسم قطة خطوة بخطوة",
    desc: "نرسم قطة حلوة معاً خطوة بخطوة.",
    src: "videos/draw-cat.mp4",
    short: "videos/draw-cat.mp4",
    thumb: "thumbs/draw-cat.jpg",
    dur: "0:57",
    cat: "رسم وتلوين",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "draw-house",
    title: "نرسم بيت حلو",
    desc: "نرسم بيت حلو معاً خطوة بخطوة.",
    src: "videos/draw-house.mp4",
    short: "videos/draw-house.mp4",
    thumb: "thumbs/draw-house.jpg",
    dur: "0:52",
    cat: "رسم وتلوين",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "draw-butterfly",
    title: "نرسم فراشة ملونة",
    desc: "نرسم فراشة ملونة معاً خطوة بخطوة.",
    src: "videos/draw-butterfly.mp4",
    short: "videos/draw-butterfly.mp4",
    thumb: "thumbs/draw-butterfly.jpg",
    dur: "0:55",
    cat: "رسم وتلوين",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "car-sharing",
    title: "إيلاف والمشاركة الحلوة",
    desc: "إيلاف بتتعلم إن المشاركة مع صحابها حلوة.",
    src: "videos/car-sharing.mp4",
    short: "videos/car-sharing.mp4",
    thumb: "thumbs/car-sharing.jpg",
    dur: "0:55",
    cat: "كارتون",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "car-honesty",
    title: "إيلاف والصدق",
    desc: "إيلاف بتتعلم قد إيه الصدق حلو.",
    src: "videos/car-honesty.mp4",
    short: "videos/car-honesty.mp4",
    thumb: "thumbs/car-honesty.jpg",
    dur: "0:54",
    cat: "كارتون",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "car-teeth",
    title: "إيلاف وفرشاة الأسنان",
    desc: "إيلاف بتتعلم تفرش سنانها كل يوم.",
    src: "videos/car-teeth.mp4",
    short: "videos/car-teeth.mp4",
    thumb: "thumbs/car-teeth.jpg",
    dur: "0:59",
    cat: "كارتون",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "ani-lion",
    title: "الأسد ملك الغابة",
    desc: "نتعرف على الأسد ملك الغابة.",
    src: "videos/ani-lion.mp4",
    short: "videos/ani-lion.mp4",
    thumb: "thumbs/ani-lion.jpg",
    dur: "1:08",
    cat: "عالم الحيوانات",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "ani-whale",
    title: "الحوت وأولاده",
    desc: "نتعرف على الحوت وأولاده في البحر.",
    src: "videos/ani-whale.mp4",
    short: "videos/ani-whale.mp4",
    thumb: "thumbs/ani-whale.jpg",
    dur: "1:13",
    cat: "عالم الحيوانات",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "ani-penguin",
    title: "البطريق اللي بيحب التزحلق",
    desc: "حكاية البطريق اللي بيحب التزحلق على الجليد.",
    src: "videos/ani-penguin.mp4",
    short: "videos/ani-penguin.mp4",
    thumb: "thumbs/ani-penguin.jpg",
    dur: "1:09",
    cat: "عالم الحيوانات",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "sci-plant",
    title: "ازاي النبتة بتكبر",
    desc: "نشوف مع بعض ازاي النبتة بتكبر من بذرة صغيرة.",
    src: "videos/sci-plant.mp4",
    short: "videos/sci-plant.mp4",
    thumb: "thumbs/sci-plant.jpg",
    dur: "0:59",
    cat: "علوم للأطفال",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "sci-sky",
    title: "ليه السما زرقا",
    desc: "نعرف ليه السما لونها أزرق.",
    src: "videos/sci-sky.mp4",
    short: "videos/sci-sky.mp4",
    thumb: "thumbs/sci-sky.jpg",
    dur: "1:01",
    cat: "علوم للأطفال",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "sci-volcano",
    title: "تجربة البركان الصغير",
    desc: "تجربة بسيطة نعمل بيها بركان صغير.",
    src: "videos/sci-volcano.mp4",
    short: "videos/sci-volcano.mp4",
    thumb: "thumbs/sci-volcano.jpg",
    dur: "1:04",
    cat: "علوم للأطفال",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05"
  },
  {
    id: "cc-llama",
    title: "اللاما والطريق",
    desc: "لاما فضولية على الطريق، ومغامرة مضحكة من غير كلام.",
    src: "videos/cc-llama.mp4",
    short: "videos/cc-llama.mp4",
    thumb: "thumbs/cc-llama.jpg",
    dur: "1:14",
    cat: "كارتون",
    badge: "جديد",
    age: "٣-٨ سنوات",
    views: 0,
    published: "2026-12-05",
    credit: { by: "Pablo Vazquez, Beorn Leonard, Francesco Siddi (Blender Foundation)", lic: "CC BY 3.0", licUrl: "https://creativecommons.org/licenses/by/3.0/", src: "https://commons.wikimedia.org/wiki/File:Caminandes-_Llama_Drama_-_Short_Movie.ogv", note: "تم التعديل: اختصار الفيلم (من غير الكريديت)، وتغيير الإطار لطولي بخلفية ضبابية، وإضافة لوجو إيلاف كيدز وسطر الحقوق. Changes made: shortened (end credits removed), reframed to portrait with a blurred background, Elaf Kids logo and credit line added." }
  },
  {
    id: "cc-llamigos",
    title: "اللاما والبطريق",
    desc: "اللاما كورو والبطريق أوتي في الثلج، ومغامرة مضحكة من غير كلام.",
    src: "videos/cc-llamigos.mp4",
    short: "videos/cc-llamigos.mp4",
    thumb: "thumbs/cc-llamigos.jpg",
    dur: "2:10",
    cat: "كارتون",
    badge: "جديد",
    age: "٤-٨ سنوات",
    views: 0,
    published: "2026-12-05",
    credit: { by: "© Blender Foundation (Blender Institute)", lic: "CC BY 3.0", licUrl: "https://creativecommons.org/licenses/by/3.0/", src: "https://commons.wikimedia.org/wiki/File:Caminandes_3_-_Llamigos_-_Blender_Animated_Short.webm", note: "تم التعديل: اختصار الفيلم (من غير الكريديت)، وتغيير الإطار لطولي بخلفية ضبابية، وإضافة لوجو إيلاف كيدز وسطر الحقوق. Changes made: shortened (end credits removed), reframed to portrait with a blurred background, Elaf Kids logo and credit line added." }
  },
  {
    id: "cc-wingit",
    title: "القط الطيار",
    desc: "قط شاطر وكلب كبير في صاروخ صغير، مغامرة مضحكة من غير كلام.",
    src: "videos/cc-wingit.mp4",
    short: "videos/cc-wingit.mp4",
    thumb: "thumbs/cc-wingit.jpg",
    dur: "3:00",
    cat: "كارتون",
    badge: "جديد",
    age: "٤-٨ سنوات",
    views: 0,
    published: "2026-12-05",
    credit: { by: "© Blender Foundation | studio.blender.org (Blender Studio)", lic: "CC BY 4.0", licUrl: "https://creativecommons.org/licenses/by/4.0/", src: "https://commons.wikimedia.org/wiki/File:WING_IT!_-_Blender_Open_Movie-full_movie.webm", note: "تم التعديل: اختصار الفيلم (من غير الكريديت)، وتغيير الإطار لطولي بخلفية ضبابية، وإضافة لوجو إيلاف كيدز وسطر الحقوق. Changes made: shortened (end credits removed), reframed to portrait with a blurred background, Elaf Kids logo and credit line added." }
  },
  {
    id: "cc-foxtale",
    title: "الثعلب المغرور",
    desc: "ثعلب مغرور بذيله بيسخر من الباقيين وبيقع في مشكلة. من غير كلام.",
    src: "videos/cc-foxtale.mp4",
    short: "videos/cc-foxtale.mp4",
    thumb: "thumbs/cc-foxtale.jpg",
    dur: "2:09",
    cat: "كارتون",
    badge: "جديد",
    age: "٤-٨ سنوات",
    views: 0,
    published: "2026-12-05",
    credit: { by: "Doosun Shin", lic: "CC BY 3.0", licUrl: "https://creativecommons.org/licenses/by/3.0/", src: "https://commons.wikimedia.org/wiki/File:Fox_Tale_-_Official_(2015).webm", note: "تم التعديل: اختصار الفيلم (من غير الكريديت)، وتغيير الإطار لطولي بخلفية ضبابية، وإضافة لوجو إيلاف كيدز وسطر الحقوق. Changes made: shortened (end credits removed), reframed to portrait with a blurred background, Elaf Kids logo and credit line added." }
  }
];
// Series & seasons (Netflix-style). A video joins a series with: series: "<id>", season: <n>, ep: <n>
const SERIES = [
  { id: "elaf-adventures", title: "مغامرات إيلاف", desc: "إيلاف بنت شاطرة وخيالها واسع، وكل حلقة بتاخدها في مغامرة جديدة بتتعلم منها حاجة حلوة. حكايات قبل النوم للصغيرين.", art: "thumbs/series-elaf.jpg", ch: "elaf", seasons: [ { n: 1, title: "الموسم الأول" } ] },
  { id: "prophets", title: "قصص الأنبياء", desc: "قصص الأنبياء عليهم السلام للأطفال، بأسلوب بسيط وجميل.", art: "thumbs/series-prophets.jpg", ch: "elaf", seasons: [ { n: 1, title: "الموسم الأول" } ] }
];
function seriesOf(v){ return v && v.series ? SERIES.find(s => s.id === v.series) : null; }
function seriesEps(sid, season){
  return VIDEOS.filter(v => v.series === sid && (season == null || (v.season || 1) === season))
    .sort((a, b) => ((a.season || 1) - (b.season || 1)) || ((a.ep || 99) - (b.ep || 99)));
}
function epTxt(v){
  const en = (localStorage.getItem('ek-lang') || 'ar') === 'en';
  const sn = (v.season || 1);
  return en ? 'S' + sn + ' · Episode ' + v.ep : 'الموسم ' + sn + ' · الحلقة ' + v.ep;
}
// videos that have an English AI-voice track (audio/<id>.en.m4a) and subtitles (subs/<id>[.en].vtt)
const EN_AUDIO_IDS = { 'prophet-nuh': 1, 'prophet-idris': 1, 'prophet-hud': 1, 'prophet-adam': 1, 'car-teeth': 1, 'car-honesty': 1, 'car-sharing': 1, 'ani-penguin': 1, 'ani-whale': 1, 'ani-lion': 1, 'sci-volcano': 1, 'sci-sky': 1, 'sci-plant': 1, 'draw-butterfly': 1, 'draw-house': 1, 'draw-cat': 1, 'adv-forest': 1, 'adv-space': 1, 'adv-sea': 1, 'song-colors': 1, 'song-cleanup': 1, 'sleep-train': 1, 'sleep-teddy': 1, 'sleep-star': 1, rabbit: 1, doctor: 1, 'magic-city': 1, moon: 1 };
// Homepage hero carousel. v: video id (watch) or s: series id. baked: the artwork already contains the title.
const HERO = [
  { v: "moon", art: "thumbs/hero-moon.jpg", full: true, tag: "أحدث حلقات إيلاف", line: "مغامرة جديدة مليانة خيال ومتعة" },
  { v: "rabbit", art: "thumbs/hero-rabbit.jpg", baked: true, tag: "حدوتة قبل النوم", line: "الأرنب مش بيسمع الكلام.. وإيلاف بتعلمه درس حلو" },
  { v: "magic-city", art: "thumbs/hero-magic-city.jpg", baked: true, tag: "مغامرة جديدة", line: "رحلة في مدينة الألعاب السحرية مليانة ألوان ومرح" },
  { v: "doctor", art: "thumbs/hero-doctor.jpg", full: true, hot: [59.5, 25.2], nofav: true, tag: "حدوتة الأحلام", line: "إيلاف بتحلم تبقى دكتورة وتحقق حلمها" },
  { s: "elaf-adventures", art: "thumbs/hero-series.jpg", tag: "مسلسل", line: "أربع حلقات في الموسم الأول" }
];
const CATS = ["الكل","قصص قبل النوم","كارتون","أغاني أطفال","تعليم الحروف","تعليم الأرقام","قصص الأنبياء","مغامرات","رسم وتلوين","علوم للأطفال","عالم الحيوانات","تعليم الإنجليزية","قصص إيلاف"];
const CAT_ICONS = {"الكل":"","قصص قبل النوم":"🌙","كارتون":"🎬","أغاني أطفال":"🎵","تعليم الحروف":"🔤","تعليم الأرقام":"🔢","قصص الأنبياء":"🕌","مغامرات":"🌍","رسم وتلوين":"🎨","علوم للأطفال":"🧪","عالم الحيوانات":"🦁","تعليم الإنجليزية":"🇬🇧","قصص إيلاف":"🌟"};
const CHANNELS = [
  { id: "elaf", name: "إيلاف كيدز", avatar: "icon-192.png", tagline: "قصص وأغاني أطفال بالعربية", desc: "قناة إيلاف الرسمية: حكايات وأغاني ومغامرات إيلاف الأصلية 🌟" }
];
const CHANNEL = CHANNELS[0];
function chanOf(v) { return CHANNELS.find(c => c.id === (v.ch || 'elaf')) || CHANNELS[0]; }

// Live broadcasts: official YouTube live embeds of useful Arabic kids channels (verified active Dec 2026)
const LIVE = [
  { id: 'madrasetna', name: 'قناة مدرستنا', emoji: '🏫', desc: 'قناة وزارة التربية والتعليم الرسمية: دروس ومراجعات', yt: '7d1ttxhUzJY', pl: 'UUnxju7_Ug6VbC6en6tBL6Aw', edu: true, g: 'linear-gradient(135deg,#b7d4ff,#6d9cf0)' },
  { id: 'osratouna', name: 'قناة أسرتنا', emoji: '🎈', desc: 'أغاني أطفال أصلية تعليمية بالعربية', yt: 'JQ7mRtfj02I', g: 'linear-gradient(135deg,#ffb6c1,#ff7a9c)' },
  { id: 'babybus', name: 'بيبي باص عربية', emoji: '🚌', desc: 'أغاني ورسوم أطفال محبوبة', yt: 'M9LgpvgJW74', g: 'linear-gradient(135deg,#ffe08a,#ffb84d)' },
  { id: 'masha', name: 'ماشا والدب', emoji: '🐻', desc: 'كل الحلقات في بث مستمر', yt: 'S_6wjcgw1mk', g: 'linear-gradient(135deg,#b8e0ff,#7ab8f5)' },
  { id: 'liachacha', name: 'ليا تشا تشا', emoji: '🎶', desc: 'أغاني أطفال مرحة بالعربية', yt: 'fLYrVGrCj5s', g: 'linear-gradient(135deg,#c9f2c7,#7ed491)' },
  { id: 'supersimple', name: 'سوبر سيمبل سونجز', emoji: '🔤', desc: 'أغاني إنجليزي للأطفال: حروف وأرقام', yt: '2ac3lZ239ZU', g: 'linear-gradient(135deg,#ffd3e0,#ff9ebb)', en: true },
  { id: 'msrachel', name: 'مس ريتشل', emoji: '👩‍🏫', desc: 'تعليم الكلام والحروف والأرقام للصغار', yt: 'jBvzOfT8_44', g: 'linear-gradient(135deg,#d7e3ff,#9db8f0)', en: true },
  { id: 'cocomelon', name: 'كوكوميلون', emoji: '🍉', desc: 'أغاني وكارتون إنجليزي بث مستمر', yt: 'THxaJkN8wf0', g: 'linear-gradient(135deg,#ffe9a8,#ffcf5c)', en: true },
  { id: 'bouncepatrol', name: 'باونس باترول', emoji: '🎤', desc: 'أغاني إنجليزي مرحة: ABC وأرقام', yt: 'mW0O8Vd60Wc', g: 'linear-gradient(135deg,#c8f0ff,#84d4f5)', en: true }
];

// Supabase backend (Phase 4 - Elaf Kids Studio). Publishable key: safe in browser, RLS protects writes.
const SUPA_URL = 'https://eidnwzchfbnyakhpeygb.supabase.co';
const SUPA_KEY = 'sb_publishable_dJy7br4-peMCS4DvJuvQNg_Dm5YhrLE';
