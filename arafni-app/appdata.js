
/* ===== guide portraits + demo ratings ===== */
var FACE={
 g1:{skin:'#D9A876',shade:'#C08B5C',hair:'#2E2013',shirt:'#3B2A15',collar:'#FBF5E9',beard:'short'},
 g2:{skin:'#E0B78C',shade:'#C79A6E',hair:'#2E2013',shirt:'#4E3A1F',collar:'#F0E3C2',hijab:'#F0E3C2',hijabEdge:'#8A6B33',bg:'#D6C293'},
 g3:{skin:'#C08B5C',shade:'#A9714B',hair:'#B9A98F',shirt:'#7A5A12',collar:'#FBF5E9',beard:'stache',grey:1},
 g4:{skin:'#E8C39E',shade:'#D2A87F',hair:'#2E2013',shirt:'#8A6B33',collar:'#F0E3C2',longhair:1},
 g5:{skin:'#D9A876',shade:'#C08B5C',hair:'#2E2013',shirt:'#4E3A1F',collar:'#FBF5E9',glasses:1},
 g6:{skin:'#D9A876',shade:'#C08B5C',hair:'#2E2013',shirt:'#4E3A1F',collar:'#E8D9B0',hijab:'#3B2A15',hijabEdge:'#e2672b'},
 g7:{skin:'#A9714B',shade:'#8E5A39',hair:'#231A10',shirt:'#3B2A15',collar:'#F0E3C2',beard:'full'},
 g8:{skin:'#C08B5C',shade:'#A9714B',hair:'#2E2013',shirt:'#7A5A12',collar:'#FBF5E9',beard:'short',stache:1},
 g9:{skin:'#E0B78C',shade:'#C79A6E',hair:'#2E2013',shirt:'#3B2A15',collar:'#F0E3C2',hijab:'#E8D9B0',hijabEdge:'#8A6B33',bg:'#D6C293'},
 g10:{skin:'#C08B5C',shade:'#A9714B',hair:'#8A7B63',shirt:'#4E3A1F',collar:'#FBF5E9',beard:'full',grey:1,glasses:1}
};
var PHOTOS={g1:'img/guides/g1.jpg',g2:'img/guides/g2.jpg',g3:'img/guides/g3.jpg',g4:'img/guides/g4.jpg',g5:'img/guides/g5.jpg',g6:'img/guides/g6.jpg',g7:'img/guides/g7.jpg',g8:'img/guides/g8.jpg',g9:'img/guides/g9.jpg',g10:'img/guides/g10.jpg'};
function portrait(id,size){
 var ps=size||92;
 if(PHOTOS[id]){return '<img src="'+PHOTOS[id]+'" width="'+ps+'" height="'+ps+'" alt="" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block">';}
 var f=FACE[id]||FACE.g1,s=size||92,uid='pf_'+id+'_'+s;
 var bg1=f.bg||'#E8D9B0',bg2=f.bg?'#C9B58C':'#D6C293';
 var h='<svg viewBox="0 0 120 120" width="'+s+'" height="'+s+'" role="img" aria-label="صورة المرشد">';
 h+='<defs><clipPath id="'+uid+'"><circle cx="60" cy="60" r="60"/></clipPath></defs>';
 h+='<g clip-path="url(#'+uid+')">';
 h+='<rect width="120" height="120" fill="'+bg1+'"/>';
 h+='<circle cx="60" cy="128" r="58" fill="'+bg2+'" opacity=".75"/>';
 h+='<path d="M14 120 q7-32 46-32 q39 0 46 32 z" fill="'+f.shirt+'"/>';
 h+='<path d="M53 91 l7 8 7-8 5 29 h-24 z" fill="'+f.collar+'" opacity=".92"/>';
 h+='<path d="M50 76 h20 v13 q-10 6 -20 0 z" fill="'+f.shade+'"/>';
 if(f.hijab){
   h+='<path d="M60 18 q30 0 30 34 q0 22-9 30 h-42 q-9-8-9-30 q0-34 30-34 z" fill="'+f.hijab+'"/>';
   h+='<path d="M60 18 q30 0 30 34 q0 22-9 30 h-5 q7-10 7-30 q0-30-23-30 q-23 0-23 30 q0 20 7 30 h-5 q-9-8-9-30 q0-34 30-34 z" fill="'+f.hijabEdge+'" opacity=".35"/>';
   h+='<ellipse cx="60" cy="58" rx="20" ry="24" fill="'+f.skin+'"/>';
   h+='<path d="M40 52 q2-26 20-26 q18 0 20 26 q-8-14-20-14 q-12 0-20 14 z" fill="'+f.hijab+'"/>';
   h+='<path d="M40 52 q8-13 20-13 q12 0 20 13" stroke="'+f.hijabEdge+'" stroke-width="1.3" fill="none" opacity=".7"/>';
 }else{
   h+='<ellipse cx="60" cy="58" rx="21" ry="25" fill="'+f.skin+'"/>';
   h+='<circle cx="39" cy="60" r="4" fill="'+f.shade+'"/><circle cx="81" cy="60" r="4" fill="'+f.shade+'"/>';
   if(f.longhair){
     h+='<path d="M36 62 q-4-38 24-38 q28 0 24 38 q-2 22-6 26 q4-24 0-36 q-6-12-18-12 q-12 0-18 12 q-4 12 0 36 q-4-4-6-26 z" fill="'+f.hair+'"/>';
     h+='<path d="M38 50 q4-22 22-22 q18 0 22 22 q-8-11-22-11 q-14 0-22 11 z" fill="'+f.hair+'"/>';
   }else{
     h+='<path d="M37 54 q-2-30 23-30 q25 0 23 30 q-5-13-23-13 q-18 0-23 13 z" fill="'+f.hair+'"/>';
   }
 }
 h+='<path d="M47 48 q5-3 9 0" stroke="'+f.hair+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
 h+='<path d="M64 48 q4-3 9 0" stroke="'+f.hair+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
 h+='<ellipse cx="52" cy="55" rx="2.4" ry="2.8" fill="#2E2013"/><ellipse cx="68" cy="55" rx="2.4" ry="2.8" fill="#2E2013"/>';
 h+='<path d="M60 56 v7 q3 2 5 0" stroke="'+f.shade+'" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
 h+='<path d="M54 70 q6 4 12 0" stroke="#8A5A44" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
 if(f.beard==='short'){
   h+='<path d="M41 62 q0 22 19 23 q19-1 19-23 q-3 15-19 15 q-16 0-19-15 z" fill="'+f.hair+'" opacity=".85"/>';
   h+='<path d="M53 68 q7 3 14 0 q-3 6-7 6 q-4 0-7-6 z" fill="'+f.hair+'" opacity=".9"/>';
 }else if(f.beard==='full'){
   h+='<path d="M40 60 q0 26 20 27 q20-1 20-27 q-4 18-20 18 q-16 0-20-18 z" fill="'+f.hair+'" opacity=".92"/>';
   h+='<path d="M52 68 q8 3 16 0 q-4 8-8 8 q-4 0-8-8 z" fill="'+f.hair+'"/>';
 }else if(f.beard==='stache'){
   h+='<path d="M52 67 q8-3 16 0 q-4 4-8 4 q-4 0-8-4 z" fill="'+f.hair+'" opacity=".9"/>';
 }
 if(f.glasses){
   h+='<g fill="none" stroke="#3B2A15" stroke-width="1.8" opacity=".85"><rect x="44" y="49" width="16" height="12" rx="5"/><rect x="60" y="49" width="16" height="12" rx="5"/></g>';
   h+='<path d="M42 53 h-3 M78 53 h3" stroke="#3B2A15" stroke-width="1.6"/>';
 }
 h+='</g></svg>';
 return h;
}
function starRow(r,sz){
 var pct=Math.max(0,Math.min(100,(r/5)*100));
 var fs=sz||13;
 return '<span class="strs" style="font-size:'+fs+'px"><span class="sbg">★★★★★</span><span class="sfg" style="width:'+pct+'%">★★★★★</span></span>';
}
function rateBlock(id){return '';}



