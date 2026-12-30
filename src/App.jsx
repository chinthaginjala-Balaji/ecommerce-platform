
import { useEffect, useState } from "react";
import "./App.css";

const defaultProducts = [
  {
    id: 1,
    name: "Classic White Sneakers",
    category: "Shoes",
    price: 1499,
    oldPrice: 1999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    description: "Comfortable everyday sneakers with a modern design."
  },
  {
    id: 2,
    name: "Elegant Handbag",
    category: "Accessories",
    price: 1299,
    oldPrice: 1799,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
    description: "A stylish handbag suitable for everyday use."
  },
  {
    id: 3,
    name: "Casual T-Shirt",
    category: "Fashion",
    price: 599,
    oldPrice: 899,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700",
    description: "A simple and comfortable casual T-shirt."
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Electronics",
    price: 2499,
    oldPrice: 3299,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    description: "A modern watch with a clean and elegant look."
  },
  {
    id: 5,
    name: "Stylish Sunglasses",
    category: "Accessories",
    price: 799,
    oldPrice: 1199,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
    description: "Trendy sunglasses for everyday styling."
  },
  {
    id: 6,
    name: "Running Shoes",
    category: "Shoes",
    price: 1899,
    oldPrice: 2499,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700",
    description: "Lightweight shoes designed for daily activity."
  },
  {
    id: 7,
    name: "Denim Jacket",
    category: "Fashion",
    price: 1799,
    oldPrice: 2299,
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=700",
    description: "A versatile denim jacket for casual outfits."
  },
  {
    id: 8,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2199,
    oldPrice: 2999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    description: "Wireless headphones for music and entertainment."
  }
];

