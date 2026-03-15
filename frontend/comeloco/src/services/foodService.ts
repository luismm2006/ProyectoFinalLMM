import type { Food } from "../types/foodResponse";

const URL = "http://localhost:8080/api/";
export async function getAllFood() : Promise<Food[]> {
    const res  = await fetch(URL + "food", {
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

export async function getFoodById(id: string) : Promise<Food> {
    const res  = await fetch(URL + "foods/" + id, {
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