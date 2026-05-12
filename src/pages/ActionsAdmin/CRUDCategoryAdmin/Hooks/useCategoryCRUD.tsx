import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { CategoryResponse } from "../../../../types/category";
import { useAuth } from "../../../../context/AuthContext";
import { deleteCategory, getCategoryById, postAddCategory, putEditCategory } from "../../../../services/categoryService";

export const useCategoryCRUD = () => {
    const { action, id } = useParams();
    const mode = action;
    const { token, loading } = useAuth();    
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(true);
    const [formCategory, setFormCategory] = useState<Omit<CategoryResponse, 'id'>>({
        name: "",
    });
    const [showPopup, setShowPopup] = useState(false);
    const [optionShowPopup, setOptionShowPopup] = useState({
        text: '',
        message: '',
        route: '',
        visible: false,
    });
    const [validationError, setValidationError] = useState("");

    useEffect(() => {
        if (loading) return;
        if (!token) return;
        
        setIsLoadingData(true);
        
        if (mode === "edit" || mode === "delete" || mode === "details") {
            const fetchGetCategory = async () => {
                try {
                    const res: CategoryResponse = await getCategoryById(Number(id), token!);
                    setFormCategory({
                        name: res.name,
                    });
                    setIsLoadingData(false);
                } catch (error) {
                    if (error instanceof TypeError && error.message === "Failed to fetch") {
                        setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
                        setIsLoadingData(false);
                        return null;
                    }
                    setError(error instanceof Error ? error.message : "No se puede cargar la categoría en este momento");
                    setIsLoadingData(false);
                    return null;
                }
            };
            fetchGetCategory();
        } else {
            setIsLoadingData(false);
        }
    }, [loading, token, mode, id]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormCategory({ ...formCategory, [e.target.name]: e.target.value });
    };

    const validate = () => {
        // No validar si es delete o details
        if (mode === "delete" || mode === "details") {
            return true;
        }

        if (!formCategory.name.trim()) {
            setValidationError("El nombre de la categoría es obligatorio.");
            return false;
        }
        return true;
    };

    const handleSubmit = async () => {
        setValidationError("");
        
        if (!validate()) return;

        if (mode === "details") return;
        
        setIsSubmitting(true);
        try {
            if (mode === "add") {
                await postAddCategory(formCategory, token!);
                setOptionShowPopup({
                    text: 'Categoría creada',
                    message: 'La categoría ha sido creada correctamente.',
                    route: '/menucategory',
                    visible: true,
                });
                setShowPopup(true);
            } else if (mode === "edit") {
                await putEditCategory(Number(id), formCategory, token!);
                setOptionShowPopup({
                    text: 'Categoría editada',
                    message: 'La categoría ha sido editada correctamente.',
                    route: '/menucategory',
                    visible: true,
                });
                setShowPopup(true);
            } else if (mode === "delete") {
                await deleteCategory(Number(id), token!);
                setOptionShowPopup({
                    text: 'Categoría eliminada',
                    message: 'La categoría ha sido eliminada correctamente.',
                    route: '/menucategory',
                    visible: true,
                });
                setShowPopup(true);
            }
        } catch (error) {
            setOptionShowPopup({
                text: 'Error',
                message: error instanceof Error ? error.message : "Error desconocido",
                route: '/menucategory',
                visible: true,
            });
            setShowPopup(true);
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        formCategory,
        setFormCategory,
        error,
        mode,
        showPopup,
        optionShowPopup,
        validationError,
        isLoadingData,
        isSubmitting,
        handleChange,
        handleSubmit
    };
};
