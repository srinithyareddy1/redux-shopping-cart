import React from "react";
import products from "../data/product";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

const ProductList = () => {
  const dispatch = useDispatch();

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        Products
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "25px"
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              textAlign: "center",
              backgroundColor: "#fff"
            }}
          >
            <h3>{product.name}</h3>
            <p style={{ fontWeight: "bold", margin: "10px 0" }}>
              ₹{product.price}
            </p>

            <button
              onClick={() => dispatch(addToCart(product))}
              style={{
                padding: "8px 15px",
                borderRadius: "5px",
                border: "none",
                backgroundColor: "#007bff",
                color: "white",
                cursor: "pointer"
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;