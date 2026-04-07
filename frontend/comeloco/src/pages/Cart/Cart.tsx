import { PopUp } from "../../components/PopUp/PopUp";
import "./Cart.css";
import { useCart } from "./hooks/useCart";
export default function CartPage() {
  const { cart, totalPrice, totalPoints, handleDelete, handlePay, showPopup, message} = useCart();
  const optionsPopup = {
    text: "¡Compra realizada!",
    route: "/menu",
    visible: true,
    message
  }
  
  return (
    <div className="cart-container">
      {showPopup
        ? <PopUp text={optionsPopup.text} route={optionsPopup.route} visible={optionsPopup.visible} message={optionsPopup.message} />
        : null
      }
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
                  {item.type === "OFFER" ? (
                    <p className="cart-price">{item.pointsCost} ComePuntos</p>
                  ) : (
                    <p className="cart-price">{item.price!.toFixed(2)} €</p>
                  )}
                </div>
                  {item.type !== "OFFER" ? item.ingredients!.length > 0 && (
                    <div className="cart-ingredients">
                      <p className="cart-ingredients-title">Ingredientes:</p>
                      <div className="cart-ingredients-list">
                        {item.ingredients!.map((ing, key) => (
                          <span key={key} className="ingredient-chip">
                            {ing.name} ×{ing.quantity}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : ""}
                <div className="cart-quantity">
                  <button onClick={() => handleDelete(item)}>-</button>
                  <span>{item.quantity}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <p>Precio a pagar:</p>
            <span>{totalPrice.toFixed(2)} €</span>
            
            <p>Puntos a pagar:</p>
            <span>{totalPoints} ComePuntos</span>
          </div>

          <button className="pay-btn" onClick={handlePay}>Pagar ahora</button>
        </div>
      )}
    </div>
  );
}
