import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Product.css";

function Product() {
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [cartMessage, setCartMessage] = useState("");

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    if (saved) {
      return JSON.parse(saved).map((p) => ({
        ...p,
        qty: 0,
        isCustom: p.isCustom || false,
      }));
    }
    return [];
  });

  const [cart, setCart] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    price: "",
    img: "",
    avalabale: "",
    description: "",
    specification: "",
    rating: "",
  });

  useEffect(() => {
    const productsToSave = products.map(({ qty, ...rest }) => rest);
    localStorage.setItem("products", JSON.stringify(productsToSave));
  }, [products]);

  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const filtered = products.filter(
    (p) => filter === "All" || p.category === filter
  );

  const addToCart = (product) => {
    if (product.qty === 0) {
      alert("Please select quantity before adding to cart!");
      return;
    }

    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: product.qty } : item
        )
      );
    } else {
      setCart([...cart, { ...product }]);
    }

    setCartMessage(`${product.name} added to cart!`);
    setTimeout(() => setCartMessage(""), 2000);
  };

  const increaseQty = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id
          ? {
              ...p,
              qty: Math.min((p.qty || 0) + 1, Number(p.avalabale) || Infinity),
            }
          : p
      )
    );
  };

  const decreaseQty = (id) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, qty: p.qty > 1 ? p.qty - 1 : 0 } : p
      )
    );
  };

  const addProduct = () => {
    if (!newProduct.name || !newProduct.category || !newProduct.price || !newProduct.avalabale) {
      alert("Please fill all fields!");
      return;
    }

    const newId =
      products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;

    const parsedRating = parseFloat(newProduct.rating);
    const validRating =
      !isNaN(parsedRating) && parsedRating >= 0 && parsedRating <= 5
        ? parsedRating
        : 0;

    const updated = [
      ...products,
      {
        id: newId,
        ...newProduct,
        qty: 0,
        rating: validRating,
        isCustom: true,
      },
    ];

    setProducts(updated);
    setNewProduct({
      name: "",
      category: "",
      price: "",
      img: "",
      avalabale: "",
      description: "",
      specification: "",
      rating: "",
    });
    setShowForm(false);
  };

  const removeProduct = (id) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
  };
const renderStars = (product) => {
  const fullStars = Math.floor(product.rating || 0);
  const halfStar = product.rating - fullStars >= 0.5;
  const stars = [];

  // Full stars (gold)
  for (let i = 0; i < fullStars; i++) {
    stars.push(<span key={i} className="star filled">★</span>);
  }

  // Half star (optional, gray if you want)
  if (halfStar) {
    stars.push(<span key="half" className="star empty">★</span>);
  }

  // Remaining empty stars (gray)
  while (stars.length < 5) {
    stars.push(<span key={stars.length} className="star empty">★</span>);
  }

  return stars;
};

  return (
    <div className="container">
      <h1>🛒 Product Management App</h1>

      <div className="top-buttons">
        <button className="toggle-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? "✖ Close Form" : "➕ Add Product"}
        </button>
        <button className="cart-btn" onClick={() => setShowCart(true)}>
          🛍️ View Cart ({cart.length})
        </button>
      </div>

      {cartMessage && <div className="toast-popup">{cartMessage}</div>}

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-btns" onClick={() => setShowForm(false)}>
              X
            </button>
            <h2>Add New Product</h2>
            <input
              type="text"
              placeholder="Name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Category"
              value={newProduct.category}
              onChange={(e) =>
                setNewProduct({ ...newProduct, category: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Price"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  price: parseFloat(e.target.value) || "",
                })
              }
            />
            <input
              type="number"
              placeholder="Rating (0–5)"
              value={newProduct.rating}
              onChange={(e) =>
                setNewProduct({ ...newProduct, rating: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Description"
              value={newProduct.description}
              onChange={(e) =>
                setNewProduct({ ...newProduct, description: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Specification"
              value={newProduct.specification}
              onChange={(e) =>
                setNewProduct({ ...newProduct, specification: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="Available"
              value={newProduct.avalabale}
              onChange={(e) =>
                setNewProduct({ ...newProduct, avalabale: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Image URL (optional)"
              value={newProduct.img}
              onChange={(e) =>
                setNewProduct({ ...newProduct, img: e.target.value })
              }
            />
            <button onClick={addProduct}>Add Product</button>
          </div>
        </div>
      )}

      <select
        className="filter-dropdown"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        {categories.map((cat) => (
          <option key={cat}>{cat}</option>
        ))}
      </select>

      <div className="product-list">
        {filtered.length === 0 ? (
          <p>No products available. Please add one.</p>
        ) : (
          filtered.map((p) => (
            <div className="card" key={p.id}>
              <button
                className="circle-close-btn"
                onClick={() => removeProduct(p.id)}
              >
                ✖
              </button>

              <Link
                to={`/details/${p.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                {p.img && <img src={p.img} alt={p.name} />}
                <h3>{p.name}</h3>
                <p>
                  <strong>Price:</strong> ₱{p.price.toLocaleString()}
                </p>
                <p className="category">Category: {p.category}</p>
                <p className="rating">
                  <strong>Rating:</strong> {renderStars(p)}
                </p>
              </Link>

              <p className="avalabale">Available: {p.avalabale}</p>
              {p.avalabale < 5 && <p className="low-stock">⚠️ Low Stock!</p>}
              <div className="qty-controls">
                <button onClick={() => decreaseQty(p.id)}>-</button>
                <span>{p.qty}</span>
                <button onClick={() => increaseQty(p.id)}>+</button>
              </div>
              <button className="add-btn" onClick={() => addToCart(p)}>
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>

      {showCart && (
        <div className="cart-popup">
          <div className="cart-content">
            <button className="close-btn" onClick={() => setShowCart(false)}>
              ✖
            </button>

            <button
              className="remove-button"
              onClick={() => {
                setCart([]);
                setProducts(products.map((p) => ({ ...p, qty: 0 })));
              }}
            >
              Clear Cart
            </button>

            <h2>🛍️ Your Cart</h2>
            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <div className="cart-items">
                <div className="cart-header">
                  <strong>Name</strong>
                  <strong>Qty</strong>
                  <strong>Price</strong>
                  <strong>Subtotal</strong>
                </div>
                <hr />

                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <span>{item.name}</span>
                    <span>{item.qty}</span>
                    <span>₱{item.price.toLocaleString()}</span>
                    <span>₱{(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}

                <hr />
                <div className="cart-total">
                  <strong>Total:</strong>
                  <strong>
                    ₱
                    {cart
                      .reduce((sum, item) => sum + item.price * item.qty, 0)
                      .toLocaleString()}
                  </strong>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Product;
