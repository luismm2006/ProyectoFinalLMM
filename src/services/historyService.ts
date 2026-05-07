import type { HistoryResponse } from "../types/historyResponse";

const URL = "http://localhost:8080/api/";

export async function getHistory(token : string) : Promise<HistoryResponse[]> {
    const res  = await fetch(URL + "order", {
        method: "GET", 
        headers: { 
            "Content-Type": "application/json" ,
            "Authorization": `Bearer ${token}`
         },
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}