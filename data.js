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
  }
];
// Series & seasons (Netflix-style). A video joins a series with: series: "<id>", season: <n>, ep: <n>
const SERIES = [
  { id: "elaf-adventures", title: "مغامرات إيلاف", desc: "إيلاف بنت شاطرة وخيالها واسع، وكل حلقة بتاخدها في مغامرة جديدة بتتعلم منها حاجة حلوة. حكايات قبل النوم للصغيرين.", art: "thumbs/series-elaf.jpg", ch: "elaf", seasons: [ { n: 1, title: "الموسم الأول" } ] }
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
const EN_AUDIO_IDS = { rabbit: 1, doctor: 1, 'magic-city': 1, moon: 1 };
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
  { id: 'madrasetna', name: 'قناة مدرستنا', emoji: '🏫', desc: 'قناة وزارة التربية والتعليم الرسمية: دروس ومراجعات', ch: 'UCnxju7_Ug6VbC6en6tBL6Aw', edu: true, g: 'linear-gradient(135deg,#b7d4ff,#6d9cf0)' },
  { id: 'madrasetna2', name: 'مدرستنا الثانوية', emoji: '🎓', desc: 'قناة مدرستنا للمرحلة الثانوية (التعليم)', ch: 'UCZ-g-5yYrEI7KCLIDZAEF-w', edu: true, g: 'linear-gradient(135deg,#c9b8ff,#8d74e8)' },
  { id: 'moestream', name: 'منصة البث المباشر - التعليم', emoji: '📡', desc: 'قناة منصة البث المباشر الرسمية لوزارة التربية والتعليم', ch: 'UCGgeDgjIJ3GXZcLUnExAybw', edu: true, g: 'linear-gradient(135deg,#b8f0d8,#5fcf9f)' },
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
