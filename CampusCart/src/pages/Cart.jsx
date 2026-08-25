import { Link, useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Cart() {
  const {
    cart,
    subtotal,
    shipping,
    grandTotal,
    clearCart,
  } = useCart();

  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate("/signin", {
        state: {
          from: "/checkout",
        },
      });

      return;
    }

    navigate("/checkout");
  };

  if (cart.length === 0) {
    return (
      <section className="empty-page">
        <div>
          <div className="empty-icon">🛒</div>

          <h1>Your Cart is Empty</h1>

          <p>
            Add some products to your cart before checking out.
          </p>

          <Link
            to="/products"
            className="primary-button"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="page-heading">
        <p>YOUR SHOPPING CART</p>
        <h1>Shopping Cart</h1>
        <span>
          Review your items before completing your order.
        </span>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
            />
          ))}

          <button
            className="clear-cart"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div>
            <span>Subtotal</span>

            <strong>
              ₹{subtotal.toLocaleString("en-IN")}
            </strong>
          </div>

          <div>
            <span>Shipping</span>

            <strong>
              {shipping === 0
                ? "FREE"
                : `₹${shipping.toLocaleString("en-IN")}`}
            </strong>
          </div>

          <hr />

          <div className="grand-total">
            <span>Total</span>

            <strong>
              ₹{grandTotal.toLocaleString("en-IN")}
            </strong>
          </div>

          <button
            className="checkout-button"
            onClick={handleCheckout}
          >
            Proceed to Checkout
          </button>

          {!isAuthenticated && (
            <p className="checkout-note">
              You will be asked to sign in before checkout.
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}

export default Cart;