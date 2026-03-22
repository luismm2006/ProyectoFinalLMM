export default function CustomizeButtons({ onBack, onAdd }: { onBack: () => void; onAdd: () => void }) {
  return (
    <div className="personalizar-buttons">
      <button className="btn-add" onClick={onAdd}>
        Añadir
      </button>
      <button className="btn-back" onClick={onBack}>
        Volver
      </button>
    </div>
  );
}
