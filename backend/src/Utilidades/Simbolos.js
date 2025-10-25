// 🧩 Tabla global de símbolos
export const simbolos = [];

/**
 * Agrega un nuevo símbolo a la tabla.
 * @param {string} id - nombre de la variable
 * @param {string} tipo - tipo de dato (entero, double, cadena, etc.)
 * @param {any} valor - valor asignado
 * @param {number} linea - línea donde fue declarado
 * @param {number} columna - columna donde fue declarado
 */
export function agregarSimbolo(id, tipo, valor, linea = 0, columna = 0) {
  simbolos.push({ id, tipo, valor, linea, columna });
}

/**
 * Retorna una copia de la tabla de símbolos
 */
export function getSimbolos() {
  return simbolos.map((s) => ({
    id: s.id,
    tipo: s.tipo,
    valor: s.valor,
    linea: s.linea,
    columna: s.columna,
  }));
}

/**
 * Limpia la tabla de símbolos (útil antes de analizar nuevo código)
 */
export function limpiarSimbolos() {
  simbolos.length = 0;
}
