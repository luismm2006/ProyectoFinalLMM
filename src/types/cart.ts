import type { IngredientCustomResponse } from "./ingredient";

export interface CartItem {
  id: number;
  idFood?: number;
  idOffer?: number;
  name: string;
  price?: number;
  quantity: number;
  image?: string;
  pointsCost?: number;
  type : "CUSTOM" | "FOOD" | "OFFER";
  ingredients?: IngredientCustomResponse[];
}


export interface PurchaseInvoiceResponse {
  message: string;
  newPoints: number;
}

