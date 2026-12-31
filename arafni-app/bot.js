/* عرفني · المساعد — answers only from the app's own data files.
   No network, no key, no service. Arabic first, English when the UI is in English. */
(function(){
'use strict';

function en(){return !!(window.UI&&UI.en());}
function num(n){return String(n);}

/* ---------- normalisation: how a visitor actually types ---------- */
function norm(s){
 return (s==null?'':String(s)).toLowerCase()
  .replace(/[\u064B-\u0652\u0670\u0640]/g,'')
  .replace(/[أإآٱ]/g,'ا')
  .replace(/ى/g,'ي')
  .replace(/ة/g,'ه')
  .replace(/[ؤئ]/g,'ء')
  .replace(/[^\u0621-\u064A0-9a-z ]/g,' ')
  .replace(/\s+/g,' ')
  .trim();
}
function words(s){return norm(s).split(' ').filter(function(w){return w.length>1;});}

/* ---------- intent vocabulary ---------- */
var V={
 price:['بكام','بكم','كام','سعر','اسعار','تذكره','تذاكر','ثمن','price','cost','ticket','tickets','how much','fee'],
 hours:['فاتح','تفتح','يفتح','امتي','امتى','مواعيد','ميعاد','معاد','وقت','ساعات','open','opening','hours','time','close','closing'],
 guide:['مرشد','مرشدين','مرشده','دليل','ادليل','guide','guides'],
 book:['احجز','حجز','بحجز','ازاي','كيف','طريقه','طريقة','book','booking','reserve'],
 qr:['qr','كود','كوده','باركود','باركود','مسح','امسح','سكان','scan','code','رمز'],
 insc:['نقش','نقوش','اثر','اثار','عينة','عينات','sample','samples','inscription','inscriptions'],
 gov:['محافظه','محافظات','governorate','governorates'],
 hello:['اهلا','السلام','مرحبا','هاي','hi','hello','hey','سلام']
};
function hit(q,list){
 var qw=q.split(' ');
 for(var i=0;i<list.length;i++){
  var t=norm(list[i]);
  if(!t)continue;
  if(t.indexOf(' ')>=0){if(q.indexOf(t)>=0)return true;continue;}
  for(var j=0;j<qw.length;j++){
   var w=qw[j];
   if(w===t||w==='ال'+t)return true;
   if(w.length>=t.length&&w.length<=t.length+2&&w.slice(w.length-t.length)===t)return true;
  }
  if(t.length>=5&&q.indexOf(t)>=0)return true;
 }
 return false;
}
/* what the app does not cover: decided before any place or governorate is matched */
var TOPICS=[
 {k:'transport',ar:'لا أغطي المواصلات: لا القطارات ولا الطيران ولا التاكسي ولا الأتوبيس.',
  en:'I do not cover transport: not trains, not flights, not taxis, not buses.',
  w:['قطار','القطر','بالقطر','قطارات','مترو','باص','اتوبيس','أتوبيس','طيران','طيارة','تاكسي','مواصلات','اوبر','أوبر','ميكروباص','train','trains','flight','flights','bus','buses','taxi','metro','transport','uber','drive']},
 {k:'hotels',ar:'لا أغطي الفنادق ولا أماكن النوم.',
  en:'I do not cover hotels or places to stay.',
  w:['فندق','فنادق','هوستل','بيت ضيافة','نوم','hotel','hotels','hostel','stay','airbnb','accommodation']},
 {k:'food',ar:'لا أغطي المطاعم ولا الأكل.',
  en:'I do not cover restaurants or food.',
  w:['مطعم','مطاعم','اكل','أكل','طعام','فطار','عشاء','غدا','كافيه','قهوة','restaurant','restaurants','food','eat','cafe','lunch','dinner','breakfast']},
 {k:'weather',ar:'لا أغطي الطقس.',
  en:'I do not cover the weather.',
  w:['طقس','الطقس','بتمطر','مطر','المطر','حرارة','الجو','شتا','weather','rain','raining','temperature','hot','cold','forecast']},
 {k:'money',ar:'لا أغطي الصرافة ولا تحويل العملة.',
  en:'I do not cover money exchange.',
  w:['صرافة','عملة','دولار','يورو','بنك','atm','exchange','currency','dollar','euro','bank']},
 {k:'safety',ar:'لا أغطي أخبار الأمان.',
  en:'I do not cover safety reports.',
  w:['امان','أمان','امنه','آمنة','امن','خطر','سلامة','safe','safety','dangerous','security']}
];
function topicOf(q){
 for(var i=0;i<TOPICS.length;i++){if(hit(q,TOPICS[i].w))return TOPICS[i];}
 return null;
}

/* ---------- entity matching ---------- */
var IDX=null;
function build(){
 if(IDX)return IDX;
 var sites=[],guides=[];
 (DATA.sites||[]).forEach(function(s){
  var en=window.I18NDICT?(window.I18NDICT[s.n]||''):'';
  var keys=[s.n,s.nEn,en,s.short||''];
  var sp=String(s.n||'').replace(/\s*\(.*?\)\s*/g,' ').trim();
  keys.push(sp);
  sites.push({s:s,keys:keys.map(norm).filter(function(k){return k.length>2;}),gv:norm(s.gv)});
 });
 (DATA.guides||[]).forEach(function(g){
  guides.push({g:g,keys:[norm(g.n)],site:(function(){var s=siteById(g.site);return s?norm(s.n):'';})()});
 });
 IDX={sites:sites,guides:guides};
 return IDX;
}
function stem(t){return t.replace(/^ال/,'');}
var DF=null;
function df(){
 if(DF)return DF;
 DF={};
 build().sites.forEach(function(r){
  var seen={};
  r.keys.forEach(function(k){k.split(' ').forEach(function(t){var st=stem(t);if(st.length<3||seen[st])return;seen[st]=1;DF[st]=(DF[st]||0)+1;});});
 });
 return DF;
}
function weight(st){var d=df()[st]||1;return st.length*(10/(1+d));}
function tokMatch(st,w){
 if(st===w)return true;
 if(st.length>=4&&w.length>=4&&(st.indexOf(w)>=0||w.indexOf(st)>=0))return true;
 if(st.length>=5&&w.length>=5&&st.slice(0,4)===w.slice(0,4))return true;
 return false;
}
function findSite(q,govKeys){
 var qw=q.split(' ').map(stem).filter(function(w){return w.length>=3;});
 var best=null,full=0,distinct=0;
 build().sites.forEach(function(r){
  var f=0,d=0;
  r.keys.forEach(function(k){
   k.split(' ').forEach(function(t){
     if(t.length<3)return;
     var st=stem(t),m=false;
     qw.forEach(function(w){if(tokMatch(st,w))m=true;});
     if(!m)return;
     var wgt=weight(st);
     f+=wgt;
     if(!(govKeys&&govKeys.indexOf(st)>=0))d+=wgt;
   });
  });
  if(f>full||(f===full&&d>distinct)){full=f;distinct=d;best=r.s;}
 });
 return {site:best,full:full,distinct:distinct};
}
function findGov(q){
 var best=null;
 (GOVS||[]).forEach(function(g){
  var a=norm(g.ar),b=norm(g.en||'');
  if(q.indexOf(a)>=0||(b&&q.indexOf(b)>=0)){if(!best||a.length>norm(best.ar).length)best=g;}
 });
 return best;
}
function sitesOfGov(g){return (DATA.sites||[]).filter(function(s){return s.gv===g.ar;});}
function guidesOfSite(id){return (DATA.guides||[]).filter(function(g){return g.site===id;});}
function guidesOfGov(g){var ids=sitesOfGov(g).map(function(s){return s.id;});
 return (DATA.guides||[]).filter(function(g){return ids.indexOf(g.site)>=0;});}

/* ---------- small builders ---------- */
function money(n){return en()?n+' EGP':num(n)+' ج.م';}
var AD='0123456789';
function lat(s){return String(s==null?'':s).replace(/[\u0660-\u0669]/g,function(d){return String(AD.indexOf(d));});}
var CAT={'موقع أثري':'archaeological site','متحف':'museum','معبد':'temple'};
var LG={'عربي':'Arabic','إنجليزي':'English','فرنساوي':'French','ألماني':'German','إسباني':'Spanish','إيطالي':'Italian'};
function ename(s){if(!s)return '';return en()?(s.nEn||(window.I18NDICT&&I18NDICT[s.n])||s.n):s.n;}
function ecat(c){return en()?(CAT[c]||c):c;}
function elang(t){return String(t||'').split('/').map(function(x){return en()?(LG[x.trim()]||x.trim()):x.trim();}).join(' / ');}
function elic(t){return en()?String(t||'').replace('رخصة','Licence'):t;}
function eyrs(t){return en()?lat(t).replace('سنة','years'):t;}
function priceLine(s){
 if(s.free)return en()?'Free entry, per the Ministry list.':'الدخول مجاني حسب قائمة وزارة السياحة والآثار.';
 if((s.tags||[]).indexOf('السعر من البوابة')>=0)return en()
  ?'The price is not confirmed in the list we read. Check the Ministry portal, egymonuments.com, before you go.'
  :'السعر غير مؤكد في القائمة التي راجعناها. راجع بوابة الوزارة egymonuments.com قبل الزيارة.';
 if(!s.pr||!s.pr.length){
  if(s.p)return en()?(s.p+' EGP, from the Ministry list.'):(num(s.p)+' ج.م، من قائمة الوزارة.');
  return en()
   ?'The Ministry list we read prints no price for this place, so the app does not give one.'
   :'قائمة الوزارة التي راجعناها لا تطبع سعرًا لهذا المكان، فلا نضع رقمًا من عندنا.';
 }
 var v=(typeof visType==='function')?visType():null;
 if(!v){
  var lba=en()?['foreign visitor','foreign student','Egyptian','Egyptian student']:['أجنبي','طالب أجنبي','مصري','طالب مصري'];
  var o0=[];s.pr.forEach(function(x,i){if(x)o0.push(lba[i]+' '+money(x));});
  return o0.join(en()?' · ':'، ')+(en()?' · pick Egyptian or foreign visitor to see your own price.':' · اختر مصري أو أجنبي لترى سعرك أنت.');
 }
 var pair,lb,other;
 if(v==='eg'){pair=[s.pr[2],s.pr[3]];lb=en()?['Egyptian','Egyptian student']:['مصري','طالب مصري'];other=(s.pr[0]?(en()?' · foreign visitor ':' · وللأجنبي ')+money(s.pr[0]):'');}
 else{pair=[s.pr[0],s.pr[1]];lb=en()?['foreign visitor','foreign student']:['أجنبي','طالب أجنبي'];other=(s.pr[2]?(en()?' · Egyptian ':' · وللمصري ')+money(s.pr[2]):'');}
 var out=[];
 pair.forEach(function(x,i){if(x)out.push(lb[i]+' '+money(x));});
 return out.join(en()?' · ':'، ')+other;
}
function hoursLine(s){
 var d=String(s.d||'').replace(/^[^·]*·\s*/,'');
 if(!d)return en()?'Not printed in the list we read.':'غير مطبوع في القائمة التي راجعناها.';
 if(d.indexOf('غير مؤكد')>=0)return en()?'Not confirmed in the list we read.':'غير مؤكدة في القائمة التي راجعناها.';
 return d;
}

/* ---------- answers ---------- */
function card(o){return {type:'card',title:o.title,lines:o.lines||[],price:o.price||'',links:o.links||[],meta:o.meta||''};}
function text(t){return {type:'text',text:t};}

function siteAnswer(s,intent){
 var c=card({
  title:ename(s),
  lines:[
   (en()?'Governorate of ':'محافظة ')+ (en()&&(govByAr(s.gv)||{}).en?govByAr(s.gv).en:s.gv) + (s.c?(' · '+ecat(s.c)):''),
   (en()?'Hours: ':'المواعيد: ')+hoursLine(s)
  ],
  price:priceLine(s),
  meta:(en()?'Prices and hours from the Ministry of Tourism and Antiquities list, read ':'الأسعار والمواعيد من قائمة وزارة السياحة والآثار، مراجعة ')+((typeof readDateLabel==='function')?readDateLabel():'')+'.',
  links:[{t:en()?'Open the place page':'افتح صفحة المكان',a:"openItem('"+s.id+"')"},
         {t:en()?'Guides for this place':'المرشدون على هذا المكان',a:"BOT.askSite('"+s.id+"')"}]
 });
 return [c];
}
function guidesAnswer(list,label,link){
 if(!list.length){
  var out=[text(en()?'No guide is registered on '+label+' yet.':'لا يوجد مرشد مسجّل على '+label+' بعد.')];
  if(link)out.push(card({title:label,lines:[],links:[link]}));
  return out;
 }
 var out=[text(en()?(list.length+(list.length===1?' guide':' guides')+' on '+label+':'):(num(list.length)+(list.length===1?' مرشد على ':' مرشدين على ')+label+':'))];
 list.slice(0,6).forEach(function(g){
  var s=siteById(g.site);
  out.push(card({
   title:gname(g),
   lines:[(en()?'Covers: ':'يغطي: ')+ename(s||{n:g.pl}),
          (g.lic?elic(g.lic)+' · ':'')+(g.yrs?eyrs(g.yrs):'')+(g.langs?(' · '+elang(g.langs)):'')],
   price:(en()?g.p+' EGP an hour':num(g.p)+' ج.م/ساعة'),
   links:[{t:en()?'Open the guide':'افتح صفحة المرشد',a:"openItem('"+g.id+"')"}]
  }));
 });
 return out;
}
function bookingAnswer(){
 return [card({
  title:en()?'How booking works':'كيف يعمل الحجز',
  lines:en()?[
   'Pick a place, then a guide on it, then the hour you want.',
   'You can walk the site with the guide, or take his recorded voice and walk alone. He is paid the same either way.',
   'The booking is recorded in the app and shown to the guide; you settle the money with him at the start of the route.',
   'The app adds 15% on each booking, shared with the guide.',
   'A QR code sits at each site: scanning it opens the site page with a free sample of up to 30 seconds. The full story comes with the guide you book.'
  ]:[
   'تختار مكانًا، ثم مرشدًا عليه، ثم الساعة التي تريدها.',
   'تسير مع المرشد في الموقع، أو تأخذ صوته المسجّل وتسير وحدك. ويأخذ أجره كاملًا في الحالتين.',
   'الحجز يُسجَّل في التطبيق ويظهر للمرشد، والسداد يكون معه عند بداية المسار.',
   'ويضيف التطبيق 15٪ على كل حجز، تُقسم مع المرشد.',
   'ولكل موقع رمز QR: مسحه يفتح صفحة الموقع مع عينة مجانية حتى 30 ثانية، والشرح الكامل مع مرشد تحجزه.'
  ],
  links:[{t:en()?'Find a guide':'ابحث عن مرشد',a:"setTab('guides');go('list')"}]
 })];
}
function qrAnswer(){
 return [card({
  title:en()?'What the QR does':'ماذا يفعل رمز QR',
  lines:en()?[
   'Every site carries its own code.',
   'Scanning it opens that site: its page, its spoken sample and its guides, in the language you choose.',
   'The sample is free, with no booking and no account. The full story comes with the guide you book.',
   'The guide card you print carries a code that opens his profile and his sample.'
  ]:[
   'لكل موقع رمز خاص به.',
   'مسحه يفتح صفحة الموقع: العينة المسموعة والمرشدين، باللغة التي تختارها.',
   'والعينة مجانية، ولا تحتاج حجزًا ولا حسابًا. والشرح الكامل مع المرشد الذي تحجزه.',
   'وكارت المرشد المطبوع يحمل رمزًا يفتح بروفايله وعينته المسموعة.'
  ],
  links:[{t:en()?'Open the site codes':'افتح رموز المواقع',a:"setTab('qr');go('list')"}]
 })];
}
function sampleAnswer(){
 return [card({
  title:en()?'What you hear at a site':'ما تسمعه في الموقع',
  lines:en()?[
   'Each site carries one recorded sample, about thirty seconds, of a licensed guide explaining one of its inscriptions.',
   'The sample is free and needs no booking. The full explanation comes with the guide when you book him by the hour.',
   'The QR at the site opens the site page, where the sample sits with its guides.'
  ]:[
   'لكل موقع عينة مسجّلة مجانية، حتى ثلاثين ثانية، بصوت مرشد مرخّص يشرح أحد نقوشه.',
   'والعينة مجانية ولا تحتاج حجزًا. والشرح الكامل يأتي مع المرشد حين تحجزه بالساعة.',
   'ورموز QR عند المواقع تفتح صفحة الموقع، وفيها العينة والمرشدون.'
  ],
  links:[{t:en()?'Open the site codes':'افتح رموز المواقع',a:"setTab('qr');go('list')"},
         {t:en()?'Find a guide':'ابحث عن مرشد',a:"setTab('guides');go('list')"}]
 })];
}
function govAnswer(g,admit){
 var ss=sitesOfGov(g),gs=guidesOfGov(g);
 var lines=[];
 if(admit)lines.push(en()?'Hours and prices belong to each place, not to a governorate. These are its places in the app:'
                        :'المواعيد والأسعار تكون لكل مكان على حدة، لا للمحافظة. وهذه أماكنها في التطبيق:');
 if(!ss.length)lines.push(en()?'No place is registered in this governorate yet.':'لا يوجد مكان مسجّل في هذه المحافظة بعد.');
 else{
  lines.push(en()?(ss.length+(ss.length===1?' site':' sites')+(gs.length?' · '+gs.length+(gs.length===1?' guide':' guides'):''))
                :(num(ss.length)+' موقعًا'+(gs.length?(' · '+num(gs.length)+' مرشدًا'):'')));
  lines.push((en()?'Includes: ':'منها: ')+ss.slice(0,4).map(function(s){return ename(s);}).join(en()?', ':'، '));
 }
 return [card({
  title:(en()?'Governorate of ':'محافظة ')+(en()&&g.en?g.en:g.ar),
  lines:lines,
  links:[{t:en()?'Open the governorate':'افتح المحافظة',a:"openGov('"+g.id+"')"},
         {t:en()?'Its places':'أماكنها',a:"setTab('places');go('list');pickPGov('"+g.ar+"')"}]
 })];
}
function helpAnswer(){
 return [card({
  title:en()?'Ask me about':'اسألني عن',
  lines:en()?[
   'A ticket price or the hours of any place in the app.',
   'A guide for a place or a governorate, with his price an hour and his licence.',
   'How booking works, and what the QR does.',
   'I answer from the app data only. If something is not in it, I say so and point you to the screen that has it.'
  ]:[
   'سعر تذكرة أو مواعيد أي مكان في التطبيق.',
   'مرشد على مكان أو محافظة، بسعره في الساعة ورقم رخصته.',
   'كيف يعمل الحجز، وماذا يفعل رمز QR.',
   'أجيب من بيانات التطبيق وحدها. وما ليس فيها أقول إنه ليس فيها، وأدلّك على الشاشة التي فيه.'
  ]
 })];
}
function offTopicAnswer(t){
 return [card({
  title:en()?'Outside what the app covers':'هذا خارج ما يغطيه التطبيق',
  lines:[en()?t.en:t.ar,
   en()?'What I do cover: ticket prices and opening hours, the guides on each place with their hourly price, booking, and the QR code at each site.'
      :'الذي أغطيه: أسعار التذاكر والمواعيد، والمرشدون على كل مكان بسعرهم في الساعة، والحجز، ورمز QR عند كل موقع.'],
  links:[{t:en()?'Browse places':'تصفّح الأماكن',a:"setTab('places');go('list')"},
         {t:en()?'Browse guides':'تصفّح المرشدين',a:"setTab('guides');go('list')"}]
 })];
}
function unknownAnswer(q){
 return [card({
  title:en()?'This is not in the app data':'هذه المعلومة ليست في بيانات التطبيق',
  lines:en()?[
   'I do not have an answer to that, and I will not guess a price or a name.',
   'The place page holds its ticket and hours; the governorate page holds its guides.'
  ]:[
   'لا يوجد عندي جواب عن ذلك، ولا أخمّن سعرًا ولا اسمًا.',
   'صفحة المكان فيها التذكرة والمواعيد، وصفحة المحافظة فيها المرشدون.'
  ],
  links:[{t:en()?'Search places':'ابحث في الأماكن',a:"setTab('places');go('list')"},
         {t:en()?'Browse guides':'تصفّح المرشدين',a:"setTab('guides');go('list')"}]
 })];
}

/* ---------- the router ---------- */
function answer(raw){
 var q=norm(raw);
 if(!q)return helpAnswer();
 var wantPrice=hit(q,V.price),wantHours=hit(q,V.hours),wantGuide=hit(q,V.guide),
     wantBook=hit(q,V.book),wantQR=hit(q,V.qr),wantInsc=hit(q,V.insc),
     wantGov=hit(q,V.gov),hello=hit(q,V.hello);
 var gov=findGov(q);
 var gkeys=gov?norm(gov.ar).split(' ').concat(norm(gov.en||'').split(' ')).map(stem).filter(function(x){return x.length>2;}):null;
 var m=findSite(q,gkeys);
 var site=(m.full>0&&(m.distinct>0||!gov))?m.site:null;
 var topic=topicOf(q);
 if(wantQR)return qrAnswer();
 if(wantInsc)return sampleAnswer();
 if(topic)return offTopicAnswer(topic);

 if(site){
  if(wantGuide)return guidesAnswer(guidesOfSite(site.id),ename(site),{t:en()?'Open the place page':'افتح صفحة المكان',a:"openItem('"+site.id+"')"});
  if(wantPrice||wantHours)return siteAnswer(site);
  if(wantBook)return bookingAnswer();
  return siteAnswer(site);
 }
 if(wantGuide&&gov)return guidesAnswer(guidesOfGov(gov),(en()&&gov.en?gov.en:gov.ar),{t:en()?'Open the governorate':'افتح المحافظة',a:"openGov('"+gov.id+"')"});
 if(wantPrice||wantHours){
  if(gov)return govAnswer(gov,true);
  return [card({title:en()?'I cannot find that place':'لا أجد مكانًا بهذا الاسم',
   lines:en()?['No place with that name is in the app data, so I will not make up a ticket for it.','Try the place name as it appears on the site, or browse the list.']
            :['لا يوجد مكان بهذا الاسم في بيانات التطبيق، فلا أخترع له تذكرة.','جرّب اسم المكان كما هو مكتوب، أو تصفّح القائمة.'],
   links:[{t:en()?'Browse places':'تصفّح الأماكن',a:"setTab('places');go('list')"}]})];
 }
 if(wantBook)return bookingAnswer();
 if(wantQR)return qrAnswer();
 if(wantInsc)return sampleAnswer();
 if(gov)return govAnswer(gov);
 if(hello)return helpAnswer();
 if(q.length<4)return helpAnswer();
 return unknownAnswer(raw);
}

/* ---------- rendering ---------- */
var HIST=[];
var CHIPS_AR=['بكام تذكرة وادي الملوك؟','فاتح امتى معبد الكرنك؟','مين مرشد في أبيدوس؟','ازاي أحجز؟','الQR يعمل إيه؟'];
var CHIPS_EN=['Ticket price for the Valley of the Kings?','Opening hours of Karnak?','Who guides at Abydos?','How do I book?','What does the QR do?'];

function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

function bubbleMe(t){return '<div class="botrow me"><div class="botmsg botme">'+esc(t)+'</div></div>';}
function bubbleText(t){return '<div class="botrow"><div class="botmsg botai">'+esc(t)+'</div></div>';}
function blockCard(c){
 var h='<div class="botcard"><div class="bt2">'+esc(c.title)+'</div>';
 (c.lines||[]).forEach(function(l){if(l)h+='<div class="bl">'+esc(l)+'</div>';});
 if(c.price)h+='<div class="bprice">'+esc(c.price)+'</div>';
 if(c.meta)h+='<div class="bmeta">'+esc(c.meta)+'</div>';
 (c.links||[]).forEach(function(k){h+='<button class="botlink" onclick="'+k.a+'">'+esc(k.t)+'</button>';});
 return h+'</div>';
}
function blockHTML(b){return b.type==='card'?blockCard(b):bubbleText(b.text);}

function renderLog(){
 var log=document.getElementById('botlog'); if(!log)return;
 var ch=document.querySelector('.botchips'); if(ch)ch.style.display=(HIST.length<=1?'flex':'none');
 var h='';
 HIST.forEach(function(m){
  if(m.who==='me'){h+=bubbleMe(m.text);return;}
  h+=(m.text?bubbleText(m.text):'');
  (m.blocks||[]).forEach(function(b){h+=blockHTML(b);});
 });
 log.innerHTML=h;
 window.scrollTo(0,document.body.scrollHeight);
}
function chipsHTML(){
 var list=en()?CHIPS_EN:CHIPS_AR;
 return list.map(function(t){return '<button class="botchip" onclick="BOT.ask(\''+t.replace(/'/g,'')+'\')">'+esc(t)+'</button>';}).join('');
}
function renderBot(){
 var w=document.getElementById('botwrap'); if(!w)return;
 w.innerHTML='<div class="h1">'+(en()?'Ask Arafni':'اسأل عرفني')+'</div>'
  +'<div class="botsub">'+(en()
    ?'Prices, hours and guides, answered from the app data only. If it is not there, I say so.'
    :'أسعار ومواعيد ومرشدون، من بيانات التطبيق وحدها. وما ليس فيها أقول إنه ليس فيها.')+'</div>'
  +'<div id="botlog"></div>'
  +'<div class="pills botchips">'+chipsHTML()+'</div>';
 var bar=document.getElementById('botbar'); if(bar)bar.style.display=(window.curScreen==='bot')?'flex':'none';
 var inp=document.getElementById('botin');
 if(inp)inp.placeholder=en()?'Ask your question':'اكتب سؤالك';
 var sb=bar?bar.querySelector('button'):null;
 if(sb)sb.textContent=en()?'Send':'إرسال';
 if(!HIST.length){
  HIST.push({who:'ai',blocks:helpAnswer()});
 }
 renderLog();
}

function relang(){
 if(window.curScreen!=='bot'){return;}
 if(HIST.length===1&&HIST[0]&&HIST[0].who==='ai'){HIST.length=0;}
 renderBot();
}

function ask(raw){
 var q=String(raw||'').trim(); if(!q)return;
 HIST.push({who:'me',text:q});
 var out=answer(q);
 var cards=[],texts=[];
 out.forEach(function(b){if(b.type==='card')cards.push(b);else texts.push(b.text);});
 if(texts.length)HIST.push({who:'ai',text:texts.join(' '),blocks:cards});
 else HIST.push({who:'ai',blocks:cards});
 renderLog();
 var inp=document.getElementById('botin'); if(inp)inp.value='';
 var log=document.getElementById('botlog');
 var last=log.lastElementChild;
 if(last&&last.scrollIntoView)try{last.scrollIntoView({block:'nearest'});}catch(e){}
}

function send(){
 var inp=document.getElementById('botin'); if(!inp)return;
 ask(inp.value);
}
function leave(){
 var bar=document.getElementById('botbar'); if(bar)bar.style.display='none';
}

function askSite(id){
 var s=siteById(id); if(!s)return;
 HIST.push({who:'me',text:(en()?'Guides on ':'مرشدون على ')+ename(s)});
 HIST.push({who:'ai',blocks:guidesAnswer(guidesOfSite(id),ename(s))});
 renderLog();
}
window.BOT={ask:ask,askSite:askSite,send:send,render:renderBot,relang:relang,leave:leave,answer:answer,norm:norm};
document.addEventListener('DOMContentLoaded',function(){
 var inp=document.getElementById('botin');
 if(inp)inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();send();}});
});
})();
