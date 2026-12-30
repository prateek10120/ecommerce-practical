import { useContext } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

function Products() {
  const { searchTerm } = useContext(CartContext);
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <>
      <section className="products-hero">
        <h1>Our Products</h1>
        <p>Explore our collection of quality products at affordable prices.</p>
      </section>

      <div className="grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p role="status">No products match “{searchTerm}”. Try another search.</p>
        )}
      </div>
    </>
  );
}

export default Products;
