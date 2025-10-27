const TipoError = require("../../Utilidades/TipoError");
const Error = require("../../Utilidades/Error");
const { agregarError } = require("../../Utilidades/Salida");

class DeclaracionVector {
  constructor(linea, columna, id, tipo, dimensiones, valor1, valor2 = null) {
    this.linea = linea;
    this.columna = columna;
    this.id = id;
    this.tipo = tipo;
    this.dimensiones = dimensiones; // 1 o 2
    this.valor1 = valor1; // expresión o lista
    this.valor2 = valor2; // solo para 2D
  }

  ejecutar(entorno) {
    let estructura = [];

    if (Array.isArray(this.valor1)) {
      // Declaración tipo 2: con valores
      if (this.dimensiones === 1) {
        estructura = this.valor1.map(exp => exp.evaluar(entorno));
      } else {
        estructura = this.valor1.map(fila => fila.map(exp => exp.evaluar(entorno)));
      }
    } else {
      // Declaración tipo 1: con tamaño
      const tam1 = this.valor1.evaluar(entorno);
      if (this.dimensiones === 1) {
        estructura = new Array(tam1).fill(null);
      } else {
        const tam2 = this.valor2.evaluar(entorno);
        estructura = Array.from({ length: tam1 }, () => new Array(tam2).fill(null));
      }
    }

   entorno.declarar({
  id: this.id,
  tipo: this.tipo,
  valor: estructura,
  dimensiones: this.dimensiones
}, this.linea, this.columna);


    console.log(`📦 Vector declarado: ${this.id} →`, estructura);
  }
}

module.exports = { DeclaracionVector };
