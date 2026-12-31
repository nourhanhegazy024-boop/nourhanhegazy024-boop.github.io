/* عرفني · Arafni — شاشات الخدمات المضافة
   العروض · الطقس · الأسئلة المتكررة · المكاتب · الولاء · خدمات الأعضاء · الاتصال
   الاستراحات ونقاط التجمع · جدول الرحلات · خط السير · المسافات والرسوم
   حالة الطلب · الدفع · تعديل/إلغاء · تأكيد الوصول
   كل النصوص تمر من T(ar,en) حتى لا يظهر عربي في النسخة الإنجليزية. */
(function(){
'use strict';

var SVC={key:'hub',arg:null,back:'home',wx:null,wxErr:null};
window.SVC=SVC;

function en(){return !!(window.UI&&UI.en());}
function T(a,e){return en()?e:a;}
function ar(n){return window.ar?window.ar(n):String(n);}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function box(){return document.getElementById('svcbox');}
function go(n){if(window.go)window.go(n);}

function head(title,sub){
 return '<div class="h1">'+esc(title)+'</div>'+(sub?'<div style="margin:0 18px 10px;font-size:12px;color:#7c746b;line-height:1.7">'+sub+'</div>':'');
}
function row(t,s,action,tag){
 return '<button class="srow" style="margin:0 14px 8px;width:calc(100% - 28px)" onclick="'+action+'">'
  +'<span class="st"><b>'+t+'</b>'+(s?'<i>'+s+'</i>':'')+(tag?'<span class="rchips" style="margin-top:6px;display:flex;gap:6px"><span class="rchip">'+tag+'</span></span>':'')+'</span><span class="sch">‹</span></button>';
}
function panel(inner,pad){
 return '<div style="margin:0 14px 12px;background:#fff;border:1px solid #e7e1d9;border-radius:16px;padding:'+(pad||14)+'px">'+inner+'</div>';
}
function kv(k,v){
 return '<div style="display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid #f0ece6;font-size:13.5px"><span style="color:#7c746b">'+k+'</span><b style="text-align:end">'+v+'</b></div>';
}
function sampleChip(){return '<span class="rchip" style="background:#fdf1e7;border-color:#f3d3b8;color:#8a4a1c">'+T('بيانات تجريبية','Sample data')+'</span>';}
function srcLine(t){return '<div style="margin:8px 18px 16px;font-size:11px;color:#7c746b;line-height:1.7">'+t+'</div>';}

/* ---------- helpers on data ---------- */
function coords(){return (window.COORDS||{});}
function sitesWithCoords(){
 return (window.DATA&&DATA.sites?DATA.sites:[]).filter(function(s){return coords()[s.id];});
}
function km(a,b){
 var R=6371,dLat=(b[0]-a[0])*Math.PI/180,dLon=(b[1]-a[1])*Math.PI/180;
 var la1=a[0]*Math.PI/180,la2=b[0]*Math.PI/180;
 var h=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(la1)*Math.cos(la2)*Math.sin(dLon/2)*Math.sin(dLon/2);
 return 2*R*Math.asin(Math.min(1,Math.sqrt(h)));
}
function siteName(s){return (en()&&s.nEn)?s.nEn:s.n;}
function govName(gv){
 var g=null;(window.GOVS||[]).forEach(function(x){if(x.ar===gv)g=x;});
 return (en()&&g&&g.en)?g.en:gv;
}
function siteById(id){return (window.DATA&&DATA.sites?DATA.sites:[]).filter(function(s){return s.id===id})[0];}
function guideOf(x){
 if(!x||!x.gid)return null;
 return (window.DATA&&DATA.guides?DATA.guides:[]).filter(function(g){return g.id===x.gid})[0]||null;
}
function nowLocal(){
 var d=new Date(),p=function(n){return (n<10?'0':'')+n;};
 return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes());
}
function bookings(){try{return (window.bkList?bkList():[]);}catch(e){return [];}}
function bookingByCode(code){var b=bookings();for(var i=0;i<b.length;i++){if(b[i].code===code)return b[i];}return null;}
function saveBookings(list){if(window.bkSave)bkSave(list);}

SVC.bookingByCode=function(c){return bookingByCode(c);};
SVC.bookings=function(){return bookings();};

/* ---------- router ---------- */
SVC.open=function(key,arg,back){
 SVC.key=key||'hub'; SVC.arg=arg||null;
 if(back!==undefined)SVC.back=back;
 go('svc');
};
SVC.render=function(){
 var b=box(); if(!b)return;
 var fn={hub:rHub,offers:rOffers,weather:rWeather,faq:rFaq,offices:rOffices,loyalty:rLoyalty,members:rMembers,
         contact:rContact,rest:rRest,trips:rTrips,route:rRoute,distances:rDistances,fees:rFees,
         status:rStatus,pay:rPay,arrive:rArrive}[SVC.key];
 b.innerHTML=fn?fn():rHub();
 var back=document.querySelector('#s-svc .back');
 if(back)back.setAttribute('onclick','SVC.open(\''+(SVC.back||'home')+'\')');
};

/* ---------- 1. hub ---------- */
function rHub(){
 var bk=bookings();
 var last=bk.length?bk[bk.length-1]:null;
 return head(T('الخدمات','Services'),T('كل ما يخص الرحلة والحجز في مكان واحد.','Everything for the trip and the booking in one place.'))
  +row(T('العروض والترويج','Offers and promotions'),T('الدخول المجاني والتخفيضات المنشورة','Free entry and the published reductions'),'SVC.open(\'offers\')')
  +row(T('الطقس في الوجهة','Weather at the destination'),T('حالة الجو الآن في المحافظة','Current conditions in the governorate'),'SVC.open(\'weather\')')
  +row(T('جدول الرحلات المتاحة','Available trips'),T('مواعيد الجولات ومدة كل جولة','Departure times and length of each tour'),'SVC.open(\'trips\')')
  +row(T('خطوط السير والمسارات','Routes and itineraries'),T('ترتيب المحطات داخل الموقع','The stops in order inside a site'),'SVC.open(\'route\')')
  +row(T('المسافات والرسوم','Distances and fees'),T('المسافة بين موقعين، والرسوم المنشورة','Distance between two sites, and the published fees'),'SVC.open(\'distances\')')
  +row(T('أماكن الاستراحة ونقاط التجمع','Rest areas and meeting points'),T('أين تلتقي وأين تستريح','Where to meet and where to rest'),'SVC.open(\'rest\')')
  +row(T('الأسئلة المتكررة','Frequently asked questions'),T('الكود، الحجز، الدفع، الأسعار','The code, booking, payment, prices'),'SVC.open(\'faq\')')
  +row(T('برنامج الولاء','Loyalty programme'),T('نقاط الحجوزات ومستواك','Booking points and your level'),'SVC.open(\'loyalty\')')
  +row(T('خدمات الأعضاء','Member services'),T('حجوزاتك وبياناتك ولغتك','Your bookings, details and language'),'SVC.open(\'members\')')
  +row(T('مكاتب الشركة','Company offices'),T('العناوين وساعات العمل','Addresses and opening hours'),'SVC.open(\'offices\')')
  +row(T('معلومات الاتصال','Contact details'),T('كيف تصل بنا','How to reach us'),'SVC.open(\'contact\')')
  +(last?row(T('حالة طلبك الأخير','Your latest request'),last.n+' · '+last.code,'SVC.open(\'status\',\''+last.code+'\')'):'');
}

/* ---------- 2. offers ---------- */
function rOffers(){
 var free=(window.DATA&&DATA.sites?DATA.sites:[]).filter(function(s){return s.free;});
 var list=free.length?free.slice(0,12).map(function(s){
   return '<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #f0ece6"><span>'+esc(siteName(s))+'</span><b style="color:#1f7a44">'+T('دخول مجاني','Free entry')+'</b></div>';
 }).join(''):'<div style="font-size:13px;color:#7c746b">'+T('لا مواقع بدخول مجاني في القائمة الرسمية التي راجعناها.','No free-entry sites in the official list we checked.')+'</div>';
 return head(T('العروض والترويج','Offers and promotions'))
  +panel('<div style="font-weight:900;font-size:15px;margin-bottom:8px">'+T('التخفيضات المنشورة رسميًا','Published official reductions')+'</div>'
   +kv(T('أقل من 6 سنين','Under 6'),T('مجانًا','Free'))
   +kv(T('طالب','Student'),T('سعر الطالب بهوية طالب، والسن 24 سنة أو أقل','Student rate with a student ID, age 24 or under'))
   +kv(T('زوج/زوجة المصري','Spouse of an Egyptian'),T('يدفع سعر المصري','Pays the Egyptian rate'))
   +kv(T('الزائر العربي','Arab visitor'),T('من 1 يناير 2026 يدفع سعر الأجنبي','From 1 January 2026 pays the foreign rate')))
  +panel('<div style="font-weight:900;font-size:15px;margin-bottom:8px">'+T('الدخول المجاني','Free entry')+'</div>'+list)
  +panel('<div style="font-weight:900;font-size:15px;margin-bottom:6px">'+T('عروض ترويجية','Promotional offers')+'</div>'
   +'<div style="font-size:13px;color:#7c746b;line-height:1.7">'+T('لا توجد عروض ترويجية منشورة حاليًا. تُنشر هنا عندما تعتمدها إدارة عرفني، ولن يُعرض خصم غير معتمد.','There are no promotional offers published right now. They appear here once Arafni approves them; no unapproved discount is ever shown.')+'</div>')
  +srcLine(T('التخفيضات من قواعد التذاكر الرسمية المدرجة مع أسعار المواقع.','The reductions come from the official ticket rules listed with the site prices.'));
}

/* ---------- 3. weather ---------- */
var WMO={0:['صافٍ','Clear'],1:['صافٍ غالبًا','Mostly clear'],2:['غائم جزئيًا','Partly cloudy'],3:['غائم','Overcast'],45:['ضباب','Fog'],48:['ضباب متجمد','Rime fog'],51:['رذاذ خفيف','Light drizzle'],53:['رذاذ','Drizzle'],55:['رذاذ كثيف','Dense drizzle'],61:['مطر خفيف','Light rain'],63:['مطر','Rain'],65:['مطر غزير','Heavy rain'],71:['ثلج خفيف','Light snow'],73:['ثلج','Snow'],75:['ثلج كثيف','Heavy snow'],80:['زخات خفيفة','Light showers'],81:['زخات','Showers'],82:['زخات غزيرة','Violent showers'],95:['عاصفة رعدية','Thunderstorm'],96:['عاصفة رعدية مع برَد','Thunderstorm with hail'],99:['عاصفة رعدية شديدة','Severe thunderstorm']};
function wmoText(c){var w=WMO[c];return w?T(w[0],w[1]):T('حالة غير معروفة','Unknown');}
function weatherGovList(){
 var out=[],seen={};
 sitesWithCoords().forEach(function(s){if(!seen[s.gv]){seen[s.gv]=1;out.push(s.gv);}});
 return out;
}
function firstSiteCoords(gv){
 var list=sitesWithCoords().filter(function(s){return !gv||s.gv===gv;});
 return list.length?{s:list[0],p:coords()[list[0].id]}:null;
}
function rWeather(){
 var gvs=weatherGovList();
 var gv=SVC.arg||SVC.wxGov||gvs[0];
 SVC.wxGov=gv;
 var pick='<div class="pills" style="margin:0 0 10px">'+gvs.map(function(g){
   return '<button class="'+(g===gv?'on':'')+'" onclick="SVC.setWxGov(\''+g+'\')">'+esc(govName(g))+'</button>';
 }).join('')+'</div>';
 var body;
 if(SVC.wx&&SVC.wx.gv===gv){
  var w=SVC.wx;
  body=panel('<div style="display:flex;align-items:center;gap:14px"><div style="font-size:34px;font-weight:900;color:#262321">'+ar(Math.round(w.t))+'°</div>'
   +'<div><div style="font-weight:900;font-size:15px">'+wmoText(w.code)+'</div><div style="font-size:12px;color:#7c746b">'+esc(w.place)+'</div></div></div>'
   +kv(T('الريح','Wind'),ar(Math.round(w.wind))+' '+T('كم/س','km/h'))
   +kv(T('الرطوبة','Humidity'),ar(Math.round(w.rh))+'٪')
   +kv(T('وقت القراءة','Read at'),w.at)
   +'<div style="font-size:11px;color:#7c746b;margin-top:8px">'+T('المصدر: Open-Meteo · تُقرأ عند فتح الشاشة','Source: Open-Meteo · read when the screen opens')+'</div>');
 } else if(SVC.wxErr===gv){
  body=panel('<div style="font-size:13.5px;color:#8a4a1c;line-height:1.8">'+T('تعذّر جلب الطقس الآن. الشاشة تحتاج اتصالًا بالإنترنت، ولن نعرض رقمًا غير مقروء من مصدر.','Could not fetch the weather now. This screen needs an internet connection, and we will not show a number that was not read from a source.')+'</div>');
 } else {
  body=panel('<div style="font-size:13.5px;color:#7c746b">'+T('جارٍ قراءة الطقس…','Reading the weather…')+'</div>');
 }
 return head(T('الطقس في الوجهة','Weather at the destination'),T('الحالة الآن في المحافظة، مقروءة من خدمة طقس عامة.','Current conditions in the governorate, read from a public weather service.'))
  +'<div style="margin:0 14px 6px">'+pick+'</div>'+body
  +srcLine(T('تُقرأ الدرجة والريح والرطوبة من Open-Meteo لإحداثيات أول موقع موثّق في المحافظة.','Temperature, wind and humidity are read from Open-Meteo for the coordinates of the first recorded site in the governorate.'))
  +wxKick(gv);
}
SVC.setWxGov=function(gv){SVC.arg=gv;SVC.wxGov=gv;SVC.wxErr=null;SVC.wx=null;SVC.wxBusy=null;SVC.render();};
SVC.fetchWx=function(gv){
 var pickSite=firstSiteCoords(gv);
 if(!pickSite){SVC.wxErr=gv;SVC.render();return;}
 var p=pickSite.p;
 var url='https://api.open-meteo.com/v1/forecast?latitude='+p[0]+'&longitude='+p[1]
  +'&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=Africa%2FCairo';
 fetch(url,{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){
   var c=j&&j.current;
   if(!c||typeof c.temperature_2m!=='number'){throw new Error('no data');}
   var at='';
   try{at=new Date(c.time).toLocaleString(en()?'en-GB':'ar-EG',{hour:'2-digit',minute:'2-digit',day:'numeric',month:'short'});}catch(e){at=c.time||'';}
   SVC.wx={gv:gv,t:c.temperature_2m,wind:c.wind_speed_10m,rh:c.relative_humidity_2m,code:c.weather_code,at:at,place:siteName(pickSite.s)};
   SVC.wxErr=null;
 }).catch(function(){SVC.wxErr=gv;SVC.wx=null;}).then(function(){
   if(SVC.wxBusy===gv)SVC.wxBusy=null;
   if(SVC.key==='weather')SVC.render();
 });
};

function wxKick(gv){
 if(SVC.wxBusy===gv)return '';
 if(SVC.wx&&SVC.wx.gv===gv)return '';
 if(SVC.wxErr===gv)return '';
 SVC.wxBusy=gv;
 setTimeout(function(){SVC.fetchWx(gv);},30);
 return '';
}

/* ---------- 4. faq ---------- */
var FAQ=[
 ['هل الكود مجاني؟','Is the code free?','نعم. عند كل نقش رمز QR تسمع عينة 30 ثانية، والشرح كامل مجانًا بلا حجز ولا دفع.','Yes. At each inscription a QR code gives you a 30-second sample, and the full explanation is free with no booking and no payment.'],
 ['كيف أحجز مرشدًا؟','How do I book a guide?','من «احجز مرشدًا» تختار المحافظة ثم المرشد، وتختار التاريخ والساعة والمدة واللغة، ثم تؤكد فيظهر لك رقم الحجز.','From “Book a guide” you pick the governorate and the guide, then the date, time, duration and language, and confirm to get your booking number.'],
 ['ما خيارات الدفع؟','What are the payment options?','فودافون كاش والمحافظ، إنستاباي، فيزا/ماستركارد، أو كاش للمرشد عند بداية المسار.','Vodafone Cash and the other wallets, InstaPay, Visa/Mastercard, or cash to the guide at the start of the walk.'],
 ['هل الأسعار رسمية؟','Are the prices official?','أسعار التذاكر من قائمة وزارة السياحة والآثار، ومكتوب معها تاريخ القراءة والمصدر. سعر المرشد سوقي ومعلن بالساعة.','Ticket prices come from the Ministry of Tourism and Antiquities list, with the read date and the source shown. The guide rate is a market rate, announced per hour.'],
 ['هل التطبيق يبيع تذاكر؟','Does the app sell tickets?','لا. عرفني يوصلك بمرشد من المكان، ويعرض سعر التذكرة الرسمي، ولا يبيع تذاكر.','No. Arafni connects you to a guide at the site and shows the official ticket price; it does not sell tickets.'],
 ['هل الأسماء والصور حقيقية؟','Are the names and photos real?','الأسماء والصور توضيحية وليست لمرشدين مسجلين، والصور مولّدة بالذكاء الاصطناعي.','The names and photos are illustrative, not registered guides, and the photos are AI-generated.'],
 ['كيف أعدل أو ألغي الحجز؟','How do I change or cancel a booking?','من «حجوزاتي» افتح الحجز ثم «حالة الطلب»، وهناك تجد التعديل والإلغاء.','In “Bookings” open the booking, then “Request status”, where you find change and cancel.'],
 ['ما نوع الزائر ولماذا يؤثر على السعر؟','What is the visitor type and why does it change the price?','السعر يختلف بين المصري والأجنبي في القائمة الرسمية، فتختار نوعك مرة ويُحفظ على الجهاز.','The official list prices Egyptians and foreign visitors differently, so you choose your type once and it is kept on the device.'],
 ['هل يعمل التطبيق بلا إنترنت؟','Does the app work offline?','المواقع والأسعار وأكواد الشرح تعمل بلا إنترنت بعد أول فتح. الطقس فقط يحتاج اتصالًا.','Sites, prices and the explanation codes work offline after the first visit. Only the weather needs a connection.']
];
function rFaq(){
 return head(T('الأسئلة المتكررة','Frequently asked questions'))
  +FAQ.map(function(q){
    return '<div style="margin:0 14px 10px;background:#fff;border:1px solid #e7e1d9;border-radius:14px;padding:13px">'
     +'<div style="font-weight:900;font-size:14px">'+T(q[0],q[1])+'</div>'
     +'<div style="font-size:13px;color:#4a443e;line-height:1.8;margin-top:6px">'+T(q[2],q[3])+'</div></div>';
  }).join('');
}

/* ---------- 5. offices ---------- */
function rOffices(){
 return head(T('مكاتب الشركة','Company offices'))
  +panel('<div style="font-weight:900;font-size:15px;margin-bottom:6px">'+T('لا عناوين منشورة بعد','No published addresses yet')+'</div>'
   +'<div style="font-size:13px;color:#7c746b;line-height:1.8">'+T('لم تُعتمد عناوين مكاتب عرفني ولا ساعات عملها. تُضاف هنا عند اعتمادها، ولن نضع عنوانًا غير مؤكد.','Arafni office addresses and opening hours have not been approved yet. They are added here once approved; we do not show an unconfirmed address.')+'</div>')
  +row(T('معلومات الاتصال','Contact details'),T('القنوات المتاحة الآن','The channels available now'),'SVC.open(\'contact\')');
}

/* ---------- 6. loyalty ---------- */
function rLoyalty(){
 var n=bookings().length;
 var pts=n*10;
 return head(T('برنامج الولاء','Loyalty programme'),T('نموذج مبدئي بانتظار اعتماد الشروط من إدارة عرفني.','A draft model, pending approval of the terms by Arafni.'))
  +panel('<div style="display:flex;gap:14px;align-items:center"><div style="text-align:center"><div style="font-size:30px;font-weight:900;color:#e2672b">'+ar(pts)+'</div><div style="font-size:11px;color:#7c746b">'+T('نقطة','points')+'</div></div>'
   +'<div style="flex:1"><div style="font-weight:900;font-size:14px">'+T('حجوزاتك: ','Your bookings: ')+ar(n)+'</div>'
   +'<div style="font-size:12px;color:#7c746b;line-height:1.7;margin-top:4px">'+T('كل حجز مؤكد يضيف 10 نقاط في النموذج المبدئي.','Each confirmed booking adds 10 points in the draft model.')+'</div></div></div>'
   +'<div style="height:10px;background:#e7e1d9;border-radius:9px;margin-top:12px"><div style="height:10px;width:'+Math.min(100,pts)+'%;background:#e2672b;border-radius:9px"></div></div>')
  +panel('<div style="font-weight:900;font-size:14px;margin-bottom:2px">'+T('الشروط (نموذج مبدئي)','Terms (draft)')+'</div><div style="margin-bottom:8px">'+sampleChip()+'</div>'
   +kv(T('10 نقاط لكل حجز','10 points per booking'),T('نموذج','draft'))
   +kv(T('100 نقطة','100 points'),T('خصم 10٪ على حجز تالٍ (نموذج)','10% off a later booking (draft)'))
   +kv(T('النقاط تنتهي','Points expire'),T('بعد 12 شهرًا (نموذج)','After 12 months (draft)'))
   +'<div style="font-size:12px;color:#8a4a1c;margin-top:8px;line-height:1.7">'+T('النقاط هنا محسوبة من حجوزات هذا الجهاز، والشروط أعلاه غير معتمدة بعد.','The points here are counted from the bookings on this device, and the terms above are not approved yet.')+'</div>')
  +row(T('حجوزاتي','My bookings'),'','go(\'mine\')');
}

/* ---------- 7. members ---------- */
function rMembers(){
 return head(T('خدمات الأعضاء','Member services'))
  +row(T('حجوزاتي','My bookings'),T('كل الحجوزات وحالتها','Every booking and its status'),'go(\'mine\')')
  +row(T('نوع الزائر','Visitor type'),window.visWord?visWord():'','visOpen()')
  +row(T('اللغة','Language'),en()?'English':'العربية','UI.toggle()')
  +row(T('برنامج الولاء','Loyalty programme'),T('نقاطك ومستواك','Your points and level'),'SVC.open(\'loyalty\')')
  +row(T('الأسئلة المتكررة','Frequently asked questions'),'','SVC.open(\'faq\')')
  +row(T('الاستفسارات والتواصل','Enquiries and contact'),'','SVC.open(\'contact\')')
  +row(T('وضع المرشد · لوحة الطلبات','Guide mode · request board'),T('لمن يعمل مرشدًا','For guides at work'),'gmOpen()');
}

/* ---------- 8. contact ---------- */
function rContact(){
 return head(T('معلومات الاتصال','Contact details'))
  +panel('<div style="font-weight:900;font-size:15px;margin-bottom:8px">'+T('البيانات الرسمية','Official details')+'</div>'
   +kv(T('الهاتف','Phone'),T('لم يُضف بعد','Not added yet'))
   +kv(T('البريد','Email'),T('لم يُضف بعد','Not added yet'))
   +kv(T('العنوان','Address'),T('لم يُضف بعد','Not added yet'))
   +'<div style="font-size:12px;color:#7c746b;margin-top:8px;line-height:1.7">'+T('هذه البيانات تحتاج اعتماد إدارة عرفني، ولا نضع رقمًا أو عنوانًا غير مؤكد.','These details need Arafni approval; we do not put an unconfirmed number or address.')+'</div>')
  +panel('<div style="font-weight:900;font-size:15px;margin-bottom:8px">'+T('قنوات داخل التطبيق تعمل الآن','Channels inside the app that work now')+'</div>'
   +'<div style="font-size:13px;color:#4a443e;line-height:1.9">· '+T('اسأل: مساعد التطبيق يجاوب عن الأسعار والمواعيد والحجز.','Ask: the app assistant answers on prices, hours and booking.')+'<br>'
   +'· '+T('حجوزاتي: كل حجز ورقمه وحالته.','Bookings: every booking with its number and status.')+'<br>'
   +'· '+T('وضع المرشد: لوحة الطلبات للمرشد.','Guide mode: the request board for the guide.')+'</div>')
  +row(T('افتح اسأل','Open Ask'),'','go(\'bot\')')
  +row(T('الأسئلة المتكررة','Frequently asked questions'),'','SVC.open(\'faq\')');
}

/* ---------- 9. rest areas ---------- */
function rRest(){
 var picks=['abydostemple','karnaktemple','pyramids'];
 var rows=picks.map(function(id){
   var s=siteById(id); if(!s)return '';
   return panel('<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div style="font-weight:900;font-size:14px">'+esc(siteName(s))+'</div>'+sampleChip()+'</div>'
    +kv(T('نقطة التجمع','Meeting point'),T('أمام بوابة الدخول','In front of the entrance gate'))
    +kv(T('مكان الاستراحة','Rest area'),T('المقهى داخل الموقع','The café inside the site'))
    +kv(T('دورات المياه','Washrooms'),T('قرب البوابة','Near the gate'))
    +kv(T('الالتقاء قبل الموعد','Meet before the time'),T('10 دقائق','10 minutes')));
 }).join('');
 return head(T('أماكن الاستراحة ونقاط التجمع','Rest areas and meeting points'),T('البنية جاهزة، والبيانات أدناه تجريبية لحد ما تعتمدها إدارة الموقع.','The structure is ready; the details below are sample data until the site management approves them.'))
  +rows
  +panel('<div style="font-size:12.5px;color:#8a4a1c;line-height:1.8">'+T('لا نضع بيانات استراحات رسمية قبل اعتمادها من إدارة الموقع، لأن الزائر يعتمد عليها في مكان غريب.','We do not publish official rest-area details before the site management approves them, because a visitor relies on them in an unfamiliar place.')+'</div>');
}

/* ---------- 10. trips ---------- */
function rTrips(){
 var guides=(window.DATA&&DATA.guides?DATA.guides:[]).slice(0,6);
 var times=['08:00','10:00','12:00'];
 var rows=guides.map(function(g,i){
   var s=siteById(g.site);
   var t=times[i%times.length];
   return '<div style="margin:0 14px 8px;background:#fff;border:1px solid #e7e1d9;border-radius:14px;padding:12px">'
    +'<div style="display:flex;justify-content:space-between;gap:10px"><b style="font-size:14px">'+(s?esc(siteName(s)):'')+'</b><b style="color:#e2672b">'+t+'</b></div>'
    +'<div style="font-size:12.5px;color:#7c746b;margin-top:4px">'+(window.gname?esc(gname(g)):esc(g.n))+' · '+T(ar(2)+' ساعتان','2 hours')+' · '+T(ar(g.p)+' ج.م/ساعة',g.p+' EGP/hour')+'</div>'
    +'<div style="margin-top:8px;display:flex;gap:6px"><span class="rchip">'+T('متاح','Available')+'</span><span class="rchip">'+esc(g.lic)+'</span></div>'
    +'<button class="sbtn2" style="width:100%;margin-top:10px" onclick="openItem(\''+g.id+'\')">'+T('افتح المرشد واحجز','Open the guide and book')+'</button></div>';
 }).join('');
 return head(T('جدول الرحلات المتاحة','Available trips'),T('المواعيد أدناه نموذجية. الجدول الحقيقي يحتاج قاعدة بيانات تشغيل من إدارة عرفني.','The times below are a sample. A real schedule needs an operations database from Arafni.'))
  +'<div style="margin:0 14px 10px;display:flex;gap:8px;align-items:center">'+sampleChip()+'<span style="font-size:12px;color:#7c746b">'+T('مواعيد ومقاعد نموذجية','Sample times and seats')+'</span></div>'
  +rows
  +srcLine(T('المرشدون وأسعار الساعة من بيانات التطبيق، والمواعيد والمقاعد نموذجية.','The guides and hourly rates come from the app data; the times and seats are sample data.'));
}

/* ---------- 11. route ---------- */
function rRoute(){
 var id=SVC.arg||'abydostemple';
 var s=siteById(id);
 var gs=(window.DATA&&DATA.guides?DATA.guides:[]).filter(function(g){return g.site===id});
 var stops=(window.siteSamples&&s)?siteSamples(s):[];
 var opts=sitesWithCoords();
 var pick='<div style="margin:0 14px 10px"><select onchange="SVC.open(\'route\',this.value)" style="width:100%;padding:11px;border:1px solid #e7e1d9;border-radius:12px;font-family:inherit;font-size:14px;background:#fff;color:#241f1b">'
  +((window.DATA&&DATA.guides?DATA.guides:[]).map(function(g){
     var st=siteById(g.site); if(!st)return '';
     return '<option value="'+g.site+'"'+(g.site===id?' selected':'')+'>'+esc(siteName(st))+'</option>';
   }).join(''))+'</select></div>';
 var body=stops.length?stops.map(function(q,i){
   return '<div style="display:flex;gap:12px;margin:0 14px 8px;background:#fff;border:1px solid #e7e1d9;border-radius:14px;padding:12px">'
    +'<div style="flex:0 0 auto;width:26px;height:26px;border-radius:50%;background:#e2672b;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:13px">'+ar(i+1)+'</div>'
    +'<div style="flex:1"><div style="font-weight:900;font-size:14px">'+esc(q.n?(q.n[en()?'en':'ar']||q.n.ar):'')+'</div>'
    +'<div style="font-size:12.5px;color:#7c746b;line-height:1.7;margin-top:4px">'+esc(q.t?(q.t[en()?'en':'ar']||q.t.ar):'')+'</div></div></div>';
 }).join(''):panel('<div style="font-size:13px;color:#7c746b">'+T('لا محطات مسجّلة لهذا الموقع بعد.','No recorded stops at this site yet.')+'</div>');
 return head(T('خطوط السير والمسارات','Routes and itineraries'),T('ترتيب المحطات داخل الموقع، من أول نقطة إلى آخرها.','The stops inside the site, in order from the first to the last.'))
  +pick+body
  +(gs.length?'<button class="btn" onclick="openItem(\''+gs[0].id+'\')">'+T('احجز مرشدًا لهذا الخط','Book a guide for this route')+'</button>':'')
  +srcLine(T('المحطات والنصوص من مكتبة الشرح المسموع في التطبيق.','The stops and their text come from the app’s spoken-explanation library.'));
}

/* ---------- 12. distances ---------- */
function rDistances(){
 var list=sitesWithCoords();
 if(list.length<2){return head(T('المسافات والرسوم','Distances and fees'))+panel('<div style="font-size:13px;color:#7c746b">'+T('لا إحداثيات كافية لحساب المسافة.','Not enough coordinates to compute a distance.')+'</div>');}
 var aId=SVC.arg&&SVC.arg.a?SVC.arg.a:list[0].id;
 var bId=SVC.arg&&SVC.arg.b?SVC.arg.b:(list[1]?list[1].id:list[0].id);
 var A=siteById(aId),B=siteById(bId);
 var d=km(coords()[aId],coords()[bId]);
 var opt=function(sel){
   return list.map(function(s){return '<option value="'+s.id+'"'+(s.id===sel?' selected':'')+'>'+esc(siteName(s))+' · '+esc(govName(s.gv))+'</option>';}).join('');
 };
 return head(T('المسافات والرسوم','Distances and fees'))
  +panel('<div style="font-size:12px;color:#7c746b;margin-bottom:6px">'+T('من','From')+'</div>'
   +'<select onchange="SVC.open(\'distances\',{a:this.value,b:\''+bId+'\'})" style="width:100%;padding:11px;border:1px solid #e7e1d9;border-radius:12px;font-family:inherit;font-size:14px;background:#fff;color:#241f1b">'+opt(aId)+'</select>'
   +'<div style="font-size:12px;color:#7c746b;margin:10px 0 6px">'+T('إلى','To')+'</div>'
   +'<select onchange="SVC.open(\'distances\',{a:\''+aId+'\',b:this.value})" style="width:100%;padding:11px;border:1px solid #e7e1d9;border-radius:12px;font-family:inherit;font-size:14px;background:#fff;color:#241f1b">'+opt(bId)+'</select>'
   +'<div style="text-align:center;margin-top:14px"><div style="font-size:28px;font-weight:900;color:#e2672b">'+ar(Math.round(d))+' '+T('كم','km')+'</div>'
   +'<div style="font-size:11.5px;color:#7c746b">'+T('مسافة تقريبية على خط مستقيم','Approximate straight-line distance')+'</div></div>')
  +panel('<div style="font-weight:900;font-size:14px;margin-bottom:8px">'+T('الرسوم المنشورة','Published fees')+'</div>'
   +kv(T('تذكرة ','Ticket: ')+(A?esc(siteName(A)):''),A&&A.pr?ar(A.pr[0])+' '+T('ج.م للأجنبي','EGP foreign')+' · '+ar(A.pr[2])+' '+T('ج.م للمصري','EGP Egyptian'):'—')
   +kv(T('مرشد بالساعة','Guide per hour'),T('من 250 ج.م','From 250 EGP'))
   +kv(T('رسوم حجز إضافية','Extra booking fee'),T('لا يوجد','None'))
   +kv(T('عمولة على الحجز','Commission on a booking'),T('15٪ تُقسم مع المرشد','15%, shared with the guide')))
  +srcLine(T('الإحداثيات من ويكيبيديا الإنجليزية، والأسعار من قائمة وزارة السياحة والآثار. المسافة لا تشمل زمن الطريق.','Coordinates from English Wikipedia; prices from the Ministry of Tourism and Antiquities list. The distance does not include travel time.'));
}

/* ---------- 13. fees ---------- */
function rFees(){
 var s=siteById('abydostemple')||(window.DATA?DATA.sites[0]:null);
 return head(T('الأسعار والرسوم الإضافية','Prices and extra fees'))
  +panel(s?('<div style="font-weight:900;font-size:14px;margin-bottom:8px">'+esc(siteName(s))+'</div>'
   +kv(T('أجنبي','Foreign'),ar(s.pr[0])+' '+T('ج.م','EGP'))
   +kv(T('طالب أجنبي','Foreign student'),ar(s.pr[1])+' '+T('ج.م','EGP'))
   +kv(T('مصري','Egyptian'),ar(s.pr[2])+' '+T('ج.م','EGP'))
   +kv(T('طالب مصري','Egyptian student'),ar(s.pr[3])+' '+T('ج.م','EGP'))):'')
  +panel('<div style="font-weight:900;font-size:14px;margin-bottom:8px">'+T('رسوم إضافية','Extra fees')+'</div>'
   +kv(T('أقل من 6 سنين','Under 6'),T('مجانًا','Free'))
   +kv(T('الزوج/الزوجة الأجنبي لمصري','Foreign spouse of an Egyptian'),T('سعر المصري','Egyptian rate'))
   +kv(T('الزائر العربي من 2026','Arab visitor from 2026'),T('سعر الأجنبي','Foreign rate'))
   +kv(T('رسوم خدمة عرفني','Arafni service fee'),T('لا يوجد','None')))
  +srcLine(T('الأسعار من قائمة وزارة السياحة والآثار، والمصدر وتاريخ القراءة مكتوبان مع كل موقع.','Prices come from the Ministry of Tourism and Antiquities list; the source and read date are shown with every site.'));
}

/* ---------- 14. booking status ---------- */
function st(x){
 if(!x)return '';
 if(x.st==='accepted')return T('قبل المرشد','Accepted by the guide');
 if(x.st==='declined')return T('اعتذر المرشد','Declined by the guide');
 if(x.st==='canceled')return T('ملغي','Cancelled');
 if(x.st==='done')return T('تمت الجولة','Completed');
 return T('بانتظار المرشد','Waiting for the guide');
}
function timeline(x){
 var steps=[
  {t:T('تم إنشاء الطلب','Request created'),ok:true},
  {t:T('بانتظار موافقة المرشد','Waiting for the guide'),ok:true},
  {t:T('موافقة المرشد','Guide accepted'),ok:x.st==='accepted'||x.st==='done'},
  {t:T('تأكيد الوصول','Arrival confirmed'),ok:!!x.arrivedAt},
  {t:T('انتهاء الجولة','Walk completed'),ok:x.st==='done'}
 ];
 return steps.map(function(s,i){
  return '<div style="display:flex;gap:10px;align-items:flex-start;padding:6px 0"><div style="flex:0 0 auto;width:18px;height:18px;border-radius:50%;border:2px solid '+(s.ok?'#e2672b':'#e7e1d9')+';background:'+(s.ok?'#e2672b':'#fff')+'"></div>'
   +'<div style="font-size:13px;color:'+(s.ok?'#241f1b':'#7c746b')+'">'+s.t+'</div></div>';
 }).join('');
}
function rStatus(){
 var code=SVC.arg;
 var x=code?bookingByCode(code):null;
 if(!x){return head(T('حالة الطلب','Request status'))+panel('<div style="font-size:13px;color:#7c746b">'+T('لا حجز بهذا الرقم على هذا الجهاز.','No booking with that number on this device.')+'</div>');}
 var g=guideOf(x), s=x.site?siteById(x.site):null;
 return head(T('حالة الطلب','Request status'),T('رقم الحجز: ','Booking number: ')+'<b>'+esc(x.code)+'</b>')
  +panel('<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div style="font-weight:900;font-size:15px">'+esc(x.n||'')+'</div><span class="stchip '+(x.st||'pending')+'">'+st(x)+'</span></div>'
   +kv(T('بيانات المرشد','Guide details'),esc(g?(ar(g.lic)+' · '+g.langs):'—'))
   +kv(T('الموقع','Site'),esc(s?siteName(s):(x.pl||'')))
   +kv(T('الموعد','When'),esc(x.date?((window.bkWhen?bkWhen(x):'')):''))
   +kv(T('اللغة','Language'),esc(x.lang||T('غير محددة','Not set')))
   +kv(T('الإجمالي','Total'),ar(x.total||x.p)+T(' ج.م',' EGP'))
   +kv(T('الدفع','Payment'),esc(x.py||T('لم يُحدد','Not set'))+' · '+(x.paid?'<b style="color:#1f7a44">'+T('مدفوع (محاكاة)','Paid (simulated)')+'</b>':T('غير مدفوع','Not paid')))
   +kv(T('الوصول','Arrival'),x.arrivedAt?esc(x.arrivedAt):T('لم يُؤكد','Not confirmed')))
  +panel('<div style="font-weight:900;font-size:14px;margin-bottom:6px">'+T('مسار الطلب','The request timeline')+'</div>'+timeline(x))
  +'<div style="margin:0 14px 10px;display:flex;gap:8px;flex-wrap:wrap">'
   +'<button class="sbtn2" style="flex:1;min-width:44%" onclick="SVC.open(\'pay\',\''+x.code+'\')">'+T('الدفع','Payment')+'</button>'
   +'<button class="sbtn2" style="flex:1;min-width:44%" onclick="SVC.open(\'arrive\',\''+x.code+'\')">'+T('تأكيد الوصول','Confirm arrival')+'</button>'
   +'<button class="sbtn2" style="flex:1;min-width:44%" onclick="SVC.edit(\''+x.code+'\')">'+T('تعديل الموعد','Change the date')+'</button>'
   +'<button class="sbtn2" style="flex:1;min-width:44%;color:#8a1c1c;border-color:#e8c9c9" onclick="SVC.cancel(\''+x.code+'\')">'+T('إلغاء الحجز','Cancel the booking')+'</button>'
   +'<button class="sbtn2" style="flex:1;min-width:100%" onclick="SVC.card(\''+x.code+'\')">'+T('بطاقة الحجز','Booking card')+'</button></div>'
  +panel('<div style="font-size:11.5px;color:#8a4a1c;line-height:1.8">'+T('الحالة على هذا الجهاز فقط. إبلاغ المرشد نفسه يحتاج سيرفر تشغيل.','The status lives on this device only. Telling the guide needs an operations server.')+'</div>');
}
SVC.edit=function(code){
 var x=bookingByCode(code); if(!x)return;
 var d=x.date||'';
 var inp='<div style="margin:0 14px 10px;background:#fff;border:1px solid #e7e1d9;border-radius:14px;padding:14px">'
  +'<div style="font-weight:900;font-size:14px;margin-bottom:8px">'+T('تعديل الموعد','Change the date')+'</div>'
  +'<input id="ed_date" type="date" value="'+d+'" min="'+(window.bkToday?bkToday():'')+'" style="width:100%;padding:11px;border:1px solid #e7e1d9;border-radius:12px;font-family:inherit;font-size:14px;background:#fff;color:#241f1b">'
  +'<div style="display:flex;gap:8px;margin-top:8px"><select id="ed_time" style="flex:1;padding:11px;border:1px solid #e7e1d9;border-radius:12px;font-family:inherit;font-size:14px;background:#fff;color:#241f1b">'
  +(window.bkTimes?bkTimes():['08:00','10:00','12:00']).map(function(t){return '<option value="'+t+'"'+(x.time===t?' selected':'')+'>'+t+'</option>';}).join('')+'</select>'
  +'<select id="ed_dur" style="flex:1;padding:11px;border:1px solid #e7e1d9;border-radius:12px;font-family:inherit;font-size:14px;background:#fff;color:#241f1b">'
  +[1,2,3,4].map(function(h){return '<option value="'+h+'"'+((x.dur||1)===h?' selected':'')+'>'+ar(h)+' '+T('ساعة','hour')+'</option>';}).join('')+'</select></div>'
  +'<button class="btn" style="margin:12px 0 0" onclick="SVC.saveEdit(\''+code+'\')">'+T('احفظ التعديل','Save the change')+'</button>'
  +'<div style="font-size:11.5px;color:#8a4a1c;margin-top:8px;line-height:1.7">'+T('التعديل محلي على هذا الجهاز، ويحتاج تأكيد المرشد في التشغيل الحقيقي.','The change is local to this device and would need the guide’s confirmation in real operations.')+'</div></div>';
 box().innerHTML=head(T('تعديل الحجز','Change the booking'))+inp;
 var back=document.querySelector('#s-svc .back'); if(back)back.setAttribute('onclick','SVC.open(\'status\',\''+code+'\')');
};
SVC.saveEdit=function(code){
 var b=bookings(); for(var i=0;i<b.length;i++){
  if(b[i].code===code){
   var d=document.getElementById('ed_date'), t=document.getElementById('ed_time'), u=document.getElementById('ed_dur');
   if(d&&d.value)b[i].date=d.value;
   if(t)b[i].time=t.value;
   if(u){b[i].dur=parseInt(u.value,10)||1; b[i].total=(b[i].p||0)*b[i].dur;}
   b[i].editedAt=nowLocal();
  }
 }
 saveBookings(b); SVC.open('status',code);
};
SVC.cancel=function(code){
 var b=bookings(); for(var i=0;i<b.length;i++){if(b[i].code===code){b[i].st='canceled';b[i].stAt=Date.now();}}
 saveBookings(b); SVC.open('status',code);
};
SVC.card=function(code){
 if(window.lastDone!==undefined){window.lastDone=code;}
 if(window.renderDone){renderDone(code);}
 go('done');
};

/* ---------- 15. payment ---------- */
var PAYS4=[
 ['wallet',['فودافون كاش والمحافظ','Vodafone Cash and wallets']],
 ['ipn',['إنستاباي','InstaPay']],
 ['card',['فيزا / ماستركارد','Visa / Mastercard']],
 ['cash',['كاش عند المرشد','Cash to the guide']]
];
function rPay(){
 var code=SVC.arg, x=code?bookingByCode(code):null;
 if(!x){return head(T('الدفع','Payment'))+panel('<div style="font-size:13px;color:#7c746b">'+T('افتح الدفع من حالة الطلب.','Open the payment from the request status.')+'</div>');}
 var cur=x.payKey||'wallet';
 var opts=PAYS4.map(function(p){
  return '<div class="opt'+(cur===p[0]?' on':'')+'" onclick="SVC.setPay(\''+code+'\',\''+p[0]+'\')"><div class="opti">'+(p[0]==='cash'?'4':(p[0]==='card'?'3':(p[0]==='ipn'?'2':'1')))+'</div><div><div class="optt">'+T(p[1][0],p[1][1])+'</div></div></div>';
 }).join('');
 return head(T('الدفع','Payment'),T('المبلغ: ','Amount: ')+'<b>'+ar(x.total||x.p)+T(' ج.م',' EGP')+'</b>')
  +panel(opts
   +'<div style="font-size:12px;color:#7c746b;margin-top:10px;line-height:1.7">'+T('في التشغيل الحقيقي يتم التحويل أو السداد عند بداية المسار، ويظهر للمرشد الحجز برقمه.','In real operations the transfer or the payment happens at the start of the walk, and the guide sees the booking with its number.')+'</div>')
  +'<button class="btn" onclick="SVC.pay(\''+code+'\')">'+T('تأكيد الدفع','Confirm the payment')+'</button>'
  +panel('<div style="font-size:12px;color:#8a4a1c;line-height:1.8">'+T('محاكاة: لا يُحصَّل أي مبلغ ولا يُرسل إلى أي جهة. الشاشة تحفظ الحالة على هذا الجهاز فقط.','Simulation: no money is collected and nothing is sent anywhere. The screen keeps the state on this device only.')+'</div>');
}
SVC.setPay=function(code,key){
 var b=bookings(); for(var i=0;i<b.length;i++){if(b[i].code===code)b[i].payKey=key;}
 saveBookings(b); SVC.open('pay',code);
};
SVC.pay=function(code){
 var b=bookings();
 for(var i=0;i<b.length;i++){
  if(b[i].code===code){
   var k=b[i].payKey||'wallet';
   var nm={'wallet':T('فودافون كاش والمحافظ','Vodafone Cash and wallets'),'ipn':T('إنستاباي','InstaPay'),'card':T('فيزا / ماستركارد','Visa / Mastercard'),'cash':T('كاش عند المرشد','Cash to the guide')}[k];
   b[i].py=nm; b[i].payKey=k;
   if(k==='cash'){b[i].paid=false;b[i].payState='onsite';}
   else{b[i].paid=true;b[i].payState='simulated';b[i].paidAt=nowLocal();}
  }
 }
 saveBookings(b); SVC.open('status',code);
};

/* ---------- 16. arrival ---------- */
function rArrive(){
 var code=SVC.arg, x=code?bookingByCode(code):null;
 if(!x){return head(T('تأكيد الوصول','Confirm arrival'))+panel('<div style="font-size:13px;color:#7c746b">'+T('افتح تأكيد الوصول من حالة الطلب.','Open arrival confirmation from the request status.')+'</div>');}
 return head(T('تأكيد الوصول','Confirm arrival'))
  +panel(kv(T('رقم الحجز','Booking number'),esc(x.code))
   +kv(T('المرشد','Guide'),esc(x.n||''))
   +kv(T('الموعد','When'),esc(x.date?(window.bkWhen?bkWhen(x):x.date):''))
   +kv(T('الحالة الآن','Status now'),x.arrivedAt?T('تم تأكيد الوصول','Arrival confirmed'):T('لم يُؤكد بعد','Not confirmed yet')))
  +'<button class="btn" onclick="SVC.arrive(\''+code+'\')">'+T('أنا في المكان الآن','I am at the site now')+'</button>'
  +panel('<div style="font-size:12px;color:#8a4a1c;line-height:1.8">'+T('تأكيد الوصول في التشغيل الحقيقي يعتمد على موقع الجهاز وإشعار للمرشد. هنا يُسجَّل الوقت على هذا الجهاز فقط.','In real operations arrival relies on the device location and a notice to the guide. Here the time is recorded on this device only.')+'</div>');
}
SVC.arrive=function(code){
 var b=bookings();
 for(var i=0;i<b.length;i++){
  if(b[i].code===code){b[i].arrivedAt=nowLocal();}
 }
 saveBookings(b); SVC.open('status',code);
};
})();
