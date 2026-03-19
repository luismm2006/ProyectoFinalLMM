import { getFoodByCategory } from "../../../services/categoryService";
import { getAllFood } from "../../../services/foodService";
import type { Food } from "../../../types/foodResponse";

interface useMenuType {
    setProducts: (products: Food[]) => void;
    setError: (error: string) => void;
}

export const useMenu = ({ setProducts, setError }: useMenuType) => {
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
  return { handleGetFoodByCategory, handleGetAllFood };
};

useMenu.prototype = {
  setProducts: Function,
  setError: Function
}