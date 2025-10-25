const { agregarSalida } = require('../../Utilidades/Salida');

class Imprimir {
  constructor(linea, columna, expresion) {
    this.linea = linea;
    this.columna = columna;
    this.expresion = expresion;
  }

  ejecutar(entorno) {
    const valor = this.expresion.evaluar(entorno);
    const tipo = this.expresion.tipo || typeof valor;

    let salida = valor;

    // Adaptar salida si es booleano
    if (tipo === "booleano" || tipo === "boolean") {
      salida = valor === true ? "verdadero" : "falso";
    }

    console.log("🖨️ Valor evaluado en imprimir:", salida);
    agregarSalida(String(salida));
  }
}

module.exports = { Imprimir };
