import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '../../types';
import { apiService } from '../../services/api';
import { cartStorage } from '../../utils/cartStorage';
import './ProductDetail.css';

interface ProductDetailProps {
  onCartUpdate: (count: number) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onCartUpdate }) => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<number | null>(null);
  const [selectedStorage, setSelectedStorage] = useState<number | null>(null);
  const [addingToCart, setAddingToCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (id) {
      loadProduct(id);
    }
  }, [id]);

  const loadProduct = async (productId: string) => {
    try {
      setLoading(true);
      const data = await apiService.getProductById(productId);
      setProduct(data);

      if (data.options?.colors?.length === 1) {
        setSelectedColor(data.options.colors[0].code);
      }
      if (data.options?.storages?.length === 1) {
        setSelectedStorage(data.options.storages[0].code);
      }

      setError(null);
    } catch (err) {
      setError('Error loading product details. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!product || selectedColor === null || selectedStorage === null) {
      return;
    }

    try {
      setAddingToCart(true);
      const response = await apiService.addToCart({
        id: product.id,
        colorCode: selectedColor,
        storageCode: selectedStorage,
      });

      cartStorage.setCount(response.count);
      onCartUpdate(response.count);

      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Error adding product to cart. Please try again.');
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="product-detail-container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-container">
        <div className="error">
          <p>{error || 'Product not found'}</p>
          <Link to="/" className="back-link">
            ← Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const canAddToCart = selectedColor !== null && selectedStorage !== null;

  return (
    <div className="product-detail-container">
      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      <div className="product-detail-content">
        <div className="product-image-section">
          <div className="product-detail-image-wrapper">
            <img
              src={product.imgUrl}
              alt={`${product.brand} ${product.model}`}
              className="product-detail-image"
            />
          </div>
        </div>

        <div className="product-info-section">
          <div className="product-header">
            <h1 className="product-title">
              {product.brand} {product.model}
            </h1>
            <p className="product-detail-price">{product.price}€</p>
          </div>

          <div className="product-description">
            <h2>Specifications</h2>
            <dl className="specs-list">
              {product.cpu && (
                <>
                  <dt>CPU</dt>
                  <dd>{product.cpu}</dd>
                </>
              )}
              {product.ram && (
                <>
                  <dt>RAM</dt>
                  <dd>{product.ram}</dd>
                </>
              )}
              {product.os && (
                <>
                  <dt>Operating System</dt>
                  <dd>{product.os}</dd>
                </>
              )}
              {product.displayResolution && (
                <>
                  <dt>Screen Resolution</dt>
                  <dd>{product.displayResolution}</dd>
                </>
              )}
              {product.battery && (
                <>
                  <dt>Battery</dt>
                  <dd>{product.battery}</dd>
                </>
              )}
              {product.primaryCamera && product.primaryCamera.length > 0 && (
                <>
                  <dt>Cameras</dt>
                  <dd>
                    {Array.isArray(product.primaryCamera) ? 
                      product.primaryCamera.join(', ')
                      : product.primaryCamera
                    }
                  </dd>
                </>
              )}
              {product.dimentions && (
                <>
                  <dt>Dimensions</dt>
                  <dd>{product.dimentions}</dd>
                </>
              )}
              {product.weight && (
                <>
                  <dt>Weight</dt>
                  <dd>{product.weight}</dd>
                </>
              )}
            </dl>
          </div>

          <div className="product-actions">
            <h3>Select Options</h3>

            {product.options?.storages && product.options.storages.length > 0 && (
              <div className="option-group">
                <label className="option-label">Storage</label>
                <div className="option-buttons">
                  {product.options.storages.map((storage) => (
                    <button
                      key={storage.code}
                      className={`option-button ${selectedStorage === storage.code ? 'selected' : ''
                        }`}
                      onClick={() => setSelectedStorage(storage.code)}
                    >
                      {storage.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.options?.colors && product.options.colors.length > 0 && (
              <div className="option-group">
                <label className="option-label">Color</label>
                <div className="option-buttons">
                  {product.options.colors.map((color) => (
                    <button
                      key={color.code}
                      className={`option-button ${selectedColor === color.code ? 'selected' : ''
                        }`}
                      onClick={() => setSelectedColor(color.code)}
                    >
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              className={`add-to-cart-button ${!canAddToCart ? 'disabled' : ''} ${addedToCart ? 'success' : ''
                }`}
              onClick={handleAddToCart}
              disabled={!canAddToCart || addingToCart}
            >
              {addingToCart ? (
                'Adding...'
              ) : addedToCart ? (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  Added to Cart!
                </>
              ) : (
                'Add to Cart'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
