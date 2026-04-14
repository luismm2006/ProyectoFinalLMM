import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import type { CategoryResponse } from "../../../types/category";
import { getAllCategories } from "../../../services/categoryService";
import { getAllIngredients } from "../../../services/ingredientsService";
import type { IngredientsResponse } from "../../../types/ingredient";

export const useAddFood = () => {
    const { token, loading } = useAuth();

    const [categories, setCategories] = useState<CategoryResponse[]>([]);
    const [ingredients, setIngredients] = useState<IngredientsResponse[]>([]);
    const [error, setError] = useState("");

    useEffect(()=>{
        if (loading) return;
        if(!token) return;
        const fetchAddFood = async () => {
            try {
                const res : CategoryResponse[] = await getAllCategories();
                setCategories(res);

                const resIngredients = await getAllIngredients(token!);
                setIngredients(resIngredients);
            } catch (error) {
                if (error instanceof Error) {
                setError(error.message);
                } else {
                setError("Error desconocido");
                }
            }

        }
        fetchAddFood();
    }, [loading, token])

    const [form, setForm] = useState({
        name: "",
        price: "",
        stock: "",
        description: ""
    });
    const [isOffer, setIsOffer] = useState(false);
    const [offerForm, setOfferForm] = useState({
        offerName: "",
        startDate: "",
        endDate: "",
        pointsCost: ""
    });
    const [selectedIngredients, setSelectedIngredients] = useState<number[]>([]);
    const [categorySelect, setCategorySelect] = useState(""); 

    // -----------------------------
    // MANEJAR CAMBIOS DEL PRODUCTO
    // -----------------------------
    const handleChange = (e : React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // -----------------------------
    // MANEJAR CAMBIOS DE LA OFERTA
    // -----------------------------
    const handleOfferChange = (e : React.ChangeEvent<HTMLInputElement>) => {
        setOfferForm({ ...offerForm, [e.target.name]: e.target.value });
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

        if (!form.name.trim()) {
            setValidationError("El nombre del producto es obligatorio.");
            return false;
        }

        if (!form.price || Number(form.price) <= 0) {
            setValidationError("El precio debe ser mayor que 0.");
            return false;
        }

        if (!form.stock || Number(form.stock) < 0) {
            setValidationError("El stock no puede ser negativo.");
            return false;
        }

        if (!form.description.trim()) {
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

        // VALIDACIONES DE OFERTA
        if (isOffer) {
            if (!offerForm.offerName.trim()) {
                setValidationError("El nombre de la oferta es obligatorio.");
                return false;
            }

            if (!offerForm.startDate) {
                setValidationError("La fecha de inicio es obligatoria.");
                return false;
            }

            if (!offerForm.endDate) {
                setValidationError("La fecha de fin es obligatoria.");
                return false;
            }

            if (offerForm.endDate < offerForm.startDate) {
                setValidationError("La fecha de fin no puede ser anterior a la de inicio.");
                return false;
            }

            if (!offerForm.pointsCost || Number(offerForm.pointsCost) <= 0) {
                setValidationError("El coste de puntos debe ser mayor que 0.");
                return false;
            }
        }
    }
    // -----------------------------
    // CREAR PRODUCTO
    // -----------------------------
    const [validationError, setValidationError] = useState("");
    const handleCreate = () => {
    
        if(!validate()) return;
        
    };

    return {
        categories,
        ingredients,
        form,
        offerForm,
        categorySelect,
        selectedIngredients,
        isOffer,
        error,
        validationError,
        handleChange,
        handleOfferChange,
        handleIngredientToggle,
        setCategorySelect,
        setIsOffer,
        handleCreate
    };
};
