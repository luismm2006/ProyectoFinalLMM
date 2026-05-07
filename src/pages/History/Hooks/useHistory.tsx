import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext"
import { getHistory } from "../../../services/historyService";
import type { HistoryResponse } from "../../../types/historyResponse";

export const useHistory = () => {
    const {token, loading} = useAuth();
    const [ historyResponse, setHistoryResponse ] = useState<HistoryResponse[]>([]);
    const [loadingCustom, setLoadingCustom] = useState(false);
    const [ error, setError ] = useState<string>("");
    useEffect(() => {
        if(loading) return;
        if(!token) return;
        const fetchHistory = async () => {
            try {
                setLoadingCustom(true);
                const res = await getHistory(token);
                res.sort(
                    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
                );
                setHistoryResponse(res);

            } catch (error) {

                if (error instanceof TypeError && error.message === "Failed to fetch") {
                    setError("No se pudo conectar con el servidor. Inténtalo más tarde.");
                } else {
                    setError(error instanceof Error ? error.message : "No se puede cargar el historial en este momento");
                }

            } finally {
                setLoadingCustom(false);
            }
        };

        fetchHistory();
    }, [token, loading])

    return { historyResponse, error, loadingCustom};

}
