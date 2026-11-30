import ProductCard from "./ProductCard";

function ProductList({ products, showDescription = false }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          showDescription={showDescription}
        />
      ))}
    </div>
  );
}

export default ProductList;
