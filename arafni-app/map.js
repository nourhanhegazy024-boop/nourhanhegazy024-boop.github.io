/* عرفني · خريطة المواقع — drawn from data/mapdata.js, no tiles, no key, no network. */
(function(){
'use strict';
var LAT0=26.8,LON0=30.0,K=32.0;
function en(){return !!(window.UI&&UI.en());}
function px(lat,lon){
 var x=(lon-LON0)*K*Math.cos(LAT0*Math.PI/180)+180;
 var y=(LAT0-lat)*K+180;
 return [x,y];
}
var VB={x:0,y:0,w:400,h:360};
var ZOOM=null;

function sitesWithPts(){
 var out=[];
 (DATA.sites||[]).forEach(function(s){
  var p=(window.COORDS&&COORDS[s.id])||MAP_PTS[s.id];
  if(!p)return;
  var xy=px(p[0],p[1]);
  out.push({s:s,x:xy[0],y:xy[1],gv:s.gv});
 });
 return out;
}
function gvName(gv){
 var g=null;(GOVS||[]).forEach(function(x){if(x.ar===gv)g=x;});
 return (en()&&g&&g.en)?g.en:gv;
}
function govGroups(){
 var map={},order=[];
 sitesWithPts().forEach(function(o){
  if(!map[o.gv]){map[o.gv]={gv:o.gv,pts:[],x:0,y:0};order.push(o.gv);}
  map[o.gv].pts.push(o);map[o.gv].x+=o.x;map[o.gv].y+=o.y;
 });
 order.forEach(function(k){var g=map[k];g.x/=g.pts.length;g.y/=g.pts.length;});
 return order.map(function(k){return map[k];});
}
function outlinePath(){
 return (MAP_OUTLINE||'').split('|').map(function(d){return '<path d="'+d+'"/>';}).join('');
}
function svgOpen(){
 return '<svg class="egmap" viewBox="'+VB.x+' '+VB.y+' '+VB.w+' '+VB.h+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+(en()?'Map of Egypt':'خريطة مصر')+'">'
  +'<g class="mland">'+outlinePath()+'</g>';
}
function mapCountry(){
 var gs=govGroups();
 /* governorates that sit on top of each other get spread out with a leader line */
 var clusters=[];
 gs.forEach(function(g){
  var hit=null;
  clusters.forEach(function(cl){cl.forEach(function(q){if(Math.hypot(q.x-g.x,q.y-g.y)<34)hit=cl;});});
  if(hit)hit.push(g);else clusters.push([g]);
 });
 clusters.forEach(function(cl){
  if(cl.length<2)return;
  var cx=0,cy=0;cl.forEach(function(q){cx+=q.x;cy+=q.y;});cx/=cl.length;cy/=cl.length;
  cl.forEach(function(q,i){
   var ang=-Math.PI/2+i*2*Math.PI/cl.length;
   q.mx=cx+Math.cos(ang)*26;q.my=cy+Math.sin(ang)*26;
  });
 });
 var h=svgOpen()+nilePath(1.6);
 /* keep the labels apart where governorates sit close together */
 var placed=[];
 gs.slice().sort(function(a,b){return a.y-b.y;}).forEach(function(g){
  var ly=g.y+29;
  placed.forEach(function(q){if(Math.abs(q.x-g.x)<70&&Math.abs(q.y-ly)<20)ly=q.y+20;});
  placed.push({x:g.x,y:ly});
  g.ly=ly;
 });
 gs.forEach(function(g){
  var n=g.pts.length;
  var mx=(g.mx!==undefined?g.mx:g.x), my=(g.my!==undefined?g.my:g.y);
  h+='<g class="mgov" onclick="MAP.zoom(\''+g.gv+'\')">';
  if(g.mx!==undefined)h+='<line x1="'+g.x.toFixed(1)+'" y1="'+g.y.toFixed(1)+'" x2="'+mx.toFixed(1)+'" y2="'+my.toFixed(1)+'" class="mlead"/>';
  h+='<circle cx="'+mx.toFixed(1)+'" cy="'+my.toFixed(1)+'" r="14"/>'
   +'<text x="'+mx.toFixed(1)+'" y="'+(my+4.5).toFixed(1)+'" class="mcnt">'+(en()?n:ar(n))+'</text>'
   +'</g>';
 });
 return h+'</svg>';
}
function nilePath(w){
 if(typeof MAP_NILE==='undefined')return '';
 var d=MAP_NILE.map(function(q){var xy=px(q[0],q[1]);return xy[0].toFixed(1)+' '+xy[1].toFixed(1);}).join(' L');
 return '<path class="mnile" style="stroke-width:'+(w||1.6)+'" d="M'+d+'"/>';
}
function spread(list,rUnits){
 /* pins that sit closer than a pin apart are laid on a small grid around their true point,
    each with a thin leader line back to it, so every one stays a separate tap target. */
 var gap=rUnits*3.4;
 var clusters=[];
 list.forEach(function(o){
  var hit=null;
  clusters.forEach(function(cl){cl.forEach(function(q){if(Math.hypot(q.x-o.x,q.y-o.y)<gap*3)hit=cl;});});
  if(hit)hit.push(o);else clusters.push([o]);
 });
 clusters.forEach(function(cl){
  if(cl.length<2){cl[0].mx=cl[0].x;cl[0].my=cl[0].y;cl[0].moved=false;return;}
  var cx=0,cy=0;cl.forEach(function(q){cx+=q.x;cy+=q.y;});cx/=cl.length;cy/=cl.length;
  var cols=Math.ceil(Math.sqrt(cl.length)),rows=Math.ceil(cl.length/cols);
  cl.forEach(function(q,i){
   var col=i%cols,row=Math.floor(i/cols);
   q.mx=cx+(col-(cols-1)/2)*gap;
   q.my=cy+(row-(rows-1)/2)*gap;
   q.moved=true;
  });
 });
}
function mapZoomed(gv){
 var list=sitesWithPts().filter(function(o){return o.gv===gv;});
 if(!list.length)return mapCountry();
 var xs=list.map(function(o){return o.x;}),ys=list.map(function(o){return o.y;});
 var minx=Math.min.apply(null,xs),maxx=Math.max.apply(null,xs);
 var miny=Math.min.apply(null,ys),maxy=Math.max.apply(null,ys);
 var spanX=maxx-minx, spanY=maxy-miny;
 var ratio=400/360;
 /* padding proportional to the spread */
 var pad=Math.max(spanX,spanY)*0.12+1.5;
 var w=spanX+pad*2, hh=spanY+pad*2;
 /* keep enough ground in frame that the view still reads as a map */
 var minSpan=11; /* units: about 0.35 degrees, roughly 35 km */
 if(w<minSpan)w=minSpan;
 if(hh<minSpan)hh=minSpan;
 if(w/hh>ratio)hh=w/ratio; else w=hh*ratio;
 var cx=(minx+maxx)/2, cy=(miny+maxy)/2;
 VB={x:cx-w/2,y:cy-hh/2,w:w,h:hh};
 var rUnits=7*(VB.w/360);      /* a pin is about 7 CSS px across at any zoom */
 spread(list,rUnits);
 var h=svgOpen()+nilePath(VB.w/250);
 list.forEach(function(o){
  var mx=(o.mx!==undefined?o.mx:o.x), my=(o.my!==undefined?o.my:o.y);
  h+='<g class="mpin" onclick="openItem(\''+o.s.id+'\')">';
  if(o.moved){
   h+='<line x1="'+o.x.toFixed(2)+'" y1="'+o.y.toFixed(2)+'" x2="'+mx.toFixed(2)+'" y2="'+my.toFixed(2)+'" class="mlead" style="stroke-width:'+(rUnits*0.4).toFixed(3)+'"/>'
    +'<circle cx="'+o.x.toFixed(2)+'" cy="'+o.y.toFixed(2)+'" r="'+(rUnits*0.35).toFixed(2)+'" class="mtrue"/>';
  }
  h+='<circle cx="'+mx.toFixed(2)+'" cy="'+my.toFixed(2)+'" r="'+rUnits.toFixed(2)+'" style="stroke-width:'+(rUnits*0.28).toFixed(3)+'"/>'
   +'<circle cx="'+mx.toFixed(2)+'" cy="'+my.toFixed(2)+'" r="'+(rUnits*0.3).toFixed(2)+'" class="mdot"/></g>';
 });
 return h+'</svg>';
}
function mapList(gv){
 var list=(DATA.sites||[]).filter(function(s){return s.gv===gv&&((window.COORDS&&COORDS[s.id])||MAP_PTS[s.id]);});
 return list.map(function(s){
  return '<button class="srow" style="margin:0 14px 8px;width:calc(100% - 28px)" onclick="openItem(\''+s.id+'\')">'
   +'<span class="st"><b>'+sname(s)+'</b><i>'+dNoGov(s)+'</i></span><span class="sch">‹</span></button>';
 }).join('');
}
function renderMap(){
 var box=document.getElementById('mapbox'); if(!box)return;
 var gv=ZOOM;
 var out='<div class="h1">'+(en()?'Map of the sites':'خريطة المواقع')+'</div>'
  +'<div class="gnote" style="margin:0 18px 10px">'+(gv
    ?(en()?'Tap a pin to open the site.':'اضغط أي علامة لتفتح صفحة المكان.')
    :(en()?'Tap a governorate to come closer, then a pin to open the site.':'اضغط محافظة لتقترب، ثم اضغط العلامة لتفتح صفحة المكان.'))+'</div>'
  +'<div class="mapwrap">'+(gv?mapZoomed(gv):mapCountry())+'</div>'
  +(gv?'<div style="padding:2px 14px 8px"><button class="sbtn2" style="margin-top:4px" onclick="MAP.reset()">'+(en()?'Back to all of Egypt':'رجوع إلى مصر كلها')+'</button></div>'
     :'<div class="pills maplegend">'+govGroups().map(function(g){
        return '<button class="mchip" onclick="MAP.zoom(\''+g.gv+'\')">'+gvName(g.gv)+' <b>'+(en()?g.pts.length:ar(g.pts.length))+'</b></button>';
      }).join('')+'</div>')
  +(gv?'<div class="sec">'+(en()?'Sites in ':'أماكن ')+gvName(gv)+'</div>'+mapList(gv):'')
  +'<div class="gnote" style="margin:6px 18px 16px">'+(en()
    ?'The outline is Natural Earth data; the pins sit at each site latitude and longitude. No map service, no key, and it works with no connection.'
    :'الحدود من بيانات Natural Earth، والعلامات على خط الطول والعرض لكل موقع. بلا خدمة خرائط ولا مفتاح، وتعمل بلا إنترنت.')+'</div>';
 box.innerHTML=out;
 if(window.UI&&UI.apply){try{UI.apply(document.getElementById('s-map'));}catch(e){}}
}
function zoom(gv){ZOOM=gv;renderMap();go('map');}
function reset(){ZOOM=null;renderMap();go('map');}
function preview(){VB={x:0,y:0,w:400,h:360};return mapCountry();}
window.MAP={render:renderMap,zoom:zoom,reset:reset,preview:preview};
})();
