export default function TopBar({ onArchivoClick, onReportesClick, onExecute }) {
  return (
    <div className="topbar">
      <button onClick={onArchivoClick}>Archivo</button>
      <button onClick={onReportesClick}>Reportes</button>
      <button onClick={onExecute} className="btn-ejecutar">Ejecutar</button>
      <h1>SimpliCode Editor</h1>
    </div>
  );
}

