interface Props {
  quantity: number;
  onChange: (newQty: number) => void;
}

export default function QuantitySelector({ quantity, onChange }: Props) {
  return (
    <div className="quantity-box">
      <button
        className="qty-btn minus"
        onClick={() => onChange(Math.max(0, quantity - 1))}
      >
        -
      </button>

      <input
        type="number"
        className="qty-input"
        value={quantity}
        min={0}
        max={2}
        onChange={(e) => onChange(Math.min(2, Number(e.target.value)))}
      />

      <button
        className="qty-btn plus"
        onClick={() => onChange(Math.min(2, quantity + 1))}
      >
        +
      </button>
    </div>
  );
}
