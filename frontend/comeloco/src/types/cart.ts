import type { IngredientCustomResponse } from "./ingredient";

export interface CartItem {
  id: number;
  idFood: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  ingredients: IngredientCustomResponse[];
}

export interface PurchaseInvoiceResponse {
  message: string;
}