import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import type { CartItem } from "../../../types/cart";
import { postPurchaseInvoice } from "../../../services/cartService";
export const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { token, setPoints } = useAuth();
  const [ispay, setIsPay] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [popupOptions, setPopupOptions] = useState({
    text: "",
    message: "",
    route: "/menu",
    visible: false
  });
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
    setIsDeleting(true);
    try {
      const updatedCart = cart.filter(
        cartItem => !(cartItem.id === item.id && cartItem.type === item.type)
      );
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    } finally {
      setIsDeleting(false);
    }
  };

  const handlePay = async () => {
    try {
      const res = await postPurchaseInvoice(cart, token!);
      setPopupOptions({
        text: "¡Compra realizada!",
        message: res.message,
        route: "/menu",
        visible: true
      });
      const updatedPoints = res.newPoints;
      setPoints(updatedPoints.toString());
      localStorage.setItem("points", updatedPoints.toString());
      setCart([]);
      setShowPopup(true);
      localStorage.removeItem("cart");
    } catch (error) {
      let msg = "No se puede procesar el pago en este momento";

      if (error instanceof TypeError && error.message === "Failed to fetch") {
        msg = "No se pudo conectar con el servidor. Inténtalo más tarde.";
      } else if (error instanceof Error) {
        msg = error.message;
      }

      setPopupOptions({
        text: "Error en la compra",
        message: msg,
        route: "/menu",
        visible: true
      });

      setShowPopup(true);
    }
  };
  const handleControlPay = () => {
    setIsPay(true);
    handlePay();
  }
  return {
    cart,
    totalPrice,
    totalPoints,
    ispay,
    isDeleting,
    handleControlPay,
    handleDelete,
    handlePay,
    popupOptions,
    showPopup,
    navigate
  };
};