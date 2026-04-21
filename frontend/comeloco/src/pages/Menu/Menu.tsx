import React, { useEffect, useState } from 'react';
import './Menu.css';
import type { Food } from '../../types/foodResponse';
import CardItem from './CardItemMenu/CardItem.tsx';
import { useAuth } from '../../context/AuthContext.tsx';
import { getAllCategories } from '../../services/categoryService.ts';
import type { CategoryResponse } from '../../types/category';
import { useMenu } from './Hooks/useMenu.tsx';
import { PopUp } from '../../components/PopUp/PopUp.tsx';
import { useNavigate } from 'react-router-dom';

 

export default function Menu() {

  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string>('');
  const [products, setProducts] = useState<Food[]>([]);
  const [category, setCategory] = useState<CategoryResponse>({
    id: 0,
    name: 'Todos',
  });
  const [categories, setCategories] = useState<CategoryResponse[]>([]);
  const {
    handleGetFoodByCategory,
    handleGetAllFood,
    handleAddToCart,
    showPopup,
    optionsPopup,
    loading,
  } = useMenu({ setProducts, setError });
  const { token, role } = useAuth();

  useEffect(() => {
    const fetchProducts = async () => {
      handleGetAllFood();
      try {
        const dataCategories: CategoryResponse[] = await getAllCategories();
        setCategories(dataCategories);
      } catch (error) {
        // Si falla cargar categorías, solo no las mostramos
        // El error principal ya está manejado en handleGetAllFood
      }
    };
    fetchProducts();
  }, []);

  if (loading || error) {
    return (
      <div className="profile-container">
        <div className="loader-container">
          <div className="dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
          <div className="dots2">
            <div className="dot2"></div>
            <div className="dot2"></div>
            <div className="dot2"></div>
            <div className="dot2"></div>
            <div className="dot2"></div>
          </div>
          <div className="circle"></div>
        </div>
        {error && <p className="error-message">{error}</p>}
      </div>
    );
  }
  if (error) {
    return (
      <div className="carta-content">
        <p className="no-products">{error}</p>
      </div>
    );
  }
  if (products.length === 0) {
    return (
      <div className="carta-content">
        <p className="no-products">
          No hay productos disponibles en este momento.
        </p>
      </div>
    );
  }
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name
      .toLocaleLowerCase()
      .includes(search.toLocaleLowerCase());
    return matchesSearch;
  });

  return (
    <div className="carta-content">
      {/* CATEGORÍAS */}
      <div className="categories">
        <button
          className={category.name === 'Todos' ? 'category active' : 'category'}
          onClick={() => {
            setCategory({ id: 0, name: 'Todos' });
            handleGetAllFood();
          }}
        >
          Todos
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            className={cat === category ? 'category active' : 'category'}
            onClick={() => {
              setCategory(cat);
              handleGetFoodByCategory(cat.id);
            }}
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
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      {token && role === 'admin' && (
        <div className="admin-buttons">
          <button
            className="btn-add"
            onClick={() => navigate('/CRUDFood/add')}
          >
            Añadir Producto
          </button>
        </div>
      )}
      {/* GRID DE PRODUCTOS */}
      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <CardItem
              key={product.id}
              product={product}
              handleAddToCart={handleAddToCart}
            />
          ))
        ) : (
          <p className="no-results">No hay productos que coincidan.</p>
        )}
      </div>
      {showPopup && (
        <PopUp
          text={optionsPopup.text}
          route={optionsPopup.route}
          visible={optionsPopup.visible}
          message={optionsPopup.message}
        />
      )}
    </div>
  );
}