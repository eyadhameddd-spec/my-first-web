import products from "../data/products";
import ProductList from "../components/ProductList";

function Products() {
  return (
    <div>
      <h1>All Products</h1>
      <ProductList products={products} showDescription={true} />
    </div>
  );
}

export default Products;
