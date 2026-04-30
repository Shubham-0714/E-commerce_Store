import React, { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts();
      setProducts(data);
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <h2>Products</h2>

      {products.map((product) => (
        <Link
          key={product._id}
          to={`/product/${product._id}`}
          style={{ textDecoration: "none", color: "black" }}
        >
          <div
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px",
              width: "200px",
            }}
          >
            <img
              src={
                    product.image
                       ? `http://localhost:5000${product.image}`
                     : "http://localhost:5000/uploads/default.png"
}
              alt={product.name}
              width="150"
            />

            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default Home;