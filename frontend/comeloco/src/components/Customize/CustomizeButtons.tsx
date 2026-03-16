export default function CustomizeButtons({ onBack }: { onBack: () => void }) {
  return (
    <div className="personalizar-buttons">
      <button className="btn-add">Añadir</button>
      <button className="btn-back" onClick={onBack}>
        Volver
      </button>
    </div>
  );
}
