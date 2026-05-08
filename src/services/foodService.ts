import type { Food } from "../types/foodResponse";

const URL = "https://comeloco.onrender.com/api/";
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

export async function getFoodById(id: number) : Promise<Food> {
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

export async function postAddFood(formFood : Omit<Food, 'id'>, selectedIngredients: number[], token: string) : Promise<Food> {
    const res  = await fetch(URL + "admin/foods", {
        method: "POST", 
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }, 
        body: JSON.stringify({ ...formFood, ingredients: selectedIngredients })
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}

export async function putEditFood(id: number, formFood : Omit<Food, 'id'>, selectedIngredients: number[], token: string) : Promise<Food> {
    const res  = await fetch(URL + "admin/foods/" + id, {
        method: "PUT", 
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }, 
        body: JSON.stringify({ ...formFood, ingredients: selectedIngredients})
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}

export async function deleteFood(id: number, token: string) : Promise<void> {
    const res  = await fetch(URL + "admin/foods/" + id, {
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