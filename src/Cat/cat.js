import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaStar, FaHeart, FaRegHeart, FaShoppingBag, FaArrowLeft } from 'react-icons/fa';
import './cat.css';

const Cat = ({ addToCart, toggleWishlist, wishlist = [] }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { product } = location.state || {};
  
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  if (!product) {
    return <div>المنتج غير موجود</div>;
  }

  const handleAddToCart = () => {
    if (addToCart) {
      const productToAdd = {
        id: product.id,
        name: product.title,
        price: product.price,
        image: product.image,
        quantity: quantity,
        color: selectedColor
      };
      addToCart(productToAdd);
      alert('تمت إضافة المنتج إلى السلة بنجاح!');
    }
  };

  const handleToggleWishlist = () => {
    setIsLiked(!isLiked);
    if (toggleWishlist) {
      toggleWishlist(product);
    }
  };

  const handleQuantityChange = (amount) => {
    setQuantity(prev => Math.max(1, prev + amount));
  };

  const formatPrice = (price) => {
    return price.toLocaleString('ar-EG') + ' ج.م';
  };

  return (
    <div className="product-details-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        <FaArrowLeft /> رجوع
      </button>

      <div className="product-details-container">
        <div className="product-image-section">
          <div className="main-product-image">
            <img src={product.image} alt={product.title} />
            <button 
              className="wishlist-btn-detail"
              onClick={handleToggleWishlist}
            >
              {isLiked || (Array.isArray(wishlist) && wishlist.some(item => item?.id === product.id)) ? 
                <FaHeart color="#8a2be2" /> : 
                <FaRegHeart />
              }
            </button>
          </div>
        </div>

        <div className="product-info-section">
          <div className="product-category-badge">{product.category}</div>
          <h1 className="product-title-detail">{product.title}</h1>
          
          <div className="product-rating-detail">
            <FaStar className="star-icon" />
            <span>{product.rating || 4.5}</span>
            <span className="rating-count">(120 تقييم)</span>
          </div>

          <div className="product-price-detail">
            <span className="current-price-detail">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <>
                <span className="old-price-detail">{formatPrice(product.oldPrice)}</span>
                <span className="discount-percentage">
                  {Math.round((1 - product.price / product.oldPrice) * 100)}% خصم
                </span>
              </>
            )}
          </div>

          <p className="product-description-detail">{product.details}</p>

          {product.colors && product.colors.length > 0 && (
            <div className="color-selection">
              <h3>اختر اللون:</h3>
              <div className="color-options">
                {product.colors.map((color, index) => (
                  <button
                    key={index}
                    className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="quantity-selection">
            <h3>الكمية:</h3>
            <div className="quantity-controls">
              <button onClick={() => handleQuantityChange(-1)}>-</button>
              <span>{quantity}</span>
              <button onClick={() => handleQuantityChange(1)}>+</button>
            </div>
          </div>

          <button className="add-to-cart-btn-detail" onClick={handleAddToCart}>
            <FaShoppingBag /> أضف إلى السلة
          </button>
          <br />

          <div className="product-features">
            <h3>مميزات المنتج:</h3>
            <ul>
              <li>جودة عالية ومناسبة للبشرة الحساسة</li>
              <li>نتائج فورية وطويلة الأمد</li>
              <li>منتج أصلي وضمان الجودة</li>
              <li>شحن سريع خلال 24-48 ساعة</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cat;