import type { OfferResponse } from "../types/offer";

const URL = "http://localhost:8080/api/";
export async function getAllOffer() : Promise<OfferResponse[]> {
    const res  = await fetch(URL + "offers", {
        method: "GET", 
        headers: { "Content-Type": "application/json" }, 
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}
export async function getOfferById(id : number, token : string){
    const res  = await fetch(URL + "admin/offer/" + id, {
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