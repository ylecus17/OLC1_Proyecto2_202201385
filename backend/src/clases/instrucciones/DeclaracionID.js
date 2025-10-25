const { Simbolo } = require('../entorno/Simbolo');

class DeclaracionID {
  constructor(linea, columna, id, tipo, valor) {
    this.linea = linea;
    this.columna = columna;
    this.id = id;
    this.tipo = tipo;
    this.valor = valor;
  }

  ejecutar(entorno) {
    const val = this.valor
      ? this.valor.evaluar(entorno)
      : this.valorPorDefecto(this.tipo);

    console.log("📦 Declarando variable:");
    console.log("🆔 ID:", this.id);
    console.log("🔠 Tipo:", this.tipo);
    console.log("🎯 Valor evaluado:", val);

    const simbolo = new Simbolo(this.id, this.tipo, val);
    console.log("📌 Simbolo creado:", simbolo);

    entorno.declarar(simbolo);
  }

  valorPorDefecto(tipo) {
    switch (tipo) {
      case "entero": return 0;
      case "decimal": return 0.0;
      case "booleano": return true;
      case "caracter": return '\u0000';
      case "cadena": return "";
      default: return null;
    }
  }
}

module.exports = { DeclaracionID };
