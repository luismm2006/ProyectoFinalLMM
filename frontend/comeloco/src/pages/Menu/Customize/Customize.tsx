import React from 'react';

import './Customize.css';

 

import ProductHeader from '../../../components/Customize/ProductHeader.tsx';

import IngredientList from '../../../components/Customize/IngredientList.tsx';

import CustomizeButtons from '../../../components/Customize/CustomizeButtons.tsx';

import { useCustomize } from '../Hooks/useCustomize.tsx';

import { PopUp } from '../../../components/PopUp/PopUp.tsx';

 

export default function Customize() {

  const {

    product,

    newPrice,

    navigate,

    ingredients,

    error,

    updateQuantity,

    handleAddToCart,

    showPopup,

    optionsPopup,

    loading,

  } = useCustomize();

 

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

 

  if (!product) {

    return (

      <div className="personalizar-container">

        <p className="error">{error || 'Producto no encontrado'}</p>

      </div>

    );

  }

  return (

    <div className="personalizar-container">

      {/* Encabezado del producto */}

      <ProductHeader product={product} newPrice={newPrice!} />

      <h3>Ingredientes</h3>

      {/* Lista de ingredientes */}

      <IngredientList

        ingredients={ingredients}

        onQuantityChange={updateQuantity}

      />

      {error && <p className="error">{error}</p>}

      {/* Botones */}

      <CustomizeButtons

        onAdd={handleAddToCart}

        onBack={() => navigate('/menu')}

      />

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