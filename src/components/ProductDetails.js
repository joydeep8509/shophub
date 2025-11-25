import React from 'react';
import { useCart } from '../hooks/useCart';

const ProductDetails = ({ product, onBack }) => {
  const { add } = useCart();

  return (
    <div className="product-details">
      <button className="back-button" onClick={onBack}>← Back to Products</button>
      <div className="details-content">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="details-info">
          <h1>{product.title}</h1>
          <div className="details-meta">
            <span className="details-price">${product.price.toFixed(2)}</span>
            <span className="details-rating">⭐ {product.rating.rate} ({product.rating.count} reviews)</span>
          </div>
          <p className="details-category">Category: <span>{product.category}</span></p>
          <p className="details-description">{product.description}</p>
          <button className="add-button-large" onClick={() => add(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;