export default function CustomizeButtons({ onBack, onAdd, isAdding = false }: { onBack: () => void; onAdd: () => void; isAdding?: boolean }) {
  return (
    <div className="personalizar-buttons">
      <button className="btn-add" onClick={onAdd} disabled={isAdding}>
        Añadir
      </button>
      <button className="btn-back" onClick={onBack} disabled={isAdding}>
        Volver
      </button>
    </div>
  );
}
