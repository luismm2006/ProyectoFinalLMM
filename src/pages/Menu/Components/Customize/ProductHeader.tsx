import type { Food } from "../../../../types/foodResponse";

export default function ProductHeader({ product, newPrice }: { product: Food; newPrice: number }) {
  return (
    <>
      <div className="image-placeholder">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <span>Imagen no disponible</span>
        )}
      </div>

      <h2>{product.name}</h2>
      <p>{product.description}</p>

      <h3>Precio Cambiante</h3>
      <p>{newPrice.toFixed(2)}€</p>
    </>
  );
}
