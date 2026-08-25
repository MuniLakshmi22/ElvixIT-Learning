import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <p className="hero-label">WELCOME TO CAMPUSCART</p>

          <h1>
            Everything You Need for College,
            <span> All in One Place.</span>
          </h1>

          <p>
            Shop backpacks, stationery, electronics, hostel
            essentials and more—all designed for student life.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="primary-button">
              Shop Now
            </Link>

            <a href="#categories" className="secondary-button">
              Explore Categories
            </a>
          </div>
        </div>
      </section>

      <section id="categories" className="categories-section">
        <div className="section-heading">
          <p>SHOP BY CATEGORY</p>
          <h2>Everything for Student Life</h2>
        </div>

        <div className="category-grid">
          <Link to="/products?category=Stationery">
            ✏️
            <h3>Stationery</h3>
            <p>Notes, pens and study supplies</p>
          </Link>

          <Link to="/products?category=Electronics">
            💻
            <h3>Electronics</h3>
            <p>Useful gadgets for students</p>
          </Link>

          <Link to="/products?category=Hostel Essentials">
            🏠
            <h3>Hostel Essentials</h3>
            <p>Things you need for your room</p>
          </Link>

          <Link to="/products?category=Fashion">
            👕
            <h3>Fashion</h3>
            <p>Comfortable college wear</p>
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <p>FEATURED PRODUCTS</p>
          <h2>Student Favorites</h2>
        </div>

        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="center-button">
          <Link to="/products" className="primary-button">
            View All Products
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;