import "./CRUDOffer.css";
import { useOfferCrud } from "./Hooks/useOfferCRUD";

export default function CRUDOffer() {
  const {
    foods,
    formOffer,
    error,
    validationError,
    mode,
    handleChange,
    handleSubmit
  } = useOfferCrud();

  return (
    <div className="create-offer-container">

      {mode === "add" && <h1>Crear Oferta</h1>}
      {mode === "edit" && <h1>Editar Oferta</h1>}
      {mode === "delete" && <h1>Eliminar Oferta</h1>}
      {mode === "details" && <h1>Detalles de la Oferta</h1>}

      {validationError && <p className="error-message">{validationError}</p>}
      {error && <p className="error-message">{error}</p>}

      {/* SELECT FOOD */}
      <label>Producto asociado</label>
      <select
        name="idFood"
        value={formOffer.idFood}
        onChange={handleChange}
        disabled={mode === "delete" || mode === "details"}      
        >
        <option value="">--Selecciona un producto--</option>
        {console.log("foods ids:", foods.map(f => f.id))!}
        {console.log("idFood:", formOffer.idFood)!}
        {console.log("match:", foods.some(f => f.id.toString() === formOffer.idFood))!}
          
        {foods.map((f) => (
          <option key={f.id} value={f.id}>
            {f.name}
          </option>
        ))}
      </select>
      
      {/* CAMPOS DE LA OFERTA */}
      <div className="offer-inputs">
        <label>Nombre de la oferta</label>
        <input
          type="text"
          name="offerName"
          value={formOffer.offerName}
          onChange={handleChange}
          disabled={mode === "delete" || mode === "details"}
        />

        <label>Fecha inicio</label>
        <input
          type="date"
          name="startDate"
          value={formOffer.startDate}
          onChange={handleChange}
          disabled={mode === "delete" || mode === "details"}
        />

        <label>Fecha fin</label>
        <input
          type="date"
          name="endDate"
          value={formOffer.endDate}
          onChange={handleChange}
          disabled={mode === "delete" || mode === "details"}
        />

        <label>Coste de puntos</label>
        <input
          type="number"
          name="pointsCost"
          value={formOffer.pointsCost}
          onChange={handleChange}
          disabled={mode === "delete" || mode === "details"}
        />
      </div>

      {/* BOTONES */}
      <div className="offer-buttons">
        {mode === "add" && <button className="btn-add" onClick={handleSubmit}>Crear</button>}
        {mode === "edit" && <button className="btn-edit" onClick={handleSubmit}>Guardar cambios</button>}
        {mode === "delete" && <button className="btn-delete" onClick={handleSubmit}>Eliminar</button>}
        <button className="btn-back" onClick={() => window.history.back()}>Volver</button>
      </div>
    </div>
  );
}
