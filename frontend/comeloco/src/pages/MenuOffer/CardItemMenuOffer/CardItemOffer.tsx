import "./CardItemOffer.css";
import { useAuth } from "../../../context/AuthContext";
import type { OfferResponse } from "../../../types/offer";
import { useNavigate } from "react-router-dom";

interface CardItemOfferProps {
  offer: OfferResponse;
  handleAddToCart: (offer: OfferResponse) => void;
}

export default function CardItemOffer({ offer, handleAddToCart }: CardItemOfferProps) {
    const navigate = useNavigate();
    const { token, role } = useAuth();
    
    return (
      <div key={offer.id} className="offer-card">
        <div className="image-placeholder">{offer.image ? <img src={offer.image} alt={offer.name} /> : <span>Imagen no disponible</span>}</div>
          <p className="offer-name">{offer.name}</p>
          <p className="offer-price">{offer.pointsCost} puntos</p>
            {offer.stock === 0 ? (
              <p className="stock-zero">SIN STOCK</p>
            ) : (
              <p className="stock-ok">Stock: {offer.stock}</p>
            )}
            {token && role !== "admin" && (
              <div className="offer-buttons">
                <button
                  className="btn-carrito"
                  disabled={offer.stock === 0}
                  onClick={async () => await handleAddToCart(offer)}
                >
                  Añadir al carrito
                </button>
              </div>
            )}
            { token && role === "admin" && (
              <div className="offer-buttons">
                <button
                className="admin-btn-detalles"
                onClick={() => navigate("/details/" + offer.id)}
                >
                  Detalles
                </button>
                <button
                className="admin-btn-eliminar"
                onClick={() => navigate("/delete/" + offer.id)}
                >
                  Eliminar
                </button>
                <button
                className="admin-btn-editar"
                onClick={() => navigate("/edit/" + offer.id)}
                >
                  Editar
                </button>
              </div>
            )}
    </div>
  );
}
