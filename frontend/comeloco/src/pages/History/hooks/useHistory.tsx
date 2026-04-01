import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext"
import { getHistory } from "../../../services/historyService";
import type { HistoryResponse } from "../../../types/historyResponse";

export const useHistory = () => {
    const {token, loading} = useAuth();
    const [ historyResponse, setHistoryResponse ] = useState<HistoryResponse[]>([]);
    const [ error, setError ] = useState<string>("");
    useEffect(() => {
        if(loading) return;
        if(!token) return;
        const fetchHistory = async () => {
            try{
                const res = await getHistory(token);
                const sorted = res.sort(
                    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
                );
                setHistoryResponse(res);
            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message);
                } else {
                    setError("Error desconocido");
                }
            }
      }
        fetchHistory();
    }, [token, loading])

    return { historyResponse, error};

}
