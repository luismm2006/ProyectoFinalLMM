import QuantitySelector from "./QuantitySelector";
import type { IngredientCustomResponse } from "../../../../types/ingredient";

interface Props {
  ingredient: IngredientCustomResponse;
  onQuantityChange: (id: number, newQty: number) => void;
}

export default function IngredientItem({ ingredient, onQuantityChange}: Props) {
  return (
    <div className="ingredient-item">
      <h4 className="ingredient-title">{ingredient.name}</h4>

      <QuantitySelector
        quantity={ingredient.quantity}
        onChange={(newQty) => onQuantityChange(ingredient.id, newQty)}
      />
    </div>
  );
}
