import { Link } from "react-router-dom";
import products from "../data/products";
import ProductList from "../components/ProductList";

function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div>
      <h1>Welcome to Our Website</h1>
      <p>Here are a few of our products.</p>

      <ProductList products={featuredProducts} />

      <Link to="/products" className="button">
        See All Products
      </Link>
    </div>
  );
}

export default Home;
