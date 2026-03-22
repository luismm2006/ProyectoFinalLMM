import { useEffect, useState } from "react";
import type { CartItem } from "../../types/cart";
import "./Cart.css";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(savedCart);
  }, []);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleDelete = (item: CartItem) => {    
    const updatedCart = cart.filter(cartItem => cartItem.time !== item.time);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <div className="cart-container">
      <h1>Carrito</h1>

      {cart.length === 0 ? (
        <p className="empty-cart">Tu carrito está vacío.</p>
      ) : (
        <div>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-img">
                  {item.image ? (
                    <img src={item.image} alt={item.name} />
                  ) : (
                    <div className="cart-img-placeholder">Imagen no disponible</div>
                  )}
                </div>

                <div className="cart-info">
                  <p className="cart-name">{item.name}</p>
                  <p className="cart-price">{item.price.toFixed(2)} €</p>
                </div>

                <div className="cart-quantity">
                  <button onClick={() => handleDelete(item)}>-</button>
                  <span>{item.quantity}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <p>Precio total</p>
            <span>{total.toFixed(2)} €</span>
          </div>

          <button className="pay-btn">Pagar ahora</button>
        </div>
      )}
    </div>
  );
}
