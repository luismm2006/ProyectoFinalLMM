import Loading from '../../../../components/Loading/Loading';
import { PopUp } from '../../../../components/PopUp/PopUp';
import { useCustomize } from '../../Hooks/useCustomize';
import './Customize.css';
import CustomizeButtons from './CustomizeButtons';
import IngredientList from './IngredientList';
import ProductHeader from './ProductHeader';

export default function Customize() {
  const {
    product,
    newPrice,
    navigate,
    ingredients,
    error,
    updateQuantity,
    handleAddToCart,
    isAdding,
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
            isAdding={isAdding}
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