export interface OfferResponse {
  id: number;
  idFood: number;
  name: string;
  image: string;
  stock: number;
  description: string;
  categoryName: string;
  pointsCost: number;
  startDate: string;
  endDate: string;
}
export interface CartItemOffer {
  id: number;
  idOffer: number;
  name: string;
  pointsCost: number;
  quantity: number;
  image: string;
  type: "OFFER";
}

export interface OfferRequest {
  idFood: number;
  startDate: string;
  endDate: string;
  pointsCost: number;
}