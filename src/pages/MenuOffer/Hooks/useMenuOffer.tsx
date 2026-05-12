import { useEffect, useState } from 'react';
import type { CartItemOffer, OfferResponse } from '../../../types/offer';
import { getAllOffer } from '../../../services/offerService.ts';
import { getAllCategories, getOfferByCategory } from '../../../services/categoryService.ts';
import type { CategoryResponse } from '../../../types/category.ts';

interface useMenuType {
  setOffer: (offer: OfferResponse[]) => void;
  setError: (error: string) => void;
}

export const useMenuOffer = ({ setOffer, setError }: useMenuType) => {
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [categories, setCategories] = useState<CategoryResponse[]>([]);
  const [optionsPopup, setOptionsPopup] = useState({
    text: '',
    message: '',
    route: '',
    visible: false,
  });
  const [pending, setPending] = useState(false); // Oculta contenido mientras se espera
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const LOADING_DELAY = 300;
  // Función auxiliar para manejar operaciones asincrónicas con delay en el loader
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
      const fetchOffer = async () => {
        handleGetAllOffer();
        try {
          const dataCategories: CategoryResponse[] = await getAllCategories();
          setCategories(dataCategories);
        } catch (error) {
          // Si falla cargar categorías, solo no las mostramos
          // El error principal ya está manejado en handleGetAllOffer
        }
      };
      fetchOffer();
    }, []);

  const handleGetAllOffer = async () => {
    await startAsyncOperation(async () => {
      try {
        setError('');
        const res: OfferResponse[] = await getAllOffer();
        setOffer(res);
      } catch (error) {
        setOffer([]);
        // Error de conexión
        if (error instanceof TypeError && error.message === "Failed to fetch") {
          setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
          return;
        }
        // Error del backend
        if (error instanceof Error) {
          setError(error.message);
          return;
        }
        // Error desconocido
        setError("No se pueden cargar las ofertas en este momento.");
      }
    });
  };

  const handleGetOfferByCategory = async (categoryId: number) => {
    await startAsyncOperation(async () => {
      try {
        setError('');
        const res: OfferResponse[] = await getOfferByCategory(categoryId);
        setOffer(res);

      } catch (error) {
        setOffer([]);
        if (error instanceof TypeError && error.message === "Failed to fetch") {
          setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
        } else {
          setError(error instanceof Error ? error.message : "No se puede cargar las ofertas en este momento");
        }
      }
    });
  };
  const handleAddToCart = async (offer: OfferResponse) => {
    setIsAddingToCart(true);
    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const cartItem: CartItemOffer = {
        id: cart.length > 0 ? cart[cart.length - 1].id + 1 : 1,
        idOffer: offer.id,
        name: offer.name,
        pointsCost: offer.pointsCost,
        quantity: 1,
        image: offer.image,
        type: 'OFFER',
      };
      cart.push(cartItem);
      localStorage.setItem('cart', JSON.stringify(cart));
      setOptionsPopup({
        text: 'Oferta añadida al carrito',
        message: '¡Tu oferta ha sido agregada al carrito!',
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
    handleGetAllOffer,
    handleGetOfferByCategory,
    handleAddToCart,
    showPopup,
    categories,
    optionsPopup,
    loading: loading || pending,
    isAddingToCart,
  };
};
 
useMenuOffer.prototype = {
  setOffer: Function,
  setError: Function,
};