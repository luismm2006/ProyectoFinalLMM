import type { CartItem, PurchaseInvoiceResponse } from "../types/cart";
const URL = "http://localhost:8080/api/";
export async function postPurchaseInvoice(cartItems : CartItem[], token: string) : Promise<PurchaseInvoiceResponse> {
    const payload = cartItems.map(item => ({
        idFood: item.idFood ?? null,
        idOffer: item.idOffer ?? null,
        quantity: item.quantity,
        price: item.price ?? null,
        pointsCost: item.pointsCost ?? null,
        type: item.type
    }));

    const res  = await fetch(URL + "create/order", {
        method: "POST", 
        headers: { 
            "Content-Type": "application/json" ,
            "Authorization": `Bearer ${token}`

        }, 
        body: JSON.stringify(payload)
    })
    if(!res.ok){
        const errorText = await res.json(); 
        throw new Error(errorText.messages[0]);
    }
    const data = await res.json();
    return data;
}

