import { getFoodByCategory } from "../../../services/categoryService";
import { getAllFood } from "../../../services/foodService";
import { getIngredientsFoodByFoodId } from "../../../services/ingredientsFoodService";
import type { CartItem } from "../../../types/cart";
import type { Food } from "../../../types/foodResponse";
import { useAuth } from "../../../context/AuthContext";
import { useState } from "react";

interface useMenuType {
    setProducts: (products: Food[]) => void;
    setError: (error: string) => void;
}

export const useMenu = ({ setProducts, setError }: useMenuType) => {
  const { token } = useAuth();
  const [showPopup, setShowPopup] = useState(false);
  const [optionsPopup, setOptionsPopup] = useState({
    text: "",
    message: "",
    route: "",
    visible: false
  });
  const handleGetFoodByCategory = async (categoryId: Number) => {   
    try {
      const data : Food[] = await getFoodByCategory(categoryId);
      setProducts(data);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Error desconocido");
      }
    }
  };
  const handleGetAllFood = async () => {
    try {
      const data : Food[] = await getAllFood();
      setProducts(data);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Error desconocido");
      }
    }
  };
  const handleAddToCart = async (product: Food) => {
    try {
      const ingredients = await getIngredientsFoodByFoodId(product.id.toString(), token!);
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      const cartItem : CartItem = {
        id: cart.length > 0 ? cart[cart.length - 1].id + 1 : 1,
        idFood: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
        type: "FOOD",
        ingredients: ingredients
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
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Error desconocido al añadir al carrito");
      }
    }
  }
  return { handleGetFoodByCategory, handleGetAllFood, handleAddToCart, showPopup, optionsPopup  };
};

useMenu.prototype = {
  setProducts: Function,
  setError: Function
}