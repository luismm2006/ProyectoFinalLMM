import React from 'react';

import './Customize.css';

 

import ProductHeader from '../../../components/Customize/ProductHeader.tsx';

import IngredientList from '../../../components/Customize/IngredientList.tsx';

import CustomizeButtons from '../../../components/Customize/CustomizeButtons.tsx';

import { useCustomize } from '../Hooks/useCustomize.tsx';

import { PopUp } from '../../../components/PopUp/PopUp.tsx';
import Loading from '../../../components/Loading/Loading.tsx';

 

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

 

  if (loading) {
    return <Loading />;
  }
  if (error) return <p className="empty-history">{error}</p>;

  return (
    <div className="personalizar-container">


      {!product && !error && (
        <p className="error">Producto no encontrado</p>
      )}

      {product && (
        <>
          <ProductHeader product={product} newPrice={newPrice!} />

          <h3>Ingredientes</h3>

          <IngredientList
            ingredients={ingredients}
            onQuantityChange={updateQuantity}
          />

          <CustomizeButtons
            onAdd={handleAddToCart}
            onBack={() => navigate('/menu')}
          />
        </>
      )}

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