import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext.tsx';
import { useEffect, useState } from 'react';
import type { Food } from '../../../types/foodResponse';
import type { IngredientCustomResponse } from '../../../types/ingredient';
import { getFoodById } from '../../../services/foodService.ts';
import { getIngredientsFoodByFoodId } from '../../../services/ingredientsFoodService.ts';
import type { CartItem } from '../../../types/cart';
export const useCustomize = () => {
  const { id } = useParams();
  const { token, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [product, setProduct] = useState<Food | null>(null);
  const [loading, setLoading] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [ingredients, setIngredients] = useState<IngredientCustomResponse[]>([]);
  const [newPrice, setNewPrice] = useState<number>();
  const [showPopup, setShowPopup] = useState(false);
  const [optionsPopup, setOptionsPopup] = useState({
    text: '',
    message: '',
    route: '',
    visible: false,
  });
  useEffect(() => {
    if (authLoading) return;
    if (!token) return;
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await getFoodById(Number(id));
        setProduct(res);
        setNewPrice(res.price);
        const ing = await getIngredientsFoodByFoodId(Number(id), token!);
        setIngredients(ing);
      } catch (error) {
          if (error instanceof TypeError && error.message === "Failed to fetch") {
            setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
          } else {
            setError(error instanceof Error ? error.message : "No se puede cargar la página de personalización en este momento");
          }
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, token, authLoading]);

  const updateQuantity = (ingredientId: number, newQty: number) => {
    const updatedIngredients = ingredients.map(ing =>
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
    setIsAdding(true);
    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const cartItem: CartItem = {
        id: cart.length > 0 ? cart[cart.length - 1].id + 1 : 1,
        idFood: product!.id,
        name: product!.name,
        price: newPrice!,
        quantity: 1,
        image: product!.image,
        type: 'CUSTOM',
        ingredients: ingredients.filter(ing => ing.quantity > 0),
      };
      cart.push(cartItem);
      localStorage.setItem('cart', JSON.stringify(cart));
      setOptionsPopup({
        text: 'Producto añadido al carrito',
        message: '¡Tu producto ha sido agregado al carrito!',
        route: '/cart',
        visible: true,
      });
      setShowPopup(true);
    } finally {
      setIsAdding(false);
    }
  };

  return {
    product,
    ingredients,
    newPrice,
    navigate,
    error,
    updateQuantity,
    handleAddToCart,
    showPopup,
    optionsPopup,
    loading,
    isAdding,
  };
};