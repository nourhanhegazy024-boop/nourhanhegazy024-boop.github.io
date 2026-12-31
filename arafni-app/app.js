
var DATA={
 sites:[
  {id:'s0',gv:'سوهاج',cr:'Olaf Tausch / CC BY 3.0 / ويكيميديا كومنز',img:'img/abydos.jpg',n:'معبد سيتي الأول بأبيدوس (العرابة المدفونة)',c:'موقع أثري',p:260,pr:[260,130,10,5],d:'سوهاج · من 7:00 ص · آخر دخول 4:00 م',b:'تضم قائمة الملوك في المعبد 76 اسمًا ملكيًا في ثلاثة صفوف، في كل صف 38 خرطوشة، واسم حتشبسوت غائب عنها.',tags:['أسعار رسمية']},
  {id:'s1',gv:'قنا',cr:'Mohamedsamah88 / CC BY-SA 4.0 / ويكيميديا كومنز',img:'img/dendera.jpg',n:'معبد دندرة (معبد حتحور)',c:'موقع أثري',p:300,pr:[300,150,20,10],d:'قنا · من 7:00 ص · آخر دخول 4:00 م',ex:['بانوراما السطح: +100 أجنبي / +20 مصري','الدهاليز (المقابر): +100 أجنبي / +50 مصري'],b:'بُني المعبد على مراحل من الدولة الوسطى حتى العصرين البطلمي والروماني، وسقفه يحمل السقف الفلكي الشهير.',tags:['أسعار رسمية']},
  {id:'s2',gv:'الأقصر',cr:'Holger Uwe Schmitt / CC BY-SA 4.0 / ويكيميديا كومنز',img:'img/karnak.jpg',n:'معابد الكرنك',c:'موقع أثري',p:600,pr:[600,300,40,20],d:'الأقصر · من 6:00 ص · آخر دخول 4:00 م',ex:['التذكرة شاملة متحف الأوبن إير جوه الكرنك'],b:'تضم صالة الأعمدة الكبرى 134 عمودًا في 16 صفًا على مساحة 5000 متر مربع، ومعظم بنائها في عهد سيتي الأول ورمسيس الثاني.',tags:['أسعار رسمية']},
  {id:'s3',gv:'الأقصر',cr:'Holger Uwe Schmitt / CC BY-SA 4.0 / ويكيميديا كومنز',img:'img/luxor.jpg',n:'معبد الأقصر',c:'موقع أثري',p:500,d:'الأقصر · السعر والمواعيد غير مؤكدين بعد',b:'بُني نحو 1400 قبل الميلاد، وأضاف إليه رمسيس الثاني أجزاء واسعة، وكان فيه مسلتان أصليتان.',tags:['السعر من البوابة']},
  {id:'s4',gv:'الأقصر',cr:'Holger Uwe Schmitt / CC BY-SA 4.0 / ويكيميديا كومنز',img:'img/valley.jpg',n:'وادي الملوك',c:'موقع أثري',p:750,d:'الأقصر · السعر والمواعيد غير مؤكدين بعد',b:'يضم 65 مقبرة وغرفة منقورة في الصخر، نُفذت على مدى نحو 500 سنة من الأسرة الثامنة عشرة إلى العشرين، واكتُشفت مقبرة توت عنخ آمون عام 1922.',tags:['السعر من البوابة']},
  {id:'s5',gv:'الأقصر',cr:'Holger Uwe Schmitt / CC BY-SA 4.0 / ويكيميديا كومنز',img:'img/hatshepsut.jpg',n:'معبد حتشبسوت (الدير البحري)',c:'موقع أثري',p:440,pr:[440,220,40,20],d:'الأقصر · من 6:00 ص · آخر دخول 4:00 م (الصيف 5:00 م)',ex:['العربية الكهربائية (جولف كارت) منفصلة: 25 جنيه'],b:'للمعبد ثلاث شرفات واسعة ترتفع من الصحراء إلى داخل الجبل، وكان المشرف على الأعمال سننموت.',tags:['أسعار رسمية']},
  {id:'s6',gv:'الأقصر',cr:'Olaf Tausch / CC BY 3.0 / ويكيميديا كومنز',img:'img/habu.jpg',n:'مدينة هابو',c:'موقع أثري',p:220,pr:[220,110,20,10],d:'الأقصر · من 6:00 ص · آخر دخول 4:00 م (الصيف 5:00 م)',ex:['من 1 أبريل 2027 يصبح السعر 300 / 150 / 40 / 20'],b:'معبد رمسيس الثالث الجنائزي، وتضم منقوشاته أشهر تصوير لصدّ شعوب البحر، وهو أفضل معبد جنائزي محفوظ في المنطقة.',tags:['أسعار رسمية']},
  {id:'s7',gv:'الجيزة',cr:'Hamerani / CC BY-SA 4.0 / ويكيميديا كومنز',img:'img/giza.jpg',n:'هضبة أهرامات الجيزة',c:'موقع أثري',p:700,pr:[700,350,60,30],d:'الجيزة · من 7:00 ص · آخر دخول 4:00 م',ex:['السعر للهضبة بس — الدخول جوه الهرم الأكبر منفصل: 1,500 جنيه على البوابة','داخل هرم خفرع: 280 جنيهًا، ويصبح 500 جنيه من أبريل 2027'],b:'بُني الهرم الأكبر بنحو 2٫3 مليون كتلة حجرية، وكان ارتفاعه الأصلي 146٫6 مترًا.',tags:['أسعار رسمية']},
  {id:'s8',gv:'القاهرة',cr:'Holger Uwe Schmitt / CC BY-SA 4.0 / ويكيميديا كومنز',img:'img/museum.jpg',n:'المتحف المصري بالتحرير',c:'موقع أثري',p:550,pr:[550,275,30,10],d:'القاهرة · من 9:00 ص · آخر دخول 4:00 م',ex:['دليل صوتي: 75 جنيه للأجنبي / 30 جنيه للمصري'],b:'افتُتح المتحف رسميًا في 15 نوفمبر 1902 في مكانه الحالي بميدان التحرير.',tags:['أسعار رسمية']},
  {id:'s9',gv:'القاهرة',n:'قلعة صلاح الدين الأيوبي',c:'موقع أثري',p:550,d:'القاهرة · السعر والمواعيد غير مؤكدين بعد',b:'',tags:['السعر من البوابة']},
  {id:'s10',gv:'القاهرة',n:'المتحف القبطي',c:'موقع أثري',p:280,d:'القاهرة · السعر والمواعيد غير مؤكدين بعد',b:'',tags:['السعر من البوابة']}
 ],
 guides:[
  {id:'g1',site:'abydostemple',n:'محمود عبد الرحمن',lic:'رخصة 2147',c:'مرشد مرخّص',p:300,pl:'معبد سيتي الأول (أبيدوس)',demo:1,yrs:'12 سنة',langs:'عربي/إنجليزي',lg:['ar','en'],d:'معبد سيتي الأول (أبيدوس) · 12 سنة · عربي/إنجليزي',b:'متخصص في قائمة الملوك والأوزيريون، ويعمل مع مجموعات صغيرة من أربعة أفراد. سجّل بنفسه عينات مدتها 30 ثانية على ثلاثة نقوش في أبيدوس. اليوم الكامل 2200 جنيه.',sp:['قائمة الملوك','السبعة مقاصير','الأوزيريون'],tags:['عربي','إنجليزي','أبيدوس','12 سنة']},
  {id:'g2',site:'dandarahtemple',n:'سارة مصطفى',lic:'رخصة 3891',c:'مرشد مرخّص',p:350,pl:'معبد دندرة',demo:1,yrs:'8 سنين',langs:'عربي/إنجليزي/فرنساوي',lg:['ar','en','fr'],d:'معبد دندرة · 8 سنين · عربي/إنجليزي/فرنساوي',b:'بانوراما السطح ودهاليز دندرة تخصصها. سجّلت عيناتها على نقشين في دندرة. اليوم الكامل 2500 جنيه.',sp:['السقف الفلكي','بانوراما السطح'],tags:['فرنساوي','دندرة','8 سنين']},
  {id:'g3',site:'elhawawish',n:'حسن فتحي',lic:'رخصة 1152',c:'مرشد مرخّص',p:250,pl:'مقابر الحواويش',demo:1,yrs:'15 سنة',langs:'عربي/إنجليزي',lg:['ar','en'],d:'مقابر الحواويش والعرابة · 15 سنة · عربي/إنجليزي',b:'يشرح بالعامية ويربط المعبد بالبلد المحيط به، ويشرح أيضًا بالإنجليزية البسيطة للزائرين الذين يصلون وحدهم. سجّل عينات على لوحة الواجهة وقائمة الملوك. اليوم الكامل 1800 جنيه.',sp:['واجهة المعبد','قائمة الملوك'],tags:['عامية','إنجليزي','أبيدوس','15 سنة']},
  {id:'g4',site:'luxortemple',n:'ياسمين سليمان',lic:'رخصة 5620',c:'مرشد مرخّص',p:400,pl:'معبد الأقصر',demo:1,yrs:'6 سنين',langs:'عربي/إنجليزي/ألماني',lg:['ar','en','de'],d:'معبد الأقصر · 6 سنين · عربي/إنجليزي/ألماني',b:'البر الشرقي: معبد الأقصر من قاعة الأعمدة إلى المسلة. سجّلت عينات على ثلاثة نقوش في المعبد. اليوم الكامل 2800 جنيه.',sp:['قاعة الأعمدة','المسلة','تماثيل رمسيس الثاني'],tags:['ألماني','معبد الأقصر','6 سنين']},
  {id:'g5',site:'karnaktemple',n:'كريم عادل',lic:'رخصة 4410',c:'مرشد مرخّص',p:450,pl:'معابد الكرنك',demo:1,yrs:'10 سنين',langs:'عربي/إنجليزي/إسباني',lg:['ar','en','es'],d:'معابد الكرنك · 10 سنين · عربي/إنجليزي/إسباني',b:'عشر سنوات في الكرنك، يبدأ من صالة الأعمدة الكبرى وينتهي عند البحيرة المقدسة. سجّل عينات على ثلاثة نقوش في الكرنك. اليوم الكامل 3200 جنيه.',sp:['صالة الأعمدة الكبرى','البحيرة المقدسة','مسلة حتشبسوت'],tags:['إسباني','الكرنك','10 سنين']},
  {id:'g6',site:'hatshepsuttemple',n:'منى طارق',lic:'رخصة 6108',c:'مرشد مرخّص',p:420,pl:'الدير البحري (معبد حتشبسوت)',demo:1,yrs:'9 سنين',langs:'عربي/إنجليزي',lg:['ar','en'],d:'الدير البحري (معبد حتشبسوت) · 9 سنين · عربي/إنجليزي',b:'متخصصة في معبد حتشبسوت ونقوش رحلة بلاد بونت على التراس الأوسط. سجّلت عينات على ثلاثة نقوش في المعبد. اليوم الكامل 3000 جنيه.',sp:['التراس العلوي','نقوش بلاد بونت','مقصورة حتحور'],tags:['إنجليزي','حتشبسوت','9 سنين']},
  {id:'g7',site:'medinethabu',n:'عبد الرحمن صابر',lic:'رخصة 3377',c:'مرشد مرخّص',p:380,pl:'معبد هابو (مدينة هابو)',demo:1,yrs:'11 سنة',langs:'عربي/إنجليزي/فرنساوي',lg:['ar','en','fr'],d:'معبد هابو (مدينة هابو) · 11 سنة · عربي/إنجليزي/فرنساوي',b:'يشرح نقوش صدّ شعوب البحر على بوابة رمسيس الثالث. سجّل عينات على ثلاثة نقوش في هابو. اليوم الكامل 2600 جنيه.',sp:['نقوش شعوب البحر','البوابة الأولى','البحيرة المقدسة'],tags:['فرنساوي','هابو','11 سنة']},
  {id:'g8',site:'valleyofkings',n:'طارق محمود',lic:'رخصة 2274',c:'مرشد مرخّص',p:500,pl:'وادي الملوك',demo:1,yrs:'14 سنة',langs:'عربي/إنجليزي/ألماني',lg:['ar','en','de'],d:'وادي الملوك · 14 سنة · عربي/إنجليزي/ألماني',b:'يعمل في البر الغربي ويعرف كيف يضبط التوقيت لتجنب الزحام داخل المقابر. سجّل عينات على ثلاث مقابر. اليوم الكامل 3600 جنيه.',sp:['مقبرة رمسيس السادس','مقبرة حورمحب','مقبرة توت عنخ آمون'],tags:['ألماني','وادي الملوك','14 سنة']},
  {id:'g9',site:'alexandrianationalmuseum',n:'هدى شريف',lic:'رخصة 7043',c:'مرشد مرخّص',p:550,pl:'متحف الإسكندرية القومي',demo:1,yrs:'7 سنين',langs:'عربي/إنجليزي/إيطالي',lg:['ar','en','it'],d:'متحف الإسكندرية القومي · 7 سنين · عربي/إنجليزي/إيطالي',b:'تبدأ من الهرم الأكبر وتنتهي عند أبو الهول، وتحكي البناء بالأرقام. سجّلت عينات على ثلاث نقاط. اليوم الكامل 4000 جنيه.',sp:['الهرم الأكبر','أبو الهول','مراكب خوفو'],tags:['إيطالي','الهرم','7 سنين']},
  {id:'g10',site:'egyptianmuseum',n:'عمر لطفي',lic:'رخصة 1905',c:'مرشد مرخّص',p:400,pl:'المتحف المصري بالتحرير',demo:1,yrs:'13 سنة',langs:'عربي/إنجليزي',lg:['ar','en'],d:'المتحف المصري بالتحرير · 13 سنة · عربي/إنجليزي',b:'داخل المتحف المصري بالتحرير، ويوصل الزائر إلى أهم القطع في ساعة. سجّل عينات على ثلاث قطع. اليوم الكامل 2800 جنيه.',sp:['لوحة نارمر','كنوز تانيس','تماثيل الدولة القديمة'],tags:['إنجليزي','التحرير','13 سنة']}
 ]
};
if(typeof SITES_ALL!=='undefined'){DATA.sites=SITES_ALL.slice();}

