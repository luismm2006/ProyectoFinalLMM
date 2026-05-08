import type { OfferRequest, OfferResponse } from "../types/offer";

const URL = "https://comeloco.onrender.com/api/";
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
export async function postAddOffer(offer : Omit<OfferRequest, 'id'>, token : string){
    const res  = await fetch(URL + "admin/offer", {
        method: "POST", 
        headers: { 
            "Content-Type": "application/json" ,
            "Authorization": `Bearer ${token}`
        }, 
        body: JSON.stringify(offer)
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}

export async function putUpdateOffer(id : number, offer : Omit<OfferRequest, 'id'>, token : string){
    const res  = await fetch(URL + "admin/offer/" + id, {
        method: "PUT", 
        headers: { 
            "Content-Type": "application/json" ,
            "Authorization": `Bearer ${token}`
        }, 
        body: JSON.stringify(offer)
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}

export async function deleteOffer(id : number, token : string){
    const res  = await fetch(URL + "admin/offer/" + id, {
        method: "DELETE", 
        headers: { 
            "Content-Type": "application/json" ,
            "Authorization": `Bearer ${token}`
        }, 
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    return;
}
