export default function TopBar({ onArchivoClick, onReportesClick, onExecute, onLimpiar }) {
  return (
    <div className="topbar">
      <div className="topbar-buttons">
        <button onClick={onArchivoClick}>Archivo</button>
        <button onClick={onReportesClick}>Reportes</button>
        <button onClick={onExecute} className="btn-ejecutar">Ejecutar</button>
      </div>

      <div className="topbar-title">
        <h1>SimpliCode Editor</h1>
        <button className="btn-limpiar" onClick={onLimpiar}>Limpiar</button>
      </div>
    </div>
  );
}

