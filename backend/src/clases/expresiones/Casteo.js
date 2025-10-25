const Tipo = require("../../Utilidades/Tipo");
const { agregarError } = require("../../Utilidades/Salida");
const Error = require("../../Utilidades/Error");
const TipoError = require("../../Utilidades/TipoError");

class Casteo {
  constructor(linea, columna, tipoDestino, expresion) {
    this.linea = linea;
    this.columna = columna;
    this.tipoDestino = tipoDestino;
    this.expresion = expresion;
  }

  evaluar(entorno) {
    const valor = this.expresion.evaluar(entorno);
    const tipoOrigen = this.obtenerTipo(this.expresion, entorno);

    console.log(`🔁 Casteo: ${tipoOrigen} → ${this.tipoDestino} →`, valor);

    const resultado = this.convertir(valor, tipoOrigen, this.tipoDestino);
    this.tipo = this.tipoDestino;
    return resultado;
  }

  obtenerTipo(exp, entorno) {
    if (exp.tipo) return exp.tipo;
    if (exp.id) {
      const simbolo = entorno.obtener(exp.id, this.linea, this.columna);
      return simbolo.tipo;
    }
    return Tipo.ERROR;
  }

  convertir(valor, origen, destino) {
    // Entero → Decimal
    if (origen === Tipo.ENTERO && destino === Tipo.DECIMAL)
      return parseFloat(valor);

    // Decimal → Entero
    if (origen === Tipo.DECIMAL && destino === Tipo.ENTERO)
      return Math.floor(valor);

    // Entero → Cadena
    if (origen === Tipo.ENTERO && destino === Tipo.CADENA)
      return String(valor);

    // Decimal → Cadena
    if (origen === Tipo.DECIMAL && destino === Tipo.CADENA)
      return String(valor);

    // Entero → Caracter
    if (origen === Tipo.ENTERO && destino === Tipo.CARACTER)
      return String.fromCharCode(valor);

    // Caracter → Entero
    if (origen === Tipo.CARACTER && destino === Tipo.ENTERO)
      return valor.charCodeAt(0);

    // Caracter → Decimal
    if (origen === Tipo.CARACTER && destino === Tipo.DECIMAL)
      return parseFloat(valor.charCodeAt(0));

    // ❌ Casteo no permitido
    const msg = `No se puede castear de ${origen} a ${destino}`;
    agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, msg));
    throw new Error(msg);
  }
}

module.exports = { Casteo };
