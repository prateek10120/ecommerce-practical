import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <main className="cart-container">
      <h2 className="cart-title">Shopping Cart ({cart.length})</h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty 🛒</h3>
          <p>Add some products to get started.</p>
        </div>
      ) : (
        <>
          {cart.map((item, index) => (
            <article className="cart-item" key={`${item.id}-${index}`}>
              <img src={item.image} alt={item.name} />
              <div className="cart-details">
                <h3>{item.name}</h3>
                <p>₹{item.price.toLocaleString("en-IN")}</p>
              </div>
              <button type="button" onClick={() => removeFromCart(index)}>
                Remove
              </button>
            </article>
          ))}

          <div className="cart-summary">
            <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>
            <button type="button" onClick={clearCart}>Clear cart</button>
          </div>
          <p role="status">Your cart is saved in this browser.</p>
        </>
      )}
    </main>
  );
}

export default Cart;
