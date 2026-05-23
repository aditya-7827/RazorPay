import React, { useState, useEffect } from "react";
import axios from "axios";
import "./index.css";
import PaymentButton from "./PaymentButton";

const App = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/products/get-item")
      .then((response) => {
        setProduct(response.data.product);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching product:", error);
        setLoading(false);
      });
  }, []);

  const formatPrice = (amount, currency) => {
    try {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: currency || "INR",
        maximumFractionDigits: 0,
      }).format(amount / 100);
    } catch {
      return `${amount?.toLocaleString("en-IN")}`;
    }
  };

  if (loading) {
    return <div className="app">Loading...</div>;
  }

  if (!product) {
    return <div className="app">No product found</div>;
  }

  return (
    <div className="app">
      <div className="card">
        <div className="image-container">
          <img
            src="https://images.unsplash.com/photo-1616348436168-de43ad0db179"
            alt={product.title}
          />
        </div>

        <div className="card-content">
          <h2 className="title">{product.title}</h2>

          <p className="description">{product.description}</p>

          <div className="price">
            {formatPrice(
              product?.price?.amount ?? 0,
              product?.price?.currency
            )}
          </div>
            <PaymentButton />
        </div>
      </div>
    </div>
  );
};

export default App;