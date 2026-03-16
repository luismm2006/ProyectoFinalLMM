import type { CategoryResponse } from "../types/category";
import type { Food } from "../types/foodResponse";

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