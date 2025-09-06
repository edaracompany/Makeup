import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaShoppingBag, FaStar, FaRegHeart, FaHeart, FaPlus, FaEye } from 'react-icons/fa';
import './products.css';

const Products = ({ addToCart, toggleWishlist, wishlist = [] }) => {
  const navigate = useNavigate();
  const [localProducts, setLocalProducts] = useState([
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      title: 'مجموعة المكياج الفاخرة',
      description: 'أحمر شفاه سائل وماسكارا وكحل عالي الجودة',
      price: 349,
      oldPrice: 499,
      rating: 4.9,
      liked: false,
      category: 'مكياج',
      quantity: 1,
      colors: ['#ff0000', '#ff69b4', '#8a2be2', '#000080'],
      details: 'مجموعة مكياج فاخرة من أفضل الماركات العالمية، تحتوي على أحمر شفاه سائل طويل الأمد، ماسكارا مضادة للماء، وكحل عالي الجودة. مناسبة لجميع أنواع البشرة.'
    },
    {
      id: 2,
      image: 'https://tse1.mm.bing.net/th/id/OIP.55TmckRVPC1cZOuH0dPYhQHaHa?w=550&h=550&rs=1&pid=ImgDetMain&o=7&rm=3',
      title: 'سيروم فيتامين سي',
      description: 'لتبييض البشرة وتوحيد اللون ومكافحة الشيخوخة',
      price: 279,
      oldPrice: 399,
      rating: 4.8,
      liked: false,
      category: 'العناية بالبشرة',
      quantity: 1,
      details: 'سيروم فيتامين سي فعال لتبييض البشرة، توحيد اللون، ومكافحة علامات الشيخوخة. يحتوي على مضادات الأكسدة القوية التي تحمي البشرة من التلف اليومي.'
    },
    {
      id: 3,
      image: 'https://img.freepik.com/fotos-premium/frasco-perfume-vidrio-rectangular-luz-roja-creado-tecnologia-inteligencia-artificial-generativa_776674-423290.jpg',
      title: 'عطر فلورال ناعم',
      description: 'عبوة أنيقة برائحة زهرية تدوم طوال اليوم',
      price: 459,
      oldPrice: 599,
      rating: 4.7,
      liked: false,
      category: 'عطور',
      quantity: 1,
      details: 'عطر فلورال ناعم برائحة زهرية تدوم طوال اليوم. يأتي في عبوة أنيقة تناسب جميع المناسبات. رائحة مميزة تجذب الأنظار.'
    },
    {
      id: 4,
      image: 'https://img.ltwebstatic.com/images3_pi/2023/03/09/1678354465e87e0ce032f569d8962a38b6135a24a9.jpg',
      title: 'ظلال عيون لامعة',
      description: 'مجموعة من 12 لون بتقنية اللون العالي',
      price: 189,
      oldPrice: 259,
      rating: 4.6,
      liked: false,
      category: 'مكياج',
      quantity: 1,
      colors: ['#8a2be2', '#4b0082', '#9370db', '#483d8b', '#0000ff', '#1e90ff'],
      details: 'مجموعة ظلال عيون لامعة تحتوي على 12 لوناً بتقنية اللون العالي. تدوم طويلاً ولا تسبب أي تهيج للعين. مناسبة لجميع أنواع البشرة.'
    },
    {
      id: 5,
      image: 'https://tse2.mm.bing.net/th/id/OIP.TzkXu7eybZ7WWs9vM735PgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      title: 'كريم الترطيب الليلي',
      description: 'لترطيب البشرة العميق أثناء النوم',
      price: 320,
      oldPrice: 450,
      rating: 4.8,
      liked: false,
      category: 'العناية بالبشرة',
      quantity: 1,
      details: 'كريم ترطيب ليلي يعمل على ترطيب البشرة بعمق أثناء النوم. يحتوي على مكونات طبيعية تنعم البشرة وتجعلها أكثر نضارة وإشراقاً.'
    },
    {
      id: 6,
      image: 'https://tse2.mm.bing.net/th/id/OIP.MGXGftm1F2cA7XzqnHgIUQHaHa?w=600&h=600&rs=1&pid=ImgDetMain&o=7&rm=3',
      title: 'عطر الأخشاب النادرة',
      description: 'عبوة فاخرة برائحة أخشاب نادرة وجذابة',
      price: 520,
      oldPrice: 650,
      rating: 4.9,
      liked: false,
      category: 'عطور',
      quantity: 1,
      details: 'عطر فاخر برائحة أخشاب نادرة وجذابة. يدوم طويلاً ويأتي في عبوة أنيقة تناسب الرجال والنساء. رائحة مميزة لا تُنسى.'
    },
  ]);

  const goToShop = () => {
    navigate('/Hos');
  };

  const goToProductDetails = (product) => {
    navigate('/cat', { state: { product } });
  };

  const handleToggleWishlist = (product) => {
    setLocalProducts(prevProducts =>
      prevProducts.map(item =>
        item.id === product.id ? { ...item, liked: !item.liked } : item
      )
    );
    
    if (toggleWishlist) {
      toggleWishlist(product);
    }
  };

  const handleAddToCart = (product) => {
    if (addToCart) {
      const productToAdd = {
        id: product.id,
        name: product.title,
        price: product.price,
        image: product.image,
        quantity: product.quantity || 1
      };
      addToCart(productToAdd);
    }
  };

  const formatPrice = (price) => {
    return price.toLocaleString('ar-EG') + ' ج.م';
  };

  return (
    <section className="cosmetics-luxury">
      <div className="cosmetics-header">
        <div className="header-content">
          <h2 className="cosmetics-title">جمالك يبدأ معنا</h2>
          <p className="cosmetics-subtitle">اكتشفي أحدث منتجات التجميل والعناية التي تبرز جمالك الطبيعي</p>
        </div>
      </div>

      <div className="cosmetics-grid">
        {localProducts.map((product) => (
          <div key={product.id} className="cosmetic-card">
            <div className="card-badge">{product.category}</div>
            <div className="card-image-container">
              <img src={product.image} alt={product.title} className="card-image" />
              <div className="card-overlay">
                <div className="card-actions-left">
                  <button 
                    className="action-btn wishlist-btn"
                    onClick={() => handleToggleWishlist(product)}
                  >
                    {product.liked || (Array.isArray(wishlist) && wishlist.some(item => item?.id === product.id)) ? 
                      <FaHeart color="#8a2be2" /> : 
                      <FaRegHeart />
                    }
                  </button>
                  
                </div>
                <button 
                  className="purchase-btn" 
                  onClick={() => goToProductDetails(product)}
                >
                  إتمام الشراء
                </button>
              </div>
            </div>
            
            <div className="card-content">
              <div className="product-meta">
                <span className="product-category">{product.category}</span>
                <div className="product-rating">
                  <FaStar className="star-icon" />
                  <span>{product.rating}</span>
                </div>
              </div>
              
              <h3 className="product-title">{product.title}</h3>
              <p className="product-description">{product.description}</p>
              
              <div className="product-footer">
                <div className="price-container">
                  <span className="current-price">{formatPrice(product.price)}</span>
                  <span className="old-price">{formatPrice(product.oldPrice)}</span>
                </div>
                <button 
                  className="quick-add-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  <FaPlus />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="view-all-section">
        <div className="section-divider">
          <span>اكتشفي المزيد</span>
        </div>
        <button className="luxury-btn" onClick={goToShop}>
          <span>تصفحي المجموعة الكاملة</span>
          <div className="btn-arrow">→</div>
        </button>
      </div>
    </section>
  );
};

export default Products;