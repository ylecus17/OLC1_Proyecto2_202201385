class AccesoID {
  constructor(linea, columna, id) {
    this.linea = linea;
    this.columna = columna;
    this.id = id;
  }

  evaluar(entorno) {
    const simbolo = entorno.obtener(this.id);
    console.log("🔍 AccesoID:", this.id, "→", simbolo);
    this.tipo = simbolo.tipo; // ✅ Asignar tipo al nodo
    return simbolo.valor;
  }
}

module.exports = { AccesoID };
