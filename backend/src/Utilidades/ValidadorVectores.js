const TipoError = require("./TipoError");
const Error = require("./Error");
const { agregarError } = require("./Salida");

function validarDimensiones(simbolo, indices, linea, columna) {
  if (indices.length !== simbolo.dimensiones) {
    const msg = `Se esperaban ${simbolo.dimensiones} dimensiones, pero se recibieron ${indices.length}`;
    agregarError(new Error(linea, columna, TipoError.SEMANTICO, msg));
    return false;
  }
  return true;
}

function validarTipo(simbolo, valor, linea, columna) {
  const tipoEsperado = simbolo.tipo;
  const tipoReal = typeof valor;

  const mapa = {
    number: ["entero", "decimal"],
    string: ["cadena", "caracter"],
    boolean: ["booleano"]
  };

  const tiposCompatibles = mapa[tipoReal] || [];
  if (!tiposCompatibles.includes(tipoEsperado)) {
    const msg = `Tipo incompatible: se esperaba ${tipoEsperado}, pero se recibió ${tipoReal}`;
    agregarError(new Error(linea, columna, TipoError.SEMANTICO, msg));
    return false;
  }

  return true;
}

module.exports = {
  validarDimensiones,
  validarTipo
};
