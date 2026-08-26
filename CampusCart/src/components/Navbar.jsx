import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          Campus<span>Cart</span>
        </Link>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/products" onClick={closeMenu}>
            Products
          </NavLink>

          <NavLink to="/wishlist" onClick={closeMenu}>
            ❤️ Wishlist ({wishlist.length})
          </NavLink>

          <NavLink to="/cart" onClick={closeMenu}>
            🛒 Cart ({cartCount})
          </NavLink>

          <NavLink to="/profile" onClick={closeMenu}>
            👤 Profile
          </NavLink>

          {user ? (
            <button
              className="logout-button"
              onClick={() => {
                logout();
                closeMenu();
              }}
            >
              Logout
            </button>
          ) : (
            <NavLink to="/signin" onClick={closeMenu}>
              Sign In
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;