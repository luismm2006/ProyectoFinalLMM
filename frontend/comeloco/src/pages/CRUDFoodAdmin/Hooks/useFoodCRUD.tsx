import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import type { CategoryResponse } from "../../../types/category";
import { getAllCategories } from "../../../services/categoryService";
import { getAllIngredients } from "../../../services/ingredientsService";
import type { IngredientCustomResponse, IngredientsResponse } from "../../../types/ingredient";
import { useParams } from "react-router-dom";
import type { Food } from "../../../types/foodResponse";
import { getFoodById } from "../../../services/foodService";
import { getIngredientsFoodByFoodId } from "../../../services/ingredientsFoodService";

export const useFoodCRUD = () => {
    const { action, id } = useParams();
    const mode = action;
    const { token, loading } = useAuth();    
    const [categories, setCategories] = useState<CategoryResponse[]>([]);
    const [ingredients, setIngredients] = useState<IngredientsResponse[]>([]);
    const [error, setError] = useState("");
    const [formFood, setFormFood] = useState({
        name: "",
        price: 0,
        stock: 0,
        description: "",
        image: ""
    });
    const [categorySelect, setCategorySelect] = useState(""); 
    const [selectedIngredients, setSelectedIngredients] = useState<number[]>([]);
    useEffect(()=>{
        if (loading) return;
        if(!token) return;
        if(mode === "edit" || mode === "delete" || mode === "details"){
            const fetchGetFood = async () => {
                try {
                    const res : Food = await getFoodById(id!);
                    setFormFood(
                        {
                            name: res.name,
                            price: res.price,
                            stock: res.stock,
                            description: res.description,
                            image: res.image
                        }
                    )
                    setCategorySelect(res.categoryName);
                    const resIng : IngredientCustomResponse []= await getIngredientsFoodByFoodId(id!, token);
                    setSelectedIngredients(resIng.map(i => i.id));
                } catch (error) {
                    if (error instanceof TypeError && error.message === "Failed to fetch") {
                        setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
                        return null;
                    }
                    setError(error instanceof Error ? error.message : "No se puede cargar el producto en este momento");
                    return null;
                }
            }
            fetchGetFood();
        }
        const fetchAddFood = async () => {
            try {
                const res : CategoryResponse[] = await getAllCategories();
                setCategories(res);

                const resIngredients = await getAllIngredients(token!);
                setIngredients(resIngredients);
            } catch (error) {
                if (error instanceof TypeError && error.message === "Failed to fetch") {
                    setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
                    return null;
                }
                setError(error instanceof Error ? error.message : "No se puede cargar los datos en este momento");
                return null;
            }
        }
        fetchAddFood();
    }, [loading, token, mode, id])

    
    

    // -----------------------------
    // MANEJAR CAMBIOS DEL PRODUCTO
    // -----------------------------
    const handleChange = (e : React.ChangeEvent<HTMLInputElement>) => {
        setFormFood({ ...formFood, [e.target.name]: e.target.value });
    };

    const handleIngredientToggle = (id: number) => {
        setSelectedIngredients((prev) =>
        prev.includes(id)
            ? prev.filter((ing) => ing !== id)
            : [...prev, id]
        );
    };

    const validate = () => {
        if (!categorySelect) {
            setValidationError("Debes seleccionar una categoría.");
            return false;
        }

        if (!formFood.name.trim()) {
            setValidationError("El nombre del producto es obligatorio.");
            return false;
        }

        if (!formFood.price || Number(formFood.price) <= 0) {
            setValidationError("El precio debe ser mayor que 0.");
            return false;
        }

        if (!formFood.stock || Number(formFood.stock) < 0) {
            setValidationError("El stock no puede ser negativo.");
            return false;
        }

        if (!formFood.description.trim()) {
            setValidationError("La descripción es obligatoria.");
            return false;
        }

        // VALIDACIÓN DE INGREDIENTES (solo si no es bebida o patatas)
        if (categorySelect !== "Bebida" && categorySelect !== "Patatas") {
            if (selectedIngredients.length === 0) {
                setValidationError("Debes seleccionar al menos un ingrediente.");
                return false;
            }
        }

        
    }
    // -----------------------------
    // CREAR PRODUCTO
    // -----------------------------
    const [validationError, setValidationError] = useState("");
    const handleSubmit = () => {
    
        if(!validate()) return;
        /*
        if (mode === "add") → POST
        if (mode === "edit") → PUT
        if (mode === "delete") → DELETE
        if (mode === "details") → no hace nada
        */
    };

    return {
        categories,
        ingredients,
        formFood,
        categorySelect,
        selectedIngredients,
        error,
        mode,
        validationError,
        handleChange,
        handleIngredientToggle,
        setCategorySelect,
        handleSubmit
    };
};
