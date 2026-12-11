import "./Navbar.css";

function Navbar() {
  return (
    <header className="shop-header">
      <div className="shop-promo">
        <div className="shop-navbar-container">
          <span className="shop-new-badge">NEW</span>
          <span>Free shipping on orders above ₹499 | Easy 7-day returns</span>
        </div>
      </div>

      <nav className="shop-navbar" aria-label="Main navigation">
        <div className="shop-navbar-container shop-navbar-inner">
          <a className="shop-brand" href="/" aria-label="ShopKart home">
            <svg
              className="shop-brand-icon"
              viewBox="0 0 28 32"
              aria-hidden="true"
            >
              <path
                d="M7 11V8a7 7 0 0 1 14 0v3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M4.5 11h19l2 17H2.5l2-17Z"
                fill="currentColor"
                stroke="currentColor"
                strokeLinejoin="round"
              />
              <path
                d="M11 17v4m6-4v4"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="shop-brand-name">
              Shop<span>Kart</span>
            </span>
          </a>

          <details className="shop-category">
            <summary className="shop-category-trigger">All Categories</summary>
            <div className="shop-category-menu">
              <a href="/products">All Products</a>
              <a href="/products?category=clothing">Clothing</a>
              <a href="/products?category=accessories">Accessories</a>
            </div>
          </details>

          <div className="shop-nav-links">
            <a href="/">Home</a>
            <a href="/products">Products</a>
            <a href="/deals">Deals</a>
            <a href="/about">About Us</a>
            <a href="/contact">Contact</a>
          </div>

          <form className="shop-search" role="search" action="/products">
            <input
              type="search"
              name="search"
              placeholder="Search for products..."
              aria-label="Search for products"
            />
            <button type="submit" aria-label="Search">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
            </button>
          </form>

          <div className="shop-nav-actions">
            <a href="/wishlist" aria-label="Wishlist">
              <svg viewBox="0 0 28 28" aria-hidden="true">
                <path d="M23.5 5.8a6.1 6.1 0 0 0-8.6 0L14 6.7l-.9-.9a6.1 6.1 0 0 0-8.6 8.6l.9.9L14 24l8.6-8.7.9-.9a6.1 6.1 0 0 0 0-8.6Z" />
              </svg>
            </a>
            <a className="shop-cart" href="/cart" aria-label="Cart, 3 items">
              <svg viewBox="0 0 30 30" aria-hidden="true">
                <path d="M3 5h3l3.1 15.2h14.2l3-11.1H7" />
                <path d="M10 24h.1M22 24h.1" />
                <circle cx="10.3" cy="24" r="1.7" />
                <circle cx="22" cy="24" r="1.7" />
              </svg>
              <span className="shop-cart-count">3</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
