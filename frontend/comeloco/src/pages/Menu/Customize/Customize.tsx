import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Customize.css";

import type { Food } from "../../../types/foodResponse";
import type { IngredientCustomResponse } from "../../../types/ingredient";

import { getFoodById } from "../../../services/foodService";
import ProductHeader from "../../../components/Customize/ProductHeader";
import IngredientList from "../../../components/Customize/IngredientList";
import CustomizeButtons from "../../../components/Customize/CustomizeButtons";
import { getIngredientsFoodByFoodId } from "../../../services/ingredientsFoodService";
import { useAuth } from "../../../context/AuthContext";

export default function Customize() {
  const { id } = useParams();
  const { token, loading} = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [product, setProduct] = useState<Food | null>(null);
  const [ingredients, setIngredients] = useState<IngredientCustomResponse[]>([]);

  useEffect(() => {
    if (loading) return;
    if (!token) return;
    const fetchProduct = async () => {
      try {
        const res = await getFoodById(id!);
        setProduct(res);

        const ing = await getIngredientsFoodByFoodId(id!, token!);
        setIngredients(ing);
        

      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Error desconocido");
        }
      }
    };

    fetchProduct();
  }, [id, token, loading]);

  const updateQuantity = (ingredientId: number, newQty: number) => {
    setIngredients(prev =>
      prev.map(ing =>
        ing.id === ingredientId
          ? { ...ing, quantity: newQty }
          : ing
      )
    );
  };

  if (!product) return <p>Cargando...</p>;

  return (
    <div className="personalizar-container">

      {/* Encabezado del producto */}
      <ProductHeader product={product} />

      <h3>Ingredientes</h3>

      {/* Lista de ingredientes */}
      <IngredientList
        ingredients={ingredients}
        onQuantityChange={updateQuantity}
      />

      {error && <p className="error">{error}</p>}

      {/* Botones */}
      <CustomizeButtons onBack={() => navigate(-1)} />
    </div>
  );
}
