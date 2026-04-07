export interface HistoryResponse {
  id: number;
  date: string;        
  totalPrice: number;
  totalPoints: number;
  pointsUsed: number;
  orderProductDTO: OrderProduct[];
}

export interface OrderProduct {
  name: string;
  type: string; // "FOOD" | "CUSTOM" | "OFFER"
}
