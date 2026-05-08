import type { IngredientsResponse } from "../types/ingredient";

const URL = "https://comeloco.onrender.com/api/";
export async function getAllIngredients(token : string) : Promise<IngredientsResponse[]> {
    
    const res  = await fetch(URL + "admin/ingredients", {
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
