import type { CategoryResponse } from "../types/category";
import type { Food } from "../types/foodResponse";
import type { OfferResponse } from "../types/offer";

const URL = "http://localhost:8080/api/";

export async function getAllCategories() : Promise<CategoryResponse[]> {
    const res  = await fetch(URL + "categories", {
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

export async function getFoodByCategory(id: Number) : Promise<Food[]> {
    const res  = await fetch(URL + "categories/" + id + "/foods", {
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

export async function getOfferByCategory(id: Number) : Promise<OfferResponse[]> {
    const res  = await fetch(URL + "categories/" + id + "/offers", {
        method: "GET", 
        headers: { "Content-Type": "application/json" }, 
    });
    // Si el backend devuelve 204, devolvemos array vacío
    if (res.status === 204) {
        return [];
    }
    // Si hay error, intentamos leer JSON SOLO si existe body
    if (!res.ok) {
        let errorMessage = "Error al obtener ofertas por categoría";
        try {
            const errorText = await res.json();
            if (errorText?.messages?.[0]) {
                errorMessage = errorText.messages[0];
            }
        } catch (_) {
            //Ignoro el error
        }
        throw new Error(errorMessage);
    }
    return await res.json();
}