function sname(s){return (window.UI&&UI.en()&&s.nEn)?s.nEn:s.n;}
function stype(s){return (window.UI&&UI.en()&&s.cEn)?s.cEn:(s.c||'');}
function shours(s){return (window.UI&&UI.en()&&s.dEn)?s.dEn:(s.d||'');}
function sbio(s){return (window.UI&&UI.en()&&s.bEn)?s.bEn:(s.b||'');}
function totalSites(){return DATA.sites.length;}
function guideMinPrice(){var m=null;DATA.guides.forEach(function(g){if(m===null||g.p<m)m=g.p;});return m||0;}
function heroFacts(){
 var el=document.querySelector('.vhero .bt'); if(!el)return;
 var sites=totalSites(),mn=guideMinPrice();
 var gvn={};DATA.sites.forEach(function(s){if(s.gv)gvn[s.gv]=1;});gvn=Object.keys(gvn).length;
 el.textContent=(window.UI&&UI.en())
  ? sites+" archaeological sites in "+gvn+" of Egypt's 27 governorates. A free sample of up to 30 seconds; the full story comes with a guide from "+mn+' EGP an hour.'
  : sites+' موقع أثري في '+gvn+' محافظة من 27. عينة مجانية حتى 30 ثانية، والشرح الكامل مع مرشد من '+mn+' ج.م. بالساعة.';
}
function siteSamples(s){
 if(typeof QS==='undefined'||!s)return [];
 return QS.filter(function(q){var g=find(q.g);return g&&g.site===s.id;});
}
function siteSampleBlock(s){
 var qs=siteSamples(s); if(!qs.length)return '';
 var en=window.UI&&UI.en(), g=find(qs[0].g), lg=(en&&g.lg&&g.lg.indexOf('en')>=0)?'en':'ar';
 return '<div style="margin-top:14px;background:#f7f4f0;border-radius:16px;padding:12px">'
  +'<div style="font-size:11.5px;font-weight:900;color:#262321">'+(en?'A free sample from this site':'عينة مجانية من هذا الموقع')+'</div>'
  +'<div style="font-size:11.5px;color:#7c746b;margin:4px 0 10px;line-height:1.7">'+(en
    ?'Up to thirty seconds. The full story is told by the guide you book.'
    :'حتى 30 ثانية. والشرح الكامل يحكيه المرشد الذي تحجزه.')+'</div>'
  +playerHTML(qs[0].id,lg,g)+nextCard(qs[0].id+'-'+lg,s.id)+'</div>';
}
/* بطاقة «كمّل الحكاية مع مرشد» تظهر بعد انتهاء العينة أو عند الثانية الثلاثين */
function guideForSite(siteId){
 var gs=(window.DATA&&DATA.guides?DATA.guides:[]).filter(function(g){return g.site===siteId});
 return gs.length?gs[0]:null;
}
function nextCard(key,siteId){
 var en=window.UI&&UI.en(), g=guideForSite(siteId);
 var btn=g
  ? '<button class="btn" style="margin-top:10px" onclick="openItem(\''+g.id+'\')">'+(en?'Book a guide to finish the story':'احجز مرشدًا يكمّل الحكاية')+'</button>'
  : '<button class="btn" style="margin-top:10px" onclick="setTab(\'guides\');go(\'list\')">'+(en?'Find a guide at this site':'ابحث عن مرشد في هذا الموقع')+'</button>';
 return '<div class="nextcard" id="nextc-'+key+'" style="display:none">'
  +'<div style="font-weight:900;font-size:14.5px;color:#262321">'+(en?'Finish the story with a guide':'كمّل الحكاية مع مرشد')+'</div>'
  +'<div style="font-size:12.5px;color:#7c746b;line-height:1.75;margin-top:5px">'+(en
    ?'The free sample ends here. The guide you book tells the whole story of the site, hour by hour, in the language you pick.'
    :'العينة المجانية تنتهي هنا. والمرشد الذي تحجزه يحكي حكاية الموقع كاملة، بالساعة، وباللغة التي تختارها.')+'</div>'
  +btn+'</div>';
}
function sampleEnded(key){
 var c=document.getElementById('nextc-'+key);
 if(c&&c.style.display==='none'){c.style.display='block';try{c.scrollIntoView({block:'nearest',behavior:'smooth'});}catch(e){}}
}

