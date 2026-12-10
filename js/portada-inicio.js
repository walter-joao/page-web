/* Funciones de idioma que usan los demás scripts de la portada, y posición al abrir la página.
   Antes estaban dentro de index.html; están aquí para que la regla de seguridad (CSP) no tenga que permitir código en el HTML. */
/* Idiomas: es / en / zh (chino simplificado). El chino se carga de /i18n/zh.json solo si se elige; ese archivo traduce cada texto INGLÉS al chino. */
(function(){var W=window,ZH={},cbs=[],busy=0;
W.JL=function(){var l=document.documentElement.lang;return l==='en'?'en':l==='zh-CN'?'zh':'es'};
W.ZT=function(v){if(typeof v==='string')return ZH[v]!=null?ZH[v]:v;if(Array.isArray(v))return v.map(W.ZT);if(v&&typeof v==='object'){var o={};for(var k in v)o[k]=W.ZT(v[k]);return o}return v};
W.TR=function(es,en){var l=W.JL();return l==='en'?en:l==='zh'?W.ZT(en):es};
W.ZO=function(o){var l=W.JL();if(l!=='zh')return o[l];if(o.zh===undefined)o.zh=W.ZT(o.en);return o.zh};
W.CATN=function(u){var m=/\/catalogos\/(?:en\/|zh\/)?([a-z0-9-]+)\.pdf/.exec(u||'');if(!m)return '';var N={
 'alcantarillas':['CATALOGO-ALCANTARILLAS-METALICAS','CATALOG-METAL-CULVERTS','金属涵管目录'],
 'postes':['CATALOGO-POSTES-METALICOS','CATALOG-STEEL-POLES','金属电线杆目录'],
 'grating-tramex':['CATALOGO-GRATING-Y-TRAMEX','CATALOG-GRATING','钢格板目录'],
 'pernos-bronce-silicio':['CATALOGO-PERNOS-BRONCE-SILICIO','CATALOG-SILICON-BRONZE-BOLTS','硅青铜螺栓目录'],
 'resina-de-anclaje':['CATALOGO-RESINA-DE-ANCLAJE','CATALOG-ANCHORING-RESIN','岩石锚固树脂药卷目录'],
 'accesorios-para-tuberia':['CATALOGO-ACCESORIOS-PARA-TUBERIA','CATALOG-PIPE-FITTINGS','管道配件目录']}[m[1]];
 var l=W.JL();return N?N[l==='en'?1:l==='zh'?2:0]+'-JOCECIA.pdf':''};
W.CATU=function(u){u=u.replace(/\/catalogos\/(en|zh)\//,'/catalogos/');var l=W.JL();return l==='es'?u:u.replace('/catalogos/','/catalogos/'+l+'/')};
W.loadZH=function(cb){if(W.ZHOK)return cb();cbs.push(cb);if(busy)return;busy=1;
  fetch('/i18n/zh.json').then(function(r){return r.json()}).then(function(j){ZH=j;W.ZHOK=1;cbs.splice(0).forEach(function(f){f()})}).catch(function(){busy=0;cbs=[]})};
try{if(localStorage.getItem('joce-lang')==='zh')W.loadZH(function(){})}catch(e){}
})();
/* Al recargar, la página empieza arriba (no donde quedó ni en la sección del enlace #...). Los enlaces directos a una obra o catálogo se respetan. */
/* Al abrir la portada: sin #, empieza arriba; con #seccion (p. ej. /#productos desde otra página), va a esa sección.
   Se repite tras 0,6 s porque las fotos y el 3D cambian la altura al cargar. #obra- y #catalogo- los abre su propio script. */
(function(){try{if('scrollRestoration' in history)history.scrollRestoration='manual';
function irA(){var h=location.hash;if(/^#(obra-|catalogo-)/.test(h))return;var el=h&&document.getElementById(decodeURIComponent(h.slice(1)));if(el)el.scrollIntoView({block:'start'});else if(!h)scrollTo(0,0)}
addEventListener('load',function(){irA();if(!location.hash||!window.ResizeObserver)return;
  /* mientras la página termina de acomodarse (fotos, mapa, 3D) se mantiene la sección en su sitio, hasta que la persona se mueva */
  var ro=new ResizeObserver(irA),fin=function(){ro.disconnect();['wheel','touchstart','keydown','mousedown'].forEach(function(e){removeEventListener(e,fin)})};
  ro.observe(document.body);['wheel','touchstart','keydown','mousedown'].forEach(function(e){addEventListener(e,fin,{passive:true})});setTimeout(fin,4000)})}catch(e){}})();
