const { Entorno } = require('./Clases/entorno/Entorno'); // ✅ Entorno.js está en src/clases/entorno/
const { agregarError } = require('./Utilidades/Salida'); // ✅ Salida.js está en src/Utilidades/
const Error = require('./Utilidades/Error'); // ✅ Error.js está en src/Utilidades/
const TipoError = require('./Utilidades/Tipo'); // ✅ Tipo.js está en src/Utilidades/


function ejecutarAST(listaInstrucciones) {
  const entornoGlobal = new Entorno(null);

  for (const instruccion of listaInstrucciones) {
    try {
      instruccion.ejecutar(entornoGlobal);
    } catch (err) {
      console.error("❌ Error al ejecutar instrucción:", err);
      agregarError(new Error(0, 0, TipoError.SEMANTICO, err.message));
    }
  }
}

module.exports = { ejecutarAST };
