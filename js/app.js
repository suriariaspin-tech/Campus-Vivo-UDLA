/* Navegación y acciones principales de CampusVivo. */
const ESPACIOS = [
  {id:'biblioteca',nombre:'Biblioteca',categoria:'Estudio',icono:'▦',detalle:'87 % de ocupación · 12 puestos libres',valor:'12 libres',necesidades:['Estudiar en silencio','Trabajar con laptop','Reunirme']},
  {id:'cafeteria',nombre:'Cafetería',categoria:'Comida',icono:'☕',detalle:'96 % de ocupación · espera estimada',valor:'18 min',necesidades:['Comer algo']},
  {id:'laboratorios',nombre:'Laboratorios',categoria:'Laboratorios',icono:'⌘',detalle:'7 equipos disponibles · dato de ejemplo',valor:'7 libres',necesidades:['Trabajar con laptop','Reunirme']}
];
let filtroActual='Todos';
let necesidadActual='';
let pantallaAnterior='inicio';
let pantallaActual='inicio';
function pantallaDeLaUrl(){const n=location.hash.replace(/^#\/?/,'');return document.querySelector('[data-pantalla="'+n+'"]')?n:'inicio';}
function irA(nombre){location.hash='#/'+nombre;}
function mostrar(nombre){
  document.querySelectorAll('[data-pantalla]').forEach(s=>s.classList.toggle('activa',s.dataset.pantalla===nombre));
  document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('activa',a.dataset.nav===nombre || (nombre==='inicio'&&a.dataset.nav==='inicio')));
  const main=document.getElementById('app'); if(main) main.scrollTop=0;
  window.scrollTo(0,0);
  if(nombre==='favoritos') renderFavoritos();
  if(nombre==='espacios') renderEspacios();
}
function tarjeta(e){return '<a class="space-card" href="#/'+e.id+'"><span class="space-icon">'+e.icono+'</span><span class="space-info"><b>'+e.nombre+'</b><small>'+e.detalle+'</small></span><span class="space-value">'+e.valor+'　›</span></a>';}
function renderDestacados(){document.getElementById('destacados').innerHTML=ESPACIOS.map(tarjeta).join('');}
function renderEspacios(){
 const q=(document.getElementById('buscar-espacio')?.value||'').toLowerCase();
 const lista=ESPACIOS.filter(e=>(filtroActual==='Todos'||e.categoria===filtroActual)&&(e.nombre.toLowerCase().includes(q)||e.detalle.toLowerCase().includes(q)));
 document.getElementById('lista-espacios').innerHTML=lista.length?lista.map(tarjeta).join(''):'<p class="info-card">No encontramos espacios. Prueba otra categoría o búsqueda.</p>';
}
function renderResultados(){
 const lista=ESPACIOS.filter(e=>e.necesidades.includes(necesidadActual));
 document.getElementById('resultado-sub').textContent='Opciones para: '+necesidadActual+'. Datos de demostración.';
 document.getElementById('resultados-lista').innerHTML=lista.length?lista.map(tarjeta).join(''):'<p class="info-card">No hay coincidencias. Prueba otra necesidad.</p>';
}
function renderFavoritos(){
 const fav=Datos.leer('favoritos',[]);
 const lista=ESPACIOS.filter(e=>fav.includes(e.id));
 document.getElementById('favoritos-lista').innerHTML=lista.length?lista.map(e=>tarjeta(e)+'<button class="button-secondary" data-quitar="'+e.id+'">Quitar de guardados</button>').join(''):'<p class="info-card">Aún no tienes espacios guardados. Abre un espacio y selecciona “Guardar en favoritos”.</p>';
}
document.addEventListener('click',function(ev){
 const back=ev.target.closest('[data-back]'); if(back){irA(pantallaAnterior);return;}
 const need=ev.target.closest('[data-need]'); if(need){necesidadActual=need.dataset.need;renderResultados();irA('resultados');return;}
 const fav=ev.target.closest('[data-favorite]'); if(fav){const id=fav.dataset.favorite;let arr=Datos.leer('favoritos',[]);arr=arr.includes(id)?arr.filter(x=>x!==id):arr.concat(id);Datos.guardar('favoritos',arr);fav.textContent=arr.includes(id)?'♥ Guardado en favoritos':'♡ Guardar en favoritos';return;}
 const quitar=ev.target.closest('[data-quitar]');if(quitar){Datos.guardar('favoritos',Datos.leer('favoritos',[]).filter(x=>x!==quitar.dataset.quitar));renderFavoritos();return;}
 const report=ev.target.closest('[data-report]');if(report){pantallaAnterior=pantallaDeLaUrl();document.getElementById('reporte-espacio').value=report.dataset.report;irA('reportar');return;}
 const chip=ev.target.closest('[data-filtro]');if(chip){filtroActual=chip.dataset.filtro;document.querySelectorAll('[data-filtro]').forEach(c=>c.classList.toggle('selected',c===chip));renderEspacios();}
});
document.getElementById('buscar-espacio').addEventListener('input',renderEspacios);
document.getElementById('form-reporte').addEventListener('submit',function(ev){
 ev.preventDefault();const espacio=document.getElementById('reporte-espacio').value;const estado=new FormData(ev.target).get('estado');
 if(!estado)return;const reportes=Datos.leer('reportes',[]);reportes.unshift({espacio,estado,fecha:new Date().toISOString()});Datos.guardar('reportes',reportes);
 const msg=document.getElementById('reporte-confirmacion');msg.hidden=false;msg.textContent='¡Gracias! Tu reporte de '+estado.toLowerCase()+' para '+ESPACIOS.find(e=>e.id===espacio).nombre+' quedó guardado en este dispositivo.';ev.target.reset();
});
document.getElementById('accesibilidad').addEventListener('click',function(){document.body.classList.toggle('text-large');this.setAttribute('aria-pressed',document.body.classList.contains('text-large')?'true':'false');});
window.addEventListener('hashchange',function(){
 const siguiente=pantallaDeLaUrl();
 if(siguiente!=='reportar' && siguiente!==pantallaActual){pantallaAnterior=pantallaActual;}
 pantallaActual=siguiente;
 mostrar(siguiente);
});
document.addEventListener('DOMContentLoaded',function(){
 renderDestacados();
 pantallaActual=pantallaDeLaUrl();
 mostrar(pantallaActual);
});