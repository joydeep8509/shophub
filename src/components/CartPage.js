import React from 'react';
import { useCart } from '../hooks/useCart';
import CartItem from './CartItem';

const CartPage = ({ onBack }) => {
  const { items, total, remove, update } = useCart();

  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Start adding some products!</p>
        <button className="continue-button" onClick={onBack}>Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <button className="back-button" onClick={onBack}>← Continue Shopping</button>
      <h1>Shopping Cart</h1>
      <div className="cart-content">
        <div className="cart-items">
          {items.map(item => (
            <CartItem 
              key={item.id}
              item={item}
              onRemove={remove}
              onUpdateQuantity={update}
            />
          ))}
        </div>
        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="summary-row">
            <span>Tax:</span>
            <span>${(total * 0.1).toFixed(2)}</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>${(total * 1.1).toFixed(2)}</span>
          </div>
          <button className="checkout-button">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;