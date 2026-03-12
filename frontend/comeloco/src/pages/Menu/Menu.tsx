import React, { useState } from "react";
import "./Menu.css";
import { useNavigate } from "react-router-dom";

export default function Menu() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Simulación de productos
  const products = [
    { id: 1, name: "Burger Pollo Crispy", category: "Pollo", price: "7.50€", stock: 10 },
    { id: 2, name: "Burger Ternera Doble", category: "Ternera", price: "8.90€", stock: 5 },
    { id: 3, name: "Burger Veggie Deluxe", category: "Vegetariana", price: "7.20€", stock: 0 },
    { id: 4, name: "Patatas Gajo", category: "Patatas", price: "3.50€", stock: 15 },
    { id: 5, name: "Coca-Cola", category: "Bebidas", price: "2.00€", stock: 20 },
    { id: 6, name: "Burger Ternera BBQ", category: "Ternera", price: "8.50€", stock: 7 },
  ];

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
            <div key={product.id} className="product-card">

              <div className="image-placeholder">X</div>

              <p className="product-name">{product.name}</p>
              <p className="product-price">{product.price}</p>

              {/* STOCK */}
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
          ))
        ) : (
          <p className="no-results">No hay productos que coincidan.</p>
        )}
      </div>

    </div>
  );
}
