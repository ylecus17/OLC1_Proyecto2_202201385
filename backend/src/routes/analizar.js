const express = require("express");
const parser = require("../parser/parserLoader");
const { ejecutarAST } = require("../ejecutarAST");
const { limpiarErrores, getErrores, agregarError } = require("../Utilidades/Salida");
const { limpiarSalida, getSalida } = require("../Utilidades/Salida");
const Error = require("../Utilidades/Error");
const TipoError = require("../Utilidades/Tipo");

const router = express.Router();

router.post("/", (req, res) => {
  const codigo = req.body || "";

  if (!parser || typeof parser.parse !== "function") {
    console.error("❌ Parser no encontrado o inválido.");
    return res.status(500).json({
      consola: "❌ Error: parser no disponible.",
      errores: []
    });
  }

  try {
    limpiarErrores();
    limpiarSalida();

    const ast = parser.parse(codigo);
    console.log("🌳 AST generado:", ast);

    ejecutarAST(ast);

    const salidaFinal = getSalida();
    console.log("📤 Enviando salida al frontend:\n" + salidaFinal);

    res.json({
      consola: salidaFinal,
      errores: getErrores()
    });
  } catch (err) {
    console.error("❌ Error en parser:", err);
    agregarError(new Error(0, 0, TipoError.SINTACTICO, err.message));

    res.json({
      consola: "❌ Error en análisis:\n" + err.message,
      errores: getErrores()
    });
  }
});

module.exports = router;
