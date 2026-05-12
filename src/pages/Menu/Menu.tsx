import { useState } from 'react';
import './Menu.css';
import type { Food } from '../../types/foodResponse';
import { useAuth } from '../../context/AuthContext.tsx';
import type { CategoryResponse } from '../../types/category';
import { useMenu } from './Hooks/useMenu.tsx';
import { PopUp } from '../../components/PopUp/PopUp.tsx';
import { useNavigate } from 'react-router-dom';
import Loading from '../../components/Loading/Loading.tsx';
import CardItem from './Components/CardItemMenu/CardItem.tsx';

export default function Menu() {

  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string>('');
  const [products, setProducts] = useState<Food[]>([]);
  const [category, setCategory] = useState<CategoryResponse>({
    id: 0,
    name: 'Todos',
  });
  const {
    handleGetFoodByCategory,
    handleGetAllFood,
    handleAddToCart,
    isAddingToCart,
    showPopup,
    categories,
    optionsPopup,
    loading,
  } = useMenu({ setProducts, setError });
  const { token, role } = useAuth();

  if (loading) {
    return <Loading />;
  }
  if (error) return <p className="empty-history">{error}</p>;
  
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name
    .toLocaleLowerCase()
    .includes(search.toLocaleLowerCase());
    return matchesSearch;
  });

  const noProducts = products.length === 0;
  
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
        {noProducts ? (
          <div className="menu-empty">
            <p className="no-products">
              No hay productos disponibles en esta categoría.
            </p>
          </div>
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <CardItem
              key={product.id}
              product={product}
              handleAddToCart={handleAddToCart}
              isAddingToCart={isAddingToCart}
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