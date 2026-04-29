import { useEffect, useState } from 'react';
import './MenuCategory.css';
import { useAuth } from '../../context/AuthContext.tsx';
import { PopUp } from '../../components/PopUp/PopUp.tsx';
import { useNavigate } from 'react-router-dom';
import Loading from '../../components/Loading/Loading.tsx';
import { useMenuCategory } from './Hooks/useMenuCategory.tsx';
import CardItemCategory from './CardItemMenuCategpry/CardItemCategory.tsx';

export default function MenuCategory() {
  const navigate = useNavigate();
  const [error, setError] = useState<string>('');
  const {
    handleGetAllCategories,
    category,
    showPopup,
    optionsPopup,
    loading,
  } = useMenuCategory({ setError });
  const { token, role } = useAuth();

  useEffect(() => {
    handleGetAllCategories();
  }, []);

  if (loading) {
    return <Loading />;
  }
  if (error) return <p className="empty-history">{error}</p>;

  if (category.length === 0) {
    return (
      <div className="carta-content">
        <p className="no-categories">
          No hay categorías disponibles en este momento.
        </p>
      </div>
    );
  }

  return (
    <div className="carta-content">
      {token && role === 'admin' && (
        <div className="admin-buttons">
          <button
            className="btn-add"
            onClick={() => navigate('/CRUDCategory/add')}
          >
            Añadir Categoría
          </button>
        </div>
      )}
      {/* GRID DE CATEGORÍAS */}
      <div className="categories-grid">
        {category.map(cat => (
          <CardItemCategory
            key={cat.id}
            category={cat}
          />
        ))}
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