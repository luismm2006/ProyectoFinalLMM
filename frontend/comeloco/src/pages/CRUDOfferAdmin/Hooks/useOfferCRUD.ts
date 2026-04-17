import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

import { getAllFood } from "../../../services/foodService";
/*import { getOfferById, createOffer, updateOffer, deleteOffer } from "../../../services/offerService";*/
import type { Food } from "../../../types/foodResponse";
import type { OfferResponse } from "../../../types/offer";

export const useOfferCrud = () => {
    const { action, id } = useParams();
    const mode = action;
    const navigate = useNavigate();
    const { token, loading } = useAuth();

    const [foods, setFoods] = useState<Food []>([]);
    const [offer, setOffer] = useState<OfferResponse>();
    const [error, setError] = useState("");
    const [validationError, setValidationError] = useState("");

    const [form, setForm] = useState({
        foodId: "",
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
                    const offerRes = await getOfferById(id!, token);
                    setOffer(offerRes);

                    setForm({
                        foodId: offerRes.foodId.toString(),
                        offerName: offerRes.offerName,
                        startDate: offerRes.startDate,
                        endDate: offerRes.endDate,
                        pointsCost: offerRes.pointsCost.toString()
                    });
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Error desconocido");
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
    setForm({ ...form, [e.target.name]: e.target.value });
    };


    // -----------------------------
    // VALIDACIÓN
    // -----------------------------
    const validate = () => {
        if (!form.foodId) {
            setValidationError("Debes seleccionar un producto.");
            return false;
        }

        if (!form.offerName.trim()) {
            setValidationError("El nombre de la oferta es obligatorio.");
            return false;
        }

        if (!form.startDate) {
            setValidationError("La fecha de inicio es obligatoria.");
            return false;
        }

        if (!form.endDate) {
            setValidationError("La fecha de fin es obligatoria.");
            return false;
        }

        if (form.endDate < form.startDate) {
            setValidationError("La fecha de fin no puede ser anterior a la de inicio.");
            return false;
        }

        if (!form.pointsCost || Number(form.pointsCost) <= 0) {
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
                await createOffer(form, token);
            }

            if (mode === "edit") {
                await updateOffer(id!, form, token);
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
        form,
        offer,
        error,
        validationError,
        mode,
        handleChange,
        handleSubmit
    };
};
