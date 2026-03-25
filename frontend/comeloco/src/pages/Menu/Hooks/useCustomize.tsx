import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useEffect, useState } from "react";
import type { Food } from "../../../types/foodResponse";
import type { IngredientCustomResponse } from "../../../types/ingredient";
import { getFoodById } from "../../../services/foodService";
import { getIngredientsFoodByFoodId } from "../../../services/ingredientsFoodService";
import type { CartItem } from "../../../types/cart";
import { PopUp } from "../../../components/PopUp/PopUp";

export const useCustomize = () => {
  const { id } = useParams();
  const { token, loading} = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [product, setProduct] = useState<Food | null>(null);
  const [ingredients, setIngredients] = useState<IngredientCustomResponse[]>([]);
  const [newPrice, setNewPrice] = useState<number>();
  const [showPopup, setShowPopup] = useState(false);
  const [optionsPopup, setOptionsPopup] = useState({
    text: "",
    message: "",
    route: "",
    visible: false
  });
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
  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const cartItem : CartItem = {
      id: cart.length > 0 ? cart[cart.length - 1].id + 1 : 1,
      idFood: product!.id,
      name: product!.name,
      price: newPrice!,
      quantity: 1,
      image: product!.image,
      ingredients: ingredients.filter(ing => ing.quantity > 0)
    };
    cart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(cart));
    setOptionsPopup({
      text: "Producto añadido al carrito",
      message: "¡Tu producto ha sido agregado al carrito!",
      route: "/cart",
      visible: true
    });

    setShowPopup(true);
  };
  return { product, ingredients, newPrice, navigate, error, updateQuantity, handleAddToCart, showPopup, optionsPopup };
}