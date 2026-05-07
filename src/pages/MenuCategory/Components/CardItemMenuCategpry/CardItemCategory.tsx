import "./CardItemCategory.css";
import { useAuth } from "../../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import type { CategoryResponse } from "../../../../types/category";

interface CardItemCategoryProps {
  category: CategoryResponse;
}

export default function CardItemCategory({ category }: CardItemCategoryProps) {
  const navigate = useNavigate();
  const { token, role } = useAuth();

  return (
    <div className="category-card">
      <p className="category-name">{category.name}</p>
      {token && role === "admin" && (
        <div className="offer-buttons">
          <button
            className="admin-btn-detalles"
            onClick={() => navigate("/CRUDCategory/details/" + category.id)}
          >
            Detalles
          </button>
          <button
            className="admin-btn-eliminar"
            onClick={() => navigate("/CRUDCategory/delete/" + category.id)}
          >
            Eliminar
          </button>
          <button
            className="admin-btn-editar"
            onClick={() => navigate("/CRUDCategory/edit/" + category.id)}
          >
            Editar
          </button>
        </div>
      )}
    </div>
  );
}