var SPOTS=[
 {id:'p1',n:'واجهة المعبد',t:'المدخل',x:'بنى المعبد سيتي الأول من الأسرة التاسعة عشرة، وأكمله ابنه رمسيس الثاني، ومدخل الواجهة في وسطها.'},
 {id:'p2',n:'السبعة مقاصير',t:'قدس الأقداس',x:'سبع مقاصير متجاورة، لكل واحدة إله: سيتي الأول، وبتاح، ورع-حوراختي، وآمون-رع، وأوزوريس، وإيزيس، وحورس. وهذا ما يميز معبد أبيدوس عن غيره.'},
 {id:'p3',n:'قائمة الملوك',t:'النقش الشهير',x:'قائمة بـ76 اسم ملك مصري، من نارمر لحد سيتي الأول. اسم حتشبسوت متشال منها.'},
 {id:'p4',n:'الأوزيريون',t:'خلف المعبد',x:'مبنى ضخم من الحجر الجيري والجرانيت، بيُعتبر مقبرة أوزوريس الرمزية. من أهم أسباب إن أبيدوس كانت مركز العبادة.'},
 {id:'p5',n:'سوهاج والمتحف',t:'قريب من المعبد',x:'متحف سوهاج القومي قريب من المعبد. وإن كان لديك وقت، فالمعبد والمتحف يُزاران في اليوم نفسه. سعر تذكرة المتحف غير موجود في قائمة الأسعار التي راجعناها، فتأكد منه عند البوابة.'}
];
var seen=JSON.parse(localStorage.getItem('arafni_seen')||'[]');
var TABS=[['guides','احجز مرشدًا'],['places','الأماكن'],['qr','امسح واسمع'],['dash','لوحة الموقع']];
var tab='guides', pick=null;
function $(s){return document.querySelector(s);}
function impact(){
 var sn=JSON.parse(localStorage.getItem('arafni_seen')||'[]');
 var bk=JSON.parse(localStorage.getItem('arafni')||'[]');
 var c={};bk.forEach(function(b){var k=(b.n||'').split(' · ')[0];if(k)c[k]=(c[k]||0)+1;});
 var top=Object.keys(c).sort(function(a,b){return c[b]-c[a]})[0];
 var cov={};DATA.guides.forEach(function(g){(g.sp||[]).forEach(function(s){cov[s]=1})});
 var gaps=SPOTS.filter(function(p){return !cov[p.n]});
 return {scans:sn.length,guide:top||'',guideN:top?c[top]:0,gaps:gaps.length,gapLast:gaps.length?gaps[gaps.length-1].n:''};
}
function impactCard(){
 var im=impact();
 var row=function(l,v,sub){return '<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid #e7e1d9"><span style="font-size:12.5px;color:#241f1b">'+l+'</span><span style="text-align:left"><b style="font-size:14px">'+v+'</b>'+(sub?'<div style="font-size:11px;color:#7c746b;margin-top:2px">'+sub+'</div>':'')+'</span></div>';};
 return '<div class="flow" style="margin:0 14px 14px"><div class="fh">أرقام هذا الجهاز</div>'
  +'<div class="fsub">التطبيق يسجل هذه الأرقام على هذا الجهاز</div>'
  +row('مسحات QR',ar(im.scans)+' مسحة')
  +row('أكثر مرشد حجزًا',im.guide?im.guide:'لا حجوزات بعد',im.guide?(ar(im.guideN)+' حجز على الجهاز'):'احجز مرة واحدة فيظهر هنا')
  +row(T('نقوش بلا عينة بعد','Inscriptions with no sample yet'),ar(im.gaps)+' '+T('نقش','inscriptions'),im.gapLast?'آخرها: '+im.gapLast:'كل النقوش لها عينات')
  +'<div style="margin-top:10px;font-size:12.5px;color:#241f1b">عمولة 15٪ على كل حجز، تُقسم مع المرشد</div>'
  +'<button class="sbtn" onclick="setTab(\'dash\');go(\'list\')">افتح لوحة الأثر</button></div>';
}
function renderHome(){
 try{heroFacts();}catch(e){}
 var hero='';


 var search='<div class="search" style="margin-top:16px"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#7c746b" stroke-width="2" stroke-linecap="round" style="flex:0 0 auto"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg><input id="q" placeholder="'+T('محافظة أو موقع','Governorate or site')+'" onkeyup="if(event.key===\'Enter\')doSearch(this.value)"><button class="sbtn" style="width:auto;margin:0;padding:9px 15px;font-size:13px" onclick="doSearch(document.getElementById(\'q\').value)">ابحث</button></div>';
 var govs='<div class="h1" style="margin-top:18px">'+T('محافظات مصر','Governorates of Egypt')+'</div><div style="margin:0 18px 2px;font-size:12px;color:#7c746b;line-height:1.65">'+T('كل محافظات مصر 27، وفيها 153 موقعًا مسجّلًا بأسعاره الرسمية في 22 محافظة. اضغط محافظة ترى مواقعها.','All 27 governorates of Egypt, with 153 recorded sites and their official prices across 22 of them. Tap one to see its sites.')+'</div>'+homeGovChips();
 var vid='<div class="vidcard"><button class="vthumb" onclick="openVid()" aria-label="'+((window.UI&&UI.en())?'Play the explainer video':'شغّل الفيديو')+'"><img src="video/poster.jpg" alt="" width="720" height="1280" loading="lazy" decoding="async"><span class="vplayov"><i>▶</i></span></button><div class="vmeta"><div class="vidttl">كيف تستخدم عرفني؟</div><div class="vidsub">30 ثانية · بلا صوت حتى تضغط</div></div></div>';
 var qr='<div class="flow" style="margin:0 14px 14px"><div class="fh">'+T('امسح الكود: عينة مجانية','Scan the code: a free sample')+'</div><div class="fsub">'+T('عند كل نقش رمز QR تسمع عينة مجانية حتى 30 ثانية. والشرح الكامل مع مرشد تحجزه.','At each inscription a QR code plays a free sample of up to 30 seconds. The full story comes with the guide you book.')+'</div><button class="sbtn" onclick="setTab(\'qr\');go(\'list\')">جرّب المسح</button></div>';
 var ab=DATA.guides.filter(function(g){return g.site==='abydostemple';});
 var cards=ab.length?('<div class="sec">'+T(ar(ab.length)+' مرشد في أبيدوس',gguidesText(ab.length)+' in Abydos')+'</div>'+ab.map(guideRow).join('')):'';
 var three=['pyramids','hurghadamuseum','abusimbeltemple'].map(function(id){return find(id);}).filter(Boolean);
 var places=three.length?('<div class="sec">'+T('من مواقع المحافظات','Sites across the governorates')+'</div><div class="tgrid">'+three.map(placeCard).join('')+'</div>'):'';
 $('#home').innerHTML=hero+search+vid+govs+qr+cards+places+'<button class="btn" onclick="setTab(\'places\');go(\'list\')">'+T('كل المواقع','All the sites')+'</button>';
}
function doSearch(v){q=(v||'').trim();pgov='all';ptype='all';setTab('places');go('list');renderItems();}
function heroVid(){return document.getElementById('herovid');}
function heroVidPlay(){
 var v=heroVid(); if(!v)return;
 var rm=false; try{rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
 var sd=false; try{sd=!!(navigator.connection&&navigator.connection.saveData);}catch(e){}
 if(rm||sd){try{v.pause();}catch(e){} v.classList.remove('on'); return;}
 var p=v.play&&v.play(); if(p&&p.catch)p.catch(function(){});
}
(function heroVidInit(){
 var v=heroVid(); if(!v)return;
 v.addEventListener('playing',function(){v.classList.add('on');});
 v.addEventListener('error',function(){v.classList.remove('on');});
 var src=v.querySelector('source'); if(src)src.addEventListener('error',function(){v.classList.remove('on');});
 heroVidPlay();
})();
function go(n){try{heroFacts();}catch(e){}
 try{var hv=heroVid(); if(hv){if(n==='home')heroVidPlay();else hv.pause();}}catch(e){}
window.curScreen=n;
 if(!document.getElementById('s-'+n))return;
 document.querySelectorAll('.screen').forEach(function(e){e.classList.remove('on')});
 document.getElementById('s-'+n).classList.add('on');
 document.querySelectorAll('nav button').forEach(function(b){b.classList.remove('on')});
 var nb=$('#nv-'+(n==='mine'||n==='gmode'?'mine':(n==='map'?'list':(n==='home'||n==='place'?'home':(n==='journey'?'journey':(n==='bot'?'bot':'list')))))); if(nb) nb.classList.add('on');
 if(n==='home')renderHome();
 if(n==='bot'){if(window.BOT)BOT.render();}else if(window.BOT){try{BOT.leave();}catch(e){}}
 if(n==='artifact')renderArtifact();
 if(n==='svc'&&window.SVC)SVC.render();
 try{instRender();}catch(e){}
 if(n==='mine')renderMine(); if(n==='gmode')renderGMode(); if(n==='map'&&window.MAP)MAP.render(); if(n==='list')renderSeg(); if(n==='journey')renderJourney(); window.scrollTo(0,0);}
function renderSeg(){$('#seg').innerHTML=TABS.map(function(t){return '<button class="'+(t[0]===tab?'on':'')+'" onclick="setTab(\''+t[0]+'\')">'+t[1]+'</button>'}).join('');var a=$('#seg').querySelector('button.on');if(a&&a.scrollIntoView){try{a.scrollIntoView({inline:'center',block:'nearest'});}catch(e){}}renderItems();}
function setTab(t){tab=t;renderSeg();}
var pgov='all';
function avatarHTML(id){return '<div class="rav">'+portrait(id,52)+'</div>';}
var NEN={g1:'Mahmoud Abdelrahman',g2:'Sara Mostafa',g3:'Hassan Fathy',g4:'Yasmine Soliman',g5:'Karim Adel',g6:'Mona Tarek',g7:'Abdelrahman Saber',g8:'Tarek Mahmoud',g9:'Hoda Sherif',g10:'Omar Lotfy'};
function gname(g){return (window.UI&&UI.en()&&NEN[g.id])?NEN[g.id]:g.n;}
function guideRow(g){
 var en=window.UI&&UI.en();
 var lang=(g.langs||'').replace(/\//g,' · ');
 var chips='<span class="rchip gold">'+T(g.p+' ج.م/ساعة',g.p+' EGP/hour')+'</span><span class="rchip">'+g.lic+'</span>'+(g.demo?'<span class="rchip" style="background:#fdf1e7;border-color:#f3d3b8;color:#8a4a1c">'+T('اسم توضيحي','Sample profile')+'</span>':'');
 return '<button class="srow" style="margin:0 14px 8px;width:calc(100% - 28px)" onclick="openItem(\''+g.id+'\')">'
  +'<span style="flex:0 0 auto;display:block;width:46px;height:46px;border-radius:50%;overflow:hidden;background:#e7e1d9">'+portrait(g.id,46)+'</span>'
  +'<span class="st"><b>'+gname(g)+'</b><i>'+gplace(g)+' · '+lang+'</i>'
  +'<span class="rchips" style="margin-top:6px;display:flex;gap:6px">'+chips+'</span></span>'
  +'<span class="sch">‹</span></button>';
}
function guideCard(g){
 var img='<div class="gface">'+portrait(g.id,400)+'</div>';
 return '<button class="tile gcard" onclick="openItem(\''+g.id+'\')">'+img+'<div class="tn">'+gname(g)+'</div></button>';
}

var ptype='all';
var TYPEG=[['all','الكل','All'],['museum','متاحف','Museums'],['temple','معابد','Temples'],['tomb','مقابر','Tombs'],['site','مواقع أثرية','Archaeological'],['church','كنائس وأديرة','Churches & monasteries']];
function tgroup(x){
 var t=(x.cEn||'').toLowerCase();
 if(t==='museum')return 'museum';
 if(t==='temple')return 'temple';
 if(t.indexOf('tomb')===0)return 'tomb';
 if(t==='church'||t==='monastery'||t==='synagogue')return 'church';
 return 'site';
}
function pickPType(t){ptype=t;renderItems();}
function pickPGov(gv){pgov=gv;renderItems();}
function placePills(){
 var counts={};DATA.sites.forEach(function(s){counts[s.gv]=(counts[s.gv]||0)+1;});
 var gvs=Object.keys(counts);
 var out='<div class="pills" style="margin-bottom:4px"><button class="'+(ptype==='all'?'on':'')+'" onclick="pickPType(\'all\')">'+T('الكل','All')+'</button>';
 out+=TYPEG.slice(1).map(function(t){return '<button class="'+(ptype===t[0]?'on':'')+'" onclick="pickPType(\''+t[0]+'\')">'+T(t[1],t[2])+'</button>';}).join('');
 out+='</div>';
 out+='<div class="pills"><button class="'+(pgov==='all'?'on':'')+'" onclick="pickPGov(\'all\')">'+T('كل المحافظات','All governorates')+' <b>'+ar(DATA.sites.length)+'</b></button>';
 out+=gvs.map(function(gv){return '<button class="'+(pgov===gv?'on':'')+'" onclick="pickPGov(\''+gv+'\')">'+gv+' <b>'+ar(counts[gv])+'</b></button>';}).join('');
 return out+'</div>';
}
function placeCard(x){
 var img=x.img?'<img src="'+x.img+'" alt="" width="400" height="400" loading="lazy" decoding="async">':'<div class="tile-noimg"><span>'+sname(x)+'</span></div>';
 return '<button class="tile" onclick="openItem(\''+x.id+'\')">'+img+(x.img?'<div class="tn">'+sname(x)+'</div>':'')+'</button>';
}

var gov='all', q='';
var GOVS=[
 {id:'cairo',ar:'القاهرة',en:'Cairo',photos:1},
 {id:'giza',ar:'الجيزة',en:'Giza',photos:1},
 {id:'alexandria',ar:'الإسكندرية',en:'Alexandria',photos:0},
 {id:'qalyubia',ar:'القليوبية',en:'Qalyubia',photos:0},
 {id:'sharqia',ar:'الشرقية',en:'Sharqia',photos:0},
 {id:'dakahlia',ar:'الدقهلية',en:'Dakahlia',photos:0},
 {id:'beheira',ar:'البحيرة',en:'Beheira',photos:0},
 {id:'monufia',ar:'المنوفية',en:'Monufia',photos:0},
 {id:'gharbia',ar:'الغربية',en:'Gharbia',photos:0},
 {id:'kafrelsheikh',ar:'كفر الشيخ',en:'Kafr El Sheikh',photos:0},
 {id:'damietta',ar:'دمياط',en:'Damietta',photos:0},
 {id:'portsaid',ar:'بورسعيد',en:'Port Said',photos:0},
 {id:'ismailia',ar:'الإسماعيلية',en:'Ismailia',photos:0},
 {id:'suez',ar:'السويس',en:'Suez',photos:0},
 {id:'northsinai',ar:'شمال سيناء',en:'North Sinai',photos:0},
 {id:'southsinai',ar:'جنوب سيناء',en:'South Sinai',photos:0},
 {id:'benisuef',ar:'بني سويف',en:'Beni Suef',photos:0},
 {id:'fayoum',ar:'الفيوم',en:'Fayoum',photos:0},
 {id:'minya',ar:'المنيا',en:'Minya',photos:0},
 {id:'asyut',ar:'أسيوط',en:'Asyut',photos:0},
 {id:'sohag',ar:'سوهاج',en:'Sohag',photos:1},
 {id:'qena',ar:'قنا',en:'Qena',photos:1},
 {id:'luxor',ar:'الأقصر',en:'Luxor',photos:1},
 {id:'aswan',ar:'أسوان',en:'Aswan',photos:0},
 {id:'redsea',ar:'البحر الأحمر',en:'Red Sea',photos:0},
 {id:'newvalley',ar:'الوادي الجديد',en:'New Valley',photos:0},
 {id:'matrouh',ar:'مطروح',en:'Matrouh',photos:0}
];
var HOME_GOVS=['الأقصر','القاهرة','سوهاج','الجيزة'];
var DEMO_NAMES=['عمرو الشاذلي','نهى عبد العال','مصطفى البدري','رانيا فتحي','أحمد الجندي','سلمى منصور','خالد الديب','مي عبد الحميد','إبراهيم الشرقاوي','داليا رشدي','يوسف القاضي','هبة الصياد','شريف الشامي','أميرة بدوي','طارق الحلواني','نورا الشريف','سامح عبد اللطيف','إيمان قنديل','وليد أبو زيد','رشا الجمل','حسن العدل','مروة سليم'];
var DEMO_EN=['Amr El Shazly','Noha Abdel Aal','Mostafa El Badry','Rania Fathy','Ahmed El Gendy','Salma Mansour','Khaled El Deeb','Mai Abdel Hamid','Ibrahim El Sharkawy','Dalia Roshdy','Youssef El Kady','Heba El Sayed','Sherif El Shamy','Amira Badawy','Tarek El Halawany','Nour El Sherif','Sameh Abdel Latif','Eman Kandil','Waleed Abu Zeid','Rasha El Gamal','Hassan El Adl','Marwa Selim'];
var DEMO_FACES=['g1','g2','g3','g4','g5','g6','g7','g9','g8','g2','g10','g6','g1','g4','g8','g2','g3','g9','g5','g4','g10','g6'];

var GOV_NEAR={'سوهاج':['قنا','دندرة في محافظة قنا، على 60 كم من أبيدوس، وتُزار في اليوم نفسه.']};
function ar(n){return String(n);}
function nrm(s){return (s||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').trim();}
function siteById(id){return DATA.sites.filter(function(s){return s.id===id})[0];}
function govOfSite(id){var s=siteById(id);return s?s.gv:'';}
function gplace(g){var s=siteById(g.site);return ((window.UI&&UI.en())&&s&&s.nEn)?s.nEn:(g.pl||'');}
function ggovText(g){var s=siteById(g.site);var gv=(s&&s.gv)?s.gv:'';var ge=(s&&s.gvEn)?s.gvEn:gv;return T('محافظة '+gv,'Governorate of '+ge);}
function gsites(gv){return DATA.sites.filter(function(s){return s.gv===gv});}
function gguides(gv){return DATA.guides.filter(function(g){return govOfSite(g.site)===gv});}
function T(a,e){return (window.UI&&UI.en())?e:a;}
/* the date the price files were last read — one source for every screen */
var DATA_READ_ON='2026-12-30';
var AR_MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function readDateLabel(){
 var d=DATA_READ_ON.split('-'), y=+d[0], m=+d[1], day=+d[2];
 if(window.UI&&UI.en())return day+' '+['January','February','March','April','May','June','July','August','September','October','November','December'][m-1]+' '+y;
 return ar(day)+' '+AR_MONTHS[m-1]+' '+ar(y);
}
function govById(id){for(var i=0;i<GOVS.length;i++){if(GOVS[i].id===id)return GOVS[i];}return null;}
function govByAr(n){for(var i=0;i<GOVS.length;i++){if(GOVS[i].ar===n)return GOVS[i];}return null;}
function govLabel(g){return (window.UI&&UI.en()&&g.en)?g.en:g.ar;}
function govRealGuides(g){return DATA.guides.filter(function(x){return govOfSite(x.site)===g.ar;});}
function govSites(g){return DATA.sites.filter(function(s){return s.gv===g.ar;});}
function govVideoSrc(g){return 'video/gov/'+g.id+'.mp4';}
function govPoster(g){return '';} /* no governorate video assets exist; never link a missing file */
function govIndex(g){for(var k=0;k<GOVS.length;k++){if(GOVS[k].id===g.id)return k;}return 0;}
function gcount(n,sing,dual,plur,es,ep){
 if(window.UI&&UI.en()){return n+(n===1?' '+es:' '+ep);}
 if(n===0)return 'لا '+plur;
 if(n===1)return sing;
 if(n===2)return dual;
 return ar(n)+' '+plur;
}
function gguidesText(n){return gcount(n,'مرشد واحد','مرشدان','مرشدين','guide','guides');}
function gsitesText(n){return gcount(n,'مكان واحد','مكانان','أماكن','site','sites');}
function demoGuide(g){
 var i=govIndex(g);
 return {id:'dg-'+g.id,demo:1,gv:g.ar,site:null,n:T(DEMO_NAMES[i%DEMO_NAMES.length],DEMO_EN[i%DEMO_EN.length]),pl:g.ar,p:300,c:T('مرشد محلي','Local guide'),d:g.ar+' · 300 ج.م/ساعة',b:T('مرشد محلي في محافظة '+g.ar+'.','A local guide in '+g.ar+'.'),face:DEMO_FACES[i%DEMO_FACES.length]};
}
function demoCard(dg){
 var g=govById(dg.id.replace('dg-',''));
 var nm=govLabel(g);
 return '<div class="rcard" style="margin:0 14px 12px"><div class="rbody" style="padding:14px"><div style="display:flex;gap:12px;align-items:center">'
  +'<div style="flex:0 0 auto;width:56px;height:56px;border-radius:50%;overflow:hidden;background:#e7e1d9">'+portrait(dg.face,56)+'</div>'
  +'<div style="flex:1;min-width:0"><div class="rtitle">'+dg.n+'</div>'
  +'<div class="rline">'+nm+' · '+ar(300)+T(' ج.م/ساعة',' EGP an hour')+'</div>'
  +'<div class="rchips" style="margin-top:8px"><span class="rchip">'+T('مرشد محلي','Local guide')+'</span></div></div></div>'
  +'<div style="margin-top:10px;font-size:12px;color:#7c746b;line-height:1.7">'+T('هذا ملف تعريفي لمرشد في '+nm+'. الحجز يفتح عند تسجيل مرشدين مرخّصين في المحافظة.','A sample profile for a guide in '+nm+'. Booking opens when licensed guides are registered here.')+'</div>'
  +'</div></div>';
}
function govVideoCard(g){
 var nm=govLabel(g);
 if(!govPoster(g))return '';
 return '<div class="vidcard"><button class="vthumb" onclick="openVid(\''+govVideoSrc(g)+'\')" aria-label="'+T('شغّل فيديو المحافظة','Play the governorate video')+'">'
  +'<img src="'+govPoster(g)+'" alt="" width="720" height="1280" loading="lazy" decoding="async"><span class="vplayov"><i>▶</i></span></button>'
  +'<div class="vmeta"><div class="vidttl">'+T('فيديو محافظة '+nm,'Governorate video · '+nm)+'</div><div class="vidsub">'+T('15 ثانية · بلا صوت حتى تضغط','15 seconds · sound off until you tap')+'</div></div></div>';
}
function govRow(g){
 var r=govRealGuides(g).length,s=govSites(g).length;
 var tail=(r?gguidesText(r):T('لا مرشدين مسجّلين','no registered guides'))+' · '+(s?gsitesText(s):T('لا مواقع مسجّلة بعد','no recorded sites yet'));
 return '<button class="srow" style="margin:0 14px 8px;width:calc(100% - 28px)" onclick="openGov(\''+g.id+'\')">'
  +'<span class="sic"><svg viewBox="0 0 24 24"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg></span>'
  +'<span class="st"><b>'+govLabel(g)+'</b><i>'+tail+'</i></span><span class="sch">‹</span></button>';
}
function homeGovChips(){
 var out=HOME_GOVS.map(function(n){
  var g=govByAr(n),c=g?govRealGuides(g).length:0;
  var badge=c?ar(c):gguidesText(1);
  return '<button onclick="openGov(\''+(g?g.id:'')+'\')">'+govLabel(g)+' <b>'+badge+'</b></button>';
 }).join('');
 return '<div class="pills"><button style="background:#262321;color:#fff;border-color:#262321;font-weight:900" onclick="openGovList()">'+T('27 محافظة ‹','All 27 governorates ‹')+'</button>'+out+'</div>'
  +'<div style="margin:8px 18px 0;font-size:11.5px;color:#7c746b;line-height:1.7">'+T('وباقي 23 محافظة في القائمة: اضغط «27 محافظة».','The other 23 governorates are in the list: tap “All 27 governorates”.')+'</div>';
}
function openGov(id){var g=govById(id);if(!g)return;window.curGov=id;renderGov(id);go('gov');}
function renderGov(id){
 var g=govById(id);if(!g)return;
 var real=govRealGuides(g),ss=govSites(g),nm=govLabel(g);
 var head='<div class="h1" style="margin-top:6px">'+T('محافظة '+nm,nm+' Governorate')+'</div>';
 var line=real.length
  ? gguidesText(real.length)+' · '+gsitesText(ss.length)+T('',' · 15-second governorate video')
  : (ss.length
      ? gsitesText(ss.length)+T(' · لا مرشد مسجّل بعد',' · 15-second governorate video · no guide registered yet')
      : T('لا مرشد مسجّل بعد','no guide registered yet'));
 var out=head+'<div style="margin:0 18px 12px;font-size:12.5px;color:#7c746b;line-height:1.75">'+line+'</div>';
  out+='<div class="sec">'+T('المرشدون','Guides')+'</div>';
 out+=real.length?real.map(guideRow).join('')
  :'<div class="gnote" style="margin:0 18px 12px">'+T('لا مرشد مسجّل في هذه المحافظة بعد. الأماكن وتذاكرها ومواعيدها متاحة، والحجز يفتح عند تسجيل مرشدين مرخّصين فيها.','No guide is registered in this governorate yet. Its places, tickets and hours are all here; booking opens when licensed guides are registered here.')+'</div>';
 if(ss.length){out+='<div class="sec">'+T('أماكن فيها نقوش','Sites with inscriptions')+'</div><div class="tgrid">'+ss.map(placeCard).join('')+'</div>';}
 else{out+='<div class="gnote" style="margin:0 18px 12px">'+T('لا توجد صور أماكن لهذه المحافظة في التطبيق بعد، فلا نضع صورة من عندنا. الفيديو أعلاه تعريفي بألوان عرفني.','There are no site photos for this governorate in the app yet, so we do not use someone else\'s. The video above is a title card in Arafni colours.')+'</div>';}
 $('#gov').innerHTML=out;
 if(window.UI&&UI.apply){try{UI.apply($('#s-gov'));}catch(e){}}
}
function openGovList(){renderGovList();go('gov');}
function renderGovList(){
 var out='<div class="h1" style="margin-top:6px">'+T('27 محافظة','27 governorates')+'</div>'
  +'<div style="margin:0 18px 10px;font-size:12.5px;color:#7c746b;line-height:1.75">'+T('كل محافظات مصر. اضغط أي محافظة ترى مرشديها وأماكنها.','Every governorate in Egypt. Open one to see its guides, sites and video.')+'</div>';
 out+=GOVS.map(govRow).join('');
 $('#gov').innerHTML=out;
 if(window.UI&&UI.apply){try{UI.apply($('#s-gov'));}catch(e){}}
}
function shortPlace(s){return s.n.replace(/\s*\(.*\)\s*/,'');}
function dNoGov(x){var p=(x.d||'').split(' · ');if(p[0]===x.gv)p.shift();return p.join(' · ');}
function govChips(forceAll){
 var cur=forceAll?'all':gov;
 var list=[];DATA.guides.forEach(function(g){var n=govOfSite(g.site);if(n&&list.indexOf(n)<0)list.push(n);});
 return '<div class="pills"><button class="'+(cur==='all'?'on':'')+'" onclick="pickGov(\'all\')">كل المحافظات <b>'+ar(DATA.guides.length)+'</b></button>'
  +list.map(function(gv){return '<button class="'+(cur===gv?'on':'')+'" onclick="pickGov(\''+gv+'\')">'+gv+' <b>'+ar(gguides(gv).length)+'</b></button>';}).join('')
  +'<button onclick="openGovList()">'+T('27 محافظة ‹','All 27 governorates ‹')+'</button></div>';
}
function pickGov(gv){if(gv&&gv!=='all'){var g=govByAr(gv);if(g){openGov(g.id);return;}}gov='all';q='';tab='guides';go('list');}
function govSummary(gv){
 var gs=gguides(gv), ss=gsites(gv), pl={}, ord=[];
 gs.forEach(function(g){if(!pl[g.pl]){pl[g.pl]=0;ord.push(g.pl);}pl[g.pl]++;});
 var miss=ss.filter(function(s){return !gs.some(function(g){return g.site===s.id})});
 var out='<div class="gcard"><div class="gh">محافظة '+gv+'</div><div class="gm">مرشدين: <b>'+ar(gs.length)+'</b> · أماكن فيها عينة مجانية: <b>'+ar(ord.length)+'</b></div>';
 if(ord.length)out+='<div class="gchips">'+ord.map(function(p){return '<span>'+p+' <b>'+ar(pl[p])+'</b></span>'}).join('')+'</div>';
 if(!gs.length&&!ss.length)out+='<div class="gnote">لا أماكن ولا مرشدين مسجلين في هذه المحافظة بعد.</div>';
 else if(!gs.length)out+='<div class="gnote">فيها '+ar(ss.length)+' أماكن مسجلة، ولا مرشد مسجل فيها بعد.</div>';
 if(miss.length)out+='<div class="gnote">بلا مرشدين بعد: '+miss.map(shortPlace).join('، ')+'</div>';
 var nr=GOV_NEAR[gv];
 if(nr)out+='<div class="gnote">'+nr[1]+' <span style="color:#262321;font-weight:900;text-decoration:underline" onclick="pickGov(\''+nr[0]+'\')">شاهد مرشدين '+nr[0]+'</span></div>';
 return out+'</div>';
}
function placeGroups(gs){
 var ord=[],by={};
 gs.forEach(function(g){if(!by[g.pl]){by[g.pl]=[];ord.push(g.pl);}by[g.pl].push(g);});
 return ord.map(function(pl){return '<div class="ph">'+pl+'</div>'+by[pl].map(guideCard).join('')}).join('');
}
function searchHits(){
 var n=nrm(q);
 var gvHits=GOVS.filter(function(g){return nrm(g.ar).indexOf(n)>=0||nrm((g.en||'').toLowerCase()).indexOf(n)>=0;});
 var govBlock=gvHits.length?('<div class="gh2">محافظات</div>'+gvHits.map(govRow).join('')):'';
 var hits=DATA.guides.filter(function(g){var s=siteById(g.site);return nrm(g.n).indexOf(n)>=0||nrm(g.pl).indexOf(n)>=0||nrm(s?shortPlace(s):'').indexOf(n)>=0||nrm(govOfSite(g.site)).indexOf(n)>=0});
 var sh=DATA.sites.filter(function(s){return nrm(shortPlace(s)).indexOf(n)>=0||nrm(s.gv).indexOf(n)>=0||nrm((s.nEn||'').toLowerCase()).indexOf(n)>=0});
 var orphan=sh.filter(function(s){return !DATA.guides.some(function(g){return g.site===s.id})});
 var out=govBlock+'<div class="gh2">نتائج البحث: '+ar(hits.length)+' مرشد</div>';
 out+=hits.length?hits.map(guideCard).join(''):'<div class="empty">لا مرشد بهذا الاسم. جرّب اسم مكان أو محافظة.</div>';
 if(orphan.length)out+='<div class="gnote" style="margin:10px 18px">'+orphan.map(function(s){return shortPlace(s)+' ('+(en?'governorate of ':'محافظة ')+((en&&s.gvEn)?s.gvEn:s.gv)+')'}).join('، ')+' — بلا مرشدين بعد مسجلين.</div>';
 return out;
}
function setQuery(v,keep){var i=document.getElementById('q2');var pos=i?i.selectionStart:0;q=v||'';renderList();if(keep){var j=document.getElementById('q2');if(j){j.focus();try{j.setSelectionRange(pos,pos)}catch(e){}}}}
function renderList(){
 var box='<div class="search" style="margin:0 14px 8px"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#7c746b" stroke-width="2" stroke-linecap="round" style="flex:0 0 auto"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg><input id="q2" value="'+(q||'').replace(/"/g,'&quot;')+'" placeholder="محافظة أو موقع" onkeyup="setQuery(this.value,1)">'+(q?'<span onclick="setQuery(\'\')" style="color:#7c746b;font-size:16px;padding:0 2px">✕</span>':'')+'</div>';
 var out='<div style="margin:10px 18px 8px;font-size:11.5px;color:#7c746b;line-height:1.7">'+T('مرشدون حسب المحافظة · عينة 30 ثانية قبل الحجز','Guides by governorate · a 30-second sample before booking')+'<br><span style="color:#8a4a1c">'+T('الأسماء والصور هنا توضيحية، وليست مرشدين مسجّلين. الصور مولّدة بالذكاء الاصطناعي.','The names and photos here are illustrative, not registered guides. The photos are AI-generated.')+'</span></div>'+box+govChips();
 if(q){$('#items').innerHTML=out+searchHits();return;}
 var gs=(gov==='all')?DATA.guides:gguides(gov);
 if(gs.length){out+='<div class="tgrid">'+gs.map(guideCard).join('')+'</div>';}
 else{out+='<div class="gnote" style="margin:0 18px 10px">'+T('لا مرشدين مسجّلين في هذه المحافظة بعد. مواقعها وتذاكرها متاحة في تبويب «الأماكن».','No guides registered in this governorate yet. Its sites and tickets are under “Places”.')+'</div><div style="padding:0 14px"><button class="sbtn2" onclick="pickGov(\'all\')">شاهد المحافظات التي فيها مرشدون</button></div>';}
 $('#items').innerHTML=out;
}
function renderItems(){
 if(tab==='scan'){renderScan();return;}
 if(tab==='qr'){renderQR();return;}
 if(tab==='dash'){renderDash();return;}
 if(tab==='places'){
  var qq=(q||'').trim().toLowerCase();
  var list=DATA.sites.filter(function(s){
    if(!(pgov==='all'||s.gv===pgov))return false;
    if(!(ptype==='all'||tgroup(s)===ptype))return false;
    if(!qq)return true;
    return ((s.n||'')+' '+(s.nEn||'')+' '+(s.gv||'')+' '+(s.gvEn||'')+' '+(s.c||'')+' '+(s.cEn||'')+' '+(s.area||'')+' '+(s.areaEn||'')).toLowerCase().indexOf(qq)>=0;
  });
  $('#items').innerHTML=placePills()+'<div style="margin:8px 18px 6px;font-size:11.5px;color:#7c746b;line-height:1.6">'+T('عدد النتائج: ','Results: ')+ar(list.length)+' · '+T('آخر مراجعة ','last reviewed ')+readDateLabel()+' · egymonuments.com</div>'
   +(list.length?'<div class="tgrid">'+list.map(placeCard).join('')+'</div>':'<div class="gnote" style="margin:0 18px 12px">'+T('لا مواقع في هذا الاختيار.','No sites in this selection.')+'</div>');
  return;
 }
 renderList();
}
function renderScan(){
 $('#items').innerHTML='<div style="margin:0 14px;background:#FFFFFF;color:#241f1b;border-radius:20px;padding:22px;text-align:center"><div style="font-weight:900;font-size:18px">صوّر أي نقش</div><div style="font-size:13px;color:#7c746b;margin-top:6px">التعرف على النقش بالكاميرا قيد التطوير. أما المتاح الآن: رمز QR لكل موقع، تمسحه تسمع عينة من صوت المرشد.</div><div id="cam" style="margin:16px auto;width:100%;max-width:260px;height:190px;border-radius:18px;background:#241f1b;display:flex;align-items:center;justify-content:center;overflow:hidden">'+relief()+'</div><button class="btn" style="width:100%;margin:0" onclick="shoot()">جرّب الكاميرا</button><div style="font-size:11.5px;color:#7c746b;margin-top:10px">التعرف التلقائي على النقش بالكاميرا قيد التطوير. والمتاح الآن قراءة رمز QR عند الموقع.</div></div>';
}
function relief(){return '<svg width="240" height="180" viewBox="0 0 240 180"><rect width="240" height="180" fill="#e2672b" opacity=".18"/><g fill="#e7e1d9"><path d="M40 140 q0-40 26-40 q26 0 26 40 z"/><circle cx="66" cy="76" r="18"/><path d="M48 66 q18-18 36 0 l-4-14 q-14-10-28 0 z"/><path d="M96 118 h56 v22 h-56 z"/><path d="M120 96 h18 v22 h-18 z"/></g><g stroke="#e2672b" stroke-width="3" fill="none" opacity=".8"><path d="M170 60 h40 M170 76 h40 M170 92 h40 M170 108 h26"/></g></svg>';}
function shoot(){
 $('#cam').innerHTML='<div style="color:#FFFFFF;font-size:14px">بيابحث على النقش…</div>';
 setTimeout(function(){
  $('#items').innerHTML='<div class="hero"><div class="meta">تعرّف عليه</div><div class="nm" style="font-size:20px;margin-top:4px">قائمة الملوك · سيتي الأول</div><div class="bio">يضم هذا النقش 76 اسمًا ملكيًا من ملوك مصر. ومن يقف أمامه لا يعرف عادةً أن اسمًا واحدًا أُزيل منه: حتشبسوت، أزاله سيتي رفضًا لحكمها.</div><div class="tags"><span class="tag2">الأسرة 19</span><span class="tag2">1290 ق.م</span><span class="tag2">حيطة شمالية</span></div><div style="margin-top:14px;background:#f7f4f0;border-radius:14px;padding:14px;display:flex;align-items:center;gap:12px"><div style="width:40px;height:40px;border-radius:50%;background:#e2672b;color:#241f1b;display:flex;align-items:center;justify-content:center;font-size:18px">▶</div><div><div style="font-weight:900;font-size:14px">عينة من صوت المرشد</div><div style="font-size:12px;color:#7c746b">30 ثانية · مجانية</div></div></div></div><button class="btn" onclick="setTab(\'qr\')">ضيفه لمسارك</button>';
 },1200);
}
function renderQR(){
 var en=window.UI&&UI.en();
 var sites=DATA.sites.filter(function(s){return siteSamples(s).length;});
 var out='<div style="margin:0 14px 12px;background:#FFFFFF;color:#241f1b;border-radius:20px;padding:18px"><div style="font-weight:900;font-size:18px">'+(en?'Scan and listen':'امسح واسمع')+'</div><div style="font-size:12.5px;color:#7c746b;margin-top:6px;line-height:1.7">'+(en
   ?'Every site has a code. Scan it with your phone camera and the site page opens with its spoken sample and its guides, free and without booking.'
   :'لكل موقع رمز. امسحه بكاميرا هاتفك تفتح صفحة الموقع: عينة مجانية حتى 30 ثانية، والمرشدون. والشرح الكامل مع مرشد تحجزه.')+'</div></div>';
 out+=sites.map(function(s){
  var u=siteURL(s.id,UI.en()?'en':'ar');
  return '<div class="rcard"><div class="rbody" style="padding:14px"><div class="row" style="display:flex;gap:12px;align-items:center">'
   +'<div style="flex:0 0 auto;background:#fff;border-radius:12px;padding:6px">'+qsvg(u,96)+'</div>'
   +'<div style="flex:1;min-width:0"><div class="rtitle">'+sname(s)+'</div>'
   +'<div class="rline">'+(en?'Governorate of '+((s.gvEn)||s.gv):'محافظة '+s.gv)+'</div>'
   +'<div class="rchips" style="margin-top:8px"><span class="rchip gold">'+(en?'Free sample':'عينة مجانية')+'</span><span class="rchip">'+(en?'Sample and guides':'عينة ومرشدون')+'</span></div></div></div>'
   +'<button class="rbtn" onclick="openItem(\''+s.id+'\')">'+(en?'Open the site page':'افتح صفحة الموقع')+'</button>'
   +'</div></div>';
 }).join('');
 $('#items').innerHTML=out;
}
function renderDash(){
 var im=impact();
 var bk=bkList();
 $('#items').innerHTML='<div style="margin:0 14px 12px;background:#FFFFFF;color:#241f1b;border-radius:20px;padding:18px">'
  +'<div style="font-weight:900;font-size:15px">'+T('ما يقيسه التطبيق على هذا الجهاز','What the app measures on this device')+'</div>'
  +'<div style="font-size:11.5px;color:#7c746b;margin-top:4px">'+T('أرقام محسوبة من استخدامك أنت، لا إحصاءات عامة.','Numbers computed from your own use, not site-wide statistics.')+'</div>'
  +'<div style="display:flex;gap:8px;margin-top:12px">'
  +'<div style="flex:1;background:#f7f4f0;border-radius:14px;padding:10px;text-align:center"><div style="font-weight:900;font-size:20px">'+ar(im.scans)+'</div><div style="font-size:10.5px;color:#262321">'+T('عينة مسموعة','samples heard')+'</div></div>'
  +'<div style="flex:1;background:#f7f4f0;border-radius:14px;padding:10px;text-align:center"><div style="font-weight:900;font-size:20px">'+ar(bk.length)+'</div><div style="font-size:10.5px;color:#262321">'+T('حجوزات','bookings')+'</div></div>'
  +'<div style="flex:1;background:#f7f4f0;border-radius:14px;padding:10px;text-align:center"><div style="font-weight:900;font-size:13px;padding-top:4px">'+(im.guide||'—')+'</div><div style="font-size:10.5px;color:#262321">'+T('أكثر مرشد حجزًا','most booked guide')+'</div></div>'
  +'</div>'
  +'<div style="font-size:12px;color:#241f1b;margin-top:12px">'+T('عمولة 15٪ على كل حجز، تُقسم مع المرشد','15% on each booking, shared with the guide')+'</div>'
  +'<div style="font-size:12px;color:#7c746b;margin-top:14px;border-top:1px solid #e7e1d9;padding-top:12px">'+T('الأرقام تتحدث مع كل مسحة أو حجز جديد على هذا الجهاز.','The numbers update with every new scan or booking on this device.')+'</div></div>'
  +'<div class="card"><div class="thumb">!</div><div style="flex:1"><div class="nm">'+ar(im.gaps)+' '+T('نقش بلا شرح كامل','inscriptions without a full explanation')+'</div><div class="meta">'+(im.gapLast?T('آخرها: ','Last: ')+im.gapLast:T('كل النقوش لها عينات','Every inscription has a sample'))+'</div></div></div>';
}
function scan(){var next=SPOTS.filter(function(p){return seen.indexOf(p.id)<0})[0]||SPOTS[0];openSpot(next.id);}
function openSpot(id){window.curSpot=id;var p=SPOTS.filter(function(x){return x.id===id})[0];
 if(seen.indexOf(id)<0){seen.push(id);localStorage.setItem('arafni_seen',JSON.stringify(seen));}
 $('#spot').innerHTML='<div class="hero"><div class="meta">'+p.t+'</div><div class="nm" style="font-size:21px;margin-top:4px">'+p.n+'</div><div class="bio">'+p.x+'</div><div style="margin-top:14px;background:#f7f4f0;border-radius:14px;padding:14px;display:flex;align-items:center;gap:12px"><div style="width:40px;height:40px;border-radius:50%;background:#e2672b;color:#241f1b;display:flex;align-items:center;justify-content:center;font-size:18px">▶</div><div><div style="font-weight:900;font-size:14px">عينة من صوت المرشد</div><div style="font-size:12px;color:#7c746b">30 ثانية · مجانية · اسم المرشد ورقم رخصته تحت</div></div></div><div style="margin-top:10px;background:#f7f4f0;border:1px solid #e7e1d9;border-radius:14px;padding:14px"><div style="font-weight:900;font-size:14px">'+T('كمّل الحكاية مع مرشد','Finish the story with a guide')+'</div><div style="font-size:12px;color:#7c746b;line-height:1.75;margin-top:5px">'+T('العينة المجانية تنتهي هنا. والمرشد الذي تحجزه يحكي حكاية الموقع كاملة، بالساعة.','The free sample ends here. The guide you book tells the whole story of the site, hour by hour.')+'</div><button class="btn" style="margin-top:10px" onclick="openItem(\'g1\')">'+T('احجز مرشدًا يكمّل الحكاية','Book a guide to finish the story')+'</button></div></div><button class="btn" onclick="go(\'list\')">الأماكن التي فيها رمز QR</button>';
 go('spot');}
function find(id){return DATA.guides.concat(DATA.sites).filter(function(x){return x.id===id})[0];}
function firstName(n){var p=(n||'').split(' ');return (p[0]==='عبد'&&p[1])?p[0]+' '+p[1]:p[0];}
/* ===== نوع الزائر: مصري / أجنبي ===== */
function visType(){try{var v=localStorage.getItem('arafni_visitor');return (v==='eg'||v==='foreign')?v:null;}catch(e){return null;}}
function visSet(v){try{localStorage.setItem('arafni_visitor',v);}catch(e){}}
function visWord(v){
 var en=window.UI&&UI.en(); v=v||visType();
 if(v==='eg')return en?'Egyptian':'مصري';
 if(v==='foreign')return en?'Foreign visitor':'زائر أجنبي';
 return en?'Not chosen yet':'لم يُحدد بعد';
}
function visSync(){
 var b=document.getElementById('visbtn');
 if(b)b.textContent=visType()?visWord():T('مصري/أجنبي','EG / Foreign');
}
function visRender(){
 var en=window.UI&&UI.en(), v=visType();
 var box=document.getElementById('visbody'); if(!box)return;
 box.innerHTML='<div class="vttl">'+(en?'Egyptian or foreign visitor?':'مصري ولا أجنبي؟')+'</div>'
  +'<div class="vsub">'+(en
    ?'Ticket prices in Egypt differ for Egyptian and foreign visitors, from the Ministry of Tourism and Antiquities list. We show you the prices of the side you pick.'
    :'أسعار تذاكر المواقع في مصر تختلف بين المصري والزائر الأجنبي، من قائمة وزارة السياحة والآثار. ونعرض لك أسعار الجهة التي تختارها.')+'</div>'
  +'<button class="vopt'+(v==='eg'?' on':'')+'" onclick="visChoose(\'eg\')">'+(en?'Egyptian':'مصري')
  +'<i>'+(en?'Egyptian and Egyptian student prices':'سعر المصري والطالب المصري')+'</i></button>'
  +'<button class="vopt'+(v==='foreign'?' on':'')+'" onclick="visChoose(\'foreign\')">'+(en?'Foreign visitor':'زائر أجنبي')
  +'<i>'+(en?'Foreign visitor and foreign student prices':'سعر الأجنبي والطالب الأجنبي')+'</i></button>'
  +'<div class="vnote">'+(en
    ?'Saved on this device, and you can change it any time from Settings.'
    :'يُحفظ الاختيار على هذا الجهاز، وتغيّره وقت ما تريد من الإعدادات.')+'</div>'
  +'<button class="vskip" onclick="visClose()">'+(en?'Not now, show both prices':'ليس الآن، اعرض السعرين')+'</button>';
}
function visOpen(){visRender();var el=document.getElementById('visq');if(el)el.classList.add('on');}
function visClose(){var el=document.getElementById('visq');if(el)el.classList.remove('on');try{redraw();}catch(e){}}
function visChoose(v){
 visSet(v);
 var el=document.getElementById('visq'); if(el)el.classList.remove('on');
 try{visSync();}catch(e){}
 try{redraw();}catch(e){}
 try{if(!localStorage.getItem('arafni_intro'))introShow();}catch(e){}
}
function priceBlock(x){
 var en=window.UI&&UI.en();
 var srcUrl=x.src||'https://egymonuments.com';
 var src=en?'Prices and hours from the <a href="'+srcUrl+'" target="_blank" rel="noopener">Ministry of Tourism and Antiquities</a>':'الأسعار والمواعيد من <a href="'+srcUrl+'" target="_blank" rel="noopener">بوابة وزارة السياحة والآثار</a>';
 if(x.st==='free'||x.free) return '<div class="pnote">'+(en?'Free entry, per the Ministry source.':'الدخول مجاني حسب مصدر الوزارة.')+'</div>';
 if(x.st==='not_published'||!x.pr) return '<div class="pnote">'+T('السعر غير منشور لهذا الموقع في المصدر الرسمي — راجع البوابة قبل الزيارة.','The price is not published for this site in the official source — check the portal before you go.')+'</div>';
 var v=visType(), idx, lb;
 if(v==='eg'){idx=[2,3];lb=en?['Egyptian','Egyptian student']:['مصري','طالب مصري'];}
 else if(v==='foreign'){idx=[0,1];lb=en?['Foreign visitor','Foreign student']:['أجنبي','طالب أجنبي'];}
 else {idx=[0,1,2,3];lb=en?['Foreign visitor','Foreign student','Egyptian','Egyptian student']:['أجنبي','طالب أجنبي','مصري','طالب مصري'];}
 var rows='';
 idx.forEach(function(i,k){var val=x.pr[i];if(val===undefined||val===null||val==='')return;rows+='<div><b>'+val+'</b><span>'+lb[k]+'</span></div>';});
 if(!rows) return '<div class="pnote">'+T('لا سعر منشور لهذا الموقع.','No price is published for this site.')+'</div>';
 var head=v?(T('التذاكر بالجنيه · ','Tickets in EGP · ')+visWord()):T('التذاكر بالجنيه · السعران','Tickets in EGP · both prices');
 var link=' <button class="plink" onclick="visOpen()">'+(v?T('تغيير','Change'):T('اختار نوع الزائر','Choose visitor type'))+'</button>';
 var other='';
 if(v==='eg'&&x.pr[0]) other='<div class="pother">'+T('وللزائر الأجنبي ','Foreign visitor ')+x.pr[0]+T(' ج.م.',' EGP')+'</div>';
 else if(v==='foreign'&&x.pr[2]) other='<div class="pother">'+T('وللمصري ','Egyptian ')+x.pr[2]+T(' ج.م.',' EGP')+'</div>';
 return '<div class="pwrap"><div class="ph2">'+head+link+'</div><div class="pgrid">'+rows+'</div>'+other
  +'<div class="pfoot">'+T('آخر مراجعة ','Last reviewed ')+readDateLabel()+' · '+src+'</div></div>';
}
function rulesBlock(){
 return '<div class="prules"><div class="ph2">'+T('قواعد التذاكر','Ticket rules')+'</div>'
  +'<div>· '+T('أقل من 6 سنين مجانًا.','Under 6 free.')+'</div>'
  +'<div>· '+T('سعر الطالب بهوية طالب، والسن 24 سنة أو أقل.','Student rate with a student ID, age 24 or under.')+'</div>'
  +'<div>· '+T('الزوج أو الزوجة الأجنبي لمصري بيدفع سعر المصري.','A foreign spouse of an Egyptian pays the Egyptian rate.')+'</div>'
  +'<div>· '+T('من 1 يناير 2026 الزائر العربي بيدفع سعر الأجنبي.','From 1 January 2026 an Arab visitor pays the foreign rate.')+'</div></div>';
}
function openItem(id){pick=find(id); var _tg=(pick&&pick.tags)||[];
 var LNGN=['عربي','إنجليزي','فرنساوي','ألماني','إسباني','إيطالي']; var siteTags=(pick.c==='مرشد مرخّص')?_tg.filter(function(t){return LNGN.indexOf(t)<0;}):_tg.filter(function(t){return LNGN.indexOf(t)<0&&t!=='أسعار رسمية'&&t!=='دخول مجاني';});
 var tags=(pick.lg||[]).map(function(c){return LAR[c]||c;}).concat(siteTags).map(function(t){return '<span class="tag2">'+t+'</span>'}).join('');
 if(pick.c==='مرشد مرخّص'){
  var first=firstName(pick.n);
  $('#profile').innerHTML='<div class="hero">'
   +'<div class="row prow"><div class="pav">'+portrait(pick.id,84)+'</div><div><div class="nm" style="font-size:19px">'+gname(pick)+'</div><div class="govl"><span class="gpill">'+ggovText(pick)+'</span><span class="gpl">'+gplace(pick)+'</span></div><div class="meta">'+pick.lic+' · '+pick.yrs+' · '+pick.langs+'</div></div></div>'
   +'<div class="bio">'+pick.b+'</div><div class="tags">'+tags+'</div>'
   +'<div style="font-size:11px;color:#8a4a1c;margin:2px 0 8px">'+T('الاسم والصورة توضيحيان، والصورة مولّدة بالذكاء الاصطناعي وليست لشخص حقيقي.','The name and photo are illustrative; the photo is AI-generated and is not a real person.')+'</div>'
   +rateBlock(pick.id)
   +'<div style="margin-top:10px;font-size:11.5px;color:#7c746b">'+T('أسعار سوق المرشدين المرخصين 2026','2026 licensed-guide market rates')+'</div>'
   +'<button class="sbtn2" onclick="openCard(\'guide\',\''+pick.id+'\')">كارت QR للمرشد · للطباعة</button>'
   +'</div><button class="btn" onclick="openBook()">'+T('احجز · '+ar(pick.p)+' جنيه/ساعة','Book · '+pick.p+' EGP/hour')+'</button>';
 } else {
  var gs=DATA.guides.filter(function(g){return g.site===pick.id});
  var img=pick.img?'<div class="cardimg" style="background-image:url('+pick.img+')"></div>'+(pick.cr?'<div style="font-size:10.5px;color:#7c746b;margin:-6px 0 10px">صورة: '+pick.cr+'</div>':''):'';
  $('#profile').innerHTML='<div class="hero">'+img
   +'<div class="row"><div><div class="nm" style="font-size:19px">'+sname(pick)+'</div><div class="govl"><span class="gpill">'+T('محافظة ','Governorate of ')+((window.UI&&UI.en()&&pick.gvEn)?pick.gvEn:pick.gv)+'</span></div><div class="meta">'+stype(pick)+(pick.area?' · '+((window.UI&&UI.en()&&pick.areaEn)?pick.areaEn:pick.area):'')+' · '+shours(pick)+'</div></div></div>'
   +'<div class="bio">'+sbio(pick)+'</div><div class="tags">'+tags+'</div>'
   +(gs.length?'<button class="btn" onclick="openItem(\''+gs[0].id+'\')">'+T('احجز مرشدًا في هذا المكان','Book a guide at this site')+'</button>':'')
   +siteSampleBlock(pick)
   +'<div class="cmp"><div>'+(pick.free?'دخول مجاني':'أسعار رسمية')+'</div>'+(gs.length?'<div>'+gguidesText(gs.length)+'</div>':'')+(siteSamples(pick).length?'<div>'+T('عينة مجانية بالكود','Free sample by code')+'</div>':'')+'</div>'
   +priceBlock(pick)+rulesBlock()
   +'<div style="margin-top:12px;font-size:11.5px;color:#7c746b">عرفني يوصلك بمرشد من هذا المكان، ولا يبيع تذاكر.</div>'
   +'</div>'
   + (gs.length?'<div class="h1" style="font-size:15px">مرشدين المكان</div>'+gs.map(guideCard).join(''):'')
   +'<button class="btn" onclick="setTab(\'qr\');go(\'list\')">'+T('رموز المواقع للطباعة','Site codes for printing')+'</button>'
   +'<button class="sbtn2" style="margin:10px 14px 20px;width:calc(100% - 28px)" onclick="shareSite(\''+pick.id+'\')">'+T('شارك المكان','Share this place')+'</button>';
 }
 go('profile');}
var bookMode='with', bkDur=1;
function bkToday(){var d=new Date(),m=('0'+(d.getMonth()+1)).slice(-2),dd=('0'+d.getDate()).slice(-2);return d.getFullYear()+'-'+m+'-'+dd;}
var PAYS=[
 ['wallet','فودافون كاش والمحافظ','فودافون كاش، اتصالات كاش، أورنج كاش، وي باي','Vodafone Cash and wallets','Vodafone Cash, Etisalat Cash, Orange Cash, WE Pay'],
 ['ipn','إنستاباي','تحويل من تطبيق البنك على رقم الموبايل','InstaPay','A transfer from your bank app to the mobile number'],
 ['card','فيزا / ماستركارد','كارت بنكي','Visa / Mastercard','Bank card'],
 ['cash','كاش عند المرشد','تدفع له في المكان عند بداية المسار','Cash to the guide','You pay him on site at the start']];
var pay='wallet';
function payName(){for(var i=0;i<PAYS.length;i++){if(PAYS[i][0]===pay){return T(PAYS[i][1],PAYS[i][3]);}}return T(PAYS[0][1],PAYS[0][3]);}
function payNote(){
 if(pay==='wallet'){return T('تحوّل المبلغ على محفظة المرشد قبل بداية المسار، ويظهر له الحجز بالرقم.','You send the amount to the guide\'s wallet before the walk starts, and the booking appears to him with its number.');}
 if(pay==='ipn'){return T('تحوّل من تطبيق البنك على رقم المرشد، ويظهر له الحجز بالرقم.','You transfer from your bank app to the guide\'s number, and the booking appears to him with its number.');}
 if(pay==='card'){return T('السداد بالكارت مع المرشد عند بداية المسار.','You pay by card to the guide at the start of the walk.');}
 return T('تدفع للمرشد في المكان عند بداية المسار، والحجز يظهر له قبل الموعد.','You pay the guide on site at the start, and the booking reaches him before the appointment.');}
function setPay(p){pay=p;openBook();}
function bkTotal(){return ((pick&&pick.p)||0)*bkDur;}
function bkTimes(){var o=[];for(var h=8;h<=16;h++){o.push((h<10?'0':'')+h+':00');}return o;}
function setDur(v){bkDur=parseInt(v,10)||1;var e=document.getElementById('bktotal');if(e)e.textContent=ar(bkTotal())+' '+T('جنيه','EGP');}
var LNAME={ar:['عربي','Arabic'],en:['إنجليزي','English'],fr:['فرنساوي','French'],de:['ألماني','German'],es:['إسباني','Spanish'],it:['إيطالي','Italian']};
function bkLangField(){
 if(!pick||!pick.lg||!pick.lg.length)return '';
 return bklabel(T('لغة الشرح','Explanation language'))+'<select id="bklang" style="width:100%;margin-top:4px;padding:11px;border:1px solid #e7e1d9;border-radius:12px;font-family:inherit;font-size:14px;background:#fff;color:#241f1b">'
  +pick.lg.map(function(c){var m=LNAME[c]||[c,c];return '<option value="'+c+'">'+T(m[0],m[1])+'</option>';}).join('')+'</select>';
}
function bklabel(t){return '<div style="font-size:11.5px;color:#7c746b;margin-top:8px">'+t+'</div>';}
function bkfield(id,type,ph,val,extra){return '<input id="'+id+'" type="'+type+'" '+(ph?'placeholder="'+ph+'" ':'')+(val?'value="'+val+'" ':'')+(extra||'')+' style="width:100%;margin-top:4px;padding:11px;border:1px solid #e7e1d9;border-radius:12px;font-family:inherit;font-size:14px;background:#fff;color:#241f1b">';}
function openBook(){
 var en=window.UI&&UI.en();
 var hd='<div class="hero"><div style="font-weight:900;font-size:19px;margin-bottom:12px">'+T('تأكيد الحجز','Confirm your booking')+'</div>'
  +'<div class="row" style="padding:9px 0;border-bottom:1px solid #e7e1d9;gap:12px"><span style="flex:0 0 auto">'+T('المرشد','Guide')+'</span><b style="text-align:end">'+gname(pick)+(pick.lic?' · '+pick.lic:'')+'</b></div>'
  +'<div class="row" style="padding:9px 0;border-bottom:1px solid #e7e1d9;gap:12px"><span style="flex:0 0 auto">'+T('المحافظة','Governorate')+'</span><b style="text-align:end">'+ggovText(pick)+'</b></div>'
  +'<div class="row" style="padding:9px 0;gap:12px"><span style="flex:0 0 auto">'+T('السعر','Price')+'</span><b style="text-align:end">'+ar(pick.p)+' '+T('جنيه/ساعة','EGP per hour')+'</b></div></div>';
 var when='<div class="hero" style="margin-top:12px"><div style="font-weight:900;font-size:15px">'+T('الموعد والمدة','Date and duration')+'</div>'
  +bklabel(T('اليوم','Date'))+bkfield('bkdate','date','',bkToday(),'min="'+bkToday()+'"')
  +'<div style="display:flex;gap:8px"><div style="flex:1">'+bklabel(T('الساعة','Start time'))+'<select id="bktime" style="width:100%;margin-top:4px;padding:11px;border:1px solid #e7e1d9;border-radius:12px;font-family:inherit;font-size:14px;background:#fff;color:#241f1b">'+bkTimes().map(function(t){return '<option value="'+t+'">'+t+'</option>';}).join('')+'</select></div>'
  +'<div style="flex:1">'+bklabel(T('المدة','Duration'))+'<select id="bkdur" onchange="setDur(this.value)" style="width:100%;margin-top:4px;padding:11px;border:1px solid #e7e1d9;border-radius:12px;font-family:inherit;font-size:14px;background:#fff;color:#241f1b">'+[1,2,3,4].map(function(h){return '<option value="'+h+'"'+(h===bkDur?' selected':'')+'>'+ar(h)+' '+(h===1?T('ساعة','hour'):T('ساعات','hours'))+'</option>';}).join('')+'</select></div></div>'
  +bkLangField()
  +'<div class="optn" style="text-align:right;margin-top:10px">'+T('الإجمالي: ','Total: ')+'<b id="bktotal">'+ar(bkTotal())+' '+T('جنيه','EGP')+'</b></div></div>';
 var mode='<div class="hero" style="margin-top:12px"><div style="font-weight:900;font-size:15px">'+T('كيف تفضّل أن تسير في المسار؟','How would you like the walk?')+'</div>'
  +'<div class="opt'+(bookMode==='with'?' on':'')+'" onclick="setBookMode(\'with\')"><div class="opti">1</div><div><div class="optt">'+T('المرشد يسير معك في المسار','The guide walks with you')+'</div><div class="opts">'+T('يسير معك ويشرح في المكان','He walks beside you and explains on site')+'</div></div></div>'
  +'<div class="opt'+(bookMode==='solo'?' on':'')+'" onclick="setBookMode(\'solo\')"><div class="opti">2</div><div><div class="optt">'+T('تسمع صوته وأنت وحدك','You take his voice and walk alone')+'</div><div class="opts">'+T('تسمع شرحه عند كل نقش وتسير وحدك','His explanation at every stop, at your own pace')+'</div></div></div>'
  +'<div class="optn">'+T('في الحالتين يأخذ المرشد حقه كاملًا من الحجز','Either way the guide keeps his full fee')+'</div>'
  +'<div style="text-align:center;font-size:12px;color:#241f1b;margin-top:10px">'+T('عمولة 15٪ على كل حجز، تُقسم مع المرشد','15% on each booking, shared with the guide')+'</div></div>';
 var me='<div class="hero" style="margin-top:12px"><div style="font-weight:900;font-size:15px">'+T('بياناتك','Your details')+'</div>'
  +bklabel(T('الاسم','Name'))+bkfield('bkname','text',T('الاسم كما تحب أن يناديك المرشد','The name the guide should call you'),'','autocomplete="name"')
  +bklabel(T('الموبايل','Mobile'))+bkfield('bkphone','tel','01xxxxxxxxx','','inputmode="tel" autocomplete="tel"')
  +'<div class="optn" style="text-align:right;margin-top:6px">'+T('الرقم يظهر للمرشد فقط لتأكيد الموعد.','Your number is shown to the guide only, to confirm the meeting.')+'</div></div>';
 var payb='<div class="hero" style="margin-top:12px"><div style="font-weight:900;font-size:15px">'+T('طريقة الدفع','Payment method')+'</div>'
  +PAYS.map(function(x,i){return '<div class="opt'+(pay===x[0]?' on':'')+'" onclick="setPay(&quot;'+x[0]+'&quot;)"><div class="opti">'+ar(i+1)+'</div><div><div class="optt">'+T(x[1],x[3])+'</div><div class="opts">'+T(x[2],x[4])+'</div></div></div>';}).join('')
  +'<div class="optn" style="text-align:right;line-height:1.7">'+payNote()+'</div>'
  +'<div class="optn">'+T('السداد يتم مع المرشد نفسه، وعرفني يسجّل الحجز ويوصلك به.','You settle with the guide himself; Arafni records the booking and connects you.')+'</div></div>';
 var err='<div id="bkerr" style="display:none;margin:10px 14px;padding:10px 12px;border-radius:12px;background:#fdf1e7;border:1px solid #f3d3b8;color:#8a4a1c;font-size:12.5px;font-weight:700"></div>';
 $('#book').innerHTML=hd+when+mode+me+payb+err+'<button class="btn" onclick="confirmBook()">'+T('تأكيد الحجز','Confirm booking')+'</button>';
 go('book');}
function setBookMode(m){bookMode=m;openBook();}
function confirmBook(){
 var val=function(id,d){var e=document.getElementById(id);return e&&e.value?e.value:d;};
 var nm=String(val('bkname','')).trim(), ph=String(val('bkphone','')).trim();
 var dt=val('bkdate',bkToday()), tm=val('bktime','09:00'), du=parseInt(val('bkdur','1'),10)||1;
 bkDur=du;
 var err=document.getElementById('bkerr');
 var msg='';
 if(!nm)msg=T('اكتب اسمك قبل تأكيد الحجز.','Enter your name before confirming.');
 else if(ph.replace(/[^0-9]/g,'').length<8)msg=T('اكتب رقم موبايل صحيح (8 أرقام على الأقل).','Enter a valid mobile number (at least 8 digits).');
 if(msg){if(err){err.textContent=msg;err.style.display='block';}try{err.scrollIntoView({block:'center'})}catch(e){}return;}
 if(err)err.style.display='none';
 var code='AR-'+Math.floor(1000+Math.random()*9000);
 var mo=(bookMode==='solo')?T('شرح مسجّل · أنت وحدك','Recorded explanation · you walk alone'):T('المرشد يسير معك في المسار','The guide walks with you');
 var lgsel=document.getElementById('bklang');var lg=lgsel?lgsel.options[lgsel.selectedIndex].text:'';
 var rec={code:code,n:gname(pick),lic:pick.lic||'',p:pick.p,site:(pick.c==='مرشد مرخّص'?pick.site:pick.id),lang:lg,d:new Date().toLocaleDateString(UI.en()?'en-GB':'ar-EG'),mo:mo,py:payName(),gid:(pick.c==='مرشد مرخّص'?pick.id:''),st:'pending',ts:Date.now(),date:dt,time:tm,dur:du,total:bkTotal(),who:nm,phone:ph};
 var b=bkList();
 b.unshift(rec);
 bkSave(b);
 renderDone(rec);
}
function bkList(){try{return JSON.parse(localStorage.getItem('arafni')||'[]');}catch(e){return [];}}
function bkSave(list){localStorage.setItem('arafni',JSON.stringify(list));}
function stText(x){
 var en=window.UI&&UI.en();
 if(x.st==='accepted')return en?'Accepted by the guide':'قبل المرشد الحجز';
 if(x.st==='declined')return en?'Declined by the guide':'اعتذر المرشد عن الحجز';
 return en?'Waiting for the guide':'بانتظار موافقة المرشد';
}
function stChip(x){return '<span class="stchip '+(x.st||'pending')+'">'+stText(x)+'</span>';}
function bkWhen(x){
 if(!x.date)return '';
 var en=window.UI&&UI.en();
 var d=x.date;
 try{var dt=new Date(x.date+'T00:00:00');d=dt.toLocaleDateString(en?'en-GB':'ar-EG',{weekday:'short',day:'numeric',month:'long'});}catch(e){}
 return d+(x.time?' · '+x.time:'')+(x.dur?' · '+ar(x.dur)+' '+(x.dur===1?T('ساعة','hour'):T('ساعات','hours')):'');
}
function renderDone(tk){
 if(!tk){go('done');return;}
 window.lastDone=tk;
 $('#done').innerHTML='<div class="ticket" style="margin-top:24px"><div style="font-weight:900;font-size:20px">'+T('تم الحجز','Booking confirmed')+'</div><div class="meta">'+tk.n+(tk.lic?' · '+tk.lic:'')+' · '+ar(tk.p)+T(' جنيه/ساعة',' EGP per hour')+'</div><div class="qr">'+qr(tk.code)+'</div><div class="code">'+tk.code+'</div>'+stChip(tk)
  +(tk.date?'<div class="meta" style="margin-top:8px"><b>'+T('الموعد: ','When: ')+'</b>'+bkWhen(tk)+'</div>':'')
  +(tk.total?'<div class="meta" style="margin-top:4px"><b>'+T('الإجمالي: ','Total: ')+'</b>'+ar(tk.total)+T(' جنيه',' EGP')+'</div>':'')
  +(tk.who?'<div class="meta" style="margin-top:4px">'+T('باسم: ','Booked for: ')+tk.who+'</div>':'')
  +'<div class="meta" style="margin-top:8px">'+tk.mo+'</div><div class="meta" style="margin-top:4px">'+T('السداد مع المرشد: ','Settled with the guide: ')+tk.py+'</div><div class="meta" style="margin-top:4px">'+T('أظهره للمرشد عند بداية المسار','Show this to the guide at the start of the walk')+'</div></div>'
  +'<div style="padding:0 14px 8px"><button class="btn" onclick="go(\'mine\')">'+T('حجوزاتي','My bookings')+'</button>'
  +'<button class="sbtn2" style="margin-top:10px" onclick="SVC.open(\'status\',\''+tk.code+'\')">'+T('حالة الطلب · تعديل أو إلغاء','Request status · change or cancel')+'</button>'
  +(tk.gid?'<button class="sbtn2" style="margin-top:10px" onclick="gmOpen(\''+tk.gid+'\')">'+T('أنت المرشد؟ افتح طلب الحجز في لوحتك','Are you the guide? Open the request in your board')+'</button>':'')+'</div>';
 go('done');}
function renderMine(){var b=bkList();
 $('#mine').innerHTML=(b.length?b.map(function(x){return '<div class="card" style="cursor:pointer" onclick="SVC.open(\'status\',\''+x.code+'\')"><div class="thumb">'+(x.st==='accepted'?'✓':(x.st==='declined'?'—':'…'))+'</div><div style="flex:1"><div class="nm">'+x.n+'</div><div class="meta">'+(x.date?bkWhen(x):x.d)+'</div><div class="price">'+ar(x.total||x.p)+T(' جنيه',' EGP')+' · '+x.code+'</div>'+stChip(x)+(x.mo?'<div class="meta">'+x.mo+'</div>':'')+(x.py?'<div class="meta">'+T('الدفع: ','Payment: ')+x.py+'</div>':'')+'</div></div>'}).join(''):'<div class="empty">'+T('لا حجوزات بعد','No bookings yet')+'</div>')
  +'<div class="sec">'+T('الإعدادات','Settings')+'</div>'
  +'<div class="card" style="margin:0 14px 8px"><div style="flex:1"><div class="nm">'+T('نوع الزائر','Visitor type')+'</div><div class="meta">'+visWord()+'</div></div><button class="sbtn2" style="width:auto;margin:0;padding:9px 14px" onclick="visOpen()">'+T('تغيير','Change')+'</button></div>'
  +'<div class="card" style="margin:0 14px 8px"><div style="flex:1"><div class="nm">'+T('اللغة','Language')+'</div><div class="meta">'+(UI.en()?'English':'العربية')+'</div></div><button class="sbtn2" style="width:auto;margin:0;padding:9px 14px" onclick="UI.toggle()">'+(UI.en()?'عربي':'English')+'</button></div>'
  +(instStandalone()?'':'<div class="card" style="margin:0 14px 8px"><div style="flex:1"><div class="nm">'+T('تنزيل التطبيق','Install the app')+'</div><div class="meta">'+T('يفتح بملء الشاشة ويعمل بلا إنترنت بعد أول زيارة','Opens full screen and works offline after the first visit')+'</div></div><button class="sbtn2" style="width:auto;margin:0;padding:9px 14px" onclick="instGo()">'+T('تنزيل','Install')+'</button></div>')
  +'<div style="padding:6px 14px 8px"><button class="sbtn2" style="width:100%" onclick="SVC.open(\'hub\')">'+T('الخدمات · العروض والطقس والرحلات والولاء','Services · offers, weather, trips, loyalty')+'</button></div>'
  +'<div style="padding:6px 14px 20px"><button class="sbtn2" onclick="gmOpen()">'+T('وضع المرشد · لوحة الطلبات','Guide mode · request board')+'</button></div>';}
function siteShareURL(id){
 return location.origin+location.pathname+'?site='+encodeURIComponent(id);
}
function shareSite(id){
 var s=find(id); if(!s)return;
 var en=window.UI&&UI.en();
 var nm=(en&&s.nEn)?s.nEn:s.n;
 var title=(en?'':'')+nm;
 var text=nm+(en?' · Arafni':' · عرفني');
 var url=siteShareURL(id);
 if(navigator.share){
  navigator.share({title:title,text:text,url:url}).catch(function(){});
  return;
 }
 var wa='https://wa.me/?text='+encodeURIComponent(text+' '+url);
 try{window.open(wa,'_blank');}catch(e){location.href=wa;}
}
function openSharedSite(){
 try{
  var sp=new URLSearchParams(location.search), id=sp.get('site'), lg=sp.get('lang');
  if(id&&siteById(id)){
   if((lg==='en'||lg==='ar')&&window.UI&&UI.set&&UI.lang!==lg){try{UI.set(lg);}catch(e){}}
   openItem(id);return true;
  }
 }catch(e){}
 return false;
}

/* ===== أول تشغيل: ثلاث شاشات مرة واحدة ===== */
var INTRO=[
 {t:{ar:'اعرف المكان قبل ما تروح',en:'Know the place before you go'},
  s:{ar:'أسعار التذاكر والمواعيد من قائمة وزارة السياحة والآثار، وعينة مسموعة مجانية لنقوش المكان.',en:'Ticket prices and opening hours from the Ministry of Tourism and Antiquities list, and a free spoken sample of its inscriptions.'}},
 {t:{ar:'اسمع قبل ما تحجز',en:'Listen before you book'},
  s:{ar:'عينة مجانية حتى 30 ثانية، والشرح الكامل مع المرشد الذي تحجزه.',en:'A free sample of up to 30 seconds; the full story comes with the guide you book.'}},
 {t:{ar:'احجز بالساعة',en:'Book by the hour'},
  s:{ar:'مرشد مرخّص يسير معك، أو تأخذ صوته المسجّل وتسير وحدك، وأجره كامل في الحالتين.',en:'A licensed guide walks with you, or you take his recorded voice and walk alone. His fee is the same either way.'}}
];
var introIdx=0, installEvt=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();installEvt=e;});
function introRender(){
 var en=window.UI&&UI.en(), o=INTRO[introIdx];
 var b=document.getElementById('intbody'); if(!b)return;
 b.innerHTML='<div class="intnum">'+(en?(introIdx+1):ar(introIdx+1))+'</div>'
  +'<div class="intttl">'+(en?o.t.en:o.t.ar)+'</div><div class="intsub">'+(en?o.s.en:o.s.ar)+'</div>';
 var d=document.getElementById('intdots');
 d.innerHTML=INTRO.map(function(_,i){return '<i class="'+(i===introIdx?'on':'')+'"></i>';}).join('');
 var btn=document.getElementById('intbtn');
 btn.textContent=(introIdx===INTRO.length-1)?(en?'Start':'ابدأ'):(en?'Next':'التالي');
 var ins=document.getElementById('intinstall');
 if(ins){
  var last=(introIdx===INTRO.length-1);
  ins.style.display=(last&&installEvt)?'block':'none';
  ins.textContent=en?'Install on the home screen':'ثبّت على الشاشة الرئيسية';
 }
}
function introShow(){var el=document.getElementById('intro');if(!el)return;el.classList.add('on');introIdx=0;introRender();}
function introNext(){
 if(introIdx<INTRO.length-1){introIdx++;introRender();return;}
 introDone();
}
function introDone(){try{localStorage.setItem('arafni_intro','1');}catch(e){}var el=document.getElementById('intro');if(el)el.classList.remove('on');}
function instStandalone(){
 try{if(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)return true;}catch(e){}
 if(window.navigator&&navigator.standalone===true)return true;
 try{if(localStorage.getItem('arafni_installed')==='1')return true;}catch(e){}
 return false;
}
function instTexts(){
 var en=window.UI&&UI.en();
 return {t:en?'Install Arafni on your screen':'ثبّت عرفني على شاشتك',
         s:en?'Opens full screen and works offline after the first visit.':'يفتح بملء الشاشة، ويعمل بلا إنترنت بعد أول زيارة.',
         b:en?'Download the app':'تنزيل التطبيق'};
}
function instRender(){
 var bar=document.getElementById('instbar'); if(!bar)return;
 var hidden=false; try{hidden=sessionStorage.getItem('arafni_inst_hide')==='1';}catch(e){}
 if(instStandalone()||hidden){bar.classList.remove('on');return;}
 var x=instTexts();
 var t=document.getElementById('instt'),s2=document.getElementById('insts'),b=document.getElementById('instbtn');
 if(t)t.textContent=x.t; if(s2)s2.textContent=x.s; if(b)b.textContent=x.b;
 bar.classList.add('on');
}
function instHide(){try{sessionStorage.setItem('arafni_inst_hide','1');}catch(e){}var bar=document.getElementById('instbar');if(bar)bar.classList.remove('on');}
function instGo(){
 if(installEvt){
  var e=installEvt;
  try{
   e.prompt();
   if(e.userChoice&&e.userChoice.then){e.userChoice.then(function(){installEvt=null;instRender();});}
   else{installEvt=null;}
   return;
  }catch(err){installEvt=null;}
 }
 instSteps();
}
function instSteps(){
 var en=window.UI&&UI.en();
 var box=document.getElementById('visbody'); if(!box)return;
 box.innerHTML='<div class="vttl">'+(en?'Install Arafni on your screen':'ثبّت عرفني على شاشتك')+'</div>'
  +'<div class="vsub">'+(en?'This browser does not show the install button directly. These are the steps:':'هذا المتصفح لا يعرض زر التثبيت مباشرة. الخطوات:')+'</div>'
  +'<div class="vopt" style="cursor:default"><div style="font-weight:900;width:100%">'+(en?'iPhone and iPad (Safari)':'آيفون وآيباد (سفاري)')+'<i style="display:block;margin-top:4px">'+(en?'Share button at the bottom, then “Add to Home Screen”.':'زر المشاركة أسفل الشاشة، ثم «إضافة إلى الشاشة الرئيسية».')+'</i></div></div>'
  +'<div class="vopt" style="cursor:default"><div style="font-weight:900;width:100%">'+(en?'Android (Chrome)':'أندرويد (كروم)')+'<i style="display:block;margin-top:4px">'+(en?'Menu at the top right, then “Add to Home screen”.':'القائمة أعلى اليمين، ثم «إضافة إلى الشاشة الرئيسية».')+'</i></div></div>'
  +'<div class="vnote">'+(en?'After installing, the app opens full screen and works offline after the first visit.':'بعد التثبيت يفتح التطبيق بملء الشاشة ويعمل بلا إنترنت بعد أول زيارة.')+'</div>'
  +'<button class="vopt" onclick="instDone()" style="justify-content:center;font-weight:900">'+(en?'I installed it':'ثبّته')+'</button>';
 var q=document.getElementById('visq'); if(q)q.classList.add('on');
}
function instDone(){try{localStorage.setItem('arafni_installed','1');}catch(e){}var q=document.getElementById('visq');if(q)q.classList.remove('on');instRender();try{redraw();}catch(e){}}
window.addEventListener('appinstalled',function(){try{localStorage.setItem('arafni_installed','1');}catch(e){}installEvt=null;instRender();});
function introInstall(){
 if(!installEvt)return;
 installEvt.prompt();
 installEvt.userChoice.then(function(){installEvt=null;var ins=document.getElementById('intinstall');if(ins)ins.style.display='none';});
}

var gmGuide=null;
function gmOpen(gid){gmGuide=(typeof gid==='string'&&gid)?gid:null;renderGMode();go('gmode');}
function gmSet(code,st){
 var b=bkList();
 for(var i=0;i<b.length;i++){if(b[i].code===code){b[i].st=st;b[i].stAt=Date.now();}}
 bkSave(b);renderGMode();
}
function renderGMode(){
 var box=document.getElementById('gmode'); if(!box)return;
 var en=window.UI&&UI.en();
 if(!gmGuide){
  box.innerHTML='<div class="h1">'+(en?'Guide mode':'وضع المرشد')+'</div>'
   +'<div class="gnote" style="margin:0 18px 12px">'+(en?'Pick the guide whose board you want to open. The bookings a visitor makes on this device appear there at once.':'اختر المرشد الذي تريد فتح لوحته. والحجوزات التي يسجّلها الزائر على هذا الجهاز تظهر فيها في الحال.')+'</div>'
   +DATA.guides.map(function(g){
     return '<button class="srow" style="margin:0 14px 8px;width:calc(100% - 28px)" onclick="gmOpen(\''+g.id+'\')">'
      +'<span style="flex:0 0 auto;display:block;width:46px;height:46px;border-radius:50%;overflow:hidden;background:#e7e1d9">'+portrait(g.id,46)+'</span>'
      +'<span class="st"><b>'+gname(g)+'</b><i>'+g.lic+' · '+gplace(g)+'</i></span><span class="sch">‹</span></button>';
    }).join('');
  return;
 }
 var g=null;DATA.guides.forEach(function(x){if(x.id===gmGuide)g=x;});
 if(!g){gmGuide=null;renderGMode();return;}
 var all=bkList().filter(function(x){return x.gid===g.id;});
 var pend=all.filter(function(x){return (x.st||'pending')==='pending';});
 var head='<button class="back" onclick="gmOpen()">‹ '+(en?'Another guide':'مرشد آخر')+'</button>'
  +'<div class="hero" style="margin-top:6px"><div class="row prow"><div class="pav">'+portrait(g.id,64)+'</div><div><div class="nm" style="font-size:18px">'+gname(g)+'</div><div class="govl"><span class="gpill">'+g.lic+'</span><span class="gpl">'+gplace(g)+'</span></div><div class="meta">'+g.langs+'</div></div></div>'
  +'<div class="cmp"><div>'+(pend.length?ar(pend.length)+T(' طلب جديد',' new'):T('لا طلبات جديدة','No new requests'))+'</div><div>'+ar(all.length)+T(' إجمالًا',' in total')+'</div><div>'+T(g.p+' ج.م/ساعة',g.p+' EGP/hour')+'</div></div></div>';
 var body;
 if(!all.length){
  body='<div class="gnote" style="margin:14px 18px">'+(en?'No request yet. Book this guide from his page and the request appears here.':'لا طلبات بعد. احجز هذا المرشد من صفحته، ويظهر الطلب هنا.')+'</div>';
 }else{
  body=all.map(function(x){
   var st=x.st||'pending';
   var acts=st==='pending'
    ?'<div style="display:flex;gap:8px;margin-top:10px"><button class="sbtn" style="margin:0;flex:1" onclick="gmSet(\''+x.code+'\',\'accepted\')">قبول الطلب</button><button class="sbtn2" style="margin:0;flex:1" onclick="gmSet(\''+x.code+'\',\'declined\')">اعتذار</button></div>'
    :'<div class="gnote" style="margin-top:8px">'+(st==='accepted'?'قبلت الطلب، والزائر يرى التأكيد في حجوزاته.':'اعتذرت عن الطلب، والزائر يرى ذلك في حجوزاته.')+'</div>';
   return '<div class="card" style="display:block"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:14px">'+x.code+'</b>'+stChip(x)+'</div>'
    +'<div class="meta" style="margin-top:6px">'+x.d+' · '+x.mo+'</div>'
    +'<div class="price" style="margin-top:4px">'+x.p+T(' جنيه/ساعة',' EGP/hour')+' · '+T('السداد معك','settled with you')+': '+x.py+'</div>'+acts+'</div>';
  }).join('');
 }
 box.innerHTML=head+body;
 if(window.UI&&UI.apply){try{UI.apply(document.getElementById('s-gmode'));}catch(e){}}
}
function qr(seed){if(typeof qsvg==='function'){return qsvg('ARAFNI-'+seed,158);}var s='';var n=21;var h=seed.split('').reduce(function(a,c){return a+c.charCodeAt(0)},0);
 for(var y=0;y<n;y++)for(var x=0;x<n;x++){var on=((x*7+y*13+h)%3===0)||((x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13));
  if(on)s+='<rect x="'+(x*6)+'" y="'+(y*6)+'" width="6" height="6" fill="#241f1b"/>';}
 return '<svg width="158" height="158" viewBox="0 0 126 126">'+s+'</svg>';}

function renderJourney(){
 var box=document.getElementById('journey'); if(!box)return;
 var b=JSON.parse(localStorage.getItem('arafni')||'[]');
 var out='<div class="h1">رحلتك</div>';
 if(b.length){
  out+='<div style="margin:0 18px 10px;font-size:12.5px;color:#7c746b;line-height:1.7">'+ar(b.length)+(b.length===1?' حجز محفوظ على هذا الجهاز.':' حجوزات محفوظة على هذا الجهاز.')+'</div>';
  out+=b.map(function(x){return '<div class="card"><div class="thumb">✓</div><div style="flex:1"><div class="nm">'+x.n+'</div><div class="meta">'+(x.date?bkWhen(x):x.d)+'</div><div class="price">'+ar(x.total||x.p)+T(' جنيه',' EGP')+' · '+x.code+'</div></div></div>'}).join('');
  out+='<div style="padding:0 14px;margin-top:10px"><button class="btn" onclick="go(\'mine\')">كل الحجوزات</button></div>';
 }else{
  out+='<div class="rcard" style="margin:0 14px 12px"><div class="rbody" style="padding:18px;text-align:center">'
   +'<div style="font-weight:900;font-size:16px;color:#262321">'+T('لا رحلة محفوظة بعد','No trip saved yet')+'</div>'
   +'<div style="font-size:12.5px;color:#7c746b;margin-top:8px;line-height:1.75">'+T('اختار مرشدًا من مكان تزوره، أو امسح رمز الموقع، وتظهر رحلتك هنا.','Pick a guide at a place you are visiting, or scan the site code, and your trip appears here.')+'</div>'
   +'<button class="sbtn" style="margin-top:14px" onclick="setTab(\'guides\');go(\'list\')">'+T('استكشف المرشدين','Explore the guides')+'</button>'
   +'<button class="sbtn2" style="margin-top:10px" onclick="setTab(\'qr\');go(\'list\')">'+T('امسح رمز الموقع','Scan a site code')+'</button>'
   +'</div></div>';
 }
 out+='<div class="sec">'+T('على هذا الجهاز','On this device')+'</div>'
  +'<div class="card"><div class="thumb">◎</div><div style="flex:1"><div class="nm">'+ar((JSON.parse(localStorage.getItem('arafni_seen')||'[]')).length)+T(' عينة مسموعة',' samples heard')+'</div><div class="meta">'+T('تُحفظ العينات التي تفتحها من الكود','The samples you open from a code are kept here')+'</div></div></div>';
 box.innerHTML=out;
 if(window.UI&&UI.apply){try{UI.apply(document.getElementById('s-journey'));}catch(e){}}
}
function rateTrip(i){localStorage.setItem('arafni_rate',i);renderJourney();}
function saveTrip(){
 var n=seen.length||3;
 var d=new Date().toLocaleDateString('ar-EG');
 var txt='أبيدوس، '+d+'، '+n+' نقوش';
 localStorage.setItem('arafni_trip',txt);
 renderJourney();
 document.getElementById('tripMsg').textContent='حُفظت · '+txt;
}

/* ===== الصوت: عينات مسموعة ===== */
var ADUR={"q1-ar":17.3,"q1-en":12.4,"q2-ar":19.3,"q2-en":15.1,"q3-ar":14.8,"q3-en":10.9,"q4-ar":20.6,"q4-en":13.7,"q4-fr":14.6,"q5-ar":14.4,"q5-en":10.9,"q5-fr":9.3,"q6-ar":14.1,"q6-en":12.6,"q7-ar":17.2,"q7-en":12.8,"q8-ar":14.9,"q8-en":9.5,"q8-de":10.0,"q9-ar":16.9,"q9-en":10.8,"q9-de":11.9,"q10-ar":15.1,"q10-en":12.3,"q10-de":11.8,"q11-ar":17.5,"q11-en":13.4,"q11-es":13.9,"q12-ar":13.3,"q12-en":9.7,"q12-es":11.8,"q13-ar":13.3,"q13-en":9.6,"q13-es":11.9,"q14-ar":13.4,"q14-en":9.9,"q15-ar":14.8,"q15-en":11.1,"q16-ar":14.5,"q16-en":9.6,"q17-ar":13.4,"q17-en":10.9,"q17-fr":10.7,"q18-ar":14.7,"q18-en":10.6,"q18-fr":9.4,"q19-ar":15.2,"q19-en":10.6,"q19-fr":10.1,"q20-ar":14.3,"q20-en":10.2,"q20-de":11.4,"q21-ar":13.2,"q21-en":10.1,"q21-de":9.0,"q22-ar":19.4,"q22-en":11.7,"q22-de":13.0,"q23-ar":21.6,"q23-en":12.8,"q23-it":13.0,"q24-ar":15.5,"q24-en":12.0,"q24-it":12.3,"q25-ar":17.6,"q25-en":11.6,"q25-it":12.7,"q26-ar":16.2,"q26-en":11.0,"q27-ar":20.0,"q27-en":10.8,"q28-ar":15.5,"q28-en":10.0};
var AUD=new Audio(); AUD.preload='none';
var AUDKEY=null;
function clipSrc(id,l){return 'audio/sample-'+id+'-'+l+'.mp3';}
function clipDur(id,l){return ADUR[id+'-'+l]||0;}
function fmtT(x){x=Math.max(0,Math.round(x||0));return Math.floor(x/60)+':'+('0'+(x%60)).slice(-2);}
function syncAud(){
 if(!AUD.paused&&!AUD.ended&&AUD.currentTime>=30){try{AUD.pause();AUD.currentTime=30;}catch(e){} sampleEnded(AUDKEY);}
 if(!AUD.paused&&AUD.duration&&AUD.currentTime>=Math.min(AUD.duration,30)-0.2)sampleEnded(AUDKEY);
 var playing=!AUD.paused&&!AUD.ended;
 document.querySelectorAll('[data-aud]').forEach(function(b){
  var k=b.getAttribute('data-aud'),mine=(k===AUDKEY);
  b.classList.toggle('on',mine&&playing);
  var ic=b.querySelector('.ic'); if(ic)ic.textContent=(mine&&playing)?'❚❚':'▶';
  if(mine){
   var tm=b.querySelector('.tm'); if(tm)tm.textContent=fmtT(AUD.currentTime)+' / '+fmtT(AUD.duration||0);
   var fl=b.querySelector('.plfill'); if(fl&&AUD.duration)fl.style.width=Math.min(100,(AUD.currentTime/AUD.duration)*100)+'%';
  }
 });
}
function playClip(btn,id,l){
 var k=id+'-'+l;
 if(AUDKEY===k&&!AUD.paused){AUD.pause();return;}
 if(AUDKEY!==k){AUDKEY=k;AUD.src=clipSrc(id,l);try{AUD.currentTime=0;}catch(e){}}
 var p=AUD.play(); if(p&&p.catch)p.catch(function(){});
}
function stopAudio(){try{AUD.pause();AUD.currentTime=0;}catch(e){} syncAud();}
['play','pause','ended','timeupdate','loadedmetadata','emptied'].forEach(function(ev){AUD.addEventListener(ev,syncAud);});
AUD.addEventListener('ended',function(){sampleEnded(AUDKEY);});
function playerHTML(id,l,g){
 var has=clipDur(id,l)?l:'ar', d=clipDur(id,has), first=firstName(g.n);
 return '<div class="player" data-aud="'+id+'-'+has+'"><button class="plbtn" onclick="playClip(this,\''+id+'\',\''+has+'\')"><span class="ic">▶</span></button>'
  +'<div class="plbody"><div class="plrow"><span>'+(en()?('Free sample · up to 30 seconds'):('عينة مجانية · حتى 30 ثانية'))+'</span><span class="tm">0:00 / '+fmtT(d)+'</span></div>'
  +'<div class="plbar"><div class="plfill"></div></div></div></div>'
  +(has!==l?'<div class="audnote">'+(en()?('No audio in this language; playing Arabic instead.'):('لا عينة بهذه اللغة، فسنشغّل العربية.'))+'</div>':'')
  +'<div class="audnote">'+(en()?'A synthetic voice sample for reference, not a recording of a guide.':'عينة بصوت آلي للتوضيح، وليست تسجيلًا لمرشد.')+'</div>';
}
/* ===== الفيديو ===== */
function openVid(src){
 var o=document.getElementById('vover'),v=document.getElementById('fsvid');
 if(!o||!v) return;
 var want=src||'video/how-it-works.mp4';
 if(v.getAttribute('src')!==want){ v.setAttribute('src',want); }
 o.classList.add('on'); document.body.style.overflow='hidden';
 var p=v.play&&v.play(); if(p&&p.catch) p.catch(function(){});
}
function closeVid(e){
 if(e&&e.target&&e.target.closest&&!e.target.closest('.vclose')&&e.target.closest('video')) return;
 var o=document.getElementById('vover'),v=document.getElementById('fsvid');
 if(!o) return;
 o.classList.remove('on'); document.body.style.overflow='';
 if(v&&!v.paused){ try{v.pause();}catch(err){} }
}
function playVideo(){
 var v=document.getElementById('afvid'),b=document.getElementById('vidplay');
 if(!v)return;
 if(b)b.classList.add('off');
 var p=v.play(); if(p&&p.catch)p.catch(function(){if(b)b.classList.remove('off');});
}
/* ===== عربي / English ===== */
(function(){
 try{var u=new URLSearchParams(location.search).get('ui');
  if(u==='en'||u==='ar'){UI.lang=u;localStorage.setItem('arafni_ui',u);}
 }catch(e){}
 UI.sync();
 try{visSync();}catch(e){}
 try{
  if(!openSharedSite()){
   if(!visType())visOpen();
   else if(!localStorage.getItem('arafni_intro'))introShow();
  }
 }catch(e){}
 /* a shared/QR link can render the site page before the sample data has loaded; redraw once it has */
 try{var _sh=new URLSearchParams(location.search);if(_sh.get('site')||_sh.get('qr')||_sh.get('stop')){var _fix=setInterval(function(){if(typeof QS!=='undefined'){clearInterval(_fix);try{redraw();}catch(e){}}},150);setTimeout(function(){clearInterval(_fix);},8000);}}catch(e){}
})();
var SNAP={};
(function(){['header','nav','#instbar','#s-journey'].forEach(function(sel){
 var el=document.querySelector(sel); if(el)SNAP[sel]=el.innerHTML;
});})();
function restoreStatic(){
 Object.keys(SNAP).forEach(function(sel){var el=document.querySelector(sel);if(el)el.innerHTML=SNAP[sel];});
}
function redraw(){
 var n=window.curScreen||'home';
 if(n==='card'){renderCard();}
 else if(n==='profile'&&pick){openItem(pick.id);}
 else if(n==='book'&&pick){openBook();}
 else if(n==='list'){renderSeg();}
 else if(n==='home'){renderHome();}
 else if(n==='mine'){renderMine();}
 else if(n==='journey'){renderJourney();}
 else if(n==='spot'){openSpot(window.curSpot||'p1');}
 else if(n==='done'){renderDone(window.lastDone);}
 else if(n==='svc'&&window.SVC){SVC.render();}
 UI.apply(document.getElementById('app'));
}
window.onUiLangChange=function(){
 stopAudio();
 try{instRender();}catch(e){}
 try{visSync();}catch(e){}
 if(!UI.en())restoreStatic();
 curLang=UI.en()?'en':'ar';
 if(window.curStop)curLang=fixLang(curLang,curStop.g);
 redraw();
 try{if(window.curScreen==='place'){ if(placeCur){placeShow(placeCur);} else {placeOpen(); if(placeQ){var pq=document.getElementById('pq'); if(pq)pq.value=placeQ; placeList(placeQ);} } }}catch(e){}
 try{if(window.BOT&&BOT.relang)BOT.relang();}catch(e){}
 UI.sync();
};

renderSeg();renderHome();try{instRender();}catch(e){}
if(location.hash==='#spot'){setTab('qr');openSpot('p2');}
else if(location.hash==='#qr'){setTab('qr');}
else if(location.hash==='#scan'){setTab('scan');}
else if(location.hash==='#scanres'){setTab('scan');setTimeout(shoot,50);}
else if(location.hash==='#dash'){setTab('dash');}
else if(location.hash==='#mine')go('mine');
else if(location.hash==='#journey')go('journey');
else if(location.hash==='#g1')openItem('g1');
else if(/^#s\d+$/.test(location.hash))openItem(location.hash.slice(1));
else if(location.hash==='#book'){openItem('s0');openBook();}
else if(location.hash==='#done'){openItem('s0');confirmBook();}

try{heroFacts();}catch(e){}
document.addEventListener('DOMContentLoaded',function(){try{heroFacts();}catch(e){}});
setTimeout(function(){try{heroFacts();}catch(e){}},600);

/* ===== استكشف المكان: معلومات عامة عن المكان فقط.
   من غير أي شرح للنقوش أو القطع أو تاريخها التفصيلي — الشرح شغل المرشد. ===== */
function placeCoord(id){try{var C=window.COORDS||COORDS;return (C&&C[id])||null;}catch(e){return null;}}
function placeName(s){return (window.UI&&UI.en()&&s.nEn)?s.nEn:s.n;}
function placeWhere(s){var en=window.UI&&UI.en();
 var a=(en?s.areaEn:s.area)||'', g=(en?s.gvEn:s.gv)||'';
 return a&&g?((en?a+', '+g:a+'، '+g)):(a||g);}
var placeCur=null, placeQ='';
function placeOpen(){
 placeCur=null; placeQ='';
 var el=document.getElementById('place'); if(!el)return;
 el.innerHTML='<div class="h1">'+T('استكشف المكان','Explore the place')+'</div>'
  +'<div class="pnote" style="margin:0 18px 10px">'+T('معلومات المكان فقط: مواعيد، تذكرة، خريطة، خدمات، وأماكن قريبة. أما شرح النقوش والقطع فمع المرشد اللي بتحجزه.','Place information only: hours, ticket, map, services and nearby places. Explaining the inscriptions and objects comes with the guide you book.')+'</div>'
  +'<div class="card" style="display:block"><div class="meta" style="margin:0 0 8px">'+T('اكتب اسم المعبد أو المتحف أو المكان اللي رايح له:','Type the temple, museum or place you are going to:')+'</div>'
  +'<input id="pq" autocomplete="off" oninput="placeList(this.value)" placeholder="'+T('اسم المكان','Place name')+'" style="width:100%;border:1.5px solid #E7E1D9;border-radius:12px;padding:12px;font-family:Cairo;font-size:14px;background:#F7F4F0;color:#241F1B"></div>'
  +'<div id="presult"></div>';
 placeList('');
 go('place');
 try{document.getElementById('pq').focus();}catch(e){}
}
function placeList(q){
 placeQ=(q||'');
 q=(q||'').trim().toLowerCase();
 var out=document.getElementById('presult'); if(!out)return;
 var en=window.UI&&UI.en();
 var list=DATA.sites.filter(function(s){
  if(!q)return true;
  var hay=[s.n,s.nEn,s.area,s.areaEn,s.gv,s.gvEn,s.c,s.cEn].join(' ').toLowerCase();
  return hay.indexOf(q)>=0;
 });
 if(!list.length){
  out.innerHTML='<div class="pnote" style="margin:14px 18px">'+T('مفيش مكان بالاسم ده في القائمة. جرّب اسم تاني، أو اكتب المحافظة.','No place with that name in the list. Try another name, or type the governorate.')+'</div>';
  return;
 }
 list=list.slice(0, q?40:10);
 out.innerHTML=list.map(function(s){
  return '<button class="card" style="width:calc(100% - 28px);text-align:start;border:0;font-family:Cairo;cursor:pointer" onclick="placeShow(\''+s.id+'\')"><div style="flex:1"><div class="nm">'+placeName(s)+'</div><div class="meta">'+placeWhere(s)+(s.c?(' · '+((en?s.cEn:s.c)||'')):'')+'</div></div><span class="sch">›</span></button>';
 }).join('');
}
function placeShow(id){
 var s=DATA.sites.filter(function(x){return x.id===id})[0]; if(!s)return;
 placeCur=id;
 var out=document.getElementById('presult'); if(!out)return;
 var en=window.UI&&UI.en(), c=placeCoord(id);
 var hours=(en?s.dEn:s.d)||'';
 var src=s.src||'https://egymonuments.com';
 var maps=c?('https://www.google.com/maps/dir/?api=1&destination='+c[0]+','+c[1])
  :('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(placeName(s)+' '+(placeWhere(s)||'')+' Egypt'));
 var near=DATA.sites.filter(function(x){return x.id!==s.id&&x.gv===s.gv});
 if(c) near.sort(function(a,b){var ca=placeCoord(a.id),cb=placeCoord(b.id);
  if(ca&&!cb)return -1; if(!ca&&cb)return 1; if(!ca&&!cb)return 0;
  return Math.abs(ca[0]-c[0])+Math.abs(ca[1]-c[1])-Math.abs(cb[0]-c[0])-Math.abs(cb[1]-c[1]);});
 near=near.slice(0,4);
 var block=function(h,body){return '<div class="card" style="display:block"><div class="ph2">'+h+'</div>'+body+'</div>';};
 var html='<div class="h1" style="margin-top:6px">'+placeName(s)+'</div>'
  +'<div class="pnote" style="margin:0 18px 10px">'+placeWhere(s)+(s.c?(' · '+((en?s.cEn:s.c)||'')):'')+'</div>'
  +'<button class="plink" style="margin:0 18px 10px;display:inline-block" onclick="placeOpen()">'+T('‹ مكان تاني','‹ Another place')+'</button>'
  +block(T('مواعيد الزيارة','Visiting hours'),
     '<div>'+(hours?hours:T('المواعيد غير منشورة لهذا المكان في المصدر الرسمي.','The hours are not published for this place in the official source.'))+'</div>'
     +'<div class="meta">'+T('من ','From ')+'<a href="'+src+'" target="_blank" rel="noopener">'+T('بوابة وزارة السياحة والآثار','the Ministry of Tourism and Antiquities portal')+'</a></div>')
  +block(T('سعر التذكرة','Ticket price'), priceBlock(s)+rulesBlock())
  +block(T('المكان على الخريطة وإزاي توصل','The place on the map and how to get there'),
     '<div>'+(c?T('مكانه محدد على الخريطة. افتح الاتجاهات من موقعك.','Its location is pinned on the map. Open directions from where you are.'):T('مكانه مش محدد بالظبط عندنا؛ اللينك بيدوّر عليه بالاسم والمحافظة على خرائط جوجل.','We do not have an exact pin for it; the link searches for it by name and governorate on Google Maps.'))+'</div>'
     +'<a class="sbtn2" style="display:block;text-align:center;text-decoration:none;margin-top:8px" href="'+maps+'" target="_blank" rel="noopener">'+T('افتح الخريطة والاتجاهات','Open the map and directions')+'</a>')
  +block(T('أحسن وقت للزيارة','Best time to visit'),
     hours
      ?('<div>'+T('اقتراح عرفني: أول ساعتين بعد الفتح، قبل الزحمة والحر.','An Arafni suggestion: the first two hours after opening, before the crowd and the heat.')+'</div><div class="meta">'+T('مبني على مواعيد الفتح الرسمية فوق، ومش توصية من الوزارة.','Based on the official opening hours above, not a Ministry recommendation.')+'</div>')
      :('<div>'+T('مش متاح: محتاجين مواعيد المكان الرسمية الأول.','Not available: we need the official hours for the place first.')+'</div>'))
  +block(T('الخدمات المتاحة في المكان','Services available at the place'),
     '<div>'+T('خدمات المكان (كافيتريا، حمامات، إتاحة لذوي الاحتياجات، مخزن أمانات) مش مسجّلة عندنا لسه، ومش هنجاوب عليها بالتخمين.','The place services (cafeteria, restrooms, accessibility, lockers) are not recorded yet, and we will not guess them.')+'</div>'
     +'<div class="meta"><a href="'+src+'" target="_blank" rel="noopener">'+T('صفحة المكان على البوابة الرسمية','The place page on the official portal')+'</a></div>')
  +block(T('أماكن قريبة','Nearby places'),
     (near.length?near.map(function(x){return '<button class="srow" style="width:100%;border:0;background:transparent;font-family:Cairo;cursor:pointer" onclick="placeShow(\''+x.id+'\')"><span class="st"><b>'+placeName(x)+'</b><i>'+placeWhere(x)+'</i></span><span class="sch">›</span></button>';}).join('')
      :('<div>'+T('مفيش أماكن تانية مسجّلة في نفس المحافظة.','No other recorded places in the same governorate.')+'</div>')));
 out.innerHTML=html;
 window.scrollTo(0,0);
}
