import React, { useEffect, useState } from "react";
import "./Menu.css";
import { useNavigate } from "react-router-dom";
import type { Food } from "../../types/foodResponse";
import CardItem from "./CardItemMenu/CardItem";
import { getAllFood } from "../../services/foodService";

export default function Menu() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string>("");
  const [products, setProducts] = useState<Food[]>([]);
  const [category, setCategory] = useState("Todos");
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllFood();
        setProducts(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Error desconocido");
        }
      }
    };
    fetchProducts();
  }, []);
  
  
  const categories = ["Todos", "Pollo", "Ternera", "Vegetariana", "Patatas", "Bebidas"];
  
  if (products.length === 0) {
    return (
      <div className="carta-content">
        <p className="no-products">No hay productos disponibles en este momento.</p>
      </div>
    );
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "Todos" || product.category === category;
    const matchesSearch = product.name.toLocaleLowerCase().includes(search.toLocaleLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="carta-content">

      {/* CATEGORÍAS */}
      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={category === cat ? "category active" : "category"}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* BUSCADOR */}
      <div className="search-box">
        <label>Buscar:</label>
        <input
          type="text"
          placeholder="Escribe aquí..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
        {token && role === "admin" && (
          <div className="admin-buttons">
            <button className="btn-add" onClick={() => navigate("/add")}>
              Añadir Producto
            </button>
          </div>
        )}

      {/* GRID DE PRODUCTOS */}
      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <CardItem key={product.id} product={product} /> 
          ))
        ) : (
          <p className="no-results">No hay productos que coincidan.</p>
        )}
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
