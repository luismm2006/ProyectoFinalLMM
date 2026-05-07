import { useEffect, useState } from 'react';
import type { CategoryResponse } from '../../../types/category.ts';
import { getAllCategories } from '../../../services/categoryService.ts';

interface useMenuCategoryType {
  setError: (error: string) => void;
}

export const useMenuCategory = ({ setError }: useMenuCategoryType) => {
  const [category, setCategory] = useState<CategoryResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState(false); 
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
    const handleGetAllCategories = async () => {
      startAsyncOperation(async () => {
        try {
          setError('');
          const res: CategoryResponse[] = await getAllCategories();
          setCategory(res);
        } catch (error) {
          setCategory([]);
          if (error instanceof TypeError && error.message === "Failed to fetch") {
            setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
          } else {
            setError(error instanceof Error ? error.message : "No se puede cargar las categorías en este momento");
          }
        }
      });
    };
    handleGetAllCategories();
  }, []);
  return {
    category,
    showPopup: false,
    optionsPopup: {
      text: '',
      message: '',
      route: '',
      visible: false,
    },
    loading: loading || pending,
  };
};