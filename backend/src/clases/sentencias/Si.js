const Tipo = require("../../Utilidades/Tipo");
const { agregarError } = require("../../Utilidades/Salida");
const Error = require("../../Utilidades/Error");
const TipoError = require("../../Utilidades/TipoError");

class Si {
  constructor(linea, columna, condicion, instruccionesSi, bloqueOSi, instruccionesElse) {
    this.linea = linea;
    this.columna = columna;
    this.condicion = condicion;
    this.instruccionesSi = instruccionesSi;
    this.bloqueOSi = bloqueOSi;
    this.instruccionesElse = instruccionesElse;
  }

  ejecutar(entorno) {
    const valorCondicion = this.condicion.evaluar(entorno);
    const tipoCondicion = this.condicion.tipo;

    console.log(`🧠 [SI] Línea ${this.linea}, condición evaluada →`, valorCondicion);
    console.log(`🔎 [SI] Tipo de condición →`, tipoCondicion);

    if (tipoCondicion !== Tipo.BOOLEANO) {
      agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, "La condición de la sentencia 'si' debe ser booleana."));
      return;
    }

    if (valorCondicion) {
      console.log("✅ [SI] Ejecutando bloque 'si'");
      this.instruccionesSi.forEach(instr => instr.ejecutar(entorno));
      return;
    }

    if (this.bloqueOSi) {
      const valorOSi = this.bloqueOSi.condicion.evaluar(entorno);
      const tipoOSi = this.bloqueOSi.condicion.tipo;

      console.log(`🧠 [O SI] condición evaluada →`, valorOSi);
      console.log(`🔎 [O SI] Tipo de condición →`, tipoOSi);

      if (tipoOSi !== Tipo.BOOLEANO) {
        agregarError(new Error(this.linea, this.columna, TipoError.SEMANTICO, "La condición de 'o si' debe ser booleana."));
        return;
      }

      if (valorOSi) {
        console.log("✅ [O SI] Ejecutando bloque 'o si'");
        this.bloqueOSi.instrucciones.forEach(instr => instr.ejecutar(entorno));
        return;
      }
    }

    if (this.instruccionesElse) {
      console.log("✅ [DE LO CONTRARIO] Ejecutando bloque 'de lo contrario'");
      this.instruccionesElse.forEach(instr => instr.ejecutar(entorno));
    }
  }
}

module.exports = { Si };
