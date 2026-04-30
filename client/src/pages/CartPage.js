import React, { useEffect, useState } from "react";

function CartPage() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(items);
  }, []);

  const removeItem = (id) => {
    const updated = cartItems.filter((item) => item._id !== id);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <div>
      <h2>Cart</h2>

      {cartItems.length === 0 && <p>Cart is empty</p>}

      {cartItems.map((item) => (
        <div
          key={item._id}
          style={{ border: "1px solid black", margin: "10px", padding: "10px" }}
        >
          <img
            src={`http://localhost:5000${item.image}`}
            alt={item.name}
            width="100"
          />
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>

          <button onClick={() => removeItem(item._id)}>Remove</button>
        </div>
      ))}

      {cartItems.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <a href="/checkout">
            <button>Proceed to Checkout</button>
          </a>
        </div>
      )}
    </div>
  );
}

export default CartPage;