import React, { useEffect, useState } from 'react';

import './MenuOffer.css';


import { useAuth } from '../../context/AuthContext.tsx';

import { getAllCategories } from '../../services/categoryService.ts';

import type { CategoryResponse } from '../../types/category';

import { PopUp } from '../../components/PopUp/PopUp.tsx';

import CardItemOffer from './CardItemMenuOffer/CardItemOffer.tsx';

import type { OfferResponse } from '../../types/offer';

import { useMenuOffer } from './Hooks/useMenuOffer.tsx';
import { useNavigate } from 'react-router-dom';
import Loading from '../../components/Loading/Loading.tsx';

 

export default function MenuOffer() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string>('');

  const [offer, setOffer] = useState<OfferResponse[]>([]);

  const [category, setCategory] = useState<CategoryResponse>({

    id: 0,

    name: 'Todos',

  });

  const [categories, setCategories] = useState<CategoryResponse[]>([]);

 

  const {

    handleGetAllOffer,

    handleGetOfferByCategory,

    handleAddToCart,

    showPopup,

    optionsPopup,

    loading,

  } = useMenuOffer({ setOffer, setError });

 

  const { token, role, points } = useAuth();

 

  useEffect(() => {

    const fetchOffer = async () => {

      handleGetAllOffer();

      try {

        const dataCategories: CategoryResponse[] = await getAllCategories();

        setCategories(dataCategories);

      } catch (error) {

        // Si falla cargar categorías, solo no las mostramos

        // El error principal ya está manejado en handleGetAllOffer

      }

    };

    fetchOffer();

  }, []);

 

  const filteredProducts = offer.filter(offer =>

    offer.name.toLowerCase().includes(search.toLowerCase())

  );

 

  if (loading) {
    return <Loading />;
  }
  if (error) return <p className="empty-history">{error}</p>;
  

 

  const noOffers = offer.length === 0;

 

  return (

    <div className="carta-content menu-offer">

      {/* CATEGORÍAS */}

      <div className="categories">

        <button

          className={category.name === 'Todos' ? 'category active' : 'category'}

          onClick={() => {

            setCategory({ id: 0, name: 'Todos' });

            handleGetAllOffer();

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

              handleGetOfferByCategory(cat.id);

            }}

          >

            {cat.name}

          </button>

        ))}

      </div>

      {/* PUNTOS */}
      <div className="points-container">
        <div className="points-badge">
          <span className="points-label">ComePuntos</span>
          <span className="points-value">{points}</span>
        </div>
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

            onClick={() => navigate('/CRUDOffer/add')}

          >

            Añadir Oferta

          </button>

        </div>

      )}

 

      {/* GRID DE PRODUCTOS */}

      <div className="offer-products-grid">

        {noOffers ? (

          <div className="offer-empty">

            <p className="offer-no-products">

              No hay ofertas disponibles en esta categoría.

            </p>

          </div>

        ) : filteredProducts.length > 0 ? (

          filteredProducts.map(offer => (

            <CardItemOffer

              key={offer.id}

              offer={offer}

              handleAddToCart={handleAddToCart}

            />

          ))

        ) : (

          <p className="offer-no-results">No hay ofertas que coincidan.</p>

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