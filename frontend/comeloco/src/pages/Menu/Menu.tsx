import React, { useEffect, useState } from "react";
import "./Menu.css";
import { useNavigate } from "react-router-dom";
import type { Food } from "../../types/foodResponse";
import CardItem from "./CardItemMenu/CardItem";
import { useAuth } from "../../context/AuthContext";
import { getAllCategories} from "../../services/categoryService";
import type { CategoryResponse } from "../../types/category";
import { useMenu } from "./Hooks/useMenu";
import { PopUp } from "../../components/PopUp/PopUp";

export default function Menu() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  
  const [error, setError] = useState<string>("");
  
  const [products, setProducts] = useState<Food[]>([]);
  
  const [category, setCategory] = useState<CategoryResponse>({id: 0, name: "Todos"});
  const [categories, setCategories] = useState<CategoryResponse[]>([]);
  
  const { handleGetFoodByCategory, handleGetAllFood, handleAddToCart, showPopup, optionsPopup } = useMenu({ setProducts, setError });

  const {token, role} = useAuth();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        handleGetAllFood();
        const dataCategories: CategoryResponse[] = await getAllCategories(); 
        setCategories(dataCategories);
        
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
  
  
  
  if (products.length === 0) {
    return (
      <div className="carta-content">
        <p className="no-products">No hay productos disponibles en este momento.</p>
      </div>
    );
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLocaleLowerCase().includes(search.toLocaleLowerCase());
    return matchesSearch;
  });
  
  return (
    <div className="carta-content">

      {/* CATEGORÍAS */}
      <div className="categories">
        <button
          className={category.name === "Todos" ? "category active" : "category"}
          onClick={() => {
            setCategory({id: 0, name: "Todos"})
            handleGetAllFood();
          }}

        >
          Todos
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={cat === category  ? "category active" : "category"}
            onClick={() => {
              setCategory(cat);
              handleGetFoodByCategory(cat.id);
            }
          }
          >
            {cat.name}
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
            <button className="btn-add" onClick={() => navigate("/CRUDFood/add")}>
              Añadir Producto
            </button>
          </div>
        )}

      {/* GRID DE PRODUCTOS */}
      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <CardItem key={product.id} product={product} handleAddToCart={handleAddToCart} />
          ))
        ) : (
          <p className="no-results">No hay productos que coincidan.</p>
        )}
      </div>
      {showPopup && (<PopUp text={optionsPopup.text} route={optionsPopup.route} visible={optionsPopup.visible} message={optionsPopup.message} />)}
      {error && <p className="error">{error}</p>}
    </div>
  );
}
