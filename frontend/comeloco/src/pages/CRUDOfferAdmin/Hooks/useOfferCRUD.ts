import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

import { getAllFood } from "../../../services/foodService";
/*import { getOfferById, createOffer, updateOffer, deleteOffer } from "../../../services/offerService";*/
import type { Food } from "../../../types/foodResponse";
import type { OfferRequest, OfferResponse } from "../../../types/offer";
import { deleteOffer, getOfferById, postAddOffer, putUpdateOffer } from "../../../services/offerService";

export const useOfferCrud = () => {
    const { action, id } = useParams();
    const mode = action;
    const { token, loading } = useAuth();
    const [foods, setFoods] = useState<Food []>([]);
    const [error, setError] = useState("");
    const [validationError, setValidationError] = useState("");
    const [isLoadingData, setIsLoadingData] = useState(true);
    const [showPopup, setShowPopup] = useState(false);
    const [optionShowPopup, setOptionShowPopup] = useState({
        text: '',
        message: '',
        route: '',
        visible: false,
    });
    const [formOffer, setFormOffer] = useState<OfferRequest>({
        idFood: 0,
        startDate: "",
        endDate: "",
        pointsCost: 0
    });

    // -----------------------------
    // CARGA INICIAL
    // -----------------------------
    useEffect(() => {
        if (loading || !token) return;

        setIsLoadingData(true);

        const fetchData = async () => {
            try {
                // cargar foods para el select
                const foodsRes = await getAllFood();
                setFoods(foodsRes);

                // si estamos editando, borrando o viendo detalles → cargar offer
                if (mode !== "add") {
                    const offerRes : OfferResponse = await getOfferById(Number(id), token);
                    setFormOffer({
                        idFood: offerRes.idFood,
                        startDate: offerRes.startDate.split("T")[0],
                        endDate: offerRes.endDate.split("T")[0],
                        pointsCost: offerRes.pointsCost
                    });
                }
                setIsLoadingData(false);
            } catch (err) {
                if (err instanceof TypeError && err.message === "Failed to fetch") {
                    setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
                    setIsLoadingData(false);
                    return null;
                }
                setError(err instanceof Error ? err.message : "No se pueden cargar los datos en este momento");
                setIsLoadingData(false);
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
                await postAddOffer(formOffer, token!);
                setOptionShowPopup({
                    text: 'Oferta creada',
                    message: 'La oferta ha sido creada correctamente.',
                    route: '/offer',
                    visible: true,
                });
                setShowPopup(true);
            }

            if (mode === "edit") {
                await putUpdateOffer(Number(id), formOffer, token!);
                setOptionShowPopup({
                    text: 'Oferta editada',
                    message: 'La oferta ha sido editada correctamente.',
                    route: '/offer',
                    visible: true,
                });
                setShowPopup(true);
            }

            if (mode === "delete") {
                try {
                    await deleteOffer(Number(id), token!);
                    setOptionShowPopup({
                        text: 'Oferta eliminada',
                        message: 'La oferta ha sido eliminada correctamente.',
                        route: '/offer',
                        visible: true,
                    });
                } catch (error) {
                    setOptionShowPopup({
                        text: 'Error al eliminar',
                        message: error instanceof Error ? error.message : "Error desconocido",
                        route: '/offer',
                        visible: true,
                    });
                }
                setShowPopup(true);
            }

        } catch (err) {
            setError(err instanceof Error ? err.message : "Error desconocido");
        }
    };

    return {
        foods,
        formOffer,
        error,
        showPopup,
        optionShowPopup,
        validationError,
        mode,
        isLoadingData,
        handleChange,
        handleSubmit
    };
};
