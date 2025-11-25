import React, { memo } from 'react';

const Navbar = memo(({ cartCount, onNavigate, currentPage }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h1 className="logo" onClick={() => onNavigate('home')}>ShopHub</h1>
        <div className="nav-links">
          <button 
            className={currentPage === 'home' ? 'nav-button active' : 'nav-button'}
            onClick={() => onNavigate('home')}
          >
            Products
          </button>
          <button 
            className="cart-button"
            onClick={() => onNavigate('cart')}
          >
            🛒 Cart ({cartCount})
          </button>
        </div>
      </div>
    </nav>
  );
});

export default Navbar;