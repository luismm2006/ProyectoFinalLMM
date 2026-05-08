import type { IngredientCustomResponse } from "../types/ingredient";

const URL = "https://comeloco.onrender.com/api/";

export async function getIngredientsFoodByFoodId(id: number, token: string): Promise<IngredientCustomResponse[]> {
    const res = await fetch(URL + "foods/" + id + "/ingredients", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
    });

    if (!res.ok) {
        const errorText = await res.json();
        throw new Error(errorText.messages[0]);
    }

    return await res.json();
}
