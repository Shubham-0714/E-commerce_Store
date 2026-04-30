import React, { useState } from "react";

function CheckoutPage() {
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");

  const placeOrder = async () => {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    // ✅ Check cart
    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    // ✅ Check inputs
    if (!address || !city) {
      alert("Please enter address and city");
      return;
    }

    const orderItems = cartItems.map((item) => ({
      name: item.name,
      qty: 1,
      image: item.image && item.image !== ""
             ? item.image
             : "/uploads/default.png",
      price: item.price,
      product: item._id,
    }));

    const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

    const token = localStorage.getItem("token");

    // ✅ Check token
    if (!token) {
      alert("User not logged in. Please add token.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          orderItems,
          shippingAddress: {
            address,
            city,
            postalCode: "250001",
            country: "India",
          },
          totalPrice,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Order placed successfully ✅");
        localStorage.removeItem("cart");
      } else {
        console.log("BACKEND ERROR:", data);
        alert(data.message || "Error creating order");
      }
    } catch (error) {
      console.log("FETCH ERROR:", error);
      alert("Server error");
    }
  };

  return (
    <div>
      <h2>Checkout</h2>

      <input
        type="text"
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <br />

      <input
        type="text"
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <br />

      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}

export default CheckoutPage;