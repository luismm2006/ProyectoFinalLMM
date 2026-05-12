import "./CardItemOffer.css";
import { useAuth } from "../../../../context/AuthContext";
import type { OfferResponse } from "../../../../types/offer";
import { useNavigate } from "react-router-dom";

interface CardItemOfferProps {
  offer: OfferResponse;
  handleAddToCart: (offer: OfferResponse) => void;
  isAddingToCart?: boolean;
}

export default function CardItemOffer({ offer, handleAddToCart, isAddingToCart = false }: CardItemOfferProps) {
  const navigate = useNavigate();
  const { token, role } = useAuth();

  const now = new Date();
  const start = new Date(offer.startDate);
  const end = new Date(offer.endDate);

  const isExpired = now < start || now > end;

  return (
    <div 
      key={offer.id} 
      className={`offer-card ${isExpired ? "offer-expired" : ""}`}
    >
      <div className="image-placeholder">
        {offer.image ? (
          <img src={offer.image} alt={offer.name} />
        ) : (
          <span>Imagen no disponible</span>
        )}
      </div>

      <p className="offer-name">{offer.name}</p>
      <p className="offer-price">{offer.pointsCost} puntos</p>

      {offer.stock === 0 ? (
        <p className="stock-zero">SIN STOCK</p>
      ) : (
        <p className="stock-ok">Stock: {offer.stock}</p>
      )}

      {isExpired && (
        <p className="offer-expired-text">FUERA DE FECHA</p>
      )}

      {token && role !== "admin" && (
        <div className="offer-buttons">
          <button
            className="btn-carrito"
            disabled={offer.stock === 0 || isExpired || isAddingToCart}
            onClick={() => handleAddToCart(offer)}
          >
            Añadir al carrito
          </button>
        </div>
      )}

      {token && role === "admin" && (
        <div className="offer-buttons">
          <button
            className="admin-btn-detalles"
            onClick={() => navigate("/CRUDOffer/details/" + offer.id)}
          >
            Detalles
          </button>
          <button
            className="admin-btn-eliminar"
            onClick={() => navigate("/CRUDOffer/delete/" + offer.id)}
          >
            Eliminar
          </button>
          <button
            className="admin-btn-editar"
            onClick={() => navigate("/CRUDOffer/edit/" + offer.id)}
          >
            Editar
          </button>
        </div>
      )}
    </div>
  );
}
