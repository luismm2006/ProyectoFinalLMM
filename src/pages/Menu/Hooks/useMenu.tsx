import { getAllCategories, getFoodByCategory } from '../../../services/categoryService.ts';
import { getAllFood } from '../../../services/foodService.ts';
import { getIngredientsFoodByFoodId } from '../../../services/ingredientsFoodService.ts';
import type { CartItem } from '../../../types/cart';
import type { Food } from '../../../types/foodResponse';
import { useAuth } from '../../../context/AuthContext.tsx';
import { useEffect, useState } from 'react';
import type { CategoryResponse } from '../../../types/category.ts';

interface useMenuType {
  setProducts: (products: Food[]) => void;
  setError: (error: string) => void;
}

export const useMenu = ({ setProducts, setError }: useMenuType) => {
  const { token } = useAuth();
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [categories, setCategories] = useState<CategoryResponse[]>([]);
  const [optionsPopup, setOptionsPopup] = useState({
    text: '',
    message: '',
    route: '',
    visible: false,
  });
  const LOADING_DELAY = 300;
  const startAsyncOperation = async (operation: () => Promise<void>) => {
    // SOLO ocultamos contenido en la carga inicial
    if (isInitialLoad) {
      setPending(true);
      const timeoutId = setTimeout(() => {
        setLoading(true);
      }, LOADING_DELAY);
      try {
        await operation();
      } finally {
        clearTimeout(timeoutId);
        setLoading(false);
        setPending(false);
        setIsInitialLoad(false); // después de la primera carga, nunca más loader
      }
    } else {
      // Para categorías NO mostramos loader
      await operation();
    }
  };

  useEffect(() => {
      const fetchProducts = async () => {
        handleGetAllFood();
        try {
          const dataCategories: CategoryResponse[] = await getAllCategories();
          setCategories(dataCategories);
        } catch (error) {
          // Si falla cargar categorías, solo no las mostramos
          // El error principal ya está manejado en handleGetAllFood
        }
      };
      fetchProducts();
    }, []);
 
  const handleGetFoodByCategory = async (categoryId: number) => {
    await startAsyncOperation(async () => {
      try {
        setError(''); // Limpiar error previo
        const data: Food[] = await getFoodByCategory(categoryId);
        setProducts(data);
      } catch (error) {
        setProducts([]);
        if (error instanceof Error) {
          setError(error.message);
          return;
        } else {
          setError('No se pueden cargar los productos en este momento.');
          return;
        }
      }
    });
  };

  const handleGetAllFood = async () => {
    await startAsyncOperation(async () => {
      try {
        setError(''); // Limpiar error previo
        const data: Food[] = await getAllFood();
        setProducts(data);
      } catch (error) {
        setProducts([]);
        if (error instanceof TypeError && error.message === "Failed to fetch") {
          setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
          return;
        }
        setError(error instanceof Error ? error.message : "No se pueden cargar los productos en este momento.");
        return;
      }
    });
  };

  const handleAddToCart = async (product: Food) => {
    setIsAddingToCart(true);
    try {
      const ingredients = await getIngredientsFoodByFoodId(
        product.id,
        token!
      );
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const cartItem: CartItem = {
        id: cart.length > 0 ? cart[cart.length - 1].id + 1 : 1,
        idFood: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
        type: 'FOOD',
        ingredients: ingredients,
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
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('Error desconocido al añadir al carrito');
      }
    } finally {
      setIsAddingToCart(false);
    }
  };
  return {
    handleGetFoodByCategory,
    handleGetAllFood,
    handleAddToCart,
    showPopup,
    categories,
    optionsPopup,
    loading: loading || pending,
    isAddingToCart,
  };
};

useMenu.prototype = {
  setProducts: Function,
  setError: Function,
};