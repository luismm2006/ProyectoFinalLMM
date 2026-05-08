import type { CategoryResponse } from "../types/category";
import type { Food } from "../types/foodResponse";
import type { OfferResponse } from "../types/offer";

const URL = "https://comeloco.onrender.com/api/";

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

export async function getCategoryById(id: number, token: string) : Promise<CategoryResponse> {
    const res  = await fetch(URL + "admin/categories/" + id, {
        method: "GET", 
        headers: { 
            "Content-Type": "application/json",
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

export async function postAddCategory(formCategory: Omit<CategoryResponse, 'id'>, token: string) : Promise<CategoryResponse> {
    const res  = await fetch(URL + "admin/categories", {
        method: "POST", 
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }, 
        body: JSON.stringify(formCategory)
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}

export async function putEditCategory(id: number, formCategory: Omit<CategoryResponse, 'id'>, token: string) : Promise<CategoryResponse> {
    const res  = await fetch(URL + "admin/categories/" + id, {
        method: "PUT", 
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }, 
        body: JSON.stringify(formCategory)
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}

export async function deleteCategory(id: number, token: string) : Promise<void> {
    const res  = await fetch(URL + "admin/categories/" + id, {
        method: "DELETE", 
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }, 
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }   
    return;
}

export async function getFoodByCategory(id: number) : Promise<Food[]> {
    const res  = await fetch(URL + "categories/" + id + "/foods", {
        method: "GET", 
        headers: { "Content-Type": "application/json" }, 
    })
    // Si el backend devuelve 204, devolvemos array vacío
    if (res.status === 204) {
        return [];
    }
    // Si hay error, intentamos leer JSON SOLO si existe body
    if (!res.ok) {
        let errorMessage = "Error al obtener alimentos por categoría";
        try {
            const errorText = await res.json();
            if (errorText?.messages?.[0]) {
                errorMessage = errorText.messages[0];
            }
        } catch (_) {
            // Ignoro el error
        }
        throw new Error(errorMessage);
    }
    return await res.json();
}

export async function getOfferByCategory(id: number) : Promise<OfferResponse[]> {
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
