import { Link, useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  if (!product) {
    return (
      <section className="not-found">
        <h1>Product Not Found</h1>
        <Link to="/products" className="primary-button">
          Back to Products
        </Link>
      </section>
    );
  }

  return (
    <section className="details-page">
      <div className="details-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="details-content">
        <span className="product-category">
          {product.category}
        </span>

        <h1>{product.name}</h1>

        <div className="rating">
          ⭐ {product.rating}
        </div>

        <h2>
          ₹{product.price.toLocaleString("en-IN")}
        </h2>

        <p>{product.description}</p>

        <div className="details-actions">
          <button
            className="primary-button"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <button
            className="wishlist-large-button"
            onClick={() => toggleWishlist(product)}
          >
            {isInWishlist(product.id)
              ? "♥ Remove from Wishlist"
              : "♡ Add to Wishlist"}
          </button>
        </div>

        <Link to="/products" className="back-link">
          ← Continue Shopping
        </Link>
      </div>
    </section>
  );
}

export default ProductDetails;