import { PopUp } from "../../components/PopUp/PopUp";
import "./CRUDFood.css";
import { useFoodCRUD } from "./Hooks/useFoodCRUD";
export default function CRUDFood() {

  const {
    categories,
    ingredients,
    formFood,
    selectedIngredients,
    error,
    showPopup,
    optionShowPopup,
    mode,
    validationError,
    handleChange,
    handleIngredientToggle,  
    handleSubmit
  } = useFoodCRUD();

  return (
    <div className="create-product-container">
      {mode === "add" && <h1>Crear producto</h1>}
      {mode === "edit" && <h1>Editar producto</h1>}
      {mode === "delete" && <h1>Eliminar producto</h1>}
      {mode === "details" && <h1>Detalles del producto</h1>}
      {validationError && (
        <p className="error-message">{validationError}</p>
      )}

      {/* CATEGORÍA */}
      <label>Categoría del producto</label>
      <select value={formFood.categoryName} onChange={(e) => handleChange(e.target.value)} disabled={mode === "delete" || mode === "details"}>
        <option value="">--Selecciona la categoría--</option>
        {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>{cat.name}</option>
        ))}
        
      </select>

      {/* INPUTS FIJOS */}
      
        <div className="product-inputs">
          <label>Nombre</label>
          <input
            type="text"
            name="name"
            value={formFood.name}
            onChange={handleChange}
            disabled={mode === "delete" || mode === "details"}
          />

          <label>Precio</label>
          <input
            type="number"
            name="price"
            value={formFood.price}
            onChange={handleChange}
            disabled={mode === "delete" || mode === "details"}
          />

          <label>Cantidad en almacén</label>
          <input
            type="number"
            name="stock"
            value={formFood.stock}
            onChange={handleChange}
            disabled={mode === "delete" || mode === "details"}
          />

          <label>Descripción</label>
          <input
            type="text"
            name="description"
            value={formFood.description}
            onChange={handleChange}
            disabled={mode === "delete" || mode === "details"}
          />
          <label>Imagen (URL)</label>
          <input
            type="text"
            name="image"
            value={formFood.image}
            onChange={handleChange}
            disabled={mode === "delete" || mode === "details"}
          />
          {formFood.image && (
            <img 
              src={formFood.image} 
              alt="Vista previa" 
              className="preview-image"
            />
          )}
        </div>
        {(formFood.categoryName === "Bebida" || formFood.categoryName === "Patatas") && (
          <div className="ingredients-box">
            <p>No hay ingredientes disponibles</p>
          </div>
        )}
        {formFood.categoryName !== "Bebida" && formFood.categoryName !== "Patatas" && formFood.categoryName !== "" && (
          <>
            <div className="ingredients-box">
              <h3>Ingredientes</h3>

              {ingredients.length === 0 && <p>No hay ingredientes disponibles</p>}

              <div className="ingredients-list">
                {ingredients.map((ing) => (
                  <label key={ing.id} className="ingredient-item">
                    <input
                      type="checkbox"
                      checked={selectedIngredients.includes(ing.id)}
                      onChange={() => handleIngredientToggle(ing.id)}
                      disabled={mode === "delete" || mode === "details"}
                    />
                    {ing.name}
                  </label>
                ))}
              </div>
            </div>
          </>
        )}

      {/*
        OFERTA 
      <h3>En oferta</h3>

      <label>
        <input
          type="radio"
          name="offer"
          checked={isOffer === true}
          onChange={() => setIsOffer(true)}
        />
        Sí
      </label>

      <label>
        <input
          type="radio"
          name="offer"
          checked={isOffer === false}
          onChange={() => setIsOffer(false)}
        />
        No
      </label>

      INPUTS DE OFERTA 
      {isOffer && (
        <div className="offer-inputs">
          <label>Nombre de la oferta</label>
          <input
            type="text"
            name="offerName"
            value={offerForm.offerName}
            onChange={handleOfferChange}
          />

          <label>Fecha inicio</label>
          <input
            type="date"
            name="startDate"
            value={offerForm.startDate}
            onChange={handleOfferChange}
          />

          <label>Fecha fin</label>
          <input
            type="date"
            name="endDate"
            value={offerForm.endDate}
            onChange={handleOfferChange}
          />

          <label>Coste de puntos</label>
          <input
            type="number"
            name="pointsCost"
            value={offerForm.pointsCost}
            onChange={handleOfferChange}
          />
        </div>
       */}
      
        <div className="personalizar-buttons">
            {mode === "add" && <button className="btn-add" onClick={handleSubmit}>Crear</button>}
            {mode === "edit" && <button className="btn-edit" onClick={handleSubmit}>Guardar cambios</button>}
            {mode === "delete" && <button className="btn-delete" onClick={handleSubmit}>Eliminar</button>}
            <button className="btn-back" onClick={() => window.history.back()}>Volver</button>
        </div>
        {showPopup && (
            <PopUp 
                text={optionShowPopup.text}
                route={optionShowPopup.route}
                visible={optionShowPopup.visible}
                message={optionShowPopup.message}
            />
        )}
    </div>
  );
}
