import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useWishlist } from "../context/WishlistContext";

function Wishlist() {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <section className="empty-page">
        <div>
          <div className="empty-icon">♡</div>
          <h1>Your Wishlist is Empty</h1>
          <p>Save products here for later.</p>

          <Link to="/products" className="primary-button">
            Explore Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="wishlist-page">
      <div className="page-heading">
        <p>SAVED PRODUCTS</p>
        <h1>My Wishlist</h1>
      </div>

      <div className="product-grid">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Wishlist;