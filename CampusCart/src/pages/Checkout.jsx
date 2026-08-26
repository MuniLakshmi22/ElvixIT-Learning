import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Checkout() {
  const {
    cart,
    subtotal,
    shipping,
    grandTotal,
    clearCart,
  } = useCart();

  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || "",
    address: "",
    city: "",
    pincode: "",
    phone: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("");

  const [error, setError] = useState("");

  const [success, setSuccess] = useState(false);

  const [orderDetails, setOrderDetails] = useState({
    total: 0,
    paymentMethod: "",
    orderId: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  const handlePaymentChange = (event) => {
    setPaymentMethod(event.target.value);

    if (error) {
      setError("");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const {
      name,
      address,
      city,
      pincode,
      phone,
    } = form;

    // -------------------------------
    // DELIVERY VALIDATION
    // -------------------------------

    if (
      !name.trim() ||
      !address.trim() ||
      !city.trim() ||
      !pincode.trim() ||
      !phone.trim()
    ) {
      setError(
        "Please complete all delivery details."
      );
      return;
    }

    // -------------------------------
    // PINCODE VALIDATION
    // -------------------------------

    if (!/^\d{6}$/.test(pincode)) {
      setError(
        "Please enter a valid 6-digit pincode."
      );
      return;
    }

    // -------------------------------
    // PHONE VALIDATION
    // -------------------------------

    if (!/^\d{10}$/.test(phone)) {
      setError(
        "Please enter a valid 10-digit phone number."
      );
      return;
    }

    // -------------------------------
    // PAYMENT VALIDATION
    // -------------------------------

    if (!paymentMethod) {
      setError(
        "Please select a payment method."
      );
      return;
    }

    // -------------------------------
    // SAVE TOTAL BEFORE CLEARING CART
    // -------------------------------

    const finalTotal = grandTotal;

    // -------------------------------
    // CREATE ORDER ID
    // -------------------------------

    const newOrderId = `CC-${Date.now()
      .toString()
      .slice(-8)}`;

    // -------------------------------
    // CREATE ORDER OBJECT
    // -------------------------------

    const newOrder = {
      orderId: newOrderId,

      date: new Date().toLocaleString("en-IN"),

      items: cart,

      subtotal: subtotal,

      shipping: shipping,

      total: finalTotal,

      paymentMethod: paymentMethod,

      status: "Order Placed",

      customer: {
        name: name,
        address: address,
        city: city,
        pincode: pincode,
        phone: phone,
      },

      userEmail: user?.email || "",
    };

    // -------------------------------
    // GET EXISTING ORDERS
    // -------------------------------

    const existingOrders =
      JSON.parse(
        localStorage.getItem("orders")
      ) || [];

    // -------------------------------
    // SAVE NEW ORDER
    // -------------------------------

    localStorage.setItem(
      "orders",
      JSON.stringify([
        newOrder,
        ...existingOrders,
      ])
    );

    // -------------------------------
    // SET SUCCESS DETAILS
    // -------------------------------

    setOrderDetails({
      total: finalTotal,

      paymentMethod: paymentMethod,

      orderId: newOrderId,
    });

    setError("");

    setSuccess(true);

    // -------------------------------
    // CLEAR CART
    // -------------------------------

    clearCart();
  };

  // =================================
  // EMPTY CART
  // =================================

  if (cart.length === 0 && !success) {
    return (
      <section className="empty-page">
        <div>
          <div className="empty-icon">
            🛒
          </div>

          <h1>No Items to Checkout</h1>

          <p>
            Your cart is empty. Add a product
            before proceeding to checkout.
          </p>

          <button
            className="primary-button"
            onClick={() =>
              navigate("/products")
            }
          >
            Shop Products
          </button>
        </div>
      </section>
    );
  }

  // =================================
  // ORDER SUCCESS
  // =================================

  if (success) {
    return (
      <section className="success-page">
        <div className="success-card">
          <div className="success-icon">
            ✓
          </div>

          <h1>
            Order Placed Successfully!
          </h1>

          <p>
            Thank you for shopping with
            CampusCart.
          </p>

          <p className="order-id">
            Order ID:{" "}
            <strong>
              {orderDetails.orderId}
            </strong>
          </p>

          <p>
            Payment Method:{" "}
            <strong>
              {orderDetails.paymentMethod}
            </strong>
          </p>

          <p>
            Total Amount:{" "}
            <strong>
              ₹
              {orderDetails.total.toLocaleString(
                "en-IN"
              )}
            </strong>
          </p>

          <button
            className="primary-button"
            onClick={() =>
              navigate("/products")
            }
          >
            Continue Shopping
          </button>

          <button
            className="secondary-button"
            onClick={() =>
              navigate("/profile")
            }
          >
            View My Orders
          </button>
        </div>
      </section>
    );
  }

  // =================================
  // CHECKOUT PAGE
  // =================================

  return (
    <section className="checkout-page">
      <div className="page-heading">
        <p>FINAL STEP</p>

        <h1>Checkout</h1>

        <span>
          Enter your delivery and payment
          details to place your order.
        </span>
      </div>

      <div className="checkout-layout">

        {/* ================================
            DELIVERY FORM
        ================================= */}

        <form
          className="checkout-form"
          onSubmit={handleSubmit}
        >
          <h2>
            Delivery Information
          </h2>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <label htmlFor="checkout-name">
            Full Name
          </label>

          <input
            id="checkout-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full name"
          />

          <label htmlFor="address">
            Address
          </label>

          <textarea
            id="address"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="House number, street and area"
            rows="4"
          />

          <label htmlFor="city">
            City
          </label>

          <input
            id="city"
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="City"
          />

          <label htmlFor="pincode">
            Pincode
          </label>

          <input
            id="pincode"
            name="pincode"
            value={form.pincode}
            onChange={handleChange}
            placeholder="6-digit pincode"
            maxLength="6"
            inputMode="numeric"
          />

          <label htmlFor="phone">
            Phone Number
          </label>

          <input
            id="phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="10-digit phone number"
            maxLength="10"
            inputMode="numeric"
          />

          {/* ================================
              PAYMENT METHOD
          ================================= */}

          <div className="payment-section">
            <h2>
              Payment Method
            </h2>

            {/* CASH ON DELIVERY */}

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Cash on Delivery"
                checked={
                  paymentMethod ===
                  "Cash on Delivery"
                }
                onChange={
                  handlePaymentChange
                }
              />

              <span className="payment-icon">
                💵
              </span>

              <span className="payment-content">
                <strong>
                  Cash on Delivery
                </strong>

                <small>
                  Pay when your order arrives
                </small>
              </span>
            </label>

            {/* UPI */}

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="UPI"
                checked={
                  paymentMethod === "UPI"
                }
                onChange={
                  handlePaymentChange
                }
              />

              <span className="payment-icon">
                📱
              </span>

              <span className="payment-content">
                <strong>
                  UPI
                </strong>

                <small>
                  Google Pay, PhonePe,
                  Paytm and more
                </small>
              </span>
            </label>

            {/* CARD */}

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="Credit / Debit Card"
                checked={
                  paymentMethod ===
                  "Credit / Debit Card"
                }
                onChange={
                  handlePaymentChange
                }
              />

              <span className="payment-icon">
                💳
              </span>

              <span className="payment-content">
                <strong>
                  Credit / Debit Card
                </strong>

                <small>
                  Visa, Mastercard and
                  other cards
                </small>
              </span>
            </label>
          </div>

          {/* PLACE ORDER */}

          <button
            type="submit"
            className="primary-button full-button"
          >
            Place Order
          </button>
        </form>

        {/* ================================
            ORDER SUMMARY
        ================================= */}

        <aside className="checkout-summary">
          <h2>
            Order Summary
          </h2>

          {cart.map((item) => (
            <div
              className="checkout-item"
              key={item.id}
            >
              <span>
                {item.name} ×{" "}
                {item.quantity}
              </span>

              <strong>
                ₹
                {(
                  item.price *
                  item.quantity
                ).toLocaleString(
                  "en-IN"
                )}
              </strong>
            </div>
          ))}

          <hr />

          <div>
            <span>
              Subtotal
            </span>

            <strong>
              ₹
              {subtotal.toLocaleString(
                "en-IN"
              )}
            </strong>
          </div>

          <div>
            <span>
              Shipping
            </span>

            <strong>
              {shipping === 0
                ? "FREE"
                : `₹${shipping.toLocaleString(
                    "en-IN"
                  )}`}
            </strong>
          </div>

          <div className="grand-total">
            <span>
              Total
            </span>

            <strong>
              ₹
              {grandTotal.toLocaleString(
                "en-IN"
              )}
            </strong>
          </div>

          <div className="secure-checkout">
            🔒 Secure checkout
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Checkout;