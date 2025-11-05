import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // Load products from localStorage
    const savedProducts = JSON.parse(localStorage.getItem("products")) || [];
    const found = savedProducts.find((p) => p.id === parseInt(id));
    setProduct(found || null);
  }, [id]);

  // ⭐ Star rendering function
  const renderStars = (rating) => {
    const totalStars = 5;
    const filledStars = Math.round(Number(rating)); // make sure it's a number
    const stars = [];

    for (let i = 0; i < totalStars; i++) {
      stars.push(
        <span key={i} className={i < filledStars ? "star filled" : "star empty"}>
          ★
        </span>
      );
    }
    return stars;
  };

  if (!product) {
    return (
      <div className="details-container">
        <h2>❌ Product not found</h2>
        <Link to="/" className="back-btn">
          ⬅ Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="details-container">
      <div className="details-card">
        {product.img && (
          <img src={product.img} alt={product.name} className="details-image" />
        )}
        <h2>{product.name}</h2>

        <div className="details-info">
          <p>
            <b>Price:</b> ₱{Number(product.price).toLocaleString()}
          </p>
          <p>
            <b>Rating:</b>{" "}
            <span className="rating-stars">{renderStars(product.rating)}</span>
          </p>
          <p>
            <b>Category:</b> {product.category}
          </p>
          {product.specification && (
            <p>
              <b>Specifications:</b> {product.specification}
            </p>
          )}
          {product.description && (
            <p>
              <b>Description:</b> {product.description}
            </p>
          )}
          <p>
            <b>Available:</b> {product.avalabale}
          </p>
        </div>

        <Link to="/" className="back-btn">
          ⬅ Back to Products
        </Link>
      </div>
    </div>
  );
}

export default ProductDetails;
