class Reasignacion {
  constructor(linea, columna, id, valor) {
    this.linea = linea;
    this.columna = columna;
    this.id = id;
    this.valor = valor;
  }

  ejecutar(entorno) {
    const val = this.valor.evaluar(entorno);
    entorno.asignar(this.id, val);
  }
}

module.exports = { Reasignacion };
