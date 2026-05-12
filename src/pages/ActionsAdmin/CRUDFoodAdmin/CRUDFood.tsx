import Loading from "../../../components/Loading/Loading";
import { PopUp } from "../../../components/PopUp/PopUp";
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
    isLoadingData,
    isSubmitting,
    handleChange,
    handleIngredientToggle,  
    handleSubmit
  } = useFoodCRUD();

  if (isLoadingData) {
    return <Loading />;
  }
  
  return (
    <div className="create-product-container">
      {mode === "add" && <h1>Crear producto</h1>}
      {mode === "edit" && <h1>Editar producto</h1>}
      {mode === "delete" && <h1>Eliminar producto</h1>}
      {mode === "details" && <h1>Detalles del producto</h1>}
      {error && <p className="error-message">{error}</p>}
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
                {ingredients.map(ing => (
                  <div key={ing.id} className="uiverse-wrapper">
                    <label className="cb-container">
                      <input
                        type="checkbox"
                        checked={selectedIngredients.includes(ing.id)}
                        onChange={() => handleIngredientToggle(ing.id)}
                        disabled={mode === "delete" || mode === "details"}
                      />
                      <div className="checkmark">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span className="ingredient-name">{ing.name}</span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      
        <div className="personalizar-buttons">
            {mode === "add" && <button className="btn-add" onClick={handleSubmit} disabled={isSubmitting}>Crear</button>}
            {mode === "edit" && <button className="btn-edit" onClick={handleSubmit} disabled={isSubmitting}>Guardar cambios</button>}
            {mode === "delete" && <button className="btn-delete" onClick={handleSubmit} disabled={isSubmitting}>Eliminar</button>}
            <button className="btn-back" onClick={() => window.history.back()} disabled={isSubmitting}>Volver</button>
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
