import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";
import type { CategoryResponse } from "../../../../types/category";
import { useAuth } from "../../../../context/AuthContext";
import type { IngredientCustomResponse, IngredientsResponse } from "../../../../types/ingredient";
import type { Food } from "../../../../types/foodResponse";
import { deleteFood, getFoodById, postAddFood, putEditFood } from "../../../../services/foodService";
import { getIngredientsFoodByFoodId } from "../../../../services/ingredientsFoodService";
import { getAllCategories } from "../../../../services/categoryService";
import { getAllIngredients } from "../../../../services/ingredientsService";


export const useFoodCRUD = () => {
    const { action, id } = useParams();
    const mode = action;
    const { token, loading } = useAuth();    
    const [categories, setCategories] = useState<CategoryResponse[]>([]);
    const [ingredients, setIngredients] = useState<IngredientsResponse[]>([]);
    const [error, setError] = useState("");
    const [isLoadingData, setIsLoadingData] = useState(true);
    const [formFood, setFormFood] = useState<Omit<Food, 'id'>>({
        name: "",
        price: 0,
        stock: 0,
        description: "",
        image: "",
        categoryName : ""
    });
    const [selectedIngredients, setSelectedIngredients] = useState<number[]>([]);
    const [showPopup, setShowPopup] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [optionShowPopup, setOptionShowPopup] = useState({
        text: '',
        message: '',
        route: '',
        visible: false,
    });
    useEffect(()=>{
        if (loading) return;
        if(!token) return;
        
        setIsLoadingData(true);
        
        if(mode === "edit" || mode === "delete" || mode === "details"){
            const fetchGetFood = async () => {
                try {
                    const res : Food = await getFoodById(Number(id));
                    setFormFood(
                        {
                            name: res.name,
                            price: res.price,
                            stock: res.stock,
                            description: res.description,
                            image: res.image,
                            categoryName : res.categoryName
                        }
                    )
                    const resIng : IngredientCustomResponse []= await getIngredientsFoodByFoodId(Number(id), token);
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
                setIsLoadingData(false);
            } catch (error) {
                if (error instanceof TypeError && error.message === "Failed to fetch") {
                    setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
                    return null;
                }
                setError(error instanceof Error ? error.message : "No se puede cargar los datos en este momento");
                setIsLoadingData(false);
                return null;
            }
        }
        fetchAddFood();
    }, [loading, token, mode, id])

    
    

    const handleChange = (e : React.ChangeEvent<HTMLInputElement> | string) => {
        if (typeof e === "string") {
            setFormFood({ ...formFood, categoryName: e });
        } else {
            setFormFood({ ...formFood, [e.target.name]: e.target.value });
        }
    };

    const handleIngredientToggle = (id: number) => {
        setSelectedIngredients((prev) =>
        prev.includes(id)
            ? prev.filter((ing) => ing !== id)
            : [...prev, id]
        );
    };

    const validate = () => {
        // No validar si es delete o details
        if (mode === "delete" || mode === "details") {
            return true;
        }

        if (!formFood.categoryName) {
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

        if (formFood.categoryName !== "Bebida" && formFood.categoryName !== "Patatas") {
            if (selectedIngredients.length === 0) {
                setValidationError("Debes seleccionar al menos un ingrediente.");
                return false;
            }
        }

        return true;
    }
    
    const [validationError, setValidationError] = useState("");
    const handleSubmit = async() => {
    
        if(!validate()) return;
    
       if(mode === "details") return;
       
       setIsSubmitting(true);
       try {
           if(mode === "add"){
            await postAddFood(formFood, selectedIngredients, token!);
            setOptionShowPopup({
                text: 'Producto creado',
                message: 'El producto ha sido creado correctamente.',
                route: '/menu',
                visible: true,
            });
            setShowPopup(true);
            
           }else if(mode === "edit"){
            await putEditFood(Number(id), formFood, selectedIngredients, token!);
            setOptionShowPopup({
                text: 'Producto editado',
                message: 'El producto ha sido editado correctamente.',
                route: '/menu',
                visible: true,
            });
            setShowPopup(true);
           } else if (mode === "delete") {
            try {
                await deleteFood(Number(id), token!);

                setOptionShowPopup({
                    text: 'Producto eliminado',
                    message: 'El producto ha sido eliminado correctamente.',
                    route: '/menu',
                    visible: true,
                });

            } catch (error) {
                setOptionShowPopup({
                    text: 'Error al eliminar',
                    message: error instanceof Error ? error.message : "Error desconocido",
                    route: '/menu',
                    visible: true,
                });
            }

            setShowPopup(true);
            }
       } finally {
           setIsSubmitting(false);
       }
    };

    return {
        categories,
        ingredients,
        formFood,
        selectedIngredients,
        isLoadingData,
        isSubmitting,
        error,
        mode,
        validationError,
        showPopup,
        optionShowPopup,
        handleChange,
        handleIngredientToggle,
        handleSubmit
    };
};
