import { useNavigate } from "react-router-dom";
import type { Food } from "../../../types/foodResponse";
import "./CardItem.css";
import { useAuth } from "../../../context/AuthContext";
import type { CartItem } from "../../../types/cart";
export default function CardItem( { product }: { product: Food }) {
    const navigate = useNavigate();
    const {token, role} = useAuth();
    
    return (
        <div key={product.id} className="product-card">

              <div className="image-placeholder">{product.image ? <img src={product.image} alt={product.name} /> : <span>Imagen no disponible</span>}</div>

              <p className="product-name">{product.name}</p>
              <p className="product-price">{product.price} €</p>

              {product.stock === 0 ? (
                <p className="stock-zero">SIN STOCK</p>
              ) : (
                <p className="stock-ok">Stock: {product.stock}</p>
              )}

              {token && role !== "admin" && (
                <div className="product-buttons">
                  <button
                    className="btn-personalizar"
                    disabled={product.stock === 0}
                    onClick={() => navigate("/customize/" + product.id)}
                  >
                    Personalizar
                  </button>

                  <button
                    className="btn-carrito"
                    disabled={product.stock === 0}
                    onClick={() => {
                      navigate("/cart");
                      alert("Producto añadido al carrito con éxito");
                      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
                      const cartItem : CartItem = {
                        id: cart.length > 0 ? cart[cart.length - 1].id + 1 : 1,
                        idFood: product.id,
                        name: product.name,
                        price: product.price,
                        quantity: 1,
                        image: product.image,
                        ingredients: []
                      };
                      cart.push(cartItem);
                      localStorage.setItem("cart", JSON.stringify(cart));  
                    }}
                  >
                    Añadir al carrito
                  </button>
                </div>
              )}
              { token && role === "admin" && (
                <div className="product-buttons">
                  <button
                    className="admin-btn-detalles"
                    onClick={() => navigate("/details/" + product.id)}
                  >
                    Detalles
                  </button>
                  <button
                    className="admin-btn-eliminar"
                    onClick={() => navigate("/delete/" + product.id)}
                  >
                    Eliminar
                  </button>
                  <button
                    className="admin-btn-editar"
                    onClick={() => navigate("/edit/" + product.id)}
                  >
                    Editar
                  </button>
                </div>
              )}
            </div>
    );
}