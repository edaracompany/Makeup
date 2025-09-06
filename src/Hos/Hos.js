import React, { useState, useEffect } from 'react';
import { FaShoppingCart, FaHeart, FaRegHeart, FaFilter, FaSearch, FaStar } from 'react-icons/fa';
import { useNavigate, useLocation } from 'react-router-dom';
import './Hos.css';

const Hos = ({ addToCart, toggleWishlist, cart, wishlist, initialCategory = "الكل" }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // بيانات منتجات المكياج
 const allProducts = [
    { 
      id: 1, 
      name: 'مجموعة المكياج الفاخرة', 
      category: 'مكياج', 
      price: 349, 
      liked: false, 
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      availableColors: ['أحمر', 'وردي', 'بنفسجي'],
      availableSizes: ['طقم كامل', 'مجموعة مصغرة']
    },
    
    { 
      id: 2, 
      name: 'سيروم فيتامين سي', 
      category: 'العناية بالبشرة', 
      price: 279, 
      liked: false, 
      image: 'https://tse1.mm.bing.net/th/id/OIP.0PAEm6bMBuuPbTpQSjDi6wHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3',
      availableColors: ['شفاف', 'أصفر فاتح'],
      availableSizes: ['30 مل', '50 مل', '100 مل']
    },
    { 
      id: 3, 
      name: 'عطر فلورال ناعم', 
      category: 'عطور', 
      price: 459, 
      liked: false, 
      image: 'https://img.freepik.com/premium-photo/pink-perfume-bottle-by-generative-ai_919160-1526.jpg',
      availableColors: ['ذهبي', 'فضي', 'كريستال'],
      availableSizes: ['50 مل', '100 مل']
    },
    { 
      id: 4, 
      name: 'ظلال عيون لامعة', 
      category: 'مكياج', 
      price: 189, 
      liked: false, 
      image: 'https://tse3.mm.bing.net/th/id/OIP.XotN9B8S-CQSp04bs-al_AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      availableColors: ['بنفسجي', 'ذهبي', 'فضي', 'برونزي'],
      availableSizes: ['صغيرة', 'متوسطة', 'كبيرة']
    },
    { 
      id: 5, 
      name: 'كريم الترطيب الليلي', 
      category: 'العناية بالبشرة', 
      price: 320, 
      liked: false, 
      image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      availableColors: ['أبيض', 'أزرق فاتح'],
      availableSizes: ['50 مل', '100 مل', '200 مل']
    },
    { 
      id: 6, 
      name: 'عطر الأخشاب النادرة', 
      category: 'عطور', 
      price: 520, 
      liked: false, 
      image: 'https://m.media-amazon.com/images/I/81TyxpfAMJL.jpg',
      availableColors: ['أسود', 'بني', 'ذهبي'],
      availableSizes: ['50 مل', '100 مل']
    },
    { 
      id: 7, 
      name: 'أحمر شفاه سائل', 
      category: 'مكياج', 
      price: 150, 
      liked: false, 
      image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      availableColors: ['أحمر قاني', 'وردي', 'برقوقي', 'نود'],
      availableSizes: ['5 مل', '10 مل']
    },
    { 
      id: 8, 
      name: 'ماسكارا مضادة للماء', 
      category: 'مكياج', 
      price: 180, 
      liked: false, 
      image: 'https://www.parfemy-elnino.cz/data/cache/thumb_min500_max1000-min500_max1000-12/products/62172/1544179515/l-oreal-paris-mega-volume-collagene-24h-rasenka-pro-zeny-9-ml-odstin-black-260753.jpg',
      availableColors: ['أسود', 'بني'],
      availableSizes: ['8 مل', '12 مل']
    },
    { 
      id: 9, 
      name: 'كونسيلر عالي التغطية', 
      category: 'مكياج', 
      price: 220, 
      liked: false, 
      image: 'https://cdn.miswag.me/images/images/9d5a91c9-906f-4a9c-9bd6-bf22edaf7e8a.png',
      availableColors: ['فاتح', 'متوسط', 'غامق'],
      availableSizes: ['10 مل', '15 مل']
    },
    { 
      id: 10, 
      name: 'بلاشر بودرة', 
      category: 'مكياج', 
      price: 250, 
      liked: false, 
      image: 'https://z.nooncdn.com/products/tr:n-t_400/pzsku/Z9CDB15021E156136FB33Z/45/_/1690734826/0db83066-3229-432e-be66-c99279bc859c.jpg',
      availableColors: ['وردي', 'خوخي', 'برونزي'],
      availableSizes: ['5 جم', '10 جم']
    },
    { 
      id: 11, 
      name: 'مصل مضاد للتجاعيد', 
      category: 'العناية بالبشرة', 
      price: 450, 
      liked: false, 
      image: 'https://tse3.mm.bing.net/th/id/OIP.3xnRfIuFI7a_b_5l1xeZhAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
      availableColors: ['شفاف', 'أصفر'],
      availableSizes: ['30 مل', '50 مل']
    },
    { 
      id: 12, 
      name: 'ماسك الذهب', 
      category: 'العناية بالبشرة', 
      price: 380, 
      liked: false, 
      image: 'https://tse3.mm.bing.net/th/id/OIP.Gmaq9XKbWZXGlIfnYN-FzwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3',
      availableColors: ['ذهبي', 'شفاف'],
      availableSizes: ['50 جم', '100 جم']
    },
  ];
  const [products, setProducts] = useState(allProducts);
  const [filteredProducts, setFilteredProducts] = useState(allProducts);
  const [priceRange, setPriceRange] = useState([150, 520]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortOption, setSortOption] = useState('default');
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  // معالجة استعلام البحث عند تحميل المكون
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    
    if (category) {
      setSelectedCategory(category);
    }
    
    if (search) {
      setSearchQuery(search);
      handleSearch(search);
    }
  }, [location]);

  // التصنيفات الفريدة
  const categories = ['الكل', ...new Set(allProducts.map(product => product.category))];

  // عند تغيير المعامل initialCategory، قم بتحديث الفئة المحددة
  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  // دالة البحث عن المنتجات
  const handleSearch = (query) => {
    const filtered = allProducts.filter(product => 
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredProducts(filtered);
    setProducts(filtered);
    setCurrentPage(1);
  };

  // تصفية المنتجات حسب السعر والفئة والبحث
  useEffect(() => {
    let filtered = allProducts.filter(
      product => product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    if (selectedCategory !== 'الكل') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // تطبيق البحث إذا كان موجوداً
    if (searchQuery) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // ترتيب المنتجات
    if (sortOption === 'lowToHigh') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'highToLow') {
      filtered.sort((a, b) => b.price - a.price);
    }

    setProducts(filtered);
    setCurrentPage(1);
  }, [priceRange, selectedCategory, sortOption, searchQuery, allProducts]);

  // إضافة/إزالة من المفضلة
  const handleToggleWishlist = (productId) => {
    const updatedProducts = products.map(product => 
      product.id === productId ? { ...product, liked: !product.liked } : product
    );
    setProducts(updatedProducts);
    
    const product = allProducts.find(p => p.id === productId);
    toggleWishlist(product);
  };

  // الترقيم الصفحي
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = products.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(products.length / itemsPerPage);

  // تغيير الصفحة
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // دالة الانتقال لصفحة المنتج
  const goToProductDetails = (product) => {
    navigate('/cat', { 
      state: { 
        product: {
          id: product.id,
          title: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          oldPrice: Math.round(product.price * 1.2),
          details: `منتج ${product.name} عالي الجودة من ${product.category}`,
          colors: product.availableColors.map(color => {
            const colorMap = {
              'أحمر': '#ff0000',
              'وردي': '#ff69b4',
              'بنفسجي': '#8a2be2',
              'شفاف': '#ffffff',
              'أصفر فاتح': '#ffff00',
              'ذهبي': '#ffd700',
              'فضي': '#c0c0c0',
              'كريستال': '#e6e6fa',
              'برونزي': '#cd7f32',
              'أبيض': '#ffffff',
              'أزرق فاتح': '#add8e6',
              'أسود': '#000000',
              'بني': '#8b4513',
              'برقوقي': '#dda0dd',
              'نود': '#f5deb3',
              'خوخي': '#ffdab9',
              'فاتح': '#f5f5f5',
              'متوسط': '#d3d3d3',
              'غامق': '#a9a9a9'
            };
            return colorMap[color] || '#cccccc';
          }),
          rating: 4.5
        }
      } 
    });
  };

  return (
    <div className="store-container">
      <div className="store-header">
        <h1>متجر التجميل</h1>
        
        {/* شريط البحث داخل المتجر */}
        <div className="store-search">
          <input
            type="text"
            placeholder="ابحث عن منتج..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              handleSearch(e.target.value);
            }}
          />
          <button><FaSearch /></button>
        </div>
        
        <div className="filter-controls">
          <div className="filter-section">
            <FaFilter className="filter-icon" />
            <span>الفرز حسب السعر:</span>
            <select 
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="sort-select"
            >
              <option value="default">الترتيب الافتراضي</option>
              <option value="lowToHigh">أدنى سعر</option>
              <option value="highToLow">أعلى سعر</option>
            </select>
          </div>
          
          <div className="filter-section">
            <span>السعر:</span>
            <input
              type="range"
              min="150"
              max="520"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
              className="price-slider"
            />
            <span>EGP{priceRange[0]} — EGP{priceRange[1]}</span>
          </div>
          
          <div className="filter-section">
            <span>عرض</span>
            <select
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(parseInt(e.target.value))}
              className="items-per-page"
            >
              <option value={9}>9</option>
              <option value={12}>12</option>
              <option value={18}>18</option>
              <option value={24}>24</option>
            </select>
            <span>لكل صفحة</span>
          </div>
        </div>
      </div>

      <div className="store-content">
        <div className="categories-sidebar">
          <h3>تصنيفات المنتج</h3>
          <ul>
            {categories.map((category, index) => (
              <li
                key={index}
                className={selectedCategory === category ? 'active' : ''}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </li>
            ))}
          </ul>
        </div>

        <div className="products-list">
          {searchQuery && (
            <div className="search-results-info">
              <h3>نتائج البحث عن: "{searchQuery}"</h3>
              <p>تم العثور على {products.length} منتج</p>
            </div>
          )}
          
          <div className="products-grid">
            {currentItems.length > 0 ? (
              currentItems.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-badge">جديد</div>
                  <div className="product-image-container">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="product-image"
                    />
                    <div className="product-actions">
                      <button 
                        className="wishlist-btn"
                        onClick={() => handleToggleWishlist(product.id)}
                      >
                        {product.liked || wishlist.some(item => item.id === product.id) ? 
                          <FaHeart color="#8a2be2" /> : <FaRegHeart />}
                      </button>
                    </div>
                    <button 
                      className="add-to-cart-btn" 
                      onClick={() => goToProductDetails(product)}
                    >
                      إتمام الشراء
                    </button>
                  </div>
                  <div className="product-details">
                    <h3 className="product-title">{product.name}</h3>
                    <p className="product-category">{product.category}</p>
                    <div className="product-price">EGP{product.price.toLocaleString()}</div>
                    <div className="product-rating">
                      <FaStar className="star-icon" />
                      <FaStar className="star-icon" />
                      <FaStar className="star-icon" />
                      <FaStar className="star-icon" />
                      <FaStar className="star-icon" />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-products">
                <p>لم نعثر على منتجات تطابق بحثك "{searchQuery}"</p>
                <button onClick={() => {
                  setSearchQuery('');
                  setProducts(allProducts);
                }}>
                  عرض جميع المنتجات
                </button>
              </div>
            )}
          </div>

          {products.length > 0 && (
            <>
              <div className="pagination">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                  <button
                    key={number}
                    onClick={() => paginate(number)}
                    className={currentPage === number ? 'active' : ''}
                  >
                    {number}
                  </button>
                ))}
              </div>

              <div className="showing-results">
                عرض {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, products.length)} من أصل {products.length} نتيجة
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Hos;