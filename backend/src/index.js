const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const analizarRoute = require("./routes/analizar"); // sin extensión .js

const app = express();

app.use(cors());
app.use(bodyParser.text({ type: "*/*" })); // para recibir texto plano
app.use("/analizar", analizarRoute);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor backend activo en puerto ${PORT}`);
});
