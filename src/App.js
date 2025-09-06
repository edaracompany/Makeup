import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar/navbar';
import Home from './Pages/Home';
import Hos from './Hos/Hos';
import CategoryFilter from './Components/CategoryFilter';
import Products from './Data/products';
import Ntha from './Ntha/Ntha';
import Contact from './Contact/contact';
import Cat from './Cat/cat';
import Checkout from './Checkout/checkout';
import UserAuth from './UserAuth/UserAuth';
import './App.css';

const App = () => {
  // تحميل البيانات من localStorage عند بدء التطبيق
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // حساب المجموع الكلي للسلة
  const [totalCart, setTotalCart] = useState(0);

  useEffect(() => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotalCart(total);
  }, [cart]);

  // حفظ البيانات في localStorage عند أي تغيير
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // إضافة منتج للسلة مع دمج العناصر المتشابهة
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItemIndex = prevCart.findIndex(item => 
        item.id === product.id && 
        item.color === product.color && 
        item.size === product.size
      );
      
      if (existingItemIndex !== -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: updatedCart[existingItemIndex].quantity + product.quantity
        };
        return updatedCart;
      } else {
        return [...prevCart, product];
      }
    });
  };

  // إزالة منتج من السلة
  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  // تحديث كمية المنتج
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId 
          ? { ...item, quantity: newQuantity } 
          : item
      )
    );
  };

  // إضافة/إزالة من المفضلة
  const toggleWishlist = (product) => {
    setWishlist(prevWishlist => {
      if (prevWishlist.some(item => item.id === product.id)) {
        return prevWishlist.filter(item => item.id !== product.id);
      } else {
        return [...prevWishlist, product];
      }
    });
  };

  // إزالة منتج من المفضلة (دالة جديدة)
  const removeFromWishlist = (productId) => {
    setWishlist(prevWishlist => prevWishlist.filter(item => item.id !== productId));
  };

  return (
    <Router>
      {/* تمرير removeFromWishlist إلى Navbar */}
      <Navbar 
       cart={cart} 
        wishlist={wishlist} 
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        addToCart={addToCart}
        removeFromWishlist={removeFromWishlist}  // إضافة هذه الدالة
      />
      <Routes>
        
        <Route path="/" element={
          <div className="home-page">
            <CategoryFilter />
            <Products 
              addToCart={addToCart} 
              toggleWishlist={toggleWishlist} 
            />
            <div className="featured-section">
              <Home/>
            </div>
            <Ntha />
          </div>
        } />
        <Route 
          path="/Hos" 
          element={
            <Hos 
              addToCart={addToCart} 
              toggleWishlist={toggleWishlist} 
              cart={cart}
              wishlist={wishlist}
            />
          } 
        />
        <Route 
          path="/makeup" 
          element={
            <Hos 
              addToCart={addToCart} 
              toggleWishlist={toggleWishlist} 
              cart={cart}
              wishlist={wishlist}
              initialCategory="مكياج"
            />
          } 
        />
        <Route 
          path="/skincare" 
          element={
            <Hos 
              addToCart={addToCart} 
              toggleWishlist={toggleWishlist} 
              cart={cart}
              wishlist={wishlist}
              initialCategory="العناية بالبشرة"
            />
          } 
        />
        <Route 
          path="/perfumes" 
          element={
            <Hos 
              addToCart={addToCart} 
              toggleWishlist={toggleWishlist} 
              cart={cart}
              wishlist={wishlist}
              initialCategory="عطور"
            />
          } 
        />
        <Route 
          path="/cat" 
          element={
            <Cat 
              addToCart={addToCart} 
              toggleWishlist={toggleWishlist} 
            />
          } 
        />
        
        <Route path="/contact" element={<Contact />} />
        <Route path="/auth" element={<UserAuth />} />
        <Route 
          path="/checkout" 
          element={
            <Checkout 
              cart={cart} 
              totalCart={totalCart} 
            />
          } 
        />
      </Routes>
    </Router>
  );
};

export default App;