// Elaf Kids full-site translation engine. Arabic default, English opt-in.
// Loaded after ui.js on every page. When ek-lang === 'en', every visible
// string is translated on load and for any content rendered later.
(function () {
  if (localStorage.getItem('ek-lang') !== 'en') return;

  var D = {
    "ألعاب كلاسيكية": "Classic Games",
    "كل ألعاب إيلاف": "All Elaf Games",
    "ترخيص محرّك الشطرنج": "Chess engine license",
    "الشطرنج": "Chess",
    "الشطرنج | إيلاف كيدز": "Chess | Elaf Kids",
    "اختار قطعك والعب نقلة بنقلة لحد الكش مات.": "Move your pieces and play for checkmate.",
    "الدومينو": "Dominoes",
    "الدومينو | إيلاف كيدز": "Dominoes | Elaf Kids",
    "طابق الأرقام وخلّص قطعك قبل اللي قدامك.": "Match the numbers and use every tile before your opponent.",
    'قصة تفاعلية - إيلاف كيدز': 'Interactive Story - Elaf Kids', 'قصة تفاعلية: اختار إيلاف تعمل إيه وشوف القصة هتمشي إزاي.': 'Interactive story: choose what Elaf does and see where the story goes.',
    'وقت النوم - إيلاف كيدز': "Bedtime - Elaf Kids", 'وقت النوم 🌙': "Bedtime 🌙", '🌙 وقت النوم': "🌙 Bedtime", 'إضاءة هادية وقصص خفيفة، وبيقفل لوحده لما الوقت يخلص.': "Soft light and gentle stories. It switches off by itself when time is up.", '10 دقايق': "10 minutes", '20 دقيقة': "20 minutes", '30 دقيقة': "30 minutes", '45 دقيقة': "45 minutes", 'ابدأ وقت النوم 🌙': "Start bedtime 🌙", '⭐ إيلاف ونجمة القمر (قصة هادية)': "⭐ Elaf and the Moon Star (calm story)", '🧸 إيلاف والدب الصغير': "🧸 Elaf and the Little Bear", '📺 فيديوهات إيلاف': "📺 Elaf videos", 'وضع النوم: إضاءة هادية، قصص خفيفة، ومؤقت يقفل لوحده.': "Bedtime mode: soft light, gentle stories and a timer that stops by itself.",
    'العب واتعلم - إيلاف كيدز': "Play & Learn - Elaf Kids", 'العب واتعلم 🎓': "Play & Learn 🎓", 'حروف وأرقام وألوان وأصوات حيوانات': "Letters, numbers, colors and animal sounds", 'ألعاب تعليمية: الحروف والأرقام والألوان وأصوات الحيوانات مع إيلاف.': "Learning games: letters, numbers, colors and animal sounds with Elaf.",
    '📊 اللي شافه الطفل': "📊 What your child watched", 'وقت المشاهدة آخر ٧ أيام وآخر فيديوهات اتفرج عليها.': "Watch time for the last 7 days and the latest videos watched.", 'امسح سجل المشاهدة': "Clear watch history",
    'عالم إيلاف - إيلاف كيدز': "Elaf's World - Elaf Kids", 'عالم إيلاف: قصص تفاعلية الطفل بيختار فيها إيلاف تعمل إيه.': "Elaf's World: interactive stories where the child chooses what Elaf does.",
    '🌍 عالم إيلاف': "🌍 Elaf's World", 'عالم إيلاف': "Elaf's World", 'عالم إيلاف 🌍': "Elaf's World 🌍", '› عالم إيلاف': "‹ Elaf's World",
    'قصص تفاعلية: انت اللي بتختار إيلاف تعمل إيه!': 'Interactive stories: you choose what Elaf does!', 'قصص تفاعلية انت اللي بتختار فيها': 'Interactive stories where you make the choices',
    'رجوع خطوة ↩️': 'Back ↩️', 'من الأول 🔄': 'Restart 🔄',
    'جري إيلاف - إيلاف كيدز': 'Elaf Run - Elaf Kids', 'لعبة جري ممتعة: إيلاف بتجري وتجمع النجوم وتبعد عن العقبات.': 'A fun running game: Elaf runs, collects stars and dodges obstacles.',
    '🏃‍♀️ جري إيلاف': '🏃‍♀️ Elaf Run', 'جري إيلاف': 'Elaf Run', 'المسافة:': 'Distance:', 'نجوم ⭐:': 'Stars ⭐:', 'يلا نجري! 🏃‍♀️': "Let's run! 🏃‍♀️",
    'اسحب يمين وشمال لتغيير المسار، لفوق للنط، ولتحت للانزلاق. اجمع النجوم وابعد عن العقبات!': 'Swipe left or right to change lane, up to jump, down to slide. Collect stars and dodge obstacles!',
    '⌨️ الأسهم والمسافة': '⌨️ Arrow keys and space', 'يلا نلعب': "Let's play", 'أوبس! 😅': 'Oops! 😅', 'حاول تاني': 'Try again', 'استراحة ⏸️': 'Paused ⏸️', 'كمّل': 'Continue',
    'اجمع النجوم واجري مع إيلاف': 'Run with Elaf and collect stars',
    'رسم - إيلاف كيدز': 'Drawing - Elaf Kids', 'لوحة رسم للأطفال: ألوان وفرش بأحجام مختلفة وممحاة.': 'Kids drawing board: colors, brush sizes and an eraser.',
    '🖍️ رسم': '🖍️ Drawing', 'رسم': 'Drawing', 'ارسم اللي نفسك فيه، اختار لون وحجم الفرشاة': 'Draw anything you like, pick a color and brush size',
    'ممحاة 🧽': 'Eraser 🧽', 'رجّع ↩️': 'Undo ↩️', 'ابدأ من جديد 🗑️': 'Start over 🗑️', 'احفظ الرسمة 💾': 'Save drawing 💾', 'لوحة رسم حرة بألوان وفرش': 'Free drawing board with colors and brushes',
    'تلوين - إيلاف كيدز': 'Coloring - Elaf Kids', 'صفحات تلوين للأطفال: لوّن الأرنب والدبدوب والنجمة والقلعة.': 'Kids coloring pages: color the bunny, the teddy bear, the star and the castle.',
    '🎨 تلوين': '🎨 Coloring', 'تلوين': 'Coloring', 'اختار لون وبعدين دوس على أي جزء في الصورة عشان تلوّنه': 'Pick a color, then tap any part of the picture to color it',
    'امسح التلوين 🧽': 'Clear 🧽', 'احفظ الصورة 💾': 'Save picture 💾', 'صفحات تلوين بصور إيلاف وأصحابها': 'Coloring pages with Elaf and her friends',
    'ألوان وأشكال - إيلاف كيدز': 'Colors & Shapes - Elaf Kids', 'لعبة الألوان والأشكال: دوّر على اللون أو الشكل الصح.': 'Colors and shapes game: find the right color or shape.',
    '🌈 ألوان وأشكال': '🌈 Colors & Shapes', 'ألوان وأشكال': 'Colors & Shapes', 'دوّر على اللون أو الشكل الصح': 'Find the right color or shape',
    'ألوان': 'Colors', 'أشكال': 'Shapes', 'الاتنين': 'Both', 'صح:': 'Correct:', 'من الأول 🔄': 'Restart 🔄', 'جاوبت صح': 'You got', 'من 10': 'out of 10 right',
    'لعبة البازل - إيلاف كيدز': 'Puzzle - Elaf Kids', 'لعبة البازل: رتّب قطع صورة إيلاف وأصحابها.': 'Puzzle game: slide the pieces to rebuild the Elaf picture.',
    '🧩 لعبة البازل': '🧩 Puzzle Game', 'رتّب القطع عشان تكمّل الصورة': 'Slide the pieces to finish the picture', 'شوف الصورة 👀': 'Peek 👀',
    'كمّلت الصورة في': 'You finished the picture in', 'لعبة البازل': 'Puzzle Game', 'رتّب قطع صورة إيلاف وأصحابها': 'Slide the pieces to rebuild the Elaf picture',
    'الألعاب - إيلاف كيدز': 'Games - Elaf Kids', 'لعبة الذاكرة - إيلاف كيدز': 'Memory Game - Elaf Kids',
    'ألعاب أطفال ممتعة وآمنة مع إيلاف وأصحابها على إيلاف كيدز.': 'Fun and safe kids games with Elaf and her friends on Elaf Kids.',
    'لعبة الذاكرة: دوّر على الصور المتشابهة مع إيلاف وأصحابها.': 'Memory game: find the matching pictures with Elaf and her friends.',
    'الألعاب 🎮': 'Games 🎮', '🎮 ألعاب إيلاف': '🎮 Elaf Games', 'العب وإتسلى مع إيلاف وأصحابها': 'Play and have fun with Elaf and her friends',
    'لعبة الذاكرة': 'Memory Game', 'دوّر على الصور المتشابهة مع إيلاف وأصحابها': 'Find the matching pictures with Elaf and her friends',
    'العب الآن': 'Play now', 'ألعاب جديدة قريباً': 'New games coming soon', 'كل فترة هنضيف لعبة جديدة': 'We add a new game every so often',
    '› كل الألعاب': '‹ All games', 'كل الألعاب': 'All games', '🧠 لعبة الذاكرة': '🧠 Memory Game', 'سهل': 'Easy', 'متوسط': 'Medium', 'صعب': 'Hard',
    'الحركات:': 'Moves:', 'الأفضل:': 'Best:', 'لعبة جديدة 🔄': 'New game 🔄', 'برافو يا بطل! 🎉': 'Well done, champ! 🎉', 'العب تاني': 'Play again',
    'خلصتها في': 'You finished in', 'حركة': 'moves',
    'منور جزيرتي يا بطل! تحب أساعدك إزاي؟': 'Welcome to my island, champ! How can I help?',
    'شغّل حكاية': 'Play a story',
    'وريني المسلسلات': 'Show me the series',
    'إيلاف كيدز - قصص أطفال قبل النوم': 'Elaf Kids - Bedtime Stories',
    'إيلاف كيدز: قصص وفيديوهات تعليمية وألعاب للأطفال، آمنة وبدون إعلانات، بالصوت والصورة.': 'Elaf Kids: educational stories, videos and games for children. Safe, no ads, with sound and picture.',
    'ايلاف كيدز - قصص وفيديوهات تعليم للأطفال': 'Elaf Kids - Educational Stories & Videos for Kids',
    'شورتس - إيلاف كيدز': 'Shorts - Elaf Kids',
    'بث مباشر - إيلاف كيدز': 'Live - Elaf Kids',
    'حسابي - إيلاف كيدز': 'My Account - Elaf Kids',
    'الرقابة الأبوية - إيلاف كيدز': 'Parental Controls - Elaf Kids',
    'الستوديو - إيلاف كيدز': 'Studio - Elaf Kids',
    'إيلاف كيدز': 'Elaf Kids',
    'ايلاف كيدز ..خلي طفلك يتفرج بأمان': 'Elaf Kids ..let your child watch safely',
    'جميع الحقوق محفوظة لإيلاف السيد المهدي': 'All rights reserved to Elaf Elsayed Elmahdy',
    'قصص أطفال متحركة قبل النوم، حكايات إيلاف وأصحابها بالصوت والصورة.': 'Animated bedtime stories: tales of Elaf and her friends, with sound and picture.',
    'بث مباشر لقنوات أطفال عربية مفيدة على إيلاف كيدز.': 'Live streams of useful Arabic kids channels on Elaf Kids.',
    'القائمة': 'Menu', 'الرئيسية': 'Home', 'شورتس': 'Shorts', 'إيلاف شورتس': 'Elaf Shorts', 'يوتيوب شورتس': 'YouTube Shorts', 'مسلسلات اليوتيوب': 'YouTube Series', 'حلقة': 'episodes', 'المسلسلات': 'Series', 'مسلسلات اليوتيوب': 'YouTube Series', 'حلقة': 'episodes', 'المسلسلات': 'Series', 'عربي': 'Arabic', 'يوتيوب شورتس - إيلاف كيدز': 'YouTube Shorts - Elaf Kids', 'بث مباشر': 'Live',
    'القنوات': 'Channels', 'الرقابة الأبوية': 'Parental Controls', 'حسابي': 'My Account',
    'الستوديو': 'Studio', 'ستوديو إيلاف كيدز': 'Elaf Kids Studio',
    'المفضلة': 'Favorites', 'السجل': 'History', 'المشاهدة لاحقاً': 'Watch Later',
    'قوائم التشغيل': 'Playlists', 'الأقسام': 'Categories', 'بحث': 'Search',
    'دوّر على حدوتة...': 'Search for a story...',
    'حبيتها': 'Like', 'بحبها': 'Like', 'في المفضلة': 'Liked',
    'شوفها بعدين': 'Watch Later', 'محفوظة': 'Saved',
    'شير الفيديو': 'Share Video', 'شير': 'Share',
    'السرعة 1x': 'Speed 1x', 'السرعة': 'Speed',
    'الجودة تلقائي': 'Quality Auto', 'الجودة': 'Quality', 'جودة الفيديو': 'Video Quality',
    'تلقائي': 'Auto', 'التشغيل التلقائي': 'Autoplay',
    'التشغيل التلقائي للفيديو اللي بعده': 'Autoplay next video',
    'الفيديو اللي بعده يشتغل لوحده': 'The next video plays automatically',
    'رجوع للرئيسية': 'Back to Home', '→ رجوع للرئيسية': 'Back to Home',
    'حكايات تانية': 'More Stories', 'مشاهدة': 'views',
    'الفئة العمرية للمحتوى': 'Content age group', 'الفئة العمرية': 'Age Group',
    'الفئة العمرية اللي فوق هي اللي بتتطبق': 'The age group above is the one applied',
    'أضف لقايمة': 'Add to Playlist', 'قايمة جديدة...': 'New playlist...',
    'خيارات إضافية': 'More Options', 'إبلاغ عن الفيديو': 'Report Video',
    'التعليقات قريبًا!': 'Comments coming soon!',
    'شكرًا! هنراجع الفيديو ده.': 'Thank you! We will review this video.',
    'قصة سيدنا إدريس عليه السلام (النسخة الطويلة)': 'Prophet Idris (Long Version)',
    'قصة سيدنا إدريس عليه السلام بالمصري والإنجليزي، من القرآن والحديث الصحيح.': 'The story of Prophet Idris in Egyptian Arabic and English, based on the Quran and authentic hadith.',
    'قصة سيدنا نوح عليه السلام (النسخة الطويلة)': 'Prophet Nuh (Long Version)',
    'قصة سيدنا نوح عليه السلام بالمصري والإنجليزي، من القرآن والحديث الصحيح.': 'The story of Prophet Nuh in Egyptian Arabic and English, from the Quran and authentic hadith.',
    'قصة سيدنا هود عليه السلام (النسخة الطويلة)': 'Prophet Hud (Long Version)',
    'قصة سيدنا هود عليه السلام بالمصري والإنجليزي، من القرآن الكريم.': 'The story of Prophet Hud in Egyptian Arabic and English, from the Quran.',
    'قصة سيدنا صالح عليه السلام (النسخة الطويلة)': 'Prophet Salih (Long Version)',
    'قصة سيدنا صالح عليه السلام بالمصري والإنجليزي، من القرآن والحديث الصحيح.': 'The story of Prophet Salih in Egyptian Arabic and English, from the Quran and authentic hadith.',
    'قصة سيدنا لوط عليه السلام (النسخة الطويلة)': 'Prophet Lut (Long Version)',
    'قصة سيدنا لوط عليه السلام بالمصري والإنجليزي، من القرآن والحديث الصحيح.': 'The story of Prophet Lut in Egyptian Arabic and English, from the Quran and authentic hadith.',
    'قصة سيدنا إسماعيل عليه السلام (النسخة الطويلة)': 'Prophet Ismail (Long Version)',
    'قصة سيدنا إسماعيل عليه السلام بالمصري والإنجليزي، من القرآن والحديث الصحيح.': 'The story of Prophet Ismail in Egyptian Arabic and English, from the Quran and authentic hadith.',
    'قصة سيدنا إسحاق عليه السلام (النسخة الطويلة)': 'Prophet Ishaq (Long Version)',
    'قصة سيدنا إسحاق عليه السلام بالمصري والإنجليزي، من القرآن والحديث الصحيح.': 'The story of Prophet Ishaq in Egyptian Arabic and English, from the Quran and authentic hadith.',
    'قصة سيدنا يعقوب عليه السلام (النسخة الطويلة)': 'Prophet Yaqub (Long Version)',
    'قصة سيدنا يعقوب عليه السلام بالمصري والإنجليزي، من القرآن والحديث الصحيح.': 'The story of Prophet Yaqub in Egyptian Arabic and English, from the Quran and authentic hadith.',
    'قصة سيدنا أيوب عليه السلام (النسخة الطويلة)': 'Prophet Ayyub (Long Version)',
    'قصة سيدنا أيوب عليه السلام بالمصري والإنجليزي، من القرآن والحديث الصحيح.': 'The story of Prophet Ayyub in Egyptian Arabic and English, from the Quran and authentic hadith.',
    'قصة سيدنا شعيب عليه السلام (النسخة الطويلة)': 'Prophet Shuayb (Long Version)',
    'قصة سيدنا شعيب عليه السلام بالمصري والإنجليزي، من القرآن والحديث الصحيح.': 'The story of Prophet Shuayb in Egyptian Arabic and English, from the Quran and authentic hadith.',
    'قصة سيدنا هارون عليه السلام (النسخة الطويلة)': 'Prophet Harun (Long Version)',
    'قصة سيدنا هارون عليه السلام بالمصري والإنجليزي، من القرآن والحديث الصحيح.': 'The story of Prophet Harun in Egyptian Arabic and English, from the Quran and authentic hadith.',
    'قصة سيدنا داود عليه السلام (النسخة الطويلة)': 'Prophet Dawud (Long Version)',
    'قصة سيدنا داود عليه السلام بالمصري والإنجليزي، من القرآن والحديث الصحيح.': 'The story of Prophet Dawud in Egyptian Arabic and English, from the Quran and authentic hadith.',
    'الوضع الليلي': 'Dark Mode', 'الصوت': 'Sound','أحدث حلقات إيلاف':'Latest Elaf episodes','حدوتة قبل النوم':'Bedtime story','مغامرة جديدة':'New adventure','حدوتة الأحلام':'Story of dreams','مسلسل':'Series','شاهد الآن':'Watch now','أضف للمفضلة':'Add to favorites','في المفضلة':'In favorites','كل الحلقات':'All episodes','مغامرة جديدة مليانة خيال ومتعة':'A new adventure full of imagination and fun','أربع حلقات في الموسم الأول':'Four episodes in season one','المسلسلات':'Series','المسلسلات 🍿':'Series 🍿','مغامرات إيلاف':'Elaf Adventures','الموسم الأول':'Season 1','حلقة':'episode','قريباً حلقات جديدة 🌙':'New episodes coming soon 🌙','المسلسل ده مش موجود 🤔':'Series not found 🤔','بتشاهد دلوقتي':'Now playing', 'لغة الصوت':'Audio language','عربي (الأصلي)':'Arabic (original)','English (صوت ذكاء اصطناعي)':'English (AI voice)',
    'أهلًا بيك يا بطل إيلاف': 'Welcome, little hero', 'أهلًا بيك': 'Welcome',
    'أحدث مغامرات إيلاف': 'Latest Elaf Adventures',
    'أكمل المشاهدة': 'Continue Watching', 'كمل المشاهدة': 'Continue Watching',
    'قصص قد تعجبك': 'Stories You May Like',
    'قريباً! لسه بنحضّر حكايات جديدة': 'Coming soon! We are preparing new stories',
    'قريباً! لسه بنحضّر فيديوهات': 'Coming soon! We are preparing new videos',
    'المزيد': 'More', 'جديد': 'New', 'مباشر': 'LIVE', 'بثوث تانية': 'Other Streams', 'دروس': 'Lessons', 'قناة مدرستنا': 'Madrasetna Channel', 'قناة وزارة التربية والتعليم الرسمية: دروس ومراجعات': 'Official Ministry of Education channel: lessons and revision', 'مدرستنا الثانوية': 'Madrasetna Secondary', 'قناة مدرستنا للمرحلة الثانوية (التعليم)': 'Madrasetna channel for secondary stage (Ministry of Education)',  'قناة منصة البث المباشر الرسمية لوزارة التربية والتعليم': 'Official live-streaming platform channel of the Ministry of Education', 'لو مفيش بث شغال دلوقتي، البث بيبدأ في مواعيد الحصص.': 'If nothing is live now, broadcasts run during lesson times.', 'شاهد آخر الدروس ▶': 'Watch latest lessons ▶',
    'كل البثوث': 'All Streams', 'اختار قناة واتفرج': 'Pick a channel and watch',
    'بث مباشر من قناة': 'Live from channel',
    'قنوات أطفال عربية مفيدة شغالة دلوقتي': 'Useful Arabic kids channels live now',
    'مفيش قنوات لسه': 'No channels yet', 'شغال على الموقع دلوقتي': 'Live on the site now',
    'لحظة...': 'One moment...', 'حصل خطأ': 'Something went wrong',
    'مشكلة في الاتصال.. جرّب تاني': 'Connection problem.. try again',
    'الكل': 'All', 'كارتون': 'Cartoons', 'أغاني أطفال': 'Kids Songs',
    'قصص قبل النوم': 'Bedtime Stories', 'قصص الأنبياء': 'Prophet Stories',
    'تعليم الإنجليزية': 'Learn English', 'رسم وتلوين': 'Drawing & Coloring',
    'علوم للأطفال': 'Science for Kids', 'عالم الحيوانات': 'Animal World',
    'حروف وأرقام': 'Letters & Numbers', 'أرقام': 'Numbers', 'مغامرات': 'Adventures',
    'أغاني إنجليزي للأطفال': 'English Kids Songs', 'قصص إيلاف': 'Elaf Stories', 'حواديت إيلاف': 'Elaf Tales', 'القرآن الكريم': 'Holy Quran', 'قرآن كريم': 'Holy Quran', 'لف جوه الحرم المكي 🕋': 'Tour of the Holy Mosque 🕋', 'لف جوه الحرم المكي': 'Tour of the Holy Mosque',
    'حكايات وأغاني ومغامرات إيلاف الأصلية': 'Original Elaf stories, songs and adventures',
    'وأرقام': 'and Numbers'
  };

  Object.assign(D, {
    'شير الفيديو':'Share Video','واتساب':'WhatsApp','فيسبوك':'Facebook','ماسنجر':'Messenger','تيليجرام':'Telegram','رسالة SMS':'SMS','إيميل':'Email','نسخ الرابط':'Copy link','المزيد من التطبيقات':'More apps','💬 التعليقات':'💬 Comments','التعليقات':'Comments','اسمك (اختياري)':'Your name (optional)','اكتب تعليق لطيف...':'Write a kind comment...','ابعت التعليق':'Send comment','التعليقات بتظهر بعد ما ولي الأمر يراجعها 🛡️':'Comments appear after a parent reviews them 🛡️','لسه مفيش تعليقات.. كن أول واحد 🌟':'No comments yet.. be the first 🌟','شكرًا! التعليق هيظهر بعد ما ولي الأمر يراجعه 🛡️':'Thanks! Your comment will show after a parent reviews it 🛡️','اكتب تعليق الأول ✍️':'Write a comment first ✍️','استنى شوية وابعت تاني ⏳':'Wait a bit and send again ⏳','بنبعت...':'Sending...','ضيف':'Guest','تعليقات مستنية المراجعة':'Comments awaiting review','اعتمد ✅':'Approve ✅','مفيش تعليقات مستنية 🎉':'No comments waiting 🎉',
    'وضع السينما':'Cinema Mode','ترجمة':'Captions','بسمعك.. قول اسم الحدوتة 🎤':'Listening.. say the story name 🎤','المتصفح ده مش بيدعم البحث بالصوت 🎤 اكتب اسم الحدوتة':'This browser does not support voice search 🎤 Type the story name','محتاج تسمح للمتصفح يستخدم المايك 🎤':'Please allow the microphone 🎤','مسمعتش حاجة.. جرّب تاني 🎤':'Did not hear anything.. try again 🎤','مقدرتش أسمعك.. جرّب تاني 🎤':'Could not hear you.. try again 🎤','مفيش نتيجة 🔍':'No results 🔍','الإعدادات':'Settings','تلقائي':'Auto','قفل الشاشة':'Lock screen','مقفولة':'Off','شغال':'On','مقفول':'Off','عربي':'Arabic','الفيديو ده متاح بجودة واحدة بس':'This video has only one quality','القفل شغال 🔒 اضغط مطوّلاً على القفل لفتحه':'Locked 🔒 Press and hold the lock to unlock','إغلاق السينما':'Exit Cinema','سرعة التشغيل':'Playback Speed','عادي':'Normal','إبلاغ عن الفيديو':'Report Video','محتوى مش مناسب للأطفال':'Not suitable for kids','صوت أو صورة فيها مشكلة':'Audio or picture problem','مش بيشتغل':'Not working','سبب تاني':'Other reason','القنوات':'Channels',
    'أنا ولي الأمر': 'I am a Parent', 'إعدادات ولي الأمر': 'Parent Settings',
    'حساب ولي الأمر': 'Parent Account', 'حساب جديد': 'New Account',
    'أول مرة هنا': 'First time here', 'دخول': 'Sign In', 'خروج': 'Sign Out', 'ادخل': 'Sign In',
    'الإيميل': 'Email', 'الباسورد': 'Password',
    'الباسورد 6 حروف على الأقل': 'Password must be at least 6 characters',
    'الباسورد الجديد': 'New Password', 'تأكيد الباسورد الجديد': 'Confirm New Password',
    'الباسوردين مش زي بعض': 'Passwords do not match',
    'الإيميل أو الباسورد غلط': 'Wrong email or password',
    'الحساب ده موجود قبل كده أو الإيميل مش صحيح': 'Account already exists or invalid email',
    'اعمل الحساب': 'Create Account', 'اكتب الإيميل والباسورد': 'Enter email and password',
    'بنسجّل دخولك...': 'Signing you in...', 'تغيير الباسورد': 'Change Password',
    'غيّر الباسورد': 'Change Password', 'بنغيّر الباسورد...': 'Changing password...',
    'اتغيّر الباسورد': 'Password changed',
    'التغيير فشل.. سجّل خروج وادخل تاني وجرّب': 'Change failed.. sign out, sign back in and try again',
    'ملفات الأطفال': 'Kids Profiles', 'اسم الطفل': "Child's name", 'السن': 'Age',
    'اكتب اسم الطفل الأول': "Enter the child's name first", 'ضيف الطفل': 'Add Child',
    'اعمل ملف لكل طفل باسمه وسنه، واختار مين اللي بيتفرج دلوقتي.': 'Make a profile for each child with name and age, and pick who is watching now.',
    'بيتفرج دلوقتي': 'Watching now', 'بيتفرج': 'Watching',
    'لسه مفيش ملفات أطفال.. ضيف أول واحد تحت': 'No kid profiles yet.. add the first one below',
    'تمسح ملف': 'Delete profile', 'سنة': 'years old', 'سنين': 'years old',
    'سنه هو اللي بيحدد المحتوى': 'Age decides the content',
    'لو مختار طفل من صفحة حسابي، سن الطفل هو اللي بيتطبق.': 'If a child is picked on the account page, that child age applies.',
    'مفيش طفل مختار من صفحة حسابي': 'No child picked on the account page',
    'من غير حد': 'No limit', 'العمر المناسب': 'Suitable age', 'كل الأعمار': 'All ages',
    'البين كود': 'PIN Code', 'البين كود غلط': 'Wrong PIN',
    'البين كود من 4 لـ 8 أرقام': 'PIN must be 4 to 8 digits',
    'تأكيد البين كود': 'Confirm PIN', 'الرقمين مش زي بعض': 'The two numbers do not match',
    'اعمل البين كود': 'Create PIN',
    'اعمل بين كود من 4 أرقام يبقى سرك انت، بيه تدخل الإعدادات وتفتح المشاهدة وقت الحظر.': 'Create a 4-digit PIN that stays your secret; it opens settings and unlocks viewing at bedtime.',
    'الصفحة دي لولي الأمر بس. اكتب بين كود من 4 أرقام عشان تدخل الإعدادات.': 'This page is for parents only. Enter your 4-digit PIN to open settings.',
    'غيّر البين كود': 'Change PIN', 'استخدمه في الدخول الجاية': 'Use it next time you sign in',
    'اختار بين كود': 'Pick a PIN',
    'مدة المشاهدة اليومية': 'Daily screen time', 'وقت النوم': 'Bedtime', 'من': 'From', 'إلى': 'To',
    'وقت النوم يا بطل': 'Bedtime, little hero',
    'دلوقتي وقت الراحة، هنكمل الحكايات بكرة إن شاء الله': 'It is rest time now, we will continue the stories tomorrow',
    'خلص وقت المشاهدة النهاردة': 'Screen time is over for today',
    'اخدت وقتك كله النهاردة، العب حاجة تانية شوية': 'You used all your time today, go play something else',
    'لعبت وتفرجت كتير.. اقفل عينيك دقيقة': 'You played and watched a lot.. rest your eyes a bit',
    'ريّح شوية يا بطل': 'Take a break, little hero',
    'النهاردة اتشاف': 'Watched today', 'دقيقة': 'minutes',
    'السماح بمشاهدة الشورتس': 'Allow watching Shorts',
    'الشورتس مقفولة من إعدادات ولي الأمر': 'Shorts are locked by parent settings',
    'الفيديو ده مش متاح من إعدادات ولي الأمر': 'This video is not allowed by parent settings',
    'عرض المحتوى المعتمد بس': 'Show approved content only',
    'المحتوى المعتمد بس': 'Approved content only',
    'اعتماد وحظر الفيديوهات': 'Approve and block videos',
    'المحظور مش هيظهر خالص. لما تفعّل': 'Blocked videos will not appear at all. When you enable',
    '، هيظهر المعتمد بس.': ', only approved videos will show.',
    'معتمد': 'Approved', 'محظور': 'Blocked', 'احظر': 'Block',
    'احفظ الإعدادات': 'Save Settings', 'احفظ التعديل': 'Save Edit',
    'بيتطبق على طول على كل أجهزتك': 'Applies right away on all your devices',
    'اختياري': 'Optional', 'مثال': 'Example', 'اختياري، مثال': 'Optional, example',
    'آخر مزامنة': 'Last sync', 'لسه مفيش مزامنة': 'Not synced yet',
    'سجّل دخولك عشان تحفظ ملفات أطفالك ومفضلتهم وسجل المشاهدة، وتتزامن بين كل أجهزتك. المشاهدة بدون حساب شغالة عادي.': 'Sign in to save your kids profiles, favorites and history, synced across all your devices. Watching without an account works fine.'
  });

  Object.assign(D, {
    'ارفع فيديو جديد أو عدّل الموجود': 'Upload a new video or edit an existing one',
    'لوحة التحكم لرفع وإدارة الفيديوهات': 'Dashboard for uploading and managing videos',
    'الفيديوهات المرفوعة': 'Uploaded Videos',
    'مفيش فيديوهات مرفوعة من الستوديو لسه': 'No videos uploaded from Studio yet',
    'العنوان': 'Title', 'الوصف': 'Description', 'القسم': 'Category', 'الفيديو': 'Video',
    'الصورة': 'Thumbnail', 'صورة الغلاف': 'Cover image',
    'بتتعمل أوتوماتيك من الفيديو': 'Generated automatically from the video',
    'بنجهّز الصورة والمدة...': 'Preparing thumbnail and duration...',
    'اختياري، MP4 قصير': 'Optional, short MP4',
    'مقطع شورتس': 'Shorts clip', 'انشر الفيديو': 'Publish Video',
    'بنرفع الفيديو...': 'Uploading video...', 'بنرفع مقطع الشورتس...': 'Uploading shorts clip...',
    'بننشر...': 'Publishing...', 'اتنشر': 'Published', 'رفع فشل': 'Upload failed',
    'مشكلة في الاتصال أثناء الرفع': 'Connection problem during upload',
    'عدّل': 'Edit', 'امسح': 'Delete', 'نهائي؟': 'Permanently?',
    'وضع التعديل': 'Edit mode', 'اختار الفيديو واكتب العنوان الأول': 'Pick the video and write the title first',
    'بنحفظ التعديل...': 'Saving edit...', 'اتحفظ': 'Saved', 'الحفظ فشل.. جرّب تاني': 'Save failed.. try again',
    'لصاحب القناة بس': 'Channel owner only',
    'حفظ': 'Save', 'اختار': 'Pick', 'افتح': 'Open', 'اتضاف': 'Added', 'اتنسخ!': 'Copied!',
    'تمسح': 'Deleted', 'على يوتيوب': 'On YouTube',
    'اعمل قايمة': 'New Playlist', 'اسم القايمة الجديدة...': 'New playlist name...',
    'القايمة دي مش موجودة': 'This playlist does not exist',
    'القايمة فاضية.. ضيفلها حلقات من زرار': 'This playlist is empty.. add episodes from the button',
    'امسح القايمة': 'Delete Playlist',
    'مفيش قوائم لسه.. اعمل أول قايمة من فوق': 'No playlists yet.. create the first one above',
    'مفيش قوائم لسه.. اعمل واحدة تحت': 'No playlists yet.. create one below',
    'لسه مفيش حاجة في المفضلة.. دوس': 'Nothing in favorites yet.. tap',
    'مفيش حاجة محفوظة للمشاهدة لاحقاً.. دوس': 'Nothing saved for later yet.. tap',
    'على أي حدوتة تعجبك': 'on any story you like', 'على أي حدوتة': 'on any story',
    'لسه مفيش مشاهدات.. اختار حدوتة وابدأ': 'No watch history yet.. pick a story and start',
    'فاضية لسه': 'Empty for now', 'القناة دي مش موجودة': 'This channel does not exist',
    'لسه مفيش فيديوهات في القناة دي': 'No videos on this channel yet',
    'مفيش حدوتة بالاسم ده.. جرّب اسم تاني': 'No story with that name.. try another',
    'مفيش شورتس مناسبة للسن ده دلوقتي': 'No shorts suitable for this age right now',
    'شوف الحدوتة كاملة': 'Watch the full story', 'تعليقات': 'Comments',
    'في صفحة الفيديو': 'On the video page',
    'منذ يومين': '2 days ago', 'منذ يوم': '1 day ago', 'منذ أسبوع': '1 week ago',
    'منذ ساعات': 'hours ago', 'ألف': 'K',
    'قناة إيلاف الرسمية': 'Official Elaf Channel', 'قناة أسرتنا': 'Our Family Channel',
    'كوكوميلون': 'CoComelon', 'ماشا والدب': 'Masha and the Bear',
    'سوبر سيمبل سونجز': 'Super Simple Songs', 'بيبي باص عربية': 'BabyBus Arabic',
    'مس ريتشل': 'Ms Rachel', 'ليا تشا تشا': 'Lia ChaCha', 'باونس باترول': 'Bounce Patrol',
    'إيلاف والقمر المختفي': 'Elaf and the Lost Moon',
    'إيلاف وسر القمر المختفي': 'Elaf and the Secret of the Lost Moon',
    'إيلاف ومدينة الألعاب السحرية': 'Elaf and the Magic Toy City',
    'إيلاف والأرنب اللي مش بيسمع الكلام': 'Elaf and the Bunny Who Would Not Listen',
    'إيلاف الدكتورة الشطورة': 'Elaf the Clever Doctor',
    'إيلاف بتحلم تبقى دكتورة لما تكبر، وبتحقق حلمها بالمذاكرة وحب الخير. حدوتة عن الطموح قبل النوم.': 'Elaf dreams of becoming a doctor when she grows up, and reaches her dream through study and kindness. A bedtime story about ambition.',
    'إيلاف بتزور مدينة الألعاب السحرية وتعيش مغامرة مليانة ألوان ومرح.': 'Elaf visits the magic toy city and lives an adventure full of colors and fun.',
    'الأرنب مش بيسمع الكلام، وإيلاف بتعلمه درس حلو عن السمع والطاعة بحب.': 'The bunny would not listen, and Elaf teaches him a sweet lesson about listening with love.',
    'أطول حدوتة! خمس مغامرات مع إيلاف وهي بتدور على القمر المختفي مع أصحابها.': 'The longest story! Five adventures with Elaf searching for the lost moon with her friends.',
    'أغاني أطفال أصلية تعليمية بالعربية': 'Original educational Arabic kids songs',
    'أغاني أطفال مرحة بالعربية': 'Fun Arabic kids songs',
    'أغاني إنجليزي مرحة': 'Fun English songs',
    'أغاني ورسوم أطفال محبوبة': 'Beloved kids songs and cartoons',
    'أغاني وكارتون إنجليزي بث مستمر': 'English songs and cartoons, non-stop stream',
    'تعليم الكلام والحروف والأرقام للصغار': 'Speech, letters and numbers for little ones',
    'كل الحلقات في بث مستمر': 'All episodes streaming non-stop',
    'حدوتة عن...': 'A story about...',
    'إيلاف': 'Elaf', 'كيدز': 'Kids',
    '٢-٥ سنوات': '2-5 years', '٣-٦ سنوات': '3-6 years', '٣-٧ سنوات': '3-7 years'
  });

  // Pattern replacements for strings with numbers/variables.
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  function toWesternDigits(s) {
    return s.replace(/[٠-٩]/g, function (d) { return AR_DIGITS.indexOf(d); });
  }
  function patterns(s) {
    var m;
    m = s.match(/^منذ\s+(\d+)\s+ساعات?$/); if (m) return m[1] + ' hours ago';
    m = s.match(/^منذ\s+(\d+)\s+أيام$/);   if (m) return m[1] + ' days ago';
    m = s.match(/^منذ\s+(\d+)\s+أسابيع$/); if (m) return m[1] + ' weeks ago';
    m = s.match(/^منذ\s+(\d+)\s+شهر$/);    if (m) return m[1] + ' months ago';
    m = s.match(/^(\d+)\s+مشاهدة$/);       if (m) return m[1] + ' views';
    m = s.match(/^(\d+(?:\.\d+)?)\s+ألف مشاهدة$/); if (m) return m[1] + 'K views';
    m = s.match(/^(\d+)\s+دقيقة$/);        if (m) return m[1] + ' min';
    m = s.match(/^(\d+)\s+سنة$/);          if (m) return m[1] + ' years old';
    m = s.match(/^(\d+)\s+فيديو$/);        if (m) return m[1] + ' videos';
    return null;
  }

  function tr(s) {
    if (!s) return s;
    var t = s.trim();
    if (!/[؀-ۿ]/.test(t)) return toWesternDigits(s) === s ? s : s.replace(/[٠-٩]/g, function(d){return AR_DIGITS.indexOf(d);});
    var exact = D[t];
    if (exact) return s.replace(t, exact);
    var p = patterns(toWesternDigits(t));
    if (p) return s.replace(t, p);
    // Partial: replace longest known phrases inside the string.
    var out = toWesternDigits(t);
    Object.keys(D).sort(function(a,b){return b.length-a.length;}).forEach(function(k){
      if (out.indexOf(k) !== -1) out = out.split(k).join(D[k]);
    });
    return s.replace(t, out);
  }

  var SKIP = 'script,style,svg,path,noscript';
  function walk(root) {
    if (!root) return;
    var it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !/[؀-ۿ٠-٩]/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        if (!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = it.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var v = tr(node.nodeValue);
      if (v !== node.nodeValue) node.nodeValue = v;
    });
  }

  function attrs(root) {
    var els = (root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label],[value]') : []);
    Array.prototype.forEach.call(els, function (el) {
      ['placeholder', 'title', 'aria-label'].forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && /[؀-ۿ]/.test(v)) el.setAttribute(a, tr(v));
      });
      if (el.tagName === 'INPUT' && /^(button|submit)$/.test(el.type) && /[؀-ۿ]/.test(el.value || '')) {
        el.value = tr(el.value);
      }
    });
  }

  function translateAll(root) { walk(root); attrs(root); }

  function start() {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    if (document.title) document.title = tr(document.title);
    translateAll(document.body);
    var lb = document.getElementById('langbtn');
    if (lb) lb.textContent = 'عربي';
    var busy = false;
    new MutationObserver(function (muts) {
      if (busy) return;
      busy = true;
      muts.forEach(function (m) {
        m.addedNodes.forEach(function (nd) {
          if (nd.nodeType === 3) {
            if (nd.nodeValue && /[؀-ۿ٠-٩]/.test(nd.nodeValue) && nd.parentElement && !nd.parentElement.closest(SKIP)) {
              var v = tr(nd.nodeValue);
              if (v !== nd.nodeValue) nd.nodeValue = v;
            }
          } else if (nd.nodeType === 1 && !nd.closest(SKIP)) {
            translateAll(nd);
          }
        });
        if (m.type === 'characterData') {
          var t = m.target;
          if (t && t.nodeValue && /[؀-ۿ]/.test(t.nodeValue)) {
            var v = tr(t.nodeValue);
            if (v !== t.nodeValue) t.nodeValue = v;
          }
        }
      });
      busy = false;
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    // Re-run a couple of times for late async renders.
    setTimeout(function(){ translateAll(document.body); }, 800);
    setTimeout(function(){ translateAll(document.body); }, 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
