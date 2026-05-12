import { useNavigate } from "react-router-dom";
import "./CardItem.css";
import { useAuth } from "../../../../context/AuthContext";
import type { Food } from "../../../../types/foodResponse";

interface CardItemProps {
  product: Food;
  handleAddToCart: (product: Food) => void;
  isAddingToCart?: boolean;
}

export default function CardItem({ product, handleAddToCart, isAddingToCart = false }: CardItemProps) {
    const navigate = useNavigate();
    const { token, role } = useAuth();
    
    return (
        <div key={product.id} className="product-card">
              <div className="image-placeholder">
                {product.image ? (
                  <img className="product-image" src={product.image} alt={product.name} />
                ) : (
                  <span>Imagen no disponible</span>
                )}
              </div>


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
                    disabled={product.stock === 0 || isAddingToCart}
                    onClick={() => navigate("/customize/" + product.id)}
                  >
                    Personalizar
                  </button>

                  <button
                    className="btn-carrito"
                    disabled={product.stock === 0 || isAddingToCart}
                    onClick={() => handleAddToCart(product)}
                  >
                    Añadir al carrito
                  </button>
                </div>
              )}
              { token && role === "admin" && (
                <div className="product-buttons">
                  <button
                    className="admin-btn-detalles"
                    onClick={() => navigate("/CRUDFood/details/" + product.id)}
                  >
                    Detalles
                  </button>
                  <button
                    className="admin-btn-eliminar"
                    onClick={() => navigate("/CRUDFood/delete/" + product.id)}
                  >
                    Eliminar
                  </button>
                  <button
                    className="admin-btn-editar"
                    onClick={() => navigate("/CRUDFood/edit/" + product.id)}
                  >
                    Editar
                  </button>
                </div>
              )}
            </div>
    );
}