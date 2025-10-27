const TipoError = require("../../Utilidades/TipoError");
const Error = require("../../Utilidades/Error");
const { agregarError } = require("../../Utilidades/Salida");

class AccesoVector {
  constructor(linea, columna, id, indices) {
    this.linea = linea;
    this.columna = columna;
    this.id = id;
    this.indices = indices; // lista de expresiones
  }

  evaluar(entorno) {
    const simbolo = entorno.obtener(this.id, this.linea, this.columna);
    if (!simbolo) return null;

    const valores = this.indices.map(exp => exp.evaluar(entorno));

    try {
      let resultado = simbolo.valor;
      for (let i = 0; i < valores.length; i++) {
        const idx = valores[i];
        if (idx < 0 || idx >= resultado.length) {
          throw new Error(`Índice fuera de rango en dimensión ${i + 1}`);
        }
        resultado = resultado[idx];
      }

      this.tipo = simbolo.tipo;
      console.log(`🔍 AccesoVector: ${this.id}[${valores.join("][")}] →`, resultado);
      return resultado;
    } catch (e) {
      agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, `Error al acceder a vector: ${e.message}`));
      return null;
    }
  }
}

module.exports = { AccesoVector };
