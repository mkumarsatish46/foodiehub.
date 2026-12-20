
import { useEffect, useMemo, useState } from 'react';
import './App.css';

const foods = [
  { id: 1, name: 'Chicken Biryani', category: 'Biryani', price: 249, rating: 4.8, time: '25 min', emoji: '🍛', image: 'https://shariefbhai.com/cdn/shop/files/Chicken_Dum_Biryani.jpg?v=1784568385&width=3840' },
  { id: 2, name: 'Cheese Pizza', category: 'Pizza', price: 299, rating: 4.7, time: '20 min', emoji: '🍕', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600' },
  { id: 3, name: 'Classic Burger', category: 'Burger', price: 179, rating: 4.6, time: '15 min', emoji: '🍔', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600' },
  { id: 4, name: 'Chocolate Cake', category: 'Desserts', price: 149, rating: 4.9, time: '15 min', emoji: '🍰', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600' },
  { id: 5, name: 'Masala Dosa', category: 'South Indian', price: 99, rating: 4.5, time: '15 min', emoji: '🥞', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600' },
  { id: 6, name: 'French Fries', category: 'Snacks', price: 119, rating: 4.4, time: '10 min', emoji: '🍟', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600' },
  { id: 7, name: 'Paneer Pizza', category: 'Pizza', price: 279, rating: 4.6, time: '25 min', emoji: '🍕', image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600' },
  { id: 8, name: 'Veg Burger', category: 'Burger', price: 139, rating: 4.3, time: '15 min', emoji: '🍔', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600' },
  { id: 9, name: 'Gulab Jamun', category: 'Desserts', price: 89, rating: 4.8, time: '10 min', emoji: '🍮', image:'https://media.istockphoto.com/id/1188000786/photo/gulab-jamun-in-bowl-on-wooden-background-indian-dessert-or-sweet-dish.jpg?s=612x612&w=0&k=20&c=FICjdgqO7rk2Kt4zpsP1bvr_Wa3mDphyd-Y48-MHo8w=' },
  { id: 10, name: 'Paneer Biryani', category: 'Biryani', price: 219, rating: 4.5, time: '25 min', emoji: '🍛', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600' },
  { id: 11, name: 'Veg Sandwich', category: 'Snacks', price: 129, rating: 4.4, time: '12 min', emoji: '🥪', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600' },
  { id: 12, name: 'Idli Sambar', category: 'South Indian', price: 79, rating: 4.6, time: '12 min', emoji: '🥘', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600' }
];

const categories = [
  { name: 'All', icon: '🍽️' },
  { name: 'Biryani', icon: '🍛' },
  { name: 'Pizza', icon: '🍕' },
  { name: 'Burger', icon: '🍔' },
  { name: 'Desserts', icon: '🍰' },
  { name: 'South Indian', icon: '🥞' },
  { name: 'Snacks', icon: '🍟' }
];

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [page, setPage] = useState('home');
  const [users, setUsers] = useState(() => readStorage('foodiehub-users', []));
  const [currentUser, setCurrentUser] = useState(() => readStorage('foodiehub-current-user', null));
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [authError, setAuthError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('popular');
  const [cart, setCart] = useState(() => {
    const user = readStorage('foodiehub-current-user', null);
    return user ? readStorage(`foodiehub-cart-${user.email}`, []) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const user = readStorage('foodiehub-current-user', null);
    return user ? readStorage(`foodiehub-wishlist-${user.email}`, []) : [];
  });
  const [coupon, setCoupon] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [couponMessage, setCouponMessage] = useState('');
  const [toast, setToast] = useState('');
  const [order, setOrder] = useState(null);
  const [orders, setOrders] = useState(() => {
    const user = readStorage('foodiehub-current-user', null);
    return user ? readStorage(`foodiehub-orders-${user.email}`, []) : [];
  });
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
    payment: 'Cash on Delivery'
  });

  useEffect(() => {
    if (currentUser) localStorage.setItem(`foodiehub-cart-${currentUser.email}`, JSON.stringify(cart));
  }, [cart, currentUser]);

  useEffect(() => {
    if (currentUser) localStorage.setItem(`foodiehub-wishlist-${currentUser.email}`, JSON.stringify(wishlist));
  }, [wishlist, currentUser]);

  useEffect(() => {
    if (currentUser) localStorage.setItem(`foodiehub-orders-${currentUser.email}`, JSON.stringify(orders));
  }, [orders, currentUser]);

  useEffect(() => {
    localStorage.setItem('foodiehub-users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) localStorage.setItem('foodiehub-current-user', JSON.stringify(currentUser));
    else localStorage.removeItem('foodiehub-current-user');
  }, [currentUser]);

  const requireLogin = (target) => {
    if (!currentUser) {
      setAuthMode('login');
      setAuthError('Please login to continue.');
      setPage('auth');
      return false;
    }
    setPage(target);
    return true;
  };

  const handleSignup = (event) => {
    event.preventDefault();
    setAuthError('');
    const email = authForm.email.trim().toLowerCase();
    if (!authForm.name.trim() || !email || !authForm.password) {
      setAuthError('Please fill in all required fields.');
      return;
    }
    if (authForm.password.length < 6) {
      setAuthError('Password must contain at least 6 characters.');
      return;
    }
    if (authForm.password !== authForm.confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    if (users.some(user => user.email === email)) {
      setAuthError('An account with this email already exists. Please login.');
      return;
    }
    const newUser = { name: authForm.name.trim(), email, password: authForm.password };
    setUsers(previous => [...previous, newUser]);
    setCurrentUser({ name: newUser.name, email: newUser.email });
    setCart(readStorage(`foodiehub-cart-${email}`, []));
    setWishlist(readStorage(`foodiehub-wishlist-${email}`, []));
    setOrders(readStorage(`foodiehub-orders-${email}`, []));
    setCustomer(previous => ({ ...previous, name: newUser.name }));
    setAuthForm({ name: '', email: '', password: '', confirmPassword: '' });
    setPage('home');
    showToast(`Welcome to FoodieHub, ${newUser.name}!`);
  };

  const handleLogin = (event) => {
    event.preventDefault();
    setAuthError('');
    const email = authForm.email.trim().toLowerCase();
    const user = users.find(item => item.email === email && item.password === authForm.password);
    if (!user) {
      setAuthError('Invalid email or password. Please try again.');
      return;
    }
    setCurrentUser({ name: user.name, email: user.email });
    setCart(readStorage(`foodiehub-cart-${email}`, []));
    setWishlist(readStorage(`foodiehub-wishlist-${email}`, []));
    setOrders(readStorage(`foodiehub-orders-${email}`, []));
    setCustomer(previous => ({ ...previous, name: user.name }));
    setAuthForm({ name: '', email: '', password: '', confirmPassword: '' });
    setPage('home');
    showToast(`Welcome back, ${user.name}!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCart([]);
    setWishlist([]);
    setOrders([]);
    setOrder(null);
    setPage('home');
    showToast('You have been logged out.');
  };

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2500);
  };

  const filteredFoods = useMemo(() => {
    let result = foods.filter(food => {
      const categoryMatch =
        selectedCategory === 'All' || food.category === selectedCategory;

      const searchMatch =
        `${food.name} ${food.category}`.toLowerCase().includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });

    if (sort === 'low') result.sort((a, b) => a.price - b.price);
    if (sort === 'high') result.sort((a, b) => b.price - a.price);
    if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [selectedCategory, search, sort]);

  const addToCart = (food) => {
    if (!currentUser) { requireLogin('cart'); return; }
    setCart(previous => {
      const existing = previous.find(item => item.id === food.id);

      return existing
        ? previous.map(item =>
            item.id === food.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...previous, { ...food, quantity: 1 }];
    });

    showToast(`${food.name} added to cart!`);
  };

  const updateQuantity = (id, change) => {
    setCart(previous =>
      previous
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter(item => item.quantity > 0)
    );
    setDiscountApplied(false);
  };

  const removeFromCart = (id) => {
    setCart(previous => previous.filter(item => item.id !== id));
    setDiscountApplied(false);
    showToast('Item removed from cart');
  };

  const toggleWishlist = (id) => {
    if (!currentUser) { requireLogin('wishlist'); return; }
    const exists = wishlist.includes(id);

    setWishlist(previous =>
      exists ? previous.filter(item => item !== id) : [...previous, id]
    );

    showToast(exists ? 'Removed from favourites' : 'Added to favourites ❤️');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = cart.length ? 30 : 0;
  const discount = discountApplied ? Math.round(subtotal * 0.10) : 0;
  const total = subtotal + deliveryFee - discount;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'FOODIE10' && subtotal >= 200) {
      setDiscountApplied(true);
      setCouponMessage('Success! 10% discount applied.');
    } else {
      setDiscountApplied(false);
      setCouponMessage('Use FOODIE10 on orders of ₹200 or more.');
    }
  };

  const placeOrder = (event) => {
    event.preventDefault();

    if (!cart.length) return;

    const newOrder = {
      id: `FH${Date.now().toString().slice(-8)}`,
      customer: { ...customer, name: customer.name || currentUser.name },
      userEmail: currentUser.email,
      items: [...cart],
      total,
      date: new Date().toLocaleString(),
      status: 'Order Placed'
    };

    setOrders(previous => [newOrder, ...previous]);
    setOrder(newOrder);
    setCart([]);
    setCoupon('');
    setDiscountApplied(false);
    setPage('success');
  };

  const goHome = () => {
    setPage('home');
    setSelectedCategory('All');
  };

  const navLink = (target, label) => (
    <button
      className={`nav-link ${page === target ? 'active' : ''}`}
      onClick={() => setPage(target)}
    >
      {label}
    </button>
  );

  const FoodCard = ({ food }) => (
    <div className="col-sm-6 col-lg-4">
      <div className="food-card">
        <div className="food-image-wrap">
          <img src={food.image} alt={food.name} loading="lazy" />
          <span className="food-time">
            <i className="bi bi-clock me-1"></i>{food.time}
          </span>
          <button
            className={`wishlist-btn ${wishlist.includes(food.id) ? 'liked' : ''}`}
            onClick={() => toggleWishlist(food.id)}
            aria-label="Toggle favourite"
          >
            <i className={`bi ${wishlist.includes(food.id) ? 'bi-heart-fill' : 'bi-heart'}`}></i>
          </button>
        </div>

        <div className="food-card-body">
          <div className="d-flex justify-content-between align-items-center">
            <h5>{food.name}</h5>
            <span className="rating">
              <i className="bi bi-star-fill"></i> {food.rating}
            </span>
          </div>

          <p className="food-category">{food.category}</p>

          <div className="d-flex justify-content-between align-items-center">
            <h5 className="food-price mb-0">₹{food.price}</h5>
            {cart.some(item => item.id === food.id) ? (
  <div className="home-quantity-control">
    <button onClick={() => updateQuantity(food.id, -1)}>−</button>

    <span>
      {cart.find(item => item.id === food.id)?.quantity}
    </span>

    <button onClick={() => updateQuantity(food.id, 1)}>+</button>
  </div>
) : (
  <button className="add-button" onClick={() => addToCart(food)}>
    <i className="bi bi-plus-lg me-1"></i>Add
  </button>
)}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm">
        <div className="container py-2">
          <button className="navbar-brand fw-bold fs-3 border-0 bg-transparent" onClick={goHome}>
            <span className="brand-color">Foodie</span>Hub.
          </button>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <div className="navbar-nav mx-auto gap-lg-3">
              {navLink('home', 'Home')}
              {navLink('home', 'Menu')}
              <button className={`nav-link ${page === 'wishlist' ? 'active' : ''}`} onClick={() => requireLogin('wishlist')}>Favourites</button>
              <button className={`nav-link ${page === 'orders' ? 'active' : ''}`} onClick={() => requireLogin('orders')}>My Orders</button>
            </div>

            <div className="d-flex align-items-center gap-2 flex-wrap">
              <button className="btn cart-button" onClick={() => requireLogin('cart')}>
                <i className="bi bi-bag me-2"></i>Cart ({cartCount})
              </button>
              {currentUser ? (
                <>
                  <span className="small fw-semibold text-nowrap">Hi, {currentUser.name.split(' ')[0]}</span>
                  <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>Logout</button>
                </>
              ) : (
                <button className="btn primary-button btn-sm" onClick={() => { setAuthMode('login'); setAuthError(''); setPage('auth'); }}>Login / Signup</button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {page === 'auth' && (
        <section className="container py-5 min-page">
          <div className="auth-card mx-auto">
            <div className="text-center mb-4">
              <span className="brand-color fw-bold">WELCOME TO FOODIEHUB</span>
              <h2 className="fw-bold mt-2">{authMode === 'login' ? 'Login to your account' : 'Create your account'}</h2>
              <p className="text-muted">{authMode === 'login' ? 'Sign in to order your favourite food.' : 'Join us for delicious moments.'}</p>
            </div>
            <div className="auth-tabs mb-4">
              <button className={authMode === 'login' ? 'active' : ''} onClick={() => { setAuthMode('login'); setAuthError(''); }}>Login</button>
              <button className={authMode === 'signup' ? 'active' : ''} onClick={() => { setAuthMode('signup'); setAuthError(''); }}>Sign Up</button>
            </div>
            <form onSubmit={authMode === 'login' ? handleLogin : handleSignup}>
              {authMode === 'signup' && <>
                <label className="form-label">Full Name</label>
                <input className="form-control mb-3" required value={authForm.name} onChange={e => setAuthForm({ ...authForm, name: e.target.value })} placeholder="Enter your full name" />
              </>}
              <label className="form-label">Email Address</label>
              <input className="form-control mb-3" type="email" required value={authForm.email} onChange={e => setAuthForm({ ...authForm, email: e.target.value })} placeholder="you@example.com" />
              <label className="form-label">Password</label>
              <input className="form-control mb-3" type="password" minLength="6" required value={authForm.password} onChange={e => setAuthForm({ ...authForm, password: e.target.value })} placeholder="At least 6 characters" />
              {authMode === 'signup' && <>
                <label className="form-label">Confirm Password</label>
                <input className="form-control mb-3" type="password" required value={authForm.confirmPassword} onChange={e => setAuthForm({ ...authForm, confirmPassword: e.target.value })} placeholder="Re-enter your password" />
              </>}
              {authError && <div className="alert alert-danger py-2" role="alert">{authError}</div>}
              <button className="btn primary-button w-100 mt-2" type="submit">{authMode === 'login' ? 'Login' : 'Create Account'}</button>
            </form>
            <p className="text-center text-muted small mt-4 mb-0">
              {authMode === 'login' ? "Don't have an account? " : 'Already registered? '}
              <button className="auth-switch" onClick={() => { setAuthMode(authMode === 'login' ? 'signup' : 'login'); setAuthError(''); }}>{authMode === 'login' ? 'Sign up' : 'Login'}</button>
            </p>
          </div>
        </section>
      )}

      {page === 'home' && (
        <>
          <section className="hero-section" id="home">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <span className="hero-tag">
                    <i className="bi bi-stars me-2"></i>Fresh food, happy moments
                  </span>

                  <h1 className="hero-title mt-4">
                    Your Favorite Food,
                    <span className="brand-color"> Delivered</span>
                    <br /> With Love.
                  </h1>

                  <p className="hero-description mt-3">
                    Discover delicious meals, explore new flavours and
                    get your favourites delivered right to your doorstep.
                  </p>

                  <button
                    className="btn primary-button mt-3"
                    onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Explore Menu <i className="bi bi-arrow-right ms-2"></i>
                  </button>

                  <div className="hero-stats mt-5 d-flex gap-4">
                    <div><h4>12+</h4><small>Food Items</small></div>
                    <div><h4>6</h4><small>Categories</small></div>
                    <div><h4>4.9★</h4><small>Top Rating</small></div>
                  </div>
                </div>

                <div className="col-lg-6 text-center mt-5 mt-lg-0">
                  <img
                    className="hero-image"
                    src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
                    alt="Delicious food platter"
                  />
                  <div className="floating-card">
                    <span>⭐ 4.9/5</span>
                    <small>Customer favourite</small>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="container py-5" id="menu">
            <div className="section-heading">
              <span>EXPLORE</span>
              <h2>Browse By Category</h2>
              <p>Find something delicious for every craving.</p>
            </div>

            <div className="category-list">
              {categories.map(category => (
                <button
                  key={category.name}
                  className={`category-button ${selectedCategory === category.name ? 'selected' : ''}`}
                  onClick={() => setSelectedCategory(category.name)}
                >
                  <span>{category.icon}</span>{category.name}
                </button>
              ))}
            </div>
          </section>

          <section className="menu-section py-5">
            <div className="container">
              <div className="section-heading">
                <span>OUR MENU</span>
                <h2>Delicious Dishes</h2>
                <p>Freshly prepared meals you'll absolutely love.</p>
              </div>

              <div className="menu-controls mb-4">
                <div className="search-box">
                  <i className="bi bi-search"></i>
                  <input
                    placeholder="Search food or category..."
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                  />
                  {search && (
                    <button onClick={() => setSearch('')} aria-label="Clear search">×</button>
                  )}
                </div>

                <select
                  className="form-select sort-select"
                  value={sort}
                  onChange={event => setSort(event.target.value)}
                >
                  <option value="popular">Sort: Recommended</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

              <p className="text-muted small mb-3">
                Showing {filteredFoods.length} dishes
              </p>

              <div className="row g-4">
                {filteredFoods.length ? (
                  filteredFoods.map(food => <FoodCard key={food.id} food={food} />)
                ) : (
                  <div className="text-center py-5">
                    <i className="bi bi-search fs-1 brand-color"></i>
                    <h4 className="mt-3">No dishes found</h4>
                    <p>Try another search or category.</p>
                    <button
                      className="btn primary-button"
                      onClick={() => { setSearch(''); setSelectedCategory('All'); }}
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="container py-5 text-center" id="about">
            <span className="brand-color fw-bold">ABOUT FOODIEHUB</span>
            <h2 className="fw-bold mt-2">Good Food. Good Mood.</h2>
            <p className="text-muted mx-auto about-text">
              We make discovering and ordering delicious food simple.
              From your favourite biryani to tasty desserts, there is
              something for everyone at FoodieHub.
            </p>
          </section>
        </>
      )}

      {page === 'wishlist' && (
        <section className="container py-5 min-page">
          <h2 className="fw-bold mb-2">My Favourites ❤️</h2>
          <p className="text-muted mb-4">Your personally selected delicious dishes.</p>
          <div className="row g-4">
            {foods.filter(food => wishlist.includes(food.id)).map(food => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
          {wishlist.length === 0 && (
            <div className="empty-cart text-center py-5">
              <i className="bi bi-heart"></i>
              <h3>No favourites yet!</h3>
              <p>Tap the heart on a food card to save it here.</p>
              <button className="btn primary-button" onClick={goHome}>Explore Food</button>
            </div>
          )}
        </section>
      )}

      {page === 'orders' && (
        <section className="container py-5 min-page">
          <h2 className="fw-bold mb-2">My Orders 📦</h2>
          <p className="text-muted mb-4">Track and view your previous food orders.</p>

          {orders.length === 0 ? (
            <div className="empty-cart text-center py-5">
              <i className="bi bi-receipt"></i>
              <h3>No orders yet!</h3>
              <p>Your delicious orders will appear here.</p>
              <button className="btn primary-button" onClick={goHome}>Order Now</button>
            </div>
          ) : (
            <div className="row g-4">
              {orders.map(item => (
                <div className="col-12" key={item.id}>
                  <div className="order-history-card">
                    <div className="d-flex justify-content-between flex-wrap gap-2">
                      <div>
                        <span className="text-muted small">ORDER ID</span>
                        <h6 className="fw-bold mt-1">{item.id}</h6>
                      </div>
                      <span className="order-status">
                        <i className="bi bi-check-circle-fill me-1"></i>{item.status}
                      </span>
                    </div>
                    <hr />
                    <div className="row g-3">
                      <div className="col-md-8">
                        {item.items.map(food => (
                          <div key={food.id} className="d-flex align-items-center gap-3 mb-3">
                            <img className="order-food-image" src={food.image} alt={food.name} />
                            <div>
                              <h6 className="mb-1">{food.name}</h6>
                              <small className="text-muted">Quantity: {food.quantity}</small>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="col-md-4">
                        <p className="small text-muted mb-1">Order Date</p>
                        <p className="fw-semibold">{item.date}</p>
                        <p className="small text-muted mb-1">Payment Method</p>
                        <p className="fw-semibold">{item.customer.payment}</p>
                        <p className="small text-muted mb-1">Total Amount</p>
                        <h5 className="brand-color fw-bold">₹{item.total}</h5>
                      </div>
                    </div>
                    <hr />
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                      <span className="text-muted small">Delivery to: {item.customer.address}</span>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => {
                          const confirmed = window.confirm('Remove this order from your history?');
                          if (confirmed) {
                            setOrders(previous => previous.filter(savedOrder => savedOrder.id !== item.id));
                          }
                        }}
                      >
                        <i className="bi bi-trash me-1"></i>Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {page === 'cart' && (
        <section className="container py-5 min-page">
          <button className="btn btn-outline-secondary mb-4" onClick={goHome}>
            <i className="bi bi-arrow-left me-2"></i>Continue Shopping
          </button>

          <h2 className="fw-bold mb-4">Your Shopping Cart 🛒</h2>

          {cart.length === 0 ? (
            <div className="empty-cart text-center py-5">
              <i className="bi bi-cart-x"></i>
              <h3>Your cart is empty!</h3>
              <p>Discover something delicious today.</p>
              <button className="btn primary-button" onClick={goHome}>Explore Menu</button>
            </div>
          ) : (
            <div className="row g-4">
              <div className="col-lg-8">
                {cart.map(item => (
                  <div className="cart-item mb-3" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div className="flex-grow-1">
                      <h5>{item.name}</h5>
                      <p className="text-muted mb-2">₹{item.price} each</p>
                      <div className="d-flex align-items-center gap-2">
                        <button className="quantity-btn" onClick={() => updateQuantity(item.id, -1)}>−</button>
                        <span>{item.quantity}</span>
                        <button className="quantity-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                      </div>
                    </div>
                    <div className="text-end">
                      <h5>₹{item.price * item.quantity}</h5>
                      <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                        <i className="bi bi-trash"></i> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="col-lg-4">
                <div className="order-summary">
                  <h4>Order Summary</h4>
                  <hr />
                  <div className="d-flex justify-content-between mb-3">
                    <span>Subtotal</span><span>₹{subtotal}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3">
                    <span>Delivery Fee</span><span>₹{deliveryFee}</span>
                  </div>

                  <div className="coupon-box">
                    <label className="form-label fw-semibold">Have a coupon?</label>
                    <div className="d-flex gap-2">
                      <input
                        className="form-control"
                        placeholder="Enter FOODIE10"
                        value={coupon}
                        onChange={event => setCoupon(event.target.value)}
                      />
                      <button className="btn primary-button" onClick={applyCoupon}>Apply</button>
                    </div>
                    {couponMessage && <small className="d-block mt-2">{couponMessage}</small>}
                  </div>

                  {discount > 0 && (
                    <div className="d-flex justify-content-between my-3 text-success">
                      <span>Discount (10%)</span><span>−₹{discount}</span>
                    </div>
                  )}

                  <hr />
                  <div className="d-flex justify-content-between fw-bold fs-5">
                    <span>Total</span><span className="brand-color">₹{total}</span>
                  </div>

                  <button
                    className="btn primary-button w-100 mt-4"
                    onClick={() => requireLogin('checkout')}
                  >
                    Proceed to Checkout <i className="bi bi-arrow-right ms-2"></i>
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {page === 'checkout' && (
        <section className="container py-5 min-page">
          <button className="btn btn-outline-secondary mb-4" onClick={() => setPage('cart')}>
            <i className="bi bi-arrow-left me-2"></i>Back to Cart
          </button>

          <h2 className="fw-bold mb-4">Checkout 🛍️</h2>

          <div className="row g-4">
            <div className="col-lg-7">
              <div className="order-summary">
                <h4>Delivery Information</h4>

                <form onSubmit={placeOrder}>
                  <label className="form-label mt-3">Full Name</label>
                  <input
                    className="form-control"
                    required
                    value={customer.name}
                    onChange={e => setCustomer({ ...customer, name: e.target.value })}
                    placeholder="Enter your full name"
                  />

                  <label className="form-label mt-3">Phone Number</label>
                  <input
                    className="form-control"
                    type="tel"
                    pattern="[0-9]{10}"
                    required
                    value={customer.phone}
                    onChange={e => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                  />

                  <label className="form-label mt-3">Delivery Address</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    required
                    value={customer.address}
                    onChange={e => setCustomer({ ...customer, address: e.target.value })}
                    placeholder="House number, street, city and PIN code"
                  />

                  <label className="form-label mt-3">Payment Method</label>
                  <select
                    className="form-select"
                    value={customer.payment}
                    onChange={e => setCustomer({ ...customer, payment: e.target.value })}
                  >
                    <option>Cash on Delivery</option>
                    <option>UPI (Demo only)</option>
                  </select>

                  <button className="btn primary-button w-100 mt-4" type="submit">
                    Place Order · ₹{total}
                  </button>
                </form>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="order-summary">
                <h4>Your Order</h4>
                {cart.map(item => (
                  <div key={item.id} className="d-flex justify-content-between my-3 gap-2">
                    <span>{item.name} × {item.quantity}</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
                <hr />
                <h5 className="d-flex justify-content-between">
                  <span>Total</span><span className="brand-color">₹{total}</span>
                </h5>
              </div>
            </div>
          </div>
        </section>
      )}

      {page === 'success' && order && (
        <section className="container py-5 min-page">
          <div className="success-card text-center mx-auto">
            <div className="success-icon">✓</div>
            <h2 className="fw-bold mt-3">Order Placed Successfully!</h2>
            <p className="text-muted">Thank you, {order.customer.name}. Your delicious food is on its way.</p>
            <div className="order-id">Order ID: {order.id}</div>
            <h4 className="brand-color mt-4">Total Paid: ₹{order.total}</h4>
            <p className="small text-muted">Payment: {order.customer.payment}</p>
            <p className="small text-muted">Delivery address: {order.customer.address}</p>
            <button className="btn primary-button mt-3" onClick={goHome}>Continue Shopping</button>
          </div>
        </section>
      )}

      <footer className="footer-section" id="contact">
        <div className="container py-4">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h3><span className="brand-color">Foodie</span>Hub.</h3>
              <p>Delicious food, happy moments.</p>
            </div>
            <div className="col-md-6 text-md-end">
              <p>© 2026 FoodieHub. All rights reserved.</p>
              <div className="social-icons">
                <i className="bi bi-instagram"></i>
                <i className="bi bi-facebook"></i>
                <i className="bi bi-twitter-x"></i>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {toast && <div className="foodie-toast"><i className="bi bi-check-circle-fill me-2"></i>{toast}</div>}
    </>
  );
}

export default App;
