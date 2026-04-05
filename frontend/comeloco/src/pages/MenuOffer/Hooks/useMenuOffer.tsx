import { useAuth } from "../../../context/AuthContext";
import { useState } from "react";
import type { CartItemOffer, OfferResponse } from "../../../types/offer";
import { getAllOffer } from "../../../services/offerService";
import { getOfferByCategory } from "../../../services/categoryService";

interface useMenuType {
    setOffer: (offer: OfferResponse[]) => void;
    setError: (error: string) => void;
}

export const useMenuOffer = ({ setOffer, setError }: useMenuType) => {
  const { token } = useAuth();
  const [showPopup, setShowPopup] = useState(false);
  const [optionsPopup, setOptionsPopup] = useState({
    text: "",
    message: "",
    route: "",
    visible: false
  });
  
  const handleGetAllOffer = async () => {
    try{
      const res : OfferResponse[] = await getAllOffer();
      setOffer(res);
    }catch(error){
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Error desconocido al traer las ofertas");
      }
    }
  }

  const handleGetOfferByCategory = async (categoryId : number) => {
    try {
      const res : OfferResponse[] = await getOfferByCategory(categoryId);
      setOffer(res);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Error desconocido al traer las ofertas por categoria");
      }
    }
  }

  const handleAddToCart = async (offer: OfferResponse) => {
    try {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      const cartItem : CartItemOffer = {
        id: cart.length > 0 ? cart[cart.length - 1].id + 1 : 1,
        idOffer: offer.id,
        name: offer.name,
        pointsCost: offer.pointsCost,
        quantity: 1,
        image: offer.image,
        type: "OFFER",
      };
      cart.push(cartItem);
      localStorage.setItem("cart", JSON.stringify(cart));  
      setOptionsPopup({
        text: "Oferta añadida al carrito",
        message: "¡Tu oferta ha sido agregada al carrito!",
        route: "/cart",
        visible: true
      });

      setShowPopup(true);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Error desconocido al añadir al carrito");
      }
    }
  }
  return { handleGetAllOffer, handleGetOfferByCategory, handleAddToCart, showPopup, optionsPopup  };
};

useMenuOffer.prototype = {
  setOffer: Function,
  setError: Function
}