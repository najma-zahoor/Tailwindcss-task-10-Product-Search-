import { useState, useMemo } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");


  const products = [
    "iPhone",
    "Samsung Galaxy S24",
    "MacBook Pro",
    "Dell XPS 15",
    "HP Pavilion",
    "Sony Headphones",
    "Apple Watch",
    "iPad Air",
    "Nike Shoes",
    "Adidas Sneakers",
    "Smart TV"
  ];

  // useMemo for performance optimization
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="container">
      <h1>Product Search</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      <div className="list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item, index) => (
            <p key={index} className="item">
              {item}
            </p>
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>
    </div>
  );
}

export default App;