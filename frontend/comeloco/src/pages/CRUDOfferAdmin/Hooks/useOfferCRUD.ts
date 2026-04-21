import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

import { getAllFood, getFoodById } from "../../../services/foodService";
/*import { getOfferById, createOffer, updateOffer, deleteOffer } from "../../../services/offerService";*/
import type { Food } from "../../../types/foodResponse";
import type { OfferResponse } from "../../../types/offer";
import { getOfferById } from "../../../services/offerService";

export const useOfferCrud = () => {
    const { action, id } = useParams();
    const mode = action;
    const navigate = useNavigate();
    const { token, loading } = useAuth();
    const [foods, setFoods] = useState<Food []>([]);
    const [error, setError] = useState("");
    const [validationError, setValidationError] = useState("");
    const [formOffer, setFormOffer] = useState({
        idFood: "",
        offerName: "",
        startDate: "",
        endDate: "",
        pointsCost: ""
    });

    // -----------------------------
    // CARGA INICIAL
    // -----------------------------
    useEffect(() => {
        if (loading || !token) return;

        const fetchData = async () => {
            try {
                // cargar foods para el select
                const foodsRes = await getAllFood();
                setFoods(foodsRes);

                // si estamos editando, borrando o viendo detalles → cargar offer
                if (mode !== "add") {
                    const offerRes : OfferResponse = await getOfferById(Number(id), token);
                    setFormOffer({
                        idFood: offerRes.idFood.toString(),
                        offerName: offerRes.name,
                        startDate: offerRes.startDate.split("T")[0],
                        endDate: offerRes.endDate.split("T")[0],
                        pointsCost: offerRes.pointsCost.toString()
                    });
                }
            } catch (err) {
                if (err instanceof TypeError && err.message === "Failed to fetch") {
                    setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
                    return null;
                }
                setError(err instanceof Error ? err.message : "No se pueden cargar los datos en este momento");
                return null;
            }
        };

        fetchData();
    }, [loading, token, mode, id]);

    // -----------------------------
    // MANEJAR CAMBIOS
    // -----------------------------
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
    setFormOffer({ ...formOffer, [e.target.name]: e.target.value });
    };


    // -----------------------------
    // VALIDACIÓN
    // -----------------------------
    const validate = () => {
        if (!formOffer.idFood) {
            setValidationError("Debes seleccionar un producto.");
            return false;
        }

        if (!formOffer.offerName.trim()) {
            setValidationError("El nombre de la oferta es obligatorio.");
            return false;
        }

        if (!formOffer.startDate) {
            setValidationError("La fecha de inicio es obligatoria.");
            return false;
        }

        if (!formOffer.endDate) {
            setValidationError("La fecha de fin es obligatoria.");
            return false;
        }

        if (formOffer.endDate < formOffer.startDate) {
            setValidationError("La fecha de fin no puede ser anterior a la de inicio.");
            return false;
        }

        if (!formOffer.pointsCost || Number(formOffer.pointsCost) <= 0) {
            setValidationError("El coste de puntos debe ser mayor que 0.");
            return false;
        }

        return true;
    };

    // -----------------------------
    // SUBMIT
    // -----------------------------
    const handleSubmit = async () => {
        if (!validate()) return;

        try {
            if (mode === "add") {
                await createOffer(formOffer, token);
            }

            if (mode === "edit") {
                await updateOffer(id!, formOffer, token);
            }

            if (mode === "delete") {
                await deleteOffer(id!, token);
            }

            navigate("/menu-offer");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error desconocido");
        }
    };

    return {
        foods,
        formOffer,
        error,
        validationError,
        mode,
        handleChange,
        handleSubmit
    };
};
