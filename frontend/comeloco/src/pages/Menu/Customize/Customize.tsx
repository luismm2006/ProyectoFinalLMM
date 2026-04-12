import "./Customize.css";

import ProductHeader from "../../../components/Customize/ProductHeader";
import IngredientList from "../../../components/Customize/IngredientList";
import CustomizeButtons from "../../../components/Customize/CustomizeButtons";
import { useCustomize } from "../Hooks/useCustomize";
import { PopUp } from "../../../components/PopUp/PopUp";

export default function Customize() {
  const { product, newPrice, navigate, ingredients, error, updateQuantity, handleAddToCart, showPopup, optionsPopup } = useCustomize();
  if (!product) {
    return (
      <div className="personalizar-container">
        <p className="error">{error || "Producto no encontrado"}</p>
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
      <CustomizeButtons onAdd={handleAddToCart}  
        onBack={() => navigate(-1)} />
      {showPopup && (<PopUp text={optionsPopup.text} route={optionsPopup.route} visible={optionsPopup.visible} message={optionsPopup.message} />)}
    </div>
  );
}
