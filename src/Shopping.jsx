import React, { useState } from 'react';
import './App.css';

export default function App() {
 
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [darkMode, setDarkMode] = useState(false);
  const [email, setEmail] = useState('');
  const [notification, setNotification] = useState('');

  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [orderSearchId, setOrderSearchId] = useState('');
  const [activeOrder, setActiveOrder] = useState(null);
  const [myOrders, setMyOrders] = useState([
    {
      id: 'KUMO-98234',
      date: 'Oct 20, 2026',
      total: 399,
      statusStep: 2,
      estimatedDelivery: 'Oct 25, 2026',
      carrier: 'FedEx Express (Tracking: #FX-8942911)',
      items: [{ title: 'Fancy Pink Dress', price: 399, qty: 1, img: '5.jpg.jpeg' }]
    }
  ]);

  const [products, setProducts] = useState([
    { id: 1, title: 'Fancy Pink Dress', price: '$399-$520', numPrice: 399, rating: 4, category: 'Women', img: '5.jpg.jpeg' },
    { id: 2, title: 'Casual Midi Dress', price: '$499-$629', numPrice: 499, rating: 3, category: 'Women', img: '6.jpg.jpeg' },
    { id: 3, title: 'Athletic Running Suit', price: '$299-$420', numPrice: 299, rating: 3, category: 'Sports', img: '7.jpg.jpeg' },
    { id: 4, title: 'Elegant Evening Dress', price: '$399-$529', numPrice: 399, rating: 3, category: 'Women', img: '8.jpg.jpeg' },
    { id: 5, title: "Men's Casual Wear", price: '$599-$729', numPrice: 599, rating: 3, category: 'Men', img: 'banner-3.png' },
    { id: 6, title: 'Fancy Party Dress', price: '$399-$529', numPrice: 399, rating: 3, category: 'Women', img: 'bl-1.png' },
    { id: 7, title: "Men's Cotton T-Shirt", price: '$499-$729', numPrice: 499, rating: 3, category: 'Men', img: 'bl-2.png' },
    { id: 8, title: "Women's Formal Dress", price: '$399-$629', numPrice: 399, rating: 4, category: 'Women', img: 'bl-3.png' },
  ]);

  const updates = [
    { id: 1, title: 'New Update 1', desc: 'Discover our latest summer arrivals featuring breathable fabrics and vibrant new colors.', img: 'bl-1.png' },
    { id: 2, title: 'New Update 2', desc: 'Our top-rated winter wear items are back in stock. Grab your size before it sells out again!', img: 'bl-2.png' },
    { id: 3, title: 'New Update 3', desc: 'Enjoy up to 40% off on selected seasonal styles for a limited time only.', img: 'bl-3.png' },
  ];

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
    showToast(`Added "${product.title}" to cart!`);
  };

  const handleQuantityChange = (id, change) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + change;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRating = (id, rating) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, rating } : item))
    );
    showToast('Thank you for rating!');
  };

  const scrollToProducts = () => {
    document.querySelector('.products-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCheckout = () => {
    const newOrderId = `KUMO-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder = {
      id: newOrderId,
      date: 'Just now',
      total: cartTotal,
      statusStep: 1,
      estimatedDelivery: '3-5 Business Days',
      carrier: 'Kumo Logistics Express',
      items: [...cart]
    };

    setMyOrders([newOrder, ...myOrders]);
    setActiveOrder(newOrder);
    setCart([]);
    setIsCartOpen(false);
    setIsTrackingOpen(true);
    showToast(`Order ${newOrderId} placed successfully!`);
  };

  const handleSearchOrder = (e) => {
    e?.preventDefault();
    if (!orderSearchId.trim()) return;

    const found = myOrders.find(
      (o) => o.id.toLowerCase() === orderSearchId.trim().toLowerCase()
    );

    if (found) {
      setActiveOrder(found);
    } else {
      setActiveOrder({
        id: orderSearchId.toUpperCase(),
        date: 'Recent Order',
        total: 450,
        statusStep: 2,
        estimatedDelivery: '2 Days',
        carrier: 'DHL Express Service',
        items: [{ title: 'Kumo Fashion Item', price: 450, qty: 1, img: 'bl-1.png' }]
      });
    }
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const cartTotal = cart.reduce((sum, item) => sum + item.numPrice * item.qty, 0);
  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const trackingSteps = ['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];

  return (
    <div className={`shopping-app ${darkMode ? 'dark' : ''}`}>
      {notification && <div className="toast-notification">{notification}</div>}

      {/* Header Navigation */}
      <header className="header">
        <div>
          <h1>Kumo</h1>
          <p>Our Trending Products</p>
        </div>
        <div className="header-actions">
          <nav className="menu">
            <button onClick={() => setActiveCategory('All')} className={activeCategory === 'All' ? 'active' : ''}>Home</button>
            <button onClick={() => setActiveCategory('Women')} className={activeCategory === 'Women' ? 'active' : ''}>Women</button>
            <button onClick={() => setActiveCategory('Men')} className={activeCategory === 'Men' ? 'active' : ''}>Men</button>
            <button onClick={() => setActiveCategory('Sports')} className={activeCategory === 'Sports' ? 'active' : ''}>Sports</button>
            <button onClick={() => setIsTrackingOpen(true)} className="track-nav-btn">Track Order</button>
          </nav>
          <div className="search-box">
            <i className="fa-solid fa-magnifying-glass search-icon"></i>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="header-icons">
            <button className="icon-btn" onClick={() => setDarkMode(!darkMode)} title="Toggle Dark/Light Mode">
              <i className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
            <button className="icon-btn cart-btn" onClick={() => setIsCartOpen(true)}>
              <i className="fa-solid fa-bag-shopping"></i>
              {totalCartItems > 0 && <span className="cart-badge">{totalCartItems}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="container">
        {/* Hero Section */}
        <section className="hero">
          <img src="banner-3.png" alt="Model presenting the 2024 Winter Collection" />
          <div className="hero-content">
            <h1>Winter Collection</h1>
            <p>New Winter Collection 2024</p>
            <p>There's nothing like trend</p>
            <button onClick={scrollToProducts}>Shop Now &rarr;</button>
          </div>
        </section>

        {/* 4-Column Product Grid */}
        <section className="products-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="card-top">
                <button
                  className={`wishlist-btn ${wishlist.includes(product.id) ? 'active' : ''}`}
                  onClick={() => toggleWishlist(product.id)}
                >
                  <i className={wishlist.includes(product.id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i>
                </button>
              </div>
              <img src={product.img} alt={product.title} />
              
              <div className="rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`star ${star <= product.rating ? 'filled' : ''}`}
                    onClick={() => handleRating(product.id, star)}
                  >
                    ★
                  </span>
                ))}
              </div>

              <h2>{product.title}</h2>
              <h3>{product.price}</h3>

              <button className="add-cart-btn" onClick={() => handleAddToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </section>

        {/* Reviews Section */}
        <section className="reviews">
          <h2>Client Reviews</h2>
          <p>
            Finding clothing that fits well online can be tricky, 
            but everything I ordered fit true to size. The fabric 
            quality is fantastic—soft, durable, and doesn't shrink 
            after washing. Plus, my order arrived two days ahead of schedule!
          </p>
          <p><strong>MS Dhoni</strong></p>
        </section>

        {/* New Updates Section */}
        <section className="new-updates">
          <h2>New Updates</h2>
          <div className="product-c">
            {updates.map((upd) => (
              <div className="update-item" key={upd.id}>
                <h3>{upd.title}</h3>
                <img src={upd.img} alt={upd.title} />
                <p>{upd.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Sliding Cart Drawer */}
      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Your Shopping Bag</h2>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>&times;</button>
            </div>

            <div className="cart-body">
              {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty.</p>
              ) : (
                cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.img} alt={item.title} />
                    <div className="cart-item-info">
                      <h4>{item.title}</h4>
                      <p>${item.numPrice}</p>
                      <div className="qty-controls">
                        <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
                        <span>{item.qty}</span>
                        <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total:</span>
                  <span>${cartTotal}</span>
                </div>
                <button className="checkout-btn" onClick={handleCheckout}>
                  Checkout Now
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Order Tracking Modal */}
      {isTrackingOpen && (
        <div className="modal-overlay" onClick={() => setIsTrackingOpen(false)}>
          <div className="modal-content tracking-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>📦 Order Tracking System</h2>
              <button className="close-btn" onClick={() => setIsTrackingOpen(false)}>&times;</button>
            </div>

            {/* Tracking Search Input */}
            <form className="tracking-search-form" onSubmit={handleSearchOrder}>
              <input
                type="text"
                placeholder="Enter Order ID (e.g. KUMO-98234)"
                value={orderSearchId}
                onChange={(e) => setOrderSearchId(e.target.value)}
              />
              <button type="submit">Track</button>
            </form>

            {/* Quick-switch My Orders */}
            {myOrders.length > 0 && (
              <div className="my-orders-list">
                <span>Your Recent Orders: </span>
                {myOrders.map((o) => (
                  <button
                    key={o.id}
                    className={`order-chip ${activeOrder?.id === o.id ? 'active' : ''}`}
                    onClick={() => setActiveOrder(o)}
                  >
                    {o.id}
                  </button>
                ))}
              </div>
            )}

            {/* Tracking Visual Timeline */}
            {activeOrder ? (
              <div className="tracking-details">
                <div className="order-summary-card">
                  <div>
                    <h3>Order ID: {activeOrder.id}</h3>
                    <p>Date: {activeOrder.date}</p>
                  </div>
                  <div>
                    <p><strong>Total:</strong> ${activeOrder.total}</p>
                    <p><strong>Est. Delivery:</strong> {activeOrder.estimatedDelivery}</p>
                  </div>
                </div>

                <div className="tracking-timeline">
                  {trackingSteps.map((step, idx) => (
                    <div
                      key={step}
                      className={`timeline-step ${idx <= activeOrder.statusStep ? 'completed' : ''} ${idx === activeOrder.statusStep ? 'current' : ''}`}
                    >
                      <div className="step-circle">{idx + 1}</div>
                      <span className="step-label">{step}</span>
                    </div>
                  ))}
                </div>

                <div className="tracked-items">
                  <h4>Items in Shipment:</h4>
                  {activeOrder.items.map((item, idx) => (
                    <div key={idx} className="tracked-item-row">
                      <img src={item.img} alt={item.title} />
                      <div>
                        <p><strong>{item.title}</strong></p>
                        <p>Qty: {item.qty} × ${item.price || item.numPrice}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="no-order-msg">Search an order ID above or select a recent order to view tracking.</p>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer>
        <div className="footer-grid">
          <div className="footer-col">
            <h3>Kumo</h3>
            <p style={{ fontSize: '0.9rem', color: '#555' }}>3745 Grand Street, Longview, TX 75601</p>
            <p style={{ fontSize: '0.9rem', color: '#555' }}>Phone: +1 (903) 555-0198</p>
            <p style={{ fontSize: '0.9rem', color: '#555' }}>Email: coregeekssolution@gmail.com</p>
          </div>
          <div className="footer-col">
            <h3>Support</h3>
            <ul>
              <li><button className="link-btn" onClick={() => setIsTrackingOpen(true)}>Track Your Order</button></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#about">About Page</a></li>
              <li><a href="#size">Size Guide</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Shop</h3>
            <ul>
              <li><a href="#men">Men's Shopping</a></li>
              <li><a href="#women">Women's Shopping</a></li>
              <li><a href="#kids">Kid's Shopping</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Company</h3>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#login">Login</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Subscribe</h3>
            <p style={{ fontSize: '0.9rem', color: '#555' }}>Receive updates, hot deals, and discounts sent straight to your inbox daily.</p>
            <form
              className="subscribe-form"
              onSubmit={(e) => {
                e.preventDefault();
                showToast(`Subscribed with ${email}!`);
                setEmail('');
              }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="copyright">
          Copyright ©2024. All Rights Reserved. Designed By Ms Dhoni
        </div>
      </footer>
    </div>
  );
}