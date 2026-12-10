/* Se carga con async en el <head> de todas las páginas. Antes este código estaba dentro del HTML;
   vive aquí para que la regla de seguridad (CSP) no tenga que permitir código suelto en el HTML. */
/* Si una foto optimizada no carga, se usa la original (data-o) */
document.addEventListener('error',function(e){var i=e.target;if(i.tagName!=='IMG'||!i.dataset.o||i.dataset.f)return;i.dataset.f='1';i.removeAttribute('srcset');i.src=i.dataset.o},true);
/* Letras de Google sin frenar la primera pintura: el <link data-fuente-diferida> llega con media="print" y aquí pasa a "all"
   (reemplaza el onload="this.media='all'" que la CSP bloquea) */
(function(){function f(){document.querySelectorAll('link[data-fuente-diferida]').forEach(function(l){l.media='all';l.removeAttribute('data-fuente-diferida')})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()})();
