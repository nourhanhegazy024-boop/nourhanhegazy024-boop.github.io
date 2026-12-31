/* عرفني · Arafni — واجهة عربي/إنجليزي
   The app renders in Arabic; this layer turns the same DOM into product English.
   UI.lang is 'ar' or 'en'. Arabic is the default. */
(function () {
  var AR = /[\u0600-\u06FF]/;
  var AD = '0123456789';

  function latn(s) {
    return s.replace(/[\u0660-\u0669]/g, function (d) { return String(AD.indexOf(d)); })
            .replace(/[\u200e\u200f\u061c]/g, '');
  }

  /* ---------- phrases ---------- */
  var D = {
    'عينة مجانية بالكود': 'Free sample by code',
    'الإسكندرية': 'Alexandria',
    'القليوبية': 'Qalyubia',
    'الشرقية': 'Sharqia',
    'الدقهلية': 'Dakahlia',
    'البحيرة': 'Beheira',
    'المنوفية': 'Monufia',
    'الغربية': 'Gharbia',
    'كفر الشيخ': 'Kafr El Sheikh',
    'دمياط': 'Damietta',
    'بورسعيد': 'Port Said',
    'الإسماعيلية': 'Ismailia',
    'السويس': 'Suez',
    'شمال سيناء': 'North Sinai',
    'جنوب سيناء': 'South Sinai',
    'بني سويف': 'Beni Suef',
    'الفيوم': 'Fayoum',
    'المنيا': 'Minya',
    'أسيوط': 'Asyut',
    'الوادي الجديد': 'New Valley',
    'مطروح': 'Matrouh',
    'الخدمات': 'Services',
    'العروض والطقس والرحلات والولاء والاتصال': 'Offers, weather, trips, loyalty and contact',
    "امسح الكود: الشرح مجانًا": "Scan the code: the explanation is free",
    "إرسال": "Send",
    "تحوّل المبلغ على محفظة المرشد قبل بداية المسار، ويظهر له الحجز بالرقم.": "You transfer to the guide's wallet before the route; the booking reaches him with its code.",
    "تحوّل من تطبيق البنك على رقم المرشد، ويظهر له الحجز بالرقم.": "You transfer from your bank app to the guide's number; the booking reaches him with its code.",
    "السداد بالكارت مع المرشد عند بداية المسار.": "Card payment to the guide at the start of the route.",
    "تدفع للمرشد في المكان عند بداية المسار، والحجز يظهر له قبل الموعد.": "You pay the guide on site at the start of the route; he sees the booking before the time.",
    'اسأل': 'Ask',
    'البحر الأحمر': 'Red Sea',
    'أسوان': 'Aswan',
    'الجيزة': 'Giza',
    'القاهرة': 'Cairo',
    'الأقصر': 'Luxor',
    'قنا': 'Qena',
    'سوهاج': 'Sohag',
    'وضع المرشد · لوحة الطلبات': 'Guide mode · request board',
    'لا طلبات جديدة': 'No new requests',
    'إجمالًا': 'in total',
    'قبول الطلب': 'Accept',
    'اعتذار': 'Decline',
    'مرشد آخر': 'Another guide',
    'لا حجوزات بعد': 'No bookings yet',
    'وضع المرشد': 'Guide mode',
    'اختر المرشد الذي تريد فتح لوحته. والحجوزات التي يسجّلها الزائر على هذا الجهاز تظهر فيها في الحال.': 'Pick the guide whose board you want to open. Bookings made on this device appear there at once.',
    'لا طلبات بعد. احجز هذا المرشد من صفحته، ويظهر الطلب هنا.': 'No request yet. Book this guide from his page and the request appears here.',
    'قبلت الطلب، والزائر يرى التأكيد في حجوزاته.': 'You accepted it; the visitor sees the confirmation in their bookings.',
    'اعتذرت عن الطلب، والزائر يرى ذلك في حجوزاته.': 'You declined it; the visitor sees that in their bookings.',
    'أنت المرشد؟ افتح طلب الحجز في لوحتك': 'Are you the guide? Open the request on your board',
    'تم الحجز': 'Booked',
    'حجوزاتي': 'My bookings',
    'بانتظار موافقة المرشد': 'Waiting for the guide',
    'قبل المرشد الحجز': 'Accepted by the guide',
    'اعتذر المرشد عن الحجز': 'Declined by the guide',
    'المرشد يسير معك في المسار': 'The guide walks with you',
    'شرح مسجّل · أنت وحدك': 'Recorded explanation · you alone',
    'السداد مع المرشد': 'Settlement with the guide',
    'أظهره للمرشد عند بداية المسار': 'Show it to the guide at the start of the route',
    'لا مرشد مسجّل في هذه المحافظة بعد. الأماكن وتذاكرها ومواعيدها متاحة، والحجز يفتح عند تسجيل مرشدين مرخّصين فيها.': 'No guide is registered in this governorate yet. Its places, tickets and hours are all here; booking opens when licensed guides are registered.',
    'أربع محافظات نبدأ بها': 'Four governorates to start with',
    'الأقصر والقاهرة وسوهاج والجيزة فيها مواقع ومرشدون مسجّلون. وباقي المحافظات في البحث.': 'Luxor, Cairo, Sohag and Giza have recorded sites and guides. The rest are in search.',
    'من 250 ج.م/ساعة': 'From 250 EGP an hour',
    'خريطة المواقع': 'Map of the sites',
    'الخطوات الثمانية': 'The eight steps',
    'افتح الخريطة': 'Open the map',
    'اقرأ الصفحة': 'Read the page',
    'من 250 ج.م/ساعة': 'From 250 EGP/hour',
    'محافظة أو موقع': 'Governorate or site',
    'مرشدان محليان في أبيدوس بالساعة: محمود 300، وحسن 250 جنيهًا.': 'Two local guides at Abydos by the hour: Mahmoud 300, Hassan 250 EGP.',
    'أبيدوس غدًا: مرشدان متاحان': 'Abydos tomorrow: two guides available',
    'محمود وحسن من العاشرة صباحًا، والساعة 250 و300 جنيهًا. استمع إلى 30 ثانية من كل واحد واختر.': 'Mahmoud and Hassan from 10am, at 250 and 300 EGP an hour. Hear 30 seconds from each, then choose.',
    '10 مرشدين · من 250 ج.م/ساعة': '10 guides · from 250 EGP/hour',
    '8 نقوش في المكتبة': '8 inscriptions in the library',
    'متحف سوهاج القومي قريب من المعبد. وإن كان لديك وقت، فالمعبد والمتحف يُزاران في اليوم نفسه. سعر تذكرة المتحف غير موجود في قائمة الأسعار التي راجعناها، فتأكد منه عند البوابة.': 'The Sohag museum is close to the temple, and both fit in one day. The museum ticket was not in the price list we checked, so confirm it at the gate.',
    /* brand + nav + chrome */
    'عرفني': 'Arafni',
    'الرئيسية': 'Home',
    'استكشف': 'Explore',
    'رحلتك': 'Your trip',
    'حجوزاتي': 'Bookings',
    'رجوع': 'Back',
    '‹ رجوع': '‹ Back',
    'ابحث': 'Search',
    'محافظة أو موقع': 'Governorate or site',
    'كل المحافظات': 'All governorates',
    '5 محافظات، 11 موقعًا': '5 governorates, 11 sites',
    'اختر المحافظة لترى مرشديها ومواقعها. وما ليس فيه مرشدون نقوله صريحًا.': 'Pick a governorate to see its guides and sites. Where there are no guides yet, we say so.',
    'ثبّت التطبيق': 'Get the app',
    'ثبّت عرفني': 'Get Arafni',
    'ثبّت عرفني على موبايلك': 'Install Arafni on your phone',
    'يفتح بشعاره وبشاشة كاملة': 'Opens full screen with its own icon',
    'يفتح بشعاره وبشاشة كاملة، بلا شريط المتصفح.': 'Opens full screen with its own icon, no browser bar.',
    'ضع عرفني على شاشتك': 'Add Arafni to your home screen',
    'من زر المشاركة أدناه، ثم «إضافة إلى الشاشة الرئيسية».': 'Tap the share button below, then "Add to Home Screen".',
    'إغلاق': 'Close',

    /* home */
    'من الكود للمرشد': 'From code to guide',
    'عينة 30 ثانية بصوت كل مرشد سجّل على النقش.': 'A 30-second sample in the voice of every guide who recorded it.',
    'احجز مرشدًا بشريًا بالساعة: من 250 إلى 550 ج.م.': 'Book a human guide by the hour: 250 to 550 EGP.',
    'في المكان: امسح الـQR': 'On site: scan the QR',
    'عند كل نقش رمز QR تسمع عينة 30 ثانية، والشرح كامل مجانًا بلا حجز.': 'Every inscription has a QR code: a 30-second sample, then the full commentary, free and with no booking.',
    'جرّب المسح': 'Try the scan',
    '2 مرشدين في أبيدوس': '2 guides at Abydos',
    '3 مواقع فيها نقوش': '3 sites with inscriptions',
    'شاهد كل المرشدين': 'See all guides',
    'شاهد المكان والتذاكر': 'View site and tickets',
    'أرقام هذا الجهاز': 'Numbers on this device',
    'أثر التجربة على هذا الجهاز': 'Impact on this device',
    'التطبيق يسجل هذه الأرقام على هذا الجهاز · بيانات توضيحية': 'Recorded by the app on this device · illustrative numbers',
    'يسجلها التطبيق بنفسه · بيانات توضيحية': 'Recorded by the app itself · illustrative numbers',
    'أكثر الأماكن زيارة': 'Most-visited sites',
    'شرح مسموع مجانًا': 'Free spoken sample',
    'مسحات QR': 'QR scans',
    'أكثر مرشد حجزًا': 'Most-booked guide',
    'نقوش بلا شرح كامل': 'Inscriptions without full commentary',
    'نقوش بلا شرح': 'Inscriptions without commentary',
    'احجز مرة واحدة فيظهر هنا': 'Book once and it appears here',
    'كل النقوش لها عينات': 'Every inscription has a sample',
    'عمولة 15٪ على كل حجز، تُقسم مع المرشد': '15% commission on every booking, shared with the guide',
    'افتح لوحة الأثر': 'Open the impact panel',
    'كل مسح يوضح أي مرشد يختاره الناس': 'Every scan shows which guide people pick',

    /* tabs + list */
    'مرشدين': 'Guides',
    'الأماكن': 'Sites',
    'صوّر · قريب': 'Photo · soon',
    'لوحة الموقع': 'Site dashboard',
    'مرشدون حسب المحافظة · بيانات توضيحية · عينة 30 ثانية قبل الحجز': 'Guides by governorate · illustrative data · a 30-second sample before you book',
    'مرشدين المكان': 'Guides at this site',
    'لا بيانات عن الزوار': 'No visitor data yet',
    'لا مرشدين بعد': 'No guides yet',

    /* profile */
    'مرشد مرخّص': 'Licensed guide',
    'موقع أثري': 'Archaeological site',
    'أسعار رسمية': 'Official prices',
    'السعر من البوابة': 'Price from the portal',
    'عرفني يوصلك بمرشد من هذا المكان، ولا يبيع تذاكر.': 'Arafni connects you with a guide from this site. It does not sell tickets.',
    'استمع إلى عينات النقوش': 'Hear the inscription samples',
    'كارت QR للمرشد · للطباعة': 'Guide QR card · printable',
    'رجوع للمرشدين': 'Back to guides',
    'الشرح الكامل': 'Full commentary',
    'يفتح بعد ما تحجز': 'Unlocks after booking',
    'مجاني بالكود، بلا حجز': 'Unlocks after you book a guide',
    'مقفول': 'Locked',
    'أسعار سوق المرشدين المرخصين 2026 · البيانات توضيحية': '2026 licensed-guide market rates · illustrative data',
    'توضيحي': 'illustrative',
    'تقديري': 'estimated',
    'تقييمات توضيحية في النموذج · ليست تقييمًا موثّقًا ولم تُحسب من حجوزات حقيقية': 'Illustrative ratings for the demo, not verified and not computed from real bookings',

    /* tickets */
    'التذاكر بالجنيه': 'Tickets in EGP',
    'قواعد التذاكر': 'Ticket rules',
    'أجنبي': 'Foreign',
    'طالب أجنبي': 'Foreign student',
    'مصري': 'Egyptian',
    'طالب مصري': 'Egyptian student',
    '· أقل من 6 سنين مجانًا.': '· Under 6 free.',
    '· سعر الطالب بهوية طالب، والسن 24 سنة أو أقل.': '· Student rate with a student ID, age 24 or under.',
    '· الزوج أو الزوجة الأجنبي لمصري بيدفع سعر المصري.': '· A foreign spouse of an Egyptian pays the Egyptian rate.',
    '· من 1 يناير 2026 الزائر العربي بيدفع سعر الأجنبي.': '· From 1 January 2026 Arab visitors pay the foreign rate.',
    'التذاكر والمواعيد · آخر تحديث 19 ديسمبر 2026 · من بوابة وزارة السياحة والآثار egymonuments.com': 'Tickets and hours · last updated 19 December 2026 · from the Ministry of Tourism and Antiquities portal egymonuments.com',
    'آخر تحديث 19 ديسمبر 2026 · الأسعار والمواعيد من': 'Last updated 19 December 2026 · prices and hours from',
    'بوابة وزارة السياحة والآثار egymonuments.com': 'the Ministry of Tourism and Antiquities portal egymonuments.com',
    'السعر والمواعيد غير موجودين في قائمة الأسعار التي راجعناها، فلا نضع رقمًا من عندنا. تحقق من البوابة قبل الزيارة.': 'Price and hours are not in the official list we checked, so we do not put a number of our own. Confirm on the portal before you go.',
    'السعر والمواعيد غير مؤكدين بعد': 'price and hours not confirmed yet',

    /* stop page */
    'نص العيّنة · 30 ثانية': 'Sample text · 30 seconds',
    'الكود ده حقيقي · امسحه بكاميرا موبايلك يفتح نفس العيّنة باللغة اللي مختارها': 'This code is real · scan it with your phone camera to open the same sample in the language you picked',
    'الكود ده حقيقي · امسحه بكاميرا موبايلك': 'This code is real · scan it with your phone camera',
    'الشرح الكامل للنقش يُفتح بعد حجز المرشد. العينة وحدها مجانية.': 'The full commentary unlocks after you book the guide. Only the sample is free.',
    'كارت مرشد': 'Guide card',
    'ديمو · الكود بيشتغل فعلًا ويفتح الصفحة دي · arafni-app.surge.sh': 'Demo · the code really works and opens this page · arafni-app.surge.sh',
    'اطبع الكارت': 'Print the card',
    'شرح مجاني بصوت المرشد': '30-second sample · free',
    'عينة من صوت المرشد': 'A sample in the guide’s voice',
    '30 ثانية · مجانية': '30 seconds · free',
    '30 ثانية · مجانية · اسم المرشد ورقم رخصته تحت': '30 seconds · free · the guide’s name and licence number below',

    /* booking */
    'تأكيد الحجز': 'Confirm booking',
    'تأكيد ودفع': 'Confirm and pay',
    'السعر': 'Price',
    'الدفع': 'Payment',
    'طريقة الدفع': 'Payment method',
    'فودافون كاش والمحافظ': 'Vodafone Cash and wallets',
    'فودافون كاش، اتصالات كاش، أورنج كاش، وي باي': 'Vodafone Cash, Etisalat Cash, Orange Cash, WE Pay',
    'إنستاباي': 'InstaPay',
    'تحويل من تطبيق البنك على رقم الموبايل': 'Transfer from your bank app to a mobile number',
    'فيزا / ماستركارد': 'Visa / Mastercard',
    'كارت بنكي': 'Bank card',
    'كاش عند المرشد': 'Cash to the guide',
    'تدفع له في المكان عند بداية المسار': 'You pay him on site at the start of the route',
    'فودافون كاش واتصالات كاش وأورنج كاش ووي باي، كلها محافظ موبايل. في النموذج لا يوجد دفع فعلي، والحجز يُسجَّل فقط.': 'Vodafone Cash, Etisalat Cash, Orange Cash and WE Pay are all mobile wallets. In the demo nothing is charged; the booking is only recorded.',
    'التحويل يتم من تطبيق البنك على رقم الموبايل. في النموذج لا يوجد تحويل فعلي.': 'The transfer goes from your bank app to a mobile number. In the demo no transfer happens.',
    'الدفع بالكارت غير موصول في النموذج، ولا يوجد مكان لإدخال بيانات كارت هنا.': 'Card payment is not connected in the demo, and there is nowhere to enter card details here.',
    'يدفع الزائر للمرشد في المكان عند بداية المسار، ويسجل التطبيق الحجز فقط.': 'The visitor pays the guide on site at the start of the route; the app only records the booking.',
    'نموذج تجريبي · لا يُخصم أي مبلغ': 'Demo build · nothing is charged in the demo',
    'تم الحجز': 'Booked',
    'أظهره للمرشد عند بداية المسار': 'Show it to the guide at the start of the route',
    'لا حجوزات بعد': 'No bookings yet',
    'احجز مرة وهتظهر هنا': 'Book once and it shows up here',
    'الدفع: فودافون كاش والمحافظ · ديمو، لم يُخصم أي مبلغ': 'Payment: Vodafone Cash and wallets · demo, nothing charged',

    /* scan / photo */
    'صوّر أي نقش': 'Photograph any inscription',
    'التعرف على النقش بالكاميرا قيد التطوير. أما المتاح الآن: QR جنب كل نقش، تمسحه تسمع عينة من صوت المرشد.': 'Camera recognition is still to come. What works now: the QR beside each inscription. Scan it to hear a sample in the guide’s voice.',
    'هذا الشكل تجريبي · والتعرف الحقيقي بالكاميرا قيد التطوير': 'This screen is a mock-up · real camera recognition is still to come',
    'جرّب النموذج التجريبي': 'Try the mock-up',
    'بيابحث على النقش…': 'Looking for the inscription…',
    'تعرّف عليه': 'Recognised',
    'قائمة الملوك · سيتي الأول': 'The King List · Seti I',
    'ضيفه لمسارك': 'Add it to your route',
    'امسح الرمز الموجود على اللوحة': 'Scan the code on the panel',
    'كل لوحة عليها QR. تمسحه تسمع عينة 30 ثانية من كل مرشد سجل عليها، وتختار مين يشرحلك. الشرح الكامل يفتح بعد الحجز.': 'Every panel carries a QR. Scan it to hear a 30-second sample from each guide who recorded it, then choose who explains it to you. The full commentary unlocks after booking.',
    'الأماكن التي فيها رمز QR': 'Sites with a QR',
    'النسخة الحالية بتشتغل بالـQR عند كل نقش. أما التعرف على النقش بالكاميرا فهو قيد التطوير.': 'This version runs on the QR beside each inscription. Camera recognition is still to come.',

    /* dashboard */
    'بيانات تُجمع من مسح رموز QR · أرقام توضيحية': 'Data collected from QR scans · illustrative numbers',
    'أرقام توضيحية في الديمو، ليس قياسًا حقيقيًا للمكان.': 'Illustrative numbers for the demo, not a real measurement of the site.',
    'زائر اليوم': 'Visitors today',
    'متوسط الجولة': 'Average visit',
    'قاعة الأعمدة': 'Colonnade Hall',
    'واجهة المعبد': 'Temple facade',
    'مقصورة أوزوريس': 'Osiris chapel',

    /* journey screen */
    'نموذج تجريبي: الأسماء وأرقام التراخيص توضيحية، ولا يوجد حجز أو دفع حقيقي. أما أسعار التذاكر والمواعيد فرسمية بمصدرها.': 'Demo build: names and licence numbers are illustrative, and no booking or payment is real. Ticket prices and opening hours are official, with their source.',
    'هذه المراحل الثلاث توضح الفكرة: الشرح بالكود مجاني لكل زائر، والمرشد البشري اختيار إضافي بالساعة.': 'Three stages carry the idea: you book a local guide in the app, you choose from a 30-second sample in his own voice, and the full commentary unlocks after booking.',
    'فكرة التطبيق': 'From code to guide',
    'المرشد ليس خارج التطبيق، بل هو من يكتبه': 'The guide is not outside the app. He is what fills it.',
    'احجز مرشدًا من المكان الذي تزوره: مرشد محلي، بالساعة، والسعر أمامك من البداية.': 'Book a guide from the very site you are visiting: local, by the hour, price up front.',
    'كل مرشد سجّل عينة 30 ثانية بصوته على النقش نفسه. يسمع الزائر صوتين أو ثلاثة ويقارن، ثم يختار الصوت الذي أأعجبه.': 'Every guide recorded a 30-second sample in his own voice on the same inscription. The visitor hears two or three voices, compares them, and picks the one he likes.',
    'إن أراد مرشدًا بشريًا، حجزه بالساعة وسار معه في المسار. ومن أراد الشرح وحده فالكود يكفيه مجانًا.': 'He books, then chooses: the guide walks the route with him, or he takes the recording and walks alone. Either way the guide is paid in full.',
    'أداة المحاضرة': 'Lecture aid',
    'إيه هو: مربّع من نقط سودة وبيضا، كاميرا الموبايل بتقراه في لحظة، وجواه لينك أو معلومة. مفيش تطبيق تاني لازم يتنزّل عشان يتقرا.': 'What it is: a square of black and white dots that a phone camera reads instantly, carrying a link or a piece of information. No extra app needed to read it.',
    'قبل الزيارة': 'Before the visit',
    'المرشد الذي سيسير معك': 'The guide who walks with you',
    'مرشدون محليون في أبيدوس بالساعة، والسعر أمامك: محمود 300، سارة 350، حسن 250.': 'Local guides at Abydos by the hour, price up front: Mahmoud 300, Sara 350, Hassan 250.',
    'كل مرشد عنده عينة 30 ثانية بصوته على نفس النقش، تسمعها قبل ما تحجز.': 'Each guide has a 30-second sample in his own voice on the same inscription, to hear before you book.',
    'المسافة ووقت الوصول، وأفضل وقت للزيارة (الزحام يقل بعد الثالثة عصرًا)، ومفتوح ولا مقفول، وسعر التذكرة.': 'Distance and travel time, the best time to go (crowds thin after 3 PM), whether it is open, and the ticket price.',
    'الآن': 'now',
    'أبيدوس غدًا: 3 مرشدين متاحين': 'Abydos tomorrow: 3 guides available',
    'محمود وسارة وحسن من 10 الصبح، الساعة من 250 لـ350 جنيه. استمع إلى 30 ثانية من كل واحد واختار.': 'Mahmoud, Sara and Hassan from 10 AM, 250 to 350 EGP an hour. Hear 30 seconds from each and choose.',
    'الزائر يسمع العينات ويحجز': 'The visitor hears the samples and books',
    'يقارن الأصوات والسعر ويحجز مرشدًا قبل أن يذهب': 'Compares voices and price, books a guide before arriving',
    'استمع إلى المرشدين واحجز': 'Hear the guides and book',
    'أثناء الزيارة': 'During the visit',
    'نفس النقش، 3 أصوات': 'One inscription, 3 voices',
    'تمسح الـQR عند النقش، تسمع عينة 30 ثانية من كل مرشد سجّل عليه، كل عينة باسمه ورقمه وسعره.': 'Scan the QR beside the inscription to hear a 30-second sample from each guide who recorded it, each one with his name, licence number and price.',
    'تقارن صوتين أو ثلاثة، ثم تختار وتحجز من المكان نفسه.': 'Compare two or three, then choose and book on the spot.',
    'الشرح الكامل للنقش مجاني بالكود، بلا حجز.': 'The full commentary unlocks only after booking, not before.',
    'السبعة مقاصير على 30 متر': 'The Seven Chapels, 30 metres away',
    'ثلاثة مرشدين سجلوا هذا النقش. استمع إلى 30 ثانية من كل واحد، واختر من يشرح لك.': '3 guides recorded this inscription. Hear 30 seconds from each, then pick who explains it to you.',
    'عينات 30 ثانية · نفس النقش: السبعة مقاصير': '30-second samples · same inscription: the Seven Chapels',
    'الشرح الكامل · 12 دقيقة': 'Full commentary · 12 min',
    'الزائر يسمع ويقارن ويحجز': 'The visitor hears, compares and books',
    'يختار صوته المفضل ويحجز من مكانه': 'Picks his favourite voice and books from where he stands',
    'استمع إلى العينات واختر مرشدًا': 'Hear the samples and pick a guide',
    'بعد الزيارة': 'After the visit',
    'المرشد معاك للمسار كله': 'The guide stays with you for the whole route',
    'إن حجزت مرشدًا بشريًا: يسير معك في المسار ويشرح بنفسه، ويظل الشرح بالكود مجانيًا.': 'After booking, the full commentary on every inscription on the route opens up, from the same guide whose voice you chose.',
    'وأنت من يختار: المرشد يسير معك في المسار، أو تسمع شرحه المسجل وتسير وحدك.': 'And you choose: the guide walks the route with you, or you take his recording and walk alone.',
    'ملخص الرحلة، وتقييم المرشد، وحفظ الرحلة.': 'Trip summary, guide rating, and saving the trip.',
    'الشرح الكامل اتفتح': 'Full commentary unlocked',
    'محمود معك في المسار، أو صوته وأنت وحدك. اختر ونكمل الحجز.': 'Mahmoud walks with you, or his voice and you alone. Choose and we finish the booking.',
    'شكل تأكيد الحجز · بعد ما تحجز': 'What the booking confirmation looks like',
    'المرشد معاك في المسار': 'The guide walks with you',
    'يسير معك ويشرح في المكان': 'Walks with you and explains on site',
    'صوته وإنت لوحدك': 'His voice, you alone',
    'تسمع شرحه عند كل نقش وتسير وحدك': 'Hear him at each inscription and walk alone',
    'في الحالتين يأخذ المرشد حقه كاملًا من الحجز': 'Either way the guide is paid in full',
    'الزائر يختار طريقة المسار': 'The visitor chooses how to walk',
    'مرشد معه، أو صوته ويسير وحده': 'Guide alongside, or his voice and alone',
    'احجز محمود للمسار الكامل، 2200 جنيه': 'Book Mahmoud for the full route, 2,200 EGP',
    'قيّم الشرح الذي سمعته': 'Rate the commentary you heard',
    'احفظ الرحلة': 'Save the trip',
    'قبل التحول / بعد التحول': 'Before / after the shift',
    'الرحلة نفسها، لكن من يكتب الشرح ومن يتلقاه تغيّر': 'The same visit, but who writes the commentary and who takes it has changed',
    'قبل التحول': 'Before',
    'بعد التحول': 'After',
    'المرشد يعمل لدى شركة، والشرح مسجل بصوت الشركة': 'The guide works for a company, and the commentary is recorded in the company voice',
    'يسجل الشرح بصوته وباسمه، ولديه عينة 30 ثانية': 'He records the commentary in his own name and voice, with a 30-second sample',
    'الحجز من مكتب الشركة أو عبر وسيط، والسعر غير معلوم': 'Booking through the company office or the hotel, price unknown',
    'الحجز من التطبيق، بالساعة، والسعر أمام الزائر': 'Booking in the app, by the hour, price in front of the visitor',
    'إما المرشد معك في كل خطوة، وإما لا شرح على الإطلاق': 'Either the guide is with you at every step, or there is no commentary at all',
    'معك في المسار، أو صوته وأنت وحدك، وفي الحالتين يأخذ حقه': 'With you on the route, or his voice while you walk alone, and he is paid either way',
    'التطبيق يمنح الزائر خيارين، ويأخذ المرشد حقه في الحالتين': 'The app gives the visitor both options, and the guide is paid for both',
    'التطبيق يرسل تلقائيًا، والسعر والعينة أمام الزائر': 'The app does the sending, with price and sample in front of the visitor',
    'تذكرة ورقية وخريطة مطبوعة': 'A paper ticket and a printed map',
    'شاهد لوحة الموقع والبيانات': 'See the site dashboard and numbers',

    /* governorates + places */
    'سوهاج': 'Sohag',
    'قنا': 'Qena',
    'الأقصر': 'Luxor',
    'الجيزة': 'Giza',
    'القاهرة': 'Cairo',
    'محافظة سوهاج': 'Sohag Governorate',
    'محافظة قنا': 'Qena Governorate',
    'محافظة الأقصر': 'Luxor Governorate',
    'محافظة الجيزة': 'Giza Governorate',
    'محافظة القاهرة': 'Cairo Governorate',
    'معبد سيتي الأول بأبيدوس (العرابة المدفونة)': 'Temple of Seti I at Abydos (El-Araba el-Madfuna)',
    'معبد دندرة (معبد حتحور)': 'Dendera Temple (Temple of Hathor)',
    'معابد الكرنك': 'Karnak Temples',
    'واجهة معبد سيتي الأول': 'Facade of the Seti I temple',
    'صف من الأعمدة على جانبي المدخل الرئيسي، وأمامه ساحة مبلّطة واسعة.': 'A row of columns on both sides of the main entrance, with a wide paved court in front.',
    'بلوكات منقوشة أمام المعبد': 'Carved blocks in front of the temple',
    'كتل حجرية جيرية كبيرة عليها نقوش بارزة، ملقاة أمام المعبد.': 'Large limestone blocks with raised reliefs, lying in front of the temple.',
    'الأوزيريون': 'The Osireion',
    'القاعة الغارقة: كتل جرانيت وحجر جيري ضخمة حول ممر مائي، وسلالم تنزل إلى القاع.': 'The sunken hall: massive granite and limestone blocks around a water channel, with stairs leading down.',
    'نقش في صالة الأعمدة': 'Relief in the hypostyle hall',
    'نقش غائر لشخص واقف رافعًا يديه أمام معبود جالس، وحوله أعمدة من العلامات الهيروغليفية.': 'A sunk relief of a standing figure raising both hands before a seated deity, framed by columns of hieroglyphs.',
    'الملك يقدّم صينية قرابين': 'The king presenting a tray of offerings',
    'نقش ملوّن للملك وهو يحمل صينية قرابين بيديه، وفوق رأسه سطر من العلامات الهيروغليفية.': 'A painted relief of the king carrying a tray of offerings, with a line of hieroglyphs above his head.',
    'الملك يقدّم البخور': 'The king offering incense',
    'نقش ملوّن يجمع الملك مع معبود جالس، وبينهما مِجمرة بخور.': 'A painted relief showing the king with a seated deity, an incense burner between them.',
    'بلوكة بنقش الباب الوهمي': 'A block with a false-door panel',
    'كتلة حجرية كبيرة تحمل نقشًا رأسيًا يشبه الباب الوهمي، وهي واقفة في العراء.': 'A large stone block bearing a vertical false-door panel, standing in the open.',
    'نقش الملك أمام معبودين': 'The king before two deities',
    'نقش غائر يجمع الملك مع معبودين، وتحفّ به أعمدة من العلامات الهيروغليفية.': 'A sunk relief showing the king with two deities, framed by columns of hieroglyphs.',
    'محمود عبد الرحمن': 'Mahmoud Abdelrahman',
    'سارة مصطفى': 'Sara Mostafa',
    'حسن فتحي': 'Hassan Fathy',
    'ياسمين سليمان': 'Yasmine Soliman',
    'كريم عادل': 'Karim Adel',
    'منى طارق': 'Mona Tarek',
    'عبد الرحمن صابر': 'Abdelrahman Saber',
    'طارق محمود': 'Tarek Mahmoud',
    'هدى شريف': 'Hoda Sherif',
    'عمر لطفي': 'Omar Lotfy',
    'تضم قائمة الملوك في المعبد 76 اسمًا ملكيًا في ثلاثة صفوف، في كل صف 38 خرطوشة، واسم حتشبسوت غائب عنها.': 'The king list in the temple holds 76 royal names in three rows of 38 cartouches each, and Hatshepsut is absent from it.',
    'بُني المعبد على مراحل من الدولة الوسطى حتى العصرين البطلمي والروماني، وسقفه يحمل السقف الفلكي الشهير.': 'The temple was built in stages from the Middle Kingdom to the Ptolemaic and Roman periods; its ceiling carries the famous astronomical ceiling.',
    'تضم صالة الأعمدة الكبرى 134 عمودًا في 16 صفًا على مساحة 5000 متر مربع، ومعظم بنائها في عهد سيتي الأول ورمسيس الثاني.': 'The great hypostyle hall holds 134 columns in 16 rows across 5,000 square metres, most of it built under Seti I and Ramesses II.',
    'بُني نحو 1400 قبل الميلاد، وأضاف إليه رمسيس الثاني أجزاء واسعة، وكان فيه مسلتان أصليتان.': 'Built around 1400 BC with wide additions by Ramesses II, it originally had two obelisks.',
    'يضم 65 مقبرة وغرفة منقورة في الصخر، نُفذت على مدى نحو 500 سنة من الأسرة الثامنة عشرة إلى العشرين، واكتُشفت مقبرة توت عنخ آمون عام 1922.': 'It holds 65 rock-cut tombs and chambers made over about 500 years, from the 18th to the 20th Dynasty; the tomb of Tutankhamun was found in 1922.',
    'للمعبد ثلاث شرفات واسعة ترتفع من الصحراء إلى داخل الجبل، وكان المشرف على الأعمال سننموت.': 'The temple has three wide terraces rising from the desert into the cliff, and the works were supervised by Senenmut.',
    'معبد رمسيس الثالث الجنائزي، وتضم منقوشاته أشهر تصوير لصدّ شعوب البحر، وهو أفضل معبد جنائزي محفوظ في المنطقة.': 'The mortuary temple of Ramesses III, whose reliefs include the best-known depiction of repelling the Sea Peoples; the best-preserved mortuary temple in the area.',
    'بُني الهرم الأكبر بنحو 2٫3 مليون كتلة حجرية، وكان ارتفاعه الأصلي 146٫6 مترًا.': 'The Great Pyramid was built of about 2.3 million stone blocks and originally stood 146.6 metres high.',
    'افتُتح المتحف رسميًا في 15 نوفمبر 1902 في مكانه الحالي بميدان التحرير.': 'The museum opened officially on 15 November 1902 at its present site in Tahrir Square.',
    'متخصص في قائمة الملوك والأوزيريون، ويعمل مع مجموعات صغيرة من أربعة أفراد. سجّل بنفسه عينات مدتها 30 ثانية على ثلاثة نقوش في أبيدوس. اليوم الكامل 2200 جنيه.': 'Specialises in the king list and the Osireion, and works with small groups of four. He recorded 30-second samples himself at three reliefs in Abydos. Full day 2,200 EGP.',
    'بانوراما السطح ودهاليز دندرة تخصصها. سجّلت عيناتها على نقشين في دندرة. اليوم الكامل 2500 جنيه.': 'The roof panorama and the Dendera crypts are her speciality. She recorded samples at two reliefs in Dendera. Full day 2,500 EGP.',
    'يشرح بالعامية ويربط المعبد بالبلد المحيط به، ويشرح أيضًا بالإنجليزية البسيطة للزائرين الذين يصلون وحدهم. سجّل عينات على لوحة الواجهة وقائمة الملوك. اليوم الكامل 1800 جنيه.': 'He explains in everyday Arabic and links the temple to the town around it, and also explains in simple English for visitors arriving alone. He recorded samples at the facade panel and the king list. Full day 1,800 EGP.',
    'معبد الأقصر من قاعة الأعمدة إلى المسلة. سجّلت عينات على ثلاثة نقوش في المعبد. اليوم الكامل 2800 جنيه.': 'Luxor Temple from the colonnade hall to the obelisk. She recorded samples at three reliefs in the temple. Full day 2,800 EGP.',
    'عشر سنوات في الكرنك، يبدأ من صالة الأعمدة الكبرى وينتهي عند البحيرة المقدسة. سجّل عينات على ثلاثة نقوش في الكرنك. اليوم الكامل 3200 جنيه.': 'Ten years at Karnak, starting at the great hypostyle hall and ending at the sacred lake. He recorded samples at three reliefs in Karnak. Full day 3,200 EGP.',
    'متخصصة في معبد حتشبسوت ونقوش رحلة بلاد بونت على التراس الأوسط. سجّلت عينات على ثلاثة نقوش في المعبد. اليوم الكامل 3000 جنيه.': 'Specialises in the Hatshepsut temple and the Punt expedition reliefs on the middle terrace. She recorded samples at three reliefs in the temple. Full day 3,000 EGP.',
    'يشرح نقوش صدّ شعوب البحر على بوابة رمسيس الثالث. سجّل عينات على ثلاثة نقوش في هابو. اليوم الكامل 2600 جنيه.': 'He explains the Sea Peoples reliefs on the gate of Ramesses III. He recorded samples at three reliefs in Habu. Full day 2,600 EGP.',
    'يعمل في البر الغربي ويعرف كيف يضبط التوقيت لتجنب الزحام داخل المقابر. سجّل عينات على ثلاث مقابر. اليوم الكامل 3600 جنيه.': 'He works on the west bank and knows how to time the visit around the crowds inside the tombs. He recorded samples at three tombs. Full day 3,600 EGP.',
    'تبدأ من الهرم الأكبر وتنتهي عند أبو الهول، وتحكي البناء بالأرقام. سجّلت عينات على ثلاث نقاط. اليوم الكامل 4000 جنيه.': 'She starts at the Great Pyramid and ends at the Sphinx, telling the building story through numbers. She recorded samples at three points. Full day 4,000 EGP.',
    'داخل المتحف المصري بالتحرير، ويوصل الزائر إلى أهم القطع في ساعة. سجّل عينات على ثلاث قطع. اليوم الكامل 2800 جنيه.': 'Inside the Egyptian Museum in Tahrir, he takes the visitor to the key pieces within an hour. He recorded samples at three objects. Full day 2,800 EGP.',
    'امسح واسمع': 'Scan and listen',
    'استكشف المكان': 'Explore the place',
    'مواعيد وتذكرة وخريطة وأماكن قريبة': 'Hours, ticket, map and nearby places',
    'امسح الكود عند أي نقش واسمع الشرح كاملًا مجانًا': 'Scan the code at any relief and hear the full explanation free',
    'افتح الماسح': 'Open the scanner',
    'الشرح الكامل · مجاني لكل زائر': 'Full explanation · free for every visitor',
    'الشرح والصوت مجانيان لكل زائر، ولا يحتاجان حجزًا.': 'The explanation and audio are free for every visitor and need no booking.',
    'مجاني': 'Free',
    'شرح وصوت': 'Explanation and audio',
    'شرح مجاني بصوته ·': 'Free explanation in his voice ·',
    'إن أردت مرشدًا بشريًا يسير معك، فالسعر بالساعة أمامك.': 'If you want a human guide walking with you, the hourly price is right there.',
    'إن أردت مرشدًا بشريًا يسير معك في المسار، احجزه بالساعة.': 'If you want a human guide walking the route with you, book them by the hour.',
    'إن أراد مرشدًا بشريًا، حجزه بالساعة وسار معه في المسار. ومن أراد الشرح وحده فالكود يكفيه مجانًا.': 'If they want a human guide, they book one by the hour and walk the route together; anyone who wants the explanation alone has it free by code.',
    'الشرح بالكود مجاني لكل زائر، والمرشد البشري اختيار إضافي بالساعة.': 'The code explanation is free for every visitor, and a human guide is an optional extra by the hour.',
    'الشرح الكامل للنقش مجاني بالكود، بلا حجز.': 'The full explanation of the relief is free by code, with no booking.',
    'شرح مجاني بالكود ·': 'Free by code ·',
    'مجاني بالكود، بلا حجز': 'Free by code, no booking',
    'معبد الأقصر': 'Luxor Temple',
    'وادي الملوك': 'Valley of the Kings',
    'معبد حتشبسوت (الدير البحري)': 'Hatshepsut Temple (Deir el-Bahari)',
    'مدينة هابو': 'Medinet Habu',
    'هضبة أهرامات الجيزة': 'Giza Pyramids Plateau',
    'المتحف المصري بالتحرير': 'Egyptian Museum, Tahrir',
    'المتحف المصري': 'Egyptian Museum',
    'قلعة صلاح الدين الأيوبي': 'Saladin Citadel',
    'المتحف القبطي': 'Coptic Museum',
    'أبيدوس': 'Abydos',
    'أبيدوس والعرابة': 'Abydos and El-Araba',
    'دندرة': 'Dendera',
    'الكرنك': 'Karnak',
    'حتشبسوت': 'Hatshepsut',
    'الهرم': 'Giza Pyramids',
    'سوهاج والمتحف': 'Sohag and the museum',
    'ويكيميديا كومنز': 'Wikimedia Commons',

    /* guide names */
    'محمود عبد الرحمن': 'Mahmoud A.',
    'سارة مصطفى': 'Sara M.',
    'حسن فتحي': 'Hassan F.',
    'ياسمين سليمان': 'Yasmine S.',
    'كريم عادل': 'Karim A.',
    'منى طارق': 'Mona T.',
    'عبد الرحمن صابر': 'Abdelrahman S.',
    'طارق محمود': 'Tarek M.',
    'هدى شريف': 'Hoda Sh.',
    'عمر لطفي': 'Omar L.',
    'محمود': 'Mahmoud',
    'سارة': 'Sara',
    'حسن': 'Hassan',
    'ياسمين': 'Yasmine',
    'كريم': 'Karim',
    'منى': 'Mona',
    'عبد الرحمن': 'Abdelrahman',
    'طارق': 'Tarek',
    'هدى': 'Hoda',
    'عمر': 'Omar',
    'مصطفى': 'Mostafa',
    'نهى': 'Noha',
    'آدم': 'Adam',
    'مريم': 'Mariam',
    'خالد': 'Khaled',
    'سلمى': 'Salma',
    'رضا': 'Reda',
    'إيمان': 'Eman',
    'يوسف': 'Youssef',
    'دينا': 'Dina',
    'هالة': 'Hala',
    'عمرو': 'Amr',
    'نادين': 'Nadine',
    'شريف': 'Sherif',
    'فرح': 'Farah',
    'أميرة': 'Amira',
    'أحمد': 'Ahmed',
    'ليلى': 'Layla',
    'مينا': 'Mina',
    'رنا': 'Rana',
    'عادل': 'Adel',
    'يارا': 'Yara',
    'وليد': 'Walid',

    /* languages */
    'عربي/إنجليزي/فرنساوي': 'Arabic/English/French',
    'عربي/إنجليزي/ألماني': 'Arabic/English/German',
    'عربي/إنجليزي/إسباني': 'Arabic/English/Spanish',
    'عربي/إنجليزي/إيطالي': 'Arabic/English/Italian',
    'عربي/إنجليزي': 'Arabic/English',
    'العربي': 'Arabic',
    'عربي': 'Arabic',
    'إنجليزي': 'English',
    'فرنساوي': 'French',
    'ألماني': 'German',
    'إسباني': 'Spanish',
    'إيطالي': 'Italian',
    'لغتين': '2 languages',
    'لغة واحدة': '1 language',
    'عامية': 'colloquial Arabic',
    'التحرير': 'Tahrir',
    'هابو': 'Habu',

    /* months */
    'يناير': 'Jan', 'فبراير': 'Feb', 'مارس': 'Mar', 'أبريل': 'Apr', 'مايو': 'May', 'يونيو': 'Jun',
    'يوليو': 'Jul', 'أغسطس': 'Aug', 'سبتمبر': 'Sep', 'أكتوبر': 'Oct', 'نوفمبر': 'Nov', 'ديسمبر': 'Dec',

    /* stop names (used when the sample language is Arabic) */
    'قائمة الملوك': 'The King List',
    'السبعة مقاصير': 'The Seven Chapels',
    'الأوزيريون': 'The Osireion',
    'السقف الفلكي': 'The Astronomical Ceiling',
    'بانوراما السطح': 'The Roof Panorama',
    'قاعة الأعمدة': 'The Colonnade Hall',
    'المسلة': 'The Obelisk',
    'تماثيل رمسيس الثاني': 'The Colossi of Ramesses II',
    'صالة الأعمدة الكبرى': 'The Great Hypostyle Hall',
    'البحيرة المقدسة': 'The Sacred Lake',
    'مسلة حتشبسوت': 'Hatshepsut’s Obelisk',
    'التراس العلوي': 'The Upper Terrace',
    'نقوش بلاد بونت': 'The Land of Punt Reliefs',
    'مقصورة حتحور': 'The Hathor Chapel',
    'نقوش شعوب البحر': 'The Sea Peoples Reliefs',
    'البوابة الأولى': 'The First Pylon',
    'مقبرة رمسيس السادس': 'The Tomb of Ramesses VI',
    'مقبرة حورمحب': 'The Tomb of Horemheb',
    'مقبرة توت عنخ آمون': 'The Tomb of Tutankhamun',
    'الهرم الأكبر': 'The Great Pyramid',
    'أبو الهول': 'The Sphinx',
    'مراكب خوفو': 'The Khufu Boats',
    'لوحة نارمر': 'The Narmer Palette',
    'كنوز تانيس': 'The Treasures of Tanis',
    'تماثيل الدولة القديمة': 'Old Kingdom Statues',
    'المدخل': 'Entrance',
    'قدس الأقداس': 'Holy of Holies',
    'النقش الشهير': 'The famous inscription',
    'خلف المعبد': 'Behind the temple',
    'قريب من المعبد': 'Near the temple',

    /* crowd labels */
    'هادئ': 'quiet',
    'زحمة': 'busy',
    'الأفضل الزيارة بعد الثالثة عصرًا': 'Best to go at 3 PM',
    'بعد 3 العصر أهدى': 'Quieter after 3 PM',
    'أفضل وقت 8 صباحًا': 'Best time 8 AM',

    /* demo notes for audio + video */
    'هذا الصوت تعليق تجريبي وليس صوت المرشد نفسه. في النسخة الحقيقية يسجل المرشد العينة بصوته.': 'This audio is a demo voice-over, not the guide’s own voice. In the live app the guide records the sample himself.',
    'لا عينة بهذه اللغة، فسنشغّل العربية.': 'No sample in this language, so we play the Arabic one.',
    'الفيديو: من الكود للمرشد': 'Video: from code to guide',
    '30 ثانية · بلا صوت حتى تضغط': '30 seconds · sound off until you tap'};

  /* ---------- second pass: data strings that must match whole ---------- */
  var D2 = {
    'المرشد واقف على البوابة، والزائر بيمشي من غير ما يفهم': 'A guide stands at the gate, and the visitor walks through without understanding a thing.',
    'يضم هذا النقش 76 اسمًا ملكيًا من ملوك مصر. ومن يقف أمامه لا يعرف عادةً أن اسمًا واحدًا أُزيل منه: حتشبسوت، أزاله سيتي رفضًا لحكمها.': 'This relief carries 76 royal names. Most people standing in front of it never learn that one name was cut out: Hatshepsut\'s. Seti removed it rather than recognise her rule.',
    'الأسرة 19': '19th Dynasty',
    '1290 ق.م': '1290 BC',
    'حيطة شمالية': 'north wall',

    /* guide bios */
    'متخصص في قائمة الملوك والأوزيريون، ويعمل مع مجموعات صغيرة من أربعة أفراد. سجّل بنفسه عينات مدتها 30 ثانية على ثلاثة نقوش في أبيدوس. اليوم الكامل 2200 جنيه.': 'He specialises in the King List and the Osireion and works with small groups of four. He recorded his own 30-second samples at three inscriptions in Abydos. Full day: 2,200 EGP.',
    'بانوراما السطح ودهاليز دندرة تخصصها. سجّلت عيناتها على نقشين في دندرة. اليوم الكامل 2500 جنيه.': 'The roof panorama and the Dendera crypts are her speciality. She recorded her samples at two inscriptions in Dendera. Full day: 2,500 EGP.',
    'يشرح بالعامية ويربط المعبد بالبلد المحيط به، ويشرح أيضًا بالإنجليزية البسيطة للزائرين الذين يصلون وحدهم. سجّل عينات على لوحة الواجهة وقائمة الملوك. اليوم الكامل 1800 جنيه.': 'He explains in everyday Arabic and ties the temple to the town around it, and he also covers it in plain English for visitors who arrive alone. He recorded samples at the facade panel and the King List. Full day: 1,800 EGP.',
    'البر الشرقي: معبد الأقصر من قاعة الأعمدة إلى المسلة. سجّلت عينات على ثلاثة نقوش في المعبد. اليوم الكامل 2800 جنيه.': 'The east bank: Luxor Temple from the colonnade hall to the obelisk. She recorded samples at three inscriptions in the temple. Full day: 2,800 EGP.',
    'عشر سنوات في الكرنك، يبدأ من صالة الأعمدة الكبرى وينتهي عند البحيرة المقدسة. سجّل عينات على ثلاثة نقوش في الكرنك. اليوم الكامل 3200 جنيه.': 'Ten years at Karnak, starting at the Great Hypostyle Hall and finishing at the sacred lake. He recorded samples at three inscriptions in Karnak. Full day: 3,200 EGP.',
    'متخصصة في معبد حتشبسوت ونقوش رحلة بلاد بونت على التراس الأوسط. سجّلت عينات على ثلاثة نقوش في المعبد. اليوم الكامل 3000 جنيه.': 'She specialises in Hatshepsut temple and the Punt expedition reliefs on the middle terrace. She recorded samples at three inscriptions in the temple. Full day: 3,000 EGP.',
    'يشرح نقوش صدّ شعوب البحر على بوابة رمسيس الثالث. سجّل عينات على ثلاثة نقوش في هابو. اليوم الكامل 2600 جنيه.': 'He explains the Sea Peoples reliefs on the gateway of Ramesses III. He recorded samples at three inscriptions in Habu. Full day: 2,600 EGP.',
    'يعمل في البر الغربي ويعرف كيف يضبط التوقيت لتجنب الزحام داخل المقابر. سجّل عينات على ثلاث مقابر. اليوم الكامل 3600 جنيه.': 'He works the west bank and times the visit around the crowds inside the tombs. He recorded samples at three tombs. Full day: 3,600 EGP.',
    'تبدأ من الهرم الأكبر وتنتهي عند أبو الهول، وتحكي البناء بالأرقام. سجّلت عينات على ثلاث نقاط. اليوم الكامل 4000 جنيه.': 'She starts at the Great Pyramid and ends at the Sphinx, telling the construction story in numbers. She recorded samples at three points. Full day: 4,000 EGP.',
    'داخل المتحف المصري بالتحرير، ويوصل الزائر إلى أهم القطع في ساعة. سجّل عينات على ثلاث قطع. اليوم الكامل 2800 جنيه.': 'Inside the Egyptian Museum in Tahrir, he gets a visitor to the key pieces within an hour. He recorded samples at three objects. Full day: 2,800 EGP.',

    /* site descriptions */
    'تضم قائمة الملوك في المعبد 76 اسمًا ملكيًا في ثلاثة صفوف، في كل صف 38 خرطوشة، واسم حتشبسوت غائب عنها.': 'The Abydos king list on the temple wall carries 76 royal names in three rows, 38 cartouches in each, and Hatshepsut is not among them.',
    'بُني المعبد على مراحل من الدولة الوسطى حتى العصرين البطلمي والروماني، ويضم سقفه السقف الفلكي الشهير.': 'The temple was built in stages from the Middle Kingdom to the Ptolemaic and Roman period, and its ceiling carries the famous astronomical ceiling.',
    'تضم صالة الأعمدة الكبرى 134 عمودًا في 16 صفًا على مساحة 5000 متر مربع، ومعظم بنائها في عهد سيتي الأول ورمسيس الثاني.': 'The Great Hypostyle Hall holds 134 columns in 16 rows across 5,000 m², most of it built under Seti I and Ramesses II.',
    'بُني نحو 1400 قبل الميلاد، وأضاف إليه رمسيس الثاني أجزاء واسعة، وكان فيه مسلتان أصليتان.': 'Built around 1400 BC with large additions by Ramesses II, it originally held two obelisks.',
    'يضم 65 مقبرة وغرفة منقورة في الصخر، نُفذت على مدى نحو 500 سنة من الأسرة الثامنة عشرة إلى العشرين، واكتُشفت مقبرة توت عنخ آمون عام 1922.': 'Sixty-five tombs and chambers cut into the rock over about 500 years, from the 18th to the 20th Dynasty. Tutankhamun’s tomb was found here in 1922.',
    'للمعبد ثلاث شرفات واسعة ترتفع من الصحراء إلى داخل الجبل، وكان المشرف على الأعمال سننموت.': 'Three great terraces rise from the desert floor into the cliff, and the works were overseen by Senenmut.',
    'معبد رمسيس الثالث الجنائزي، وتضم منقوشاته أشهر تصوير لصدّ شعوب البحر، وهو أفضل معبد جنائزي محفوظ في المنطقة.': 'The mortuary temple of Ramesses III, whose reliefs carry the best-known images of the Sea Peoples defeat. It is the best-preserved mortuary temple here.',
    'بُني الهرم الأكبر بنحو 2٫3 مليون كتلة حجرية، وكان ارتفاعه الأصلي 146٫6 مترًا.': 'The Great Pyramid was built from about 2.3 million stone blocks and stood 146.6 metres tall.',
    'افتُتح المتحف رسميًا في 15 نوفمبر 1902 في مكانه الحالي بميدان التحرير.': 'The museum opened on 15 November 1902 in its current building on Tahrir Square.',

    /* ticket extras */
    'بانوراما السطح: +100 أجنبي / +20 مصري': 'Roof panorama: +100 foreign / +20 Egyptian',
    'الدهاليز (المقابر): +100 أجنبي / +50 مصري': 'The crypts: +100 foreign / +50 Egyptian',
    'التذكرة شاملة متحف الأوبن إير جوه الكرنك': 'Ticket includes the open-air museum inside Karnak',
    'العربية الكهربائية (جولف كارت) منفصلة: 25 جنيه': 'Electric cart separate: 25 EGP',
    'من 1 أبريل 2027 يصبح السعر 300 / 150 / 40 / 20': 'From 1 April 2027 the price becomes 300 / 150 / 40 / 20',
    'السعر للهضبة بس — الدخول جوه الهرم الأكبر منفصل: 1,500 جنيه على البوابة': 'The price covers the plateau only. Entry inside the Great Pyramid is separate: 1,500 EGP at the gate',
    'جوه هرم خفرع: 280 جنيه، ويصبح 500 جنيه من أبريل 2027': 'Inside Khafre’s pyramid: 280 EGP, rising to 500 EGP from April 2027',
    'دليل صوتي: 75 جنيه للأجنبي / 30 جنيه للمصري': 'Audio guide: 75 EGP foreign / 30 EGP Egyptian',

    /* spots */
    'بنى المعبد سيتي الأول من الأسرة التاسعة عشرة، وأكمله ابنه رمسيس الثاني، ومدخل الواجهة في وسطها.': 'Seti I of the 19th Dynasty built this temple and his son Ramesses II completed it. The facade has its main entrance at the centre.',
    'سبع مقاصير متجاورة، لكل واحدة إله: سيتي الأول، وبتاح، ورع-حوراختي، وآمون-رع، وأوزيريس، وإيزيس، وحورس. وهذا ما يميز معبد أبيدوس عن غيره.': 'Seven chapels side by side, each for one god: Seti I, Ptah, Ra-Horakhty, Amun-Ra, Osiris, Isis and Horus. This is what sets Abydos apart.',
    'قائمة بـ76 اسم ملك مصري، من نارمر لحد سيتي الأول. اسم حتشبسوت متشال منها.': 'A list of 76 Egyptian royal names, from Narmer to Seti I. Hatshepsut’s name has been cut out.',
    'مبنى ضخم من الحجر الجيري والجرانيت، بيُعتبر مقبرة أوزيريس الرمزية. من أهم أسباب إن أبيدوس كانت مركز العبادة.': 'A massive limestone and granite structure taken as the symbolic tomb of Osiris, and one of the reasons Abydos became a cult centre.',
    'متحف سوهاج القومي قريب من المعبد. لو عندك وقت، المعبد والمتحف بيتزاروا في نفس اليوم. سعر تذكرة المتحف غير موجود في قائمة الأسعار اللي راجعناها، فاتأكد منه من البوابة.': 'The Sohag national museum is close to the temple. If you have time, both fit in one day. The museum ticket is not in the price list we checked, so confirm it on the portal.',

    /* reviews */
    'حجزته لوالدتي، وكان يشرح بهدوء وبالعامية. العينة التي سمعناها قبل الحجز هي نفسها التي سمعناها في المكان.': 'I booked him for my mother and he explained calmly, in everyday Arabic. The sample we heard before booking was exactly what we heard on site.',
    'أوصلنا إلى الأوزيريون قبل الزحام. التسجيل ينقصه بعض التفاصيل عن السقف، لكن ذلك لم يزعجنا.': 'He got us to the Osireion before the crowd. The recording is a little thin on the ceiling detail, but that is fine.',
    'صعدت معنا إلى السطح وشرحت السقف الفلكي وهي واقفة تحته. الفرنسية التي تتحدثها ساعدت ابنة أختي.': 'She came up to the roof with us and explained the astronomical ceiling standing right under it. Her French helped my niece.',
    'الحديث عن الزودياك الموجود في اللوفر دفعني للقراءة عنه بعد الزيارة. سمعت التسجيل مرة أخرى في الفندق.': 'What she said about the zodiac in the Louvre had me reading about it afterwards. I played the recording again at the hotel.',
    'حسن يتحدث عن أبيدوس كأنه من أهلها. سار معنا، ثم تركت له التسجيل وأنا أصوّر.': 'Hassan talks about Abydos as if he grew up there. He walked with us, then I took the recording and stayed behind to take photos.',
    'سعره مناسب، وشرحه بالعامية وصل إلى أولادي. وكان التسجيل أهدأ من الكلام في الشارع.': 'Cheap and decent, and his everyday Arabic landed with my kids. The recording was calmer than the street noise.',
    'الألمانية التي تتحدثها ساعدت زوجي، وشرحت المسلة وتوأمها الذي في باريس في دقيقتين.': 'Her German helped my husband, and she explained the obelisk and its twin in Paris in two minutes.',
    'مشيت وحدي وسمعت تسجيلها عند التماثيل، وكان ذلك أفضل من السير مع مجموعة.': 'I walked alone and played her recording at the colossi, which beat trailing a group.',
    'عشر سنوات في الكرنك تظهر في شرحه. سار معنا من صالة الأعمدة إلى البحيرة وانتهى في الوقت المحدد.': 'Ten years at Karnak show. He took us from the hypostyle hall to the lake and finished on time.',
    'الإسبانية التي يتحدثها مفهومة، وشرح 134 عمودًا دون أن يُشعرنا بالملل. والتسجيل نقي.': 'His Spanish is clear, and he covered 134 columns without wearing us out. Clean recording.',
    'حجزت بالساعة ودفعت بفودافون كاش، ووصل في الموعد. سمعت العينة قبلها واخترته على أساسها.': 'I booked by the hour, paid with Vodafone Cash and he arrived on time. I heard the sample first and picked him on that basis.',
    'التراس العلوي ومقصورة حتحور كانا أجمل ما في الزيارة. صوتها هادئ والتسجيل نقي.': 'The upper terrace and the Hathor chapel were the best part. Her voice is calm and the recording is clean.',
    'شرحت نقوش بلاد بونت بالتفصيل، وأجابت عن أسئلة أولادي الكثيرة.': 'She went through the Punt reliefs in detail, and my kids asked a lot of questions and she answered them all.',
    'الوقت كان دقيقًاًا، ومشيت وحدي بعد التراس وسمعت التسجيل عند المقصورة.': 'The timing was right, and I walked alone after the terrace and played the recording at the chapel.',
    'الفرنسية التي يتحدثها ساعدت مجموعة أجانب كانوا واقفين بجوارنا. وسمعت التسجيل بعد الزيارة.': 'His French helped a group of foreign visitors standing next to us. I played the recording after the visit.',
    'كانت مدينة هابو خالية، والشرح كان مريحًا. أحسست أن ما دفعته كان يستحق.': 'Medinet Habu was empty and the commentary was easy to follow. I felt I got my money’s worth.',
    'ضبط التوقيت لتجنب الزحام داخل المقابر. ومقبرة رمسيس السادس معه تجربة أخرى.': 'He timed it around the crowds inside the tombs. Ramesses VI’s tomb with him is a different experience.',
    'سرت معه في مقبرتين، ثم سمعت تسجيله في الثالثة. والألمانية كانت مفيدة لصديقتي.': 'I walked two tombs with him, then played his recording in the third. The German helped my friend.',
    'معلوماته عن حورمحب دقيقة. التذكرة ليست من عنده، وكان ذلك واضحًا من البداية.': 'His Horemheb detail is accurate. The ticket is not sold by him, and that was clear from the start.',
    'بدأت بالهرم الأكبر وانتهينا عند أبو الهول. الأرقام التي ذكرتها عن الكتل دفعتني للقراءة عنها.': 'We started at the Great Pyramid and finished at the Sphinx. The numbers she gave for the blocks sent me off to read more.',
    'الإيطالية التي تتحدثها ساعدت قريبتي، وكان الشرح سريعًا دون أن يكون سطحيًا.': 'Her Italian helped my cousin, and the commentary moved fast without going shallow.',
    'حجزت ساعتين ودفعت بالساعة. والتسجيل عند مراكب خوفو كان أجمل ما في الزيارة.': 'I booked two hours and paid by the hour. The Khufu boats recording was the best part.',
    'ساعة واحدة في المتحف مع عمر أفضل من ثلاث وحدي. وشرح لوحة نارمر حكاية.': 'One hour in the museum with Omar beat three on my own. His Narmer Palette explanation is a story.',
    'أوصلنا إلى أهم القطع قبل أن يزدحم المتحف. والتسجيل نقي وواضح.': 'He got us to the key pieces before the museum filled up. The recording is clean and clear.',
    'كانت كنوز تانيس مفاجأة الزيارة. سار معنا ثم ترك لنا التسجيل لنسمعه مرة أخرى.': 'The Tanis treasures were the surprise. He walked with us, then left us the recording to play again.'
  };
  Object.keys(D2).forEach(function (k) { D[k] = D2[k]; });

  var D3 = {
  'سبع مقاصير متجاورة، لكل واحدة إله: سيتي الأول، وبتاح، ورع-حوراختي، وآمون-رع، وأوزوريس، وإيزيس، وحورس. وهذا ما يميز معبد أبيدوس عن غيره.': 'Seven chapels side by side, each for one god: Seti I, Ptah, Ra-Horakhty, Amun-Ra, Osiris, Isis and Horus. This is what sets Abydos apart.',
  "مبنى ضخم من الحجر الجيري والجرانيت، بيُعتبر مقبرة أوزوريس الرمزية. من أهم أسباب إن أبيدوس كانت مركز العبادة.": "A massive limestone and granite structure taken as the symbolic tomb of Osiris, and one of the reasons Abydos became a cult centre."
};
  Object.keys(D3).forEach(function (k) { D[k] = D3[k]; });

  var D4 = {
    'أسوان': 'Aswan',
    'عينة 30 ثانية': '30-second sample',
    'مسحة QR': 'QR scan',
    'صورة المرشد': 'Guide portrait',
    'مرشدين في المكان': 'guides at this site',
    'QR جنب كل نقش': 'A QR at every inscription',
    'QR رمز عند كل نقش + شرح كامل مجاني + مرشد بشري عند الطلب': 'A QR at every inscription, plus samples, plus full commentary after booking',
    'إشعار على الموبايل': 'phone notification',
    'الشرح كامل ومجاني بالكود': 'The sample is free, the full commentary comes after booking',
    'كيف تفضّل أن تسير في المسار؟': 'How would you like to walk the route?',
    'أرقام توضيحية في النموذج · ليست قياسًا حقيقيًا للمكان': 'Illustrative numbers for the demo, not a real measurement of the site.',
    'توضيحية': 'illustrative',
    'ملخص الرحلة': 'Trip summary',
    'احفظ': 'Save',
    'الرحلة محفوظة': 'Trip saved',
    'اتحفظت': 'Saved',
    'نقوش': 'inscriptions',
    'شاهد الفيديو: كيف يعمل عرفني': 'Watch: how Arafni works',
    'فيديو 30 ثانية · بلا صوت حتى تضغط': '30-second video · silent until you press play',
    'تاريخٌ يُروى بأهله.': 'History, told by its own people.',
    'شاهد الفيديو: من الكود للمرشد': 'Watch: from the code to the guide',
    'كيف تستخدم عرفني؟': 'How to use Arafni?',
    'مرشدون حسب المحافظة · عينة 30 ثانية قبل الحجز': 'Guides by governorate · a 30-second sample before you book',
    '28 رمز QR في 9 مواقع، وعينة صوتية عند كل نقش.': '28 QR codes across 9 sites, with a voice sample at every inscription.'
  };
  Object.keys(D4).forEach(function (k) { D[k] = D4[k]; });

  var KEYS = Object.keys(D).sort(function (a, b) { return b.length - a.length; });

  /* ---------- rules for dynamic strings (Latin digits by this point) ---------- */
  function N(x) { return x; }
  var R = [
    [/امسح الكود تسمع عيّنة ([0-9]+) ثانية بصوت (.+?) باللغة اللي مختارها/g, function (m, n, who) { return 'Scan the code to hear a ' + n + '-second sample in ' + tr(who) + '\u2019s voice, in the language you pick'; }],
    [/عيّنة 30 ثانية · (.+?) · كود QR/g, function (m, l) { return '30-second sample · ' + tr(l) + ' · QR code'; }],
    [/وصلت من كود QR · اللغة: (.+)$/g, function (m, l) { return 'You came from a QR code · language: ' + tr(l); }],
    [/عينة من صوت (.+)$/g, function (m, n) { return 'Sample in ' + tr(n) + '\u2019s voice'; }],
    [/احجز ([^·]+?) · ([0-9]+ EGP\/hour)/g, function (m, n, p) { return 'Book ' + tr(n) + ' · ' + p; }],
    [/([0-9]+) مرشدين في المكان/g, function (m, n) { return n + (n === '1' ? ' guide' : ' guides') + ' at this site'; }],
    [/([0-9]+) نقش بلا شرح كامل/g, function (m, n) { return n + (n === '1' ? ' inscription still has' : ' inscriptions still have') + ' no full commentary'; }],
    [/([0-9]+) حجز على الجهاز/g, function (m, n) { return n + (n === '1' ? ' booking' : ' bookings') + ' on this device'; }],
    [/رخصة ([0-9]+)/g, 'Licence $1'],
    [/([0-9]+(?:\.[0-9]+)?) جنيه\/ساعة/g, '$1 EGP/hour'],
    [/([0-9]+(?:\.[0-9]+)?) جنيه\/الساعة/g, '$1 EGP/hour'],
    [/([0-9]+(?:\.[0-9]+)?) جنيه الساعة/g, '$1 EGP/hour'],
    [/([0-9]+(?:\.[0-9]+)?) جنيه/g, '$1 EGP'],
    [/([0-9]+) مرشدين/g, function (m, n) { return n + (n === '1' ? ' guide' : ' guides'); }],
    [/([0-9]+) لغات/g, function (m, n) { return n + ' languages'; }],
    [/([0-9]+) تقييم/g, function (m, n) { return n + (n === '1' ? ' review' : ' reviews'); }],
    [/([0-9]+) نقش/g, function (m, n) { return n + (n === '1' ? ' inscription' : ' inscriptions'); }],
    [/([0-9]+) مسحة/g, function (m, n) { return n + (n === '1' ? ' scan' : ' scans'); }],
    [/([0-9]+) سنين/g, '$1 years'],
    [/([0-9]+) سنة/g, '$1 years'],
    [/([0-9]+) دقيقة/g, '$1 min'],
    [/([0-9]+) ثانية/g, '$1 seconds'],
    [/([0-9]+) د$/g, '$1 min'],
    [/([0-9]+):([0-9]{2}) ص/g, '$1:$2 AM'],
    [/([0-9]+):([0-9]{2}) م/g, '$1:$2 PM'],
    [/من ([0-9]+:[0-9]{2} [AP]M) · آخر دخول ([0-9]+:[0-9]{2} [AP]M)/g, 'From $1 · last entry $2'],
    [/\(الصيف ([0-9]+:[0-9]{2} [AP]M)\)/g, '($1 in summer)'],
    [/([0-9]+) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/g, '$1 $2'],
    [/([0-9]+)٪/g, '$1%'],
    [/احجز · /g, 'Book · '],
    [/بصوت /g, 'Voice: '],
    [/صورة: /g, 'Photo: '],
    [/آخرها: /g, 'Latest: '],
    [/زرت ([0-9]+) من ([0-9]+) أماكن/g, 'You have visited $1 of $2 sites'],
    [/^ع$/, 'A'],
    [/^م$/, 'M'],
    [/^س$/, 'S'],
    [/^ح$/, 'H']
  ];

  function dictReplace(s) {
    if (s.length > 60) return s;
    for (var i = 0; i < KEYS.length; i++) {
      var k = KEYS[i];
      if (s.indexOf(k) >= 0) s = s.split(k).join(D[k]);
    }
    return s;
  }

  function tr(s) {
    if (!s || !AR.test(s)) return s;
    if (D[s] !== undefined) return D[s];
    var pre = '';
    if (s.indexOf('· ') === 0) { pre = '· '; s = s.slice(2); }
    if (D[s] !== undefined) return pre + D[s];
    s = dictReplace(s);
    s = latn(s);
    for (var i = 0; i < R.length; i++) s = s.replace(R[i][0], R[i][1]);
    s = dictReplace(s);
    s = latn(s);
    return pre + s;
  }

  var SKIP = '[data-raw]';
  function apply(root) {
    if (UI.lang !== 'en' || !root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      var t = nodes[i];
      if (!t.nodeValue || !AR.test(t.nodeValue)) continue;
      var p = t.parentNode;
      if (p && p.closest && p.closest(SKIP)) continue;
      var v = tr(t.nodeValue);
      if (v !== t.nodeValue) t.nodeValue = v;
    }
    var attrs = ['placeholder', 'title', 'aria-label', 'alt'];
    var els = root.querySelectorAll('[placeholder],[title],[aria-label],[alt]');
    for (var j = 0; j < els.length; j++) {
      for (var a = 0; a < attrs.length; a++) {
        var val = els[j].getAttribute(attrs[a]);
        if (val && AR.test(val)) {
          var nv = tr(val);
          if (nv !== val) els[j].setAttribute(attrs[a], nv);
        }
      }
    }
  }

  /* ---------- الاختيارات الثلاثة، شاشة التصوير، والإقامة ---------- */
  Object.assign(D, {
    'احجز مرشدًا': 'Book a guide',
    'مرشد محلي بالساعة، تسمع صوته قبل ما تحجز': 'A local guide by the hour; hear their voice before you book',
    'ابدأ': 'Start',
    'صوّر القطعة': 'Photograph an artifact',
    'صوّر النقش، ويظهر لك شرحه': 'Photograph the relief and its explanation appears',
    'افتح الكاميرا': 'Open the camera',
    'احجز إقامتك': 'Book your stay',
    'أماكن إقامة قريبة من المواقع الأثرية': 'Places to stay near the archaeological sites',
    'شوف الإقامة': 'See stays',
    'شاهد التفاصيل': 'View details',
    'أماكن إقامة قريبة من المواقع · الأسعار والتوافر تُعرض من المنشأة': 'Stays near the sites · prices and availability come from the property',
    'احجز في النموذج': 'Book in the demo',
    'صوّر النقش من قريب وبإضاءة كافية. يقارن التطبيق صورتك بمكتبة قطع أبيدوس ويُظهر الشرح. المقارنة تجري على جهازك، ولا تُرفع الصورة إلى أي خادم.': 'Photograph the relief up close in good light. The app compares your photo with the Abydos library and shows the explanation. The comparison runs on your device; the photo is never uploaded.',
    'اختر صورة': 'Choose a photo',
    'أو جرّب بصورة من مكتبة أبيدوس': 'Or try a photo from the Abydos library',
    'لم أتعرف على القطعة.': 'I could not identify the piece.',
    'صوّر النقش كاملًا ومن مسافة قريبة، مع إضاءة كافية ودون ميل، أو اختر صورة من مكتبة أبيدوس أعلاه.': 'Photograph the whole relief from close up, in good light and without tilt, or pick a photo from the Abydos library above.',
    'تطابق قوي': 'Strong match',
    'تطابق محتمل': 'Likely match',
    'الصورة المرجعية:': 'Reference photo:',
    'مرشدون يشرحون هذه القطعة': 'Guides who explain this piece',
    'بيانات توضيحية في النموذج · الأسعار والتوافر من المنشأة، ولا يُخصم أي مبلغ.': 'Illustrative demo data · prices and availability come from the property, and nothing is charged.',
    'قريب': 'Near',
    'حجز من التطبيق': 'Booking in the app',
    'فاخر': 'Luxury',
    'تاريخي': 'Historic',
    'على النيل': 'On the Nile',
    'فندق وينتر بالاس': 'Winter Palace Hotel',
    'فندق كتاراكت القديم': 'Old Cataract Hotel',
    'فندق مينا هاوس': 'Mena House Hotel',
    'فندق ماريوت الزمالك': 'Cairo Marriott Zamalek',
    'منتجع موفنبيك أسوان': 'Movenpick Resort Aswan',
    'فندق تاريخي على كورنيش النيل، على بعد دقائق من معبد الأقصر.': 'A historic hotel on the Nile corniche, minutes from Luxor Temple.',
    'فندق تاريخي على صخرة تطل على النيل وجزيرة إلفنتين.': 'A historic hotel on a rock overlooking the Nile and Elephantine Island.',
    'فندق عند سفح هضبة الجيزة، تطل بعض غرفه على الأهرامات.': 'A hotel at the foot of the Giza plateau, with some rooms facing the pyramids.',
    'فندق في قصر تاريخي على النيل في الزمالك.': 'A hotel in a historic palace on the Nile in Zamalek.',
    'منتجع على جزيرة في النيل داخل أسوان.': 'A resort on a Nile island in Aswan.',
    'من أقدم فنادق الأقصر، يطل على النيل وحدائقه، ويقع على مسافة قصيرة سيرًا من معبد الأقصر. مناسب لمن يريد الإقامة في وسط المدينة.': 'One of the oldest hotels in Luxor, overlooking the Nile and its gardens, a short walk from Luxor Temple. Suited to staying in the city centre.',
    'افتُتح في نهاية القرن التاسع عشر، ويقوم على صخرة تطل على النيل في أسوان، على مسافة قصيرة من وسط المدينة.': 'Opened in the late nineteenth century on a rock overlooking the Nile in Aswan, a short distance from the city centre.',
    'بدأ كاستراحة صيد سنة 1869 ثم صار فندقًا، ويقع عند سفح الهضبة قريبًا من مدخل الأهرامات.': 'It began as a hunting lodge in 1869 and later became a hotel, at the foot of the plateau near the pyramids entrance.',
    'يشغل مبنى قصر الجزيرة التاريخي في الزمالك، ويطل على النيل، ويبعد نحو ثلاثة كيلومترات عن ميدان التحرير والمتحف المصري.': 'It occupies the historic Gezirah Palace in Zamalek, overlooks the Nile, and is about three kilometres from Tahrir Square and the Egyptian Museum.',
    'يقع على جزيرة إلفنتين في النيل، ويُصل إليه بقوارب الفندق من كورنيش أسوان.': 'It sits on Elephantine Island in the Nile, reached by the hotel boats from the Aswan corniche.',
    'معبد الأقصر': 'Luxor Temple',
    'جزيرة إلفنتين': 'Elephantine Island',
    'هضبة أهرامات الجيزة': 'Giza pyramids plateau',
    'المتحف المصري بالتحرير': 'Egyptian Museum in Tahrir'
  });

  /* ---------- state ---------- */
  var UI = window.UI = {
    lang: (function () { try { return localStorage.getItem('arafni_ui') === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; } })(),
    tr: tr,
    apply: apply
  };
  UI.en = function () { return UI.lang === 'en'; };

  UI.set = function (l) {
    UI.lang = (l === 'en') ? 'en' : 'ar';
    try { localStorage.setItem('arafni_ui', UI.lang); } catch (e) {}
    UI.sync();
    if (typeof window.onUiLangChange === 'function') window.onUiLangChange();
  };
  UI.toggle = function () { UI.set(UI.lang === 'en' ? 'ar' : 'en'); };

  UI.sync = function () {
    var h = document.documentElement;
    h.setAttribute('lang', UI.lang);
    h.setAttribute('dir', UI.lang === 'en' ? 'ltr' : 'rtl');
    if (document.body) document.body.classList.toggle('en', UI.lang === 'en');
    var pair = ['ar', 'en'];
    for (var i = 0; i < pair.length; i++) {
      var el = document.getElementById('btn-' + pair[i]);
      if (el) {
        el.classList.toggle('on', UI.lang === pair[i]);
        el.setAttribute('aria-pressed', UI.lang === pair[i] ? 'true' : 'false');
      }
    }
  };

  /* translate whatever the app renders next */
  function boot() {
    UI.sync();
    var app = document.getElementById('app');
    if (!app) return;
    var busy = false;
    var mo = new MutationObserver(function () {
      if (busy || UI.lang !== 'en') return;
      busy = true;
      apply(app);
      busy = false;
    });
    mo.observe(app, { childList: true, subtree: true, characterData: true });
    if (UI.lang === 'en') apply(app);
  }
  try { window.I18NDICT = D; } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
