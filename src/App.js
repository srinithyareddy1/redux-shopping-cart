import React from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Redux Shopping Cart 🛒</h1>

      <div style={styles.content}>
        <div style={styles.products}>
          <ProductList />
        </div>

        <div style={styles.cart}>
          <Cart />
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    marginBottom: "30px",
  },
  content: {
    display: "flex",
    justifyContent: "space-between",
    gap: "40px",
  },
  products: {
    flex: 1,
  },
  cart: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    padding: "15px",
    borderRadius: "8px",
  },
};

export default App;