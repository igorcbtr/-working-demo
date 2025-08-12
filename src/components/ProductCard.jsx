import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const ProductCard = ({ product, loading, onAddToCart }) => {
  const [selectedVariant, setSelectedVariant] = useState(0);
  
  // Default variants if none provided
  const variants = product.variants || [
    { id: 1, name: 'Standard' },
    { id: 2, name: 'Premium' }
  ];

  // Check stock status - using random stock for demo if not provided
  const isOutOfStock = product.stock !== undefined ? product.stock === 0 : Math.random() > 0.7;

  if (loading) {
    return (
      <div className="col-md-4 col-sm-6 col-12 mb-4">
        <Skeleton height={400} />
      </div>
    );
  }

  return (
    <div className="col-md-4 col-sm-6 col-12 mb-4">
      <div className="card h-100">
        {isOutOfStock && (
          <div className="badge bg-danger position-absolute" style={{ top: '10px', right: '10px' }}>
            Out of Stock
          </div>
        )}
        <img
          src={product.image}
          className="card-img-top p-3"
          alt={product.title}
          style={{ height: '250px', objectFit: 'contain' }}
        />
        <div className="card-body">
          <h5 className="card-title">{product.title.substring(0, 30)}</h5>
          <p className="card-text">{product.description.substring(0, 80)}...</p>
          
          {/* Variant Selector */}
          <div className="mb-3">
            <label htmlFor={`variant-${product.id}`} className="form-label">Variant:</label>
            <select
              id={`variant-${product.id}`}
              className="form-select form-select-sm"
              value={selectedVariant}
              onChange={(e) => setSelectedVariant(e.target.value)}
              disabled={isOutOfStock}
            >
              {variants.map((variant, index) => (
                <option key={variant.id} value={index}>
                  {variant.name}
                </option>
              ))}
            </select>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="h5">${product.price}</span>
            {!isOutOfStock && <span className="text-success">In Stock</span>}
          </div>

          <div className="d-grid gap-2">
            <Link to={`/product/${product.id}`} className="btn btn-outline-dark">
              View Details
            </Link>
            <button
              className={`btn btn-dark ${isOutOfStock ? 'disabled' : ''}`}
              onClick={() => !isOutOfStock && onAddToCart({
                ...product,
                variant: variants[selectedVariant]
              })}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;