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
import type { CartItem } from "../../../types/cart";

export default function Customize() {
  const { id } = useParams();
  const { token, loading} = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [product, setProduct] = useState<Food | null>(null);
  const [ingredients, setIngredients] = useState<IngredientCustomResponse[]>([]);
  const [newPrice, setNewPrice] = useState<number>(0);
  useEffect(() => {
    if (loading) return;
    if (!token) return;
    const fetchProduct = async () => {
      try {
        const res = await getFoodById(id!);
        setProduct(res);
        setNewPrice(res.price); 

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
    const updatedIngredients = ingredients.map((ing) =>
      ing.id === ingredientId ? { ...ing, quantity: newQty } : ing
    );
    setIngredients(updatedIngredients);

    const extras = updatedIngredients.reduce((sum, ing) => {
      const extraUnits = Math.max(0, ing.quantity - 1);
      return sum + extraUnits * 1.2;
    }, 0);

    setNewPrice((product?.price || 0) + extras);
  };

  if (!product) return <p>Cargando...</p>;

  return (
    <div className="personalizar-container">

      {/* Encabezado del producto */}
      <ProductHeader product={product} newPrice={newPrice} />

      <h3>Ingredientes</h3>

      {/* Lista de ingredientes */}
      <IngredientList
        ingredients={ingredients}
        onQuantityChange={updateQuantity}
      />

      {error && <p className="error">{error}</p>}
      
      {/* Botones */}
      <CustomizeButtons onAdd={() => {
          navigate("/cart");
          alert("Producto añadido al carrito con éxito");
          const cartItem : CartItem = {
            id: product.id,
            name: product.name,
            price: newPrice,
            quantity: 1,
            image: product.image,
            time: new Date(),
            customizations: ingredients.filter(ing => ing.quantity > 1)
          };
          const cart = JSON.parse(localStorage.getItem("cart") || "[]");
          cart.push(cartItem);
          localStorage.setItem("cart", JSON.stringify(cart));
        }}  
        onBack={() => navigate(-1)} />
    </div>
  );
}
