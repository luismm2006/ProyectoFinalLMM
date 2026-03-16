import IngredientItem from "./IngredientItem";
import type { IngredientCustomResponse } from "../../types/ingredient";

interface Props {
  ingredients: IngredientCustomResponse[];
  onQuantityChange: (id: number, newQty: number) => void;
}

export default function IngredientList({ ingredients, onQuantityChange }: Props) {
  return (
    <div className="ingredients-list">
      {ingredients.map((ing) => (
        <IngredientItem
          key={ing.id}
          ingredient={ing}
          onQuantityChange={onQuantityChange}
        />
      ))}
    </div>
  );
}
