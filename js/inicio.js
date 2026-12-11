/* Se carga con async en el <head> de todas las páginas. Antes este código estaba dentro del HTML;
   vive aquí para que la regla de seguridad (CSP) no tenga que permitir código suelto en el HTML. */
/* Si una foto optimizada no carga, se usa la original (data-o) */
document.addEventListener('error',function(e){var i=e.target;if(i.tagName!=='IMG'||!i.dataset.o||i.dataset.f)return;i.dataset.f='1';i.removeAttribute('srcset');i.src=i.dataset.o},true);
