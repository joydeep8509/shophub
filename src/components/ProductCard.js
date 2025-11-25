import React, { memo } from 'react';

const ProductCard = memo(({ product, onAddToCart, onViewDetails }) => {
  return (
    <div className="product-card">
      <div className="product-image" onClick={() => onViewDetails(product)}>
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <div className="product-meta">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <span className="product-rating">⭐ {product.rating.rate}</span>
        </div>
        <button className="add-button" onClick={() => onAddToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
});

export default ProductCard;