// Elaf Kids video catalog
const VIDEOS = [
  {
    id: "doctor",
    title: "إيلاف الدكتورة الشطورة",
    desc: "إيلاف بتحلم تبقى دكتورة لما تكبر، وبتحقق حلمها بالمذاكرة وحب الخير. حدوتة عن الطموح قبل النوم.",
    src: "videos/doctor.mp4",
    short: "shorts/doctor-short.mp4",
    thumb: "thumbs/doctor.jpg",
    dur: "3:57",
    cat: "قصص قبل النوم",
    badge: "جديد",
    age: "٣-٦ سنوات",
    views: 64,
    published: "2026-12-03"
  },
  {
    id: "moon",
    title: "إيلاف وسر القمر المختفي",
    desc: "أطول حدوتة! خمس مغامرات مع إيلاف وهي بتدور على القمر المختفي مع أصحابها.",
    src: "videos/moon.mp4",
    short: "shorts/moon-short.mp4",
    thumb: "thumbs/moon.jpg",
    dur: "13:32",
    cat: "قصص قبل النوم",
    badge: "جديد",
    age: "٣-٧ سنوات",
    views: 112,
    published: "2026-12-03"
  },
  {
    id: "magic-city",
    title: "إيلاف ومدينة الألعاب السحرية",
    desc: "إيلاف بتزور مدينة الألعاب السحرية وتعيش مغامرة مليانة ألوان ومرح.",
    src: "videos/magic-city.mp4",
    short: "shorts/magic-city-short.mp4",
    thumb: "thumbs/magic-city.jpg",
    dur: "3:58",
    cat: "قصص قبل النوم",
    age: "٣-٦ سنوات",
    views: 38,
    published: "2026-12-03"
  },
  {
    id: "rabbit",
    title: "إيلاف والأرنب اللي مش بيسمع الكلام",
    desc: "الأرنب مش بيسمع الكلام، وإيلاف بتعلمه درس حلو عن السمع والطاعة بحب.",
    src: "videos/rabbit.mp4",
    short: "shorts/rabbit-short.mp4",
    thumb: "thumbs/rabbit.jpg",
    dur: "3:40",
    cat: "قصص قبل النوم",
    age: "٢-٥ سنوات",
    views: 45,
    published: "2026-12-03"
  }
];
const CATS = ["الكل","قصص قبل النوم","كارتون","أغاني أطفال","تعليم الحروف","تعليم الأرقام","قصص الأنبياء","مغامرات","رسم وتلوين","علوم للأطفال","عالم الحيوانات","تعليم الإنجليزية","قصص إيلاف"];
const CAT_ICONS = {"الكل":"","قصص قبل النوم":"🌙","كارتون":"🎬","أغاني أطفال":"🎵","تعليم الحروف":"🔤","تعليم الأرقام":"🔢","قصص الأنبياء":"🕌","مغامرات":"🌍","رسم وتلوين":"🎨","علوم للأطفال":"🧪","عالم الحيوانات":"🦁","تعليم الإنجليزية":"🇬🇧","قصص إيلاف":"🌟"};
const CHANNEL = { name: "إيلاف كيدز", avatar: "icon-192.png", tagline: "قصص وأغاني أطفال بالعربية" };
