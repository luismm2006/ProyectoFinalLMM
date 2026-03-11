import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Customize.css";
import type { Ingredient } from "../../../types/ingredient";

export default function Customize() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState<any>(null);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);

  useEffect(() => {
    // Aquí luego harás fetch(`/api/productos/${id}`)
    setProduct({
      id,
      name: "Burger Personalizable",
      description: "Descripción del producto",
      basePrice: 7.50,
      image: null,
    });

    // Ingredientes simulados
    setIngredients([
      { id: 1, name: "Ingrediente 1", quantity: 1 },
      { id: 2, name: "Ingrediente 2", quantity: 1 },
      { id: 3, name: "Ingrediente 3", quantity: 1 },
    ]);
  }, [id]);

  const updateQuantity = (ingredientId: number, delta: number) => {
    setIngredients(prev =>
        prev.map(ing =>
        ing.id === ingredientId
            ? { ...ing, quantity: Math.min(2, Math.max(0, ing.quantity + delta)) }
            : ing
        )
    );
  };


  const updateQuantityFromInput = (ingredientId: number, value: number) => {
    setIngredients((prev) =>
      prev.map((ing) =>
        ing.id === ingredientId
          ? { ...ing, quantity: Math.max(0, value) }
          : ing
      )
    );
  };

  if (!product) return <p>Cargando...</p>;

  return (
    <div className="personalizar-container">

      <div className="image-placeholder-big">X</div>

      <h2>{product.name}</h2>
      <p>{product.description}</p>

      <h3>Precio Cambiante</h3>
      <p>{product.basePrice.toFixed(2)}€</p>

      <h3>Ingredientes</h3>

      <div className="ingredients-list">
        {ingredients.map((ing) => (
          <div key={ing.id} className="ingredient-item">

            <h4 className="ingredient-title">{ing.name}</h4>

            <div className="quantity-box">

              <button
                className="qty-btn minus"
                onClick={() => updateQuantity(ing.id, -1)}
              >
                -
              </button>

              <input
                type="number"
                className="qty-input"
                value={ing.quantity}
                min={0}
                onChange={(e) =>
                 updateQuantityFromInput(ing.id, Math.min(2, Number(e.target.value)))
                }
              />

              <button
                className="qty-btn plus"
                onClick={() => updateQuantity(ing.id, 1)}
              >
                +
              </button>

            </div>
          </div>
        ))}
      </div>

      <div className="personalizar-buttons">
        <button className="btn-add">Añadir</button>
        <button className="btn-back" onClick={() => navigate(-1)}>Volver</button>
      </div>

    </div>
  );
}
