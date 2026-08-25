import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    setOrders(savedOrders);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <section className="profile-page">
      <div className="page-heading">
        <p>MY ACCOUNT</p>
        <h1>My Profile</h1>
        <span>
          Manage your account and track your orders.
        </span>
      </div>

      <div className="profile-container">

        {/* PROFILE INFORMATION */}
        <div className="profile-card">
          <div className="profile-avatar">
            👤
          </div>

          <h2>
            {user?.name || "CampusCart User"}
          </h2>

          <p className="profile-email">
            {user?.email || "Email not available"}
          </p>

          <div className="profile-details">
            <div>
              <span>Name</span>
              <strong>
                {user?.name || "Not available"}
              </strong>
            </div>

            <div>
              <span>Email</span>
              <strong>
                {user?.email || "Not available"}
              </strong>
            </div>

            <div>
              <span>Account</span>
              <strong>Active</strong>
            </div>
          </div>

          <div className="profile-actions">
            <Link
              to="/wishlist"
              className="profile-action"
            >
              ❤️ Wishlist
            </Link>

            <Link
              to="/cart"
              className="profile-action"
            >
              🛒 My Cart
            </Link>

            <button
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>

        {/* ORDERS */}
        <div className="orders-section">
          <div className="orders-header">
            <div>
              <p>ORDER HISTORY</p>
              <h2>My Orders</h2>
            </div>

            <span className="order-count">
              {orders.length} Orders
            </span>
          </div>

          {orders.length === 0 ? (
            <div className="no-orders">
              <div className="no-orders-icon">
                📦
              </div>

              <h3>No Orders Yet</h3>

              <p>
                You haven't placed any orders yet.
              </p>

              <Link
                to="/products"
                className="primary-button"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div
                  className="order-card"
                  key={order.orderId}
                >
                  <div className="order-top">
                    <div>
                      <span>Order ID</span>
                      <strong>
                        {order.orderId}
                      </strong>
                    </div>

                    <span className="order-status">
                      {order.status || "Order Placed"}
                    </span>
                  </div>

                  <div className="order-date">
                    {order.date}
                  </div>

                  <div className="order-products">
                    {order.items?.map((item) => (
                      <div
                        className="order-product"
                        key={`${order.orderId}-${item.id}`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                        />

                        <div>
                          <strong>
                            {item.name}
                          </strong>

                          <span>
                            Qty: {item.quantity}
                          </span>
                        </div>

                        <strong>
                          ₹
                          {(
                            item.price *
                            item.quantity
                          ).toLocaleString("en-IN")}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="order-bottom">
                    <div>
                      <span>Payment</span>
                      <strong>
                        {order.paymentMethod}
                      </strong>
                    </div>

                    <div>
                      <span>Total</span>
                      <strong>
                        ₹
                        {order.total.toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

export default Profile;