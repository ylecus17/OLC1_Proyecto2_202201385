import { useState } from "react";
import TopBar from "./componentes/TopBar";
import Editor from "./componentes/Editor";
import "./App.css";

export default function App() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [errores, setErrores] = useState([]); // ← nuevo estado para errores
  const [showFileMenu, setShowFileMenu] = useState(false);
let ventanaReportes = null;

  const handleExecute = async () => {
  try {
    const response = await fetch("http://localhost:3000/analizar", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: inputText,
    });

    const data = await response.json();

    // 🔹 Mostrar solo la salida del parser en el editor de salida
    setOutputText(data.consola);

    // 🔹 Guardar errores en estado para luego enviarlos a reportes
    setErrores(data.errores);
  } catch (error) {
    setOutputText("❌ Error al conectar con el backend");

    // 🔹 Guardar error en estado para reportes
    setErrores([[ "SISTEMA", error.message, "-", "-" ]]);
    console.error(error);
  }
};
const handleLimpiar = () => {
  setInputText("");
  setOutputText("");
};



const handleReportesClick = () => {
  const datos = {
    errores: errores,
    consola: outputText,
    tokens: []
  };

  localStorage.setItem("reporte", JSON.stringify(datos));

  if (ventanaReportes && !ventanaReportes.closed) {
    ventanaReportes.location.reload(); // 🔄 recarga si ya está abierta
    ventanaReportes.focus();
  } else {
    ventanaReportes = window.open("/reportes.html", "_blank");
  }
};



  return (
    <div className="app">
      <TopBar
  onArchivoClick={() => setShowFileMenu(!showFileMenu)}
  onExecute={handleExecute}
  onReportesClick={handleReportesClick}
  onLimpiar={handleLimpiar}
/>


      {showFileMenu && (
        <div className="menu-archivo">
          <ul>
            <li onClick={() => setInputText("")}>📝 Crear archivo en blanco</li>
            <li onClick={() => document.getElementById("fileInput").click()}>
              📂 Abrir archivo
              <input
                type="file"
                accept=".code,.txt"
                id="fileInput"
                style={{ display: "none" }}
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (ev) => setInputText(ev.target.result);
                    reader.readAsText(file);
                  }
                }}
              />
            </li>
            <li
              onClick={() => {
                const blob = new Blob([inputText], { type: "text/plain" });
                const link = document.createElement("a");
                link.href = URL.createObjectURL(blob);
                link.download = "archivo.code";
                link.click();
              }}
            >
              💾 Guardar archivo
            </li>
          </ul>
        </div>
      )}

      <div className="main-content">
        <Editor
          title="Entrada (Código)"
          value={inputText}
          onChange={setInputText}
        />
        <Editor title="Salida" value={outputText} readOnly />
      </div>
    </div>
  );
}

