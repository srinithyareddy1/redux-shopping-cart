import React from "react";
import { useSelector } from "react-redux";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div style={{ padding: "30px", marginTop: "40px" }}>
      <h2 style={{ textAlign: "center" }}>Cart</h2>

      {cartItems.length === 0 ? (
        <p style={{ textAlign: "center" }}>Cart is empty</p>
      ) : (
        <div style={{ maxWidth: "500px", margin: "0 auto" }}>
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #ddd",
                padding: "10px 0"
              }}
            >
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))}

          <h3 style={{ textAlign: "right", marginTop: "20px" }}>
            Total: ₹{total}
          </h3>
        </div>
      )}
    </div>
  );
};

export default Cart;