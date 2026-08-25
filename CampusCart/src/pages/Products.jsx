import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import products from "../data/products";
import ProductList from "../components/ProductList";

function Products() {
  const [searchParams] = useSearchParams();

  const categoryFromURL = searchParams.get("category") || "All";

  const [category, setCategory] = useState(categoryFromURL);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [category, search, sort]);

  return (
    <section className="products-page">
      <div className="page-heading">
        <p>CAMPUSCART STORE</p>
        <h1>College Products</h1>
        <span>Find everything you need for campus life.</span>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Highest Rating</option>
        </select>
      </div>

      <ProductList products={filteredProducts} />
    </section>
  );
}

export default Products;