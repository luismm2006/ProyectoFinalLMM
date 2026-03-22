import type { IngredientCustomResponse } from "./ingredient";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  time : Date;
  customizations: IngredientCustomResponse[];
}