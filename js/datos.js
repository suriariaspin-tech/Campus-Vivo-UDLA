/* Persistencia local de CampusVivo. Los datos de ocupación son demostrativos. */
const Datos = (function () {
  const PREFIJO = 'campus-vivo-udla:';
  function leer(clave, porDefecto) {
    try { const texto = localStorage.getItem(PREFIJO + clave); return texto === null ? porDefecto : JSON.parse(texto); }
    catch (error) { return porDefecto; }
  }
  function guardar(clave, valor) { localStorage.setItem(PREFIJO + clave, JSON.stringify(valor)); }
  function borrar(clave) { localStorage.removeItem(PREFIJO + clave); }
  return { leer, guardar, borrar };
})();