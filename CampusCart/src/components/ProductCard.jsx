import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  return (
    <article className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} />

        <button
          className={
            isInWishlist(product.id)
              ? "wishlist-button active"
              : "wishlist-button"
          }
          onClick={() => toggleWishlist(product)}
          title="Wishlist"
        >
          {isInWishlist(product.id) ? "♥" : "♡"}
        </button>
      </div>

      <div className="product-content">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <div className="rating">
          ⭐ {product.rating}
        </div>

        <p className="product-price">
          ₹{product.price.toLocaleString("en-IN")}
        </p>

        <div className="product-actions">
          <Link
            to={`/products/${product.id}`}
            className="view-button"
          >
            View
          </Link>

          <button
            className="add-button"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;