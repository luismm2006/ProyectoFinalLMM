interface Props {
  quantity: number;
  onChange: (newQty: number) => void;
}

export default function QuantitySelector({ quantity, onChange}: Props) {

  return (
    <div className="quantity-box">
      <button
        className="qty-btn minus"
        onClick={() => {
          const newQty = Math.max(0, quantity - 1);
          onChange(newQty);
        }}
      >
        -
      </button>

      <input
        type="number"
        className="qty-input"
        value={quantity}
        min={0}
        max={2}
        onChange={(e) => {
          const newQty = Math.min(2, Number(e.target.value));
          onChange(newQty);
        }}
      />

      <button
        className="qty-btn plus"
        onClick={() => {
          const newQty = Math.min(2, quantity + 1);
          onChange(newQty);
        }}
      >
        +
      </button>
    </div>
  );
}