function App() {
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("stylehub-products");
      return saved ? JSON.parse(saved) : defaultProducts;
    } catch {
      return defaultProducts;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("stylehub-cart")) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(
    localStorage.getItem("stylehub-user") || ""
  );

  const [form, setForm] = useState({
    name: "",
    category: "Fashion",
    price: "",
    oldPrice: "",
    image: "",
    description: ""
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("stylehub-products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("stylehub-cart", JSON.stringify(cart));
  }, [cart]);

  const categories = [
    "All",
    "Fashion",
    "Shoes",
    "Accessories",
    "Electronics"
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });

    alert("Product added to cart!");
  };

  const increaseQuantity = (id) => {
    setCart((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((previous) => previous.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const checkout = () => {
    if (!cart.length) {
      alert("Your cart is empty!");
      return;
    }

    alert("Demo checkout completed! No real payment was made.");
    setCart([]);
    setShowCart(false);
  };

  const handleProductSubmit = (event) => {
    event.preventDefault();

    if (!form.name || !form.price || !form.image) {
      alert("Please fill product name, price and image URL.");
      return;
    }

    const productData = {
      ...form,
      price: Number(form.price),
      oldPrice: Number(form.oldPrice || form.price),
      id: editingId || Date.now(),
      description: form.description || "Discover this product at StyleHub."
    };

    if (editingId) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editingId ? productData : product
        )
      );
      alert("Product updated!");
    } else {
      setProducts((previous) => [...previous, productData]);
      alert("Product added!");
    }

    resetForm();
  };

  const resetForm = () => {
    setForm({
      name: "",
      category: "Fashion",
      price: "",
      oldPrice: "",
      image: "",
      description: ""
    });
    setEditingId(null);
  };

  const editProduct = (product) => {
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      oldPrice: product.oldPrice,
      image: product.image,
      description: product.description
    });
    setEditingId(product.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteProduct = (id) => {
    if (window.confirm("Delete this product?")) {
      setProducts((previous) =>
        previous.filter((product) => product.id !== id)
      );
      setCart((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  const handleAuth = (event) => {
    event.preventDefault();

    const name = event.target.elements.username.value.trim();

    if (!name) return;

    localStorage.setItem("stylehub-user", name);
    setUser(name);
    setShowAuth(false);
    alert(`Welcome to StyleHub, ${name}!`);
  };

  const logout = () => {
    localStorage.removeItem("stylehub-user");
    setUser("");
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Style<span>Hub</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#categories">Categories</a>
        </div>

        <div className="nav-actions">
          <button
            className="nav-button"
            onClick={() => setShowAdmin(!showAdmin)}
          >
            Admin
          </button>

          <button
            className="nav-button"
            onClick={() => {
              setAuthMode("login");
              setShowAuth(true);
            }}
          >
            {user ? `Hi, ${user}` : "Login"}
          </button>

          {user && (
            <button className="nav-button" onClick={logout}>
              Logout
            </button>
          )}

          <button
            className="cart-button"
            onClick={() => setShowCart(true)}
          >
            🛒 Cart ({cartCount})
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-small">WELCOME TO STYLEHUB</p>
          <h1>Discover Your <span>Style.</span></h1>
          <p>
            Explore our collection of fashion, accessories,
            shoes and electronics.
          </p>
          <a href="#products" className="shop-button">
            Shop Now →
          </a>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section" id="categories">
        <h2>Shop By Category</h2>
        <p>Find what you love</p>

        <div className="category-list">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "category active" : "category"}
              onClick={() => {
                setCategory(item);
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <h2>Featured Products</h2>
            <p>Choose your favourite products</p>
          </div>

          <input
            className="search-input"
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div
                className="product-image"
                onClick={() => setSelectedProduct(product)}
              >
                <img src={product.image} alt={product.name} />
                <span className="product-tag">Special</span>
              </div>

              <div className="product-info">
                <p className="product-category">{product.category}</p>

                <h3
                  onClick={() => setSelectedProduct(product)}
                  className="clickable-title"
                >
                  {product.name}
                </h3>

                <div className="price">
                  <strong>₹{product.price}</strong>
                  <del>₹{product.oldPrice}</del>
                </div>

                <button
                  className="add-button"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart +
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="no-products">No products found.</p>
        )}
      </section>

      {/* ADMIN DASHBOARD */}
      {showAdmin && (
        <section className="admin-section">
          <div className="admin-header">
            <div>
              <h2>Admin Dashboard</h2>
              <p>Manage your StyleHub products</p>
            </div>

            <button className="close-button" onClick={() => {
              setShowAdmin(false);
              resetForm();
            }}>
              Close ✕
            </button>
          </div>

          <div className="admin-stats">
            <div className="stat-card">
              <h3>{products.length}</h3>
              <p>Total Products</p>
            </div>

            <div className="stat-card">
              <h3>{cartCount}</h3>
              <p>Cart Items</p>
            </div>

            <div className="stat-card">
              <h3>₹{cartTotal}</h3>
              <p>Cart Value</p>
            </div>
          </div>

          <form className="admin-form" onSubmit={handleProductSubmit}>
            <h3>{editingId ? "Edit Product" : "Add New Product"}</h3>

            <input
              placeholder="Product name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />

            <select
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
            >
              {categories.filter((item) => item !== "All").map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Price"
              min="0"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />

            <input
              type="number"
              placeholder="Old price"
              min="0"
              value={form.oldPrice}
              onChange={(e) =>
                setForm({ ...form, oldPrice: e.target.value })
              }
            />

            <input
              placeholder="Image URL"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              required
            />

            <textarea
              placeholder="Product description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <button className="add-button" type="submit">
              {editingId ? "Update Product" : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-button"
                onClick={resetForm}
              >
                Cancel Editing
              </button>
            )}
          </form>

          <h3 className="manage-title">Manage Products</h3>

          <div className="admin-product-list">
            {products.map((product) => (
              <div className="admin-product" key={product.id}>
                <img src={product.image} alt={product.name} />

                <div className="admin-product-info">
                  <strong>{product.name}</strong>
                  <span>₹{product.price}</span>
                </div>

                <button
                  className="edit-button"
                  onClick={() => editProduct(product)}
                >
                  Edit
                </button>

                <button
                  className="remove-button"
                  onClick={() => deleteProduct(product.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PRODUCT DETAILS */}
      {selectedProduct && (
        <div
          className="details-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="details-card"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="details-close"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>

            <img src={selectedProduct.image} alt={selectedProduct.name} />

            <div className="details-info">
              <p className="product-category">
                {selectedProduct.category}
              </p>

              <h2>{selectedProduct.name}</h2>

              <div className="price">
                <strong>₹{selectedProduct.price}</strong>
                <del>₹{selectedProduct.oldPrice}</del>
              </div>

              <p>{selectedProduct.description}</p>

              <button
                className="add-button"
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                Add to Cart
              </button>

              <button
                className="back-button"
                onClick={() => setSelectedProduct(null)}
              >
                Back to Shopping
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CART */}
      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cart-heading">
              <h2>Your Shopping Cart</h2>
              <button onClick={() => setShowCart(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is empty 🛒</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p>₹{item.price}</p>

                      <div className="quantity">
                        <button onClick={() => decreaseQuantity(item.id)}>
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => increaseQuantity(item.id)}>
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      className="remove-button"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}

                <div className="cart-total">
                  <h3>Total: ₹{cartTotal}</h3>
                  <button className="checkout-button" onClick={checkout}>
                    Checkout Demo
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* LOGIN / REGISTER */}
      {showAuth && (
        <div className="auth-overlay" onClick={() => setShowAuth(false)}>
          <div className="auth-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="details-close"
              onClick={() => setShowAuth(false)}
            >
              ✕
            </button>

            <h2>{authMode === "login" ? "Welcome Back" : "Create Account"}</h2>
            <p>Continue your shopping with StyleHub</p>

            <form onSubmit={handleAuth}>
              <input
                name="username"
                placeholder="Enter your name"
                required
              />

              <input
                type="email"
                placeholder="Email address (optional)"
              />

              <input
                type="password"
                placeholder="Password (demo only)"
              />

              <button type="submit" className="add-button">
                {authMode === "login" ? "Login" : "Register"}
              </button>
            </form>

            <p className="auth-switch">
              {authMode === "login"
                ? "New to StyleHub? "
                : "Already have an account? "}

              <button
                onClick={() =>
                  setAuthMode(authMode === "login" ? "register" : "login")
                }
              >
                {authMode === "login" ? "Register" : "Login"}
              </button>
            </p>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <h2>StyleHub</h2>
        <p>Your style. Your choice. Your shopping destination.</p>
        <p>© 2026 StyleHub. Frontend Demo Project.</p>
      </footer>
    </div>
  );
}

export default App;
