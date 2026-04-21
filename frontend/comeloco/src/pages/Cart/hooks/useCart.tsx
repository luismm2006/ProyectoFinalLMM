import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import type { CartItem } from "../../../types/cart";
import { postPurchaseInvoice } from "../../../services/cartService";
export const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { token } = useAuth();
  const [message, setMessage] = useState<string>("");
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(savedCart);
  }, []);

  const totalPrice = cart
    .filter(item => item.type !== "OFFER")
    .reduce((acc, item) => acc + (item.price! * item.quantity), 0);

  const totalPoints = cart
    .filter(item => item.type === "OFFER")
    .reduce((acc, item) => acc + (item.pointsCost! * item.quantity), 0);

  const handleDelete = (item: CartItem) => {    
    const updatedCart = cart.filter(
      cartItem => !(cartItem.id === item.id && cartItem.type === item.type)
    );
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handlePay = async () => {
    try {
      const res = await postPurchaseInvoice(cart, token!);
      setMessage(res.message);
      setCart([]);
      setShowPopup(true);
      localStorage.removeItem("cart");
    } catch (error) {
      if (error instanceof TypeError && error.message === "Failed to fetch") {
        setMessage("No se pudo conectar con el servidor. Inténtalo más tarde.");
        setShowPopup(true);
        return null;
      }
      setMessage(error instanceof Error ? error.message : "No se puede procesar el pago en este momento");
      setShowPopup(true);
      return null;
    }
  };

  return {
    cart,
    totalPrice,
    totalPoints,
    handleDelete,
    handlePay,
    message,
    showPopup,
    navigate
  };
};