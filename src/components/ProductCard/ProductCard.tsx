import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-image-wrapper">
        <img 
          src={product.imgUrl} 
          alt={`${product.brand} ${product.model}`}
          className="product-image"
          loading="lazy"
        />
      </div>
      <div className="product-info">
        <h3 className="product-brand">{product.brand}</h3>
        <p className="product-model">{product.model}</p>
        <p className="product-price">{product.price ? product.price + "€": "Precio no disponible"}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
