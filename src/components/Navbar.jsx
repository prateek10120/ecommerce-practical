import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart, searchTerm, setSearchTerm } = useContext(CartContext);

  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <h2>ShopEase</h2>
        </div>

        <div className="search-box">
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
          />
          <Link to="/products" aria-label="View search results">🔍</Link>
        </div>

        <div className="nav-right">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart ({cart.length})</Link>
        </div>
      </nav>

      <div className="sub-nav">
        <Link to="/products">Today's Deals</Link>
        <Link to="/products">Electronics</Link>
        <Link to="/products">Fashion</Link>
        <Link to="/products">Mobiles</Link>
        <Link to="/products">Accessories</Link>
      </div>
    </>
  );
}

export default Navbar;
