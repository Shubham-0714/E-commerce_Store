import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`http://localhost:5000/api/products/${id}`);
      const data = await res.json();
      setProduct(data);
    };

    fetchProduct();
  }, [id]);

  const addToCart = () => {
    const existing = JSON.parse(localStorage.getItem("cart")) || [];

    const alreadyInCart = existing.find((item) => item._id === product._id);

    if (!alreadyInCart) {
      existing.push(product);
      localStorage.setItem("cart", JSON.stringify(existing));
      alert("Added to cart");
    } else {
      alert("Already in cart");
    }
  };

  if (!product) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>{product.name}</h2>

      <img
        src={
              product.image
               ? `http://localhost:5000${product.image}`
               : "http://localhost:5000/uploads/default.png"
}
        alt={product.name}
        width="300"
      />

      <p>{product.description}</p>
      <h3>₹{product.price}</h3>

      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductPage;