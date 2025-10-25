const errores = [];

function agregarError(error) {
  errores.push(error);
}

function getErrores() {
  return errores.map(e => e.getData());
}

function limpiarErrores() {
  errores.length = 0;
}
const salidasConsola = [];

function agregarSalida(texto) {
  salidasConsola.push(texto);
}

function getSalida() {
  return salidasConsola.join('\n');
}

function limpiarSalida() {
  salidasConsola.length = 0;
}

module.exports = {
  errores,
  agregarError,
  getErrores,
  limpiarErrores,
  salidasConsola,
  agregarSalida,
  getSalida,
  limpiarSalida
};
