import React, { useState, useEffect } from 'react';
import './CategoryFilter.css';
import { useNavigate } from 'react-router-dom';

const CategoryFilter = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80",
      title: "جمالك استثمارك",
      subtitle: "اكتشفي أحدث منتجات التجميل من أفضل الماركات العالمية",
      buttonText: "تسوق الآن",
      overlay: "gradient"
    },
    {
      image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80",
      title: "عروض خاصة محدودة",
      subtitle: "خصم يصل إلى 30% على مجموعة العناية بالبشرة",
      buttonText: "استفيدي الآن",
      overlay: "light"
    },
    {
      image: "https://images.unsplash.com/photo-1595877244574-e90ce41ce089?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80",
      title: "مجموعة العطور الجديدة",
      subtitle: "عطور تناسب شخصيتك وتضفي لمسة ساحرة",
      buttonText: "اكتشفي المجموعة",
      overlay: "dark"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToShop = () => {
    navigate('/Hos');
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div className="hero-section">
      <div className="hero-slides">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''} ${slide.overlay}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="slide-content">
              <h1>{slide.title}</h1>
              <p>{slide.subtitle}</p>
              <button onClick={goToShop} className="hero-btn">
                {slide.buttonText}
                <span className="btn-icon">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="slide-controls">
        <button className="control-btn prev" onClick={prevSlide}>
          ‹
        </button>
        <div className="slide-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
        <button className="control-btn next" onClick={nextSlide}>
          ›
        </button>
      </div>

      
    </div>
  );
};

export default CategoryFilter;