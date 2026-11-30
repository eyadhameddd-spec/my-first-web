import { useState } from "react";

function ProductCard({ product, showDescription }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="price">${product.price.toFixed(2)}</p>

      {showDescription && (
        <>
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? "Hide Details" : "View Details"}
          </button>
          {isOpen && <p className="description">{product.description}</p>}
        </>
      )}
    </div>
  );
}

export default ProductCard;
