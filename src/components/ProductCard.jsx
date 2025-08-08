import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants && product.variants.length > 0 ? product.variants[0] : null
  );
  const dispatch = useDispatch();

  const addProduct = (productToAdd) => {
    dispatch(addCart(productToAdd));
  };

  const handleAddToCart = () => {
    const productWithVariant = {
      ...product,
      selectedVariant: selectedVariant,
      finalPrice: selectedVariant ? selectedVariant.price : product.price,
    };
    
    if (isOutOfStock()) {
      toast.error("This product is out of stock");
      return;
    }
    
    toast.success("Added to cart");
    addProduct(productWithVariant);
  };

  const isOutOfStock = () => {
    if (selectedVariant) {
      return selectedVariant.stock === 0;
    }
    return product.stock === 0;
  };

  const getCurrentPrice = () => {
    if (selectedVariant) {
      return selectedVariant.price;
    }
    return product.price;
  };

  const getCurrentStock = () => {
    if (selectedVariant) {
      return selectedVariant.stock;
    }
    return product.stock;
  };

  const handleVariantChange = (e) => {
    const variantId = e.target.value;
    const variant = product.variants.find(v => v.id === variantId);
    setSelectedVariant(variant);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.image || product.imageUrl}
          alt={product.title || product.name}
          className="product-image"
        />
        {isOutOfStock() && <div className="out-of-stock-badge">Out of Stock</div>}
        {product.discount && (
          <div className="discount-badge">-{product.discount}%</div>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-name">
          {(product.title || product.name)?.substring(0, 50)}
          {(product.title || product.name)?.length > 50 ? "..." : ""}
        </h3>

        <div className="product-price">
          <span className="current-price">${getCurrentPrice()}</span>
          {product.originalPrice && product.originalPrice > getCurrentPrice() && (
            <span className="original-price">${product.originalPrice}</span>
          )}
        </div>

        {product.rating && (
          <div className="product-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`star ${i < Math.floor(product.rating) ? "filled" : ""}`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="rating-text">({product.rating})</span>
          </div>
        )}

        {product.variants && product.variants.length > 0 && (
          <div className="product-variants">
            <label htmlFor={`variant-${product.id}`} className="variant-label">
              Options:
            </label>
            <select
              id={`variant-${product.id}`}
              value={selectedVariant?.id || ""}
              onChange={handleVariantChange}
              className="variant-select"
              disabled={isOutOfStock()}
            >
              {product.variants.map((variant) => (
                <option key={variant.id} value={variant.id}>
                  {variant.name} - ${variant.price}
                  {variant.stock === 0 ? " (Out of Stock)" : ` (${variant.stock} left)`}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="stock-info">
          {getCurrentStock() > 0 && getCurrentStock() <= 5 && (
            <span className="low-stock">Only {getCurrentStock()} left!</span>
          )}
        </div>

        <div className="product-actions">
          <Link
            to={`/product/${product.id}`}
            className="btn btn-view"
            aria-label={`View details for ${product.title || product.name}`}
          >
            View Details
          </Link>
          
          {isOutOfStock() ? (
            <button className="btn btn-out-of-stock" disabled>
              Out of Stock
            </button>
          ) : (
            <button
              className="btn btn-add-to-cart"
              onClick={handleAddToCart}
              aria-label={`Add ${product.title || product.name} to cart`}
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard; 