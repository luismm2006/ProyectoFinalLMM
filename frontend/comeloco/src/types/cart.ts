import type { IngredientCustomResponse } from "./ingredient";

export interface CartItem {
  id: number;
  idFood: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  type : "CUSTOM" | "FOOD";
  ingredients: IngredientCustomResponse[];
}

export interface PurchaseInvoiceResponse {
  message: string;
}

