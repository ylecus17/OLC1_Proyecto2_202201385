const simplicode = require("./simplicode");

let parser = null;

// Verifica si el parser exportó directamente la función parse
if (simplicode && typeof simplicode.parse === "function") {
  parser = simplicode;
}
// O si lo exportó dentro de `parser`
else if (simplicode.parser && typeof simplicode.parser.parse === "function") {
  parser = simplicode.parser;
}
// Si nada funciona, muestra advertencia
else {
  console.error("❌ No se pudo inicializar el parser correctamente.");
}

module.exports = parser;
