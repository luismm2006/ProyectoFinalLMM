import Loading from "../../../components/Loading/Loading";
import { PopUp } from "../../../components/PopUp/PopUp";
import { useCategoryCRUD } from "./Hooks/useCategoryCRUD";
import "./CRUDCategory.css";

export default function CRUDCategory() {

  const {
    formCategory,
    error,
    mode,
    showPopup,
    optionShowPopup,
    validationError,
    isLoadingData,
    isSubmitting,
    handleSubmit,
    handleChange
  } = useCategoryCRUD();

  if (isLoadingData) {
    return <Loading />;
  }

  return (
    <div className="create-product-container">
      {mode === "add" && <h1>Crear categoría</h1>}
      {mode === "edit" && <h1>Editar categoría</h1>}
      {mode === "delete" && <h1>Eliminar categoría</h1>}
      {mode === "details" && <h1>Detalles de la categoría</h1>}
      {error && <p className="error-message">{error}</p>}
      {validationError && (
        <p className="error-message">{validationError}</p>
      )}
      
      <label>Nombre de la categoría</label>
      <input
          type="text"
          name="name"
          value={formCategory.name}
          onChange={handleChange}
          disabled={mode === "delete" || mode === "details"}
          placeholder="Ingresa el nombre de la categoría"
      />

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
