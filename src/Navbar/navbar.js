import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './navbar.css';
import { FaBars, FaSearch, FaUser, FaShoppingCart, FaHome, FaHeart, FaTimes, FaCrown, FaGem, FaBrush, FaSprayCan, FaShoppingBag } from 'react-icons/fa';

const Navbar = ({ cart, wishlist, removeFromCart, updateQuantity, addToCart, removeFromWishlist }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [totalCart, setTotalCart] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // حساب المجموع الكلي للسلة
  useEffect(() => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotalCart(total);
  }, [cart]);

  // تأثير التمرير لتغيير مظهر النافبار
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsCartOpen(false);
    setIsWishlistOpen(false);
    setIsSearchOpen(false);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    setIsCartOpen(false);
    setIsWishlistOpen(false);
    setIsMenuOpen(false);
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
    setIsWishlistOpen(false);
    setIsMenuOpen(false);
    setIsSearchOpen(false);
  };

  const toggleWishlist = () => {
    setIsWishlistOpen(!isWishlistOpen);
    setIsCartOpen(false);
    setIsMenuOpen(false);
    setIsSearchOpen(false);
  };

  // دالة البحث
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // الانتقال إلى صفحة المتجر مع تمرير استعلام البحث
      window.location.href = `/Hos?search=${encodeURIComponent(searchQuery.trim())}`;
      setSearchQuery('');
      setIsSearchOpen(false);
    }
  };

  // دالة بديلة في حال عدم تمرير removeFromWishlist
  const handleRemoveFromWishlist = (id) => {
    if (removeFromWishlist && typeof removeFromWishlist === 'function') {
      removeFromWishlist(id);
    } else {
      console.warn('دالة removeFromWishlist غير متوفرة');
    }
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-top">
          <div className="navbar-logo">
            <Link to="/"> 
              <FaGem className="logo-icon" />
              جمالك
            </Link>
          </div>
          
          <div className="navbar-actions">
            <div className="navbar-search-mobile" onClick={toggleSearch}>
              <FaSearch />
            </div>
            
            <Link to="/auth" className="navbar-user" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
              <FaUser />
            </Link>
            
            <div className="navbar-wishlist" onClick={toggleWishlist}>
              <FaHeart />
              <span className="wishlist-count">{wishlist.length}</span>
            </div>
            
            <div className="navbar-cart" onClick={toggleCart}>
              <FaShoppingCart />
              <span className="cart-count">{cart.length}</span>
              <span className="cart-total">EGP{totalCart.toLocaleString()}</span>
            </div>
            
            <div className="navbar-hamburger" onClick={toggleMenu}>
              <FaBars />
            </div>
          </div>
        </div>

        <div className="navbar-bottom">
          <ul className="navbar-links">
            <li><Link to="/"><FaHome /> الرئيسية</Link></li>
            <li><Link to="/Hos?category=مكياج"><FaBrush /> مكياج</Link></li>
            <li><Link to="/Hos?category=العناية بالبشرة"><FaSprayCan /> العناية بالبشرة</Link></li>
            <li><Link to="/Hos?category=عطور"><FaCrown /> عطور</Link></li>
            <li><Link to="/contact">نصائح تجميل</Link></li>
          </ul>
        </div>

        {/* قائمة السلة */}
        <div className={`cart-dropdown ${isCartOpen ? 'open' : ''}`}>
          <div className="cart-header">
            <h3>سلة التسوق</h3>
            <button onClick={toggleCart} className="close-cart">
              <FaTimes />
            </button>
          </div>
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>سلة التسوق فارغة</p>
              <Link to="/Hos" className="browse-products">تصفح المنتجات</Link>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-details">
                      <h4>{item.name}</h4>
                      <p>EGP{item.price.toLocaleString()}</p>
                      <div className="quantity-controls">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          +
                        </button>
                      </div>
                    </div>
                    <button 
                      className="remove-item"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <FaTimes />
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-summary">
                <div className="cart-total-row">
                  <span>المجموع:</span>
                  <span>EGP{totalCart.toLocaleString()}</span>
                </div>
                <Link to="/checkout" className="checkout-btn">إتمام الشراء</Link>
              </div>
            </>
          )}
        </div>

        {/* قائمة المفضلة */}
        <div className={`wishlist-dropdown ${isWishlistOpen ? 'open' : ''}`}>
          <div className="wishlist-header">
            <h3>قائمة المفضلة</h3>
            <button onClick={toggleWishlist} className="close-wishlist">
              <FaTimes />
            </button>
          </div>
          {wishlist.length === 0 ? (
            <div className="empty-wishlist">
              <p>لا يوجد منتجات في المفضلة</p>
              <Link to="/Hos" className="browse-products">تصفح المنتجات</Link>
            </div>
          ) : (
            <div className="wishlist-items">
              {wishlist.map(item => (
                <div key={item.id} className="wishlist-item">
                  <img src={item.image} alt={item.name} className="wishlist-item-image" />
                  <div className="wishlist-item-details">
                    <h4>{item.name}</h4>
                    <p>EGP{item.price.toLocaleString()}</p>
                    <div className="wishlist-item-actions">
                      <button 
                        className="remove-from-wishlist-btn"
                        onClick={() => handleRemoveFromWishlist(item.id)}
                      >
                        <FaTimes /> إزالة
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* القائمة الجانبية للموبايل */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-header">
            <Link to="/auth" className="navbar-user" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
              <FaUser />
              <span>مرحباً، تسجيل الدخول</span>
            </Link>
            <button className="mobile-close-btn" onClick={toggleMenu}>
              <FaTimes />
            </button>
          </div>
          <ul className="mobile-menu-list">
            <li><Link to="/" onClick={toggleMenu}><FaHome /> الرئيسية</Link></li>
            <li><Link to="/Hos?category=مكياج" onClick={toggleMenu}><FaBrush /> مكياج</Link></li>
            <li><Link to="/Hos?category=العناية بالبشرة" onClick={toggleMenu}><FaSprayCan /> العناية بالبشرة</Link></li>
            <li><Link to="/Hos?category=عطور" onClick={toggleMenu}><FaCrown /> عطور</Link></li>
            <li><Link to="/contact" onClick={toggleMenu}>نصائح تجميل</Link></li>
          </ul>
        </div>

        {/* البحث في الموبايل */}
        <div className={`mobile-search ${isSearchOpen ? 'open' : ''}`}>
          <div className="mobile-search-container">
            <form onSubmit={handleSearch}>
              <input 
                type="text" 
                placeholder="ابحث عن منتجات التجميل..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit"><FaSearch /></button>
            </form>
            <button onClick={toggleSearch} className="close-search">
              <FaTimes />
            </button>
          </div>
        </div>

        {/* طبقة التعتيم الخلفية */}
        { (isMenuOpen || isCartOpen || isWishlistOpen || isSearchOpen) && 
          <div className="navbar-overlay" onClick={() => {
            setIsMenuOpen(false);
            setIsCartOpen(false);
            setIsWishlistOpen(false);
            setIsSearchOpen(false);
          }}></div>
        }
      </nav>

      {/* شريط الموبايل السفلي */}
      <div className="mobile-bottom-bar">
        <Link to="/"><FaHome /><span>الرئيسية</span></Link>
        <a href="#" onClick={(e) => { e.preventDefault(); toggleWishlist(); }}>
          <FaHeart />
          {wishlist.length > 0 && <span className="mobile-badge">{wishlist.length}</span>}
          <span>المفضلة</span>
        </a>
        <a href="#" onClick={(e) => { e.preventDefault(); toggleCart(); }}>
          <FaShoppingCart />
          {cart.length > 0 && <span className="mobile-badge">{cart.length}</span>}
          <span>السلة</span>
        </a>
        <a href="#" onClick={(e) => { e.preventDefault(); toggleSearch(); }}>
          <FaSearch />
          <span>بحث</span>
        </a>
      </div>
    </>
  );
};

export default Navbar;