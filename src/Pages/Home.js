import React from 'react';
import './Home.css';
import { FaTruck, FaHeadset, FaGlobeAfrica, FaExchangeAlt } from 'react-icons/fa';

const Home = () => {
  const services = [
    {
      icon: <FaTruck className="service-icon" />,
      title: "الشحن لجميع المحافظات والبلدان العربية",
      description: "خدمة شحن سريعة وآمنة لكل أنحاء الوطن العربي"
    },
    {
      icon: <FaHeadset className="service-icon" />,
      title: "دعم 24/7",
      description: "فريق دعم فني متاح على مدار الساعة لمساعدتك"
    },
    {
      icon: <FaGlobeAfrica className="service-icon" />,
      title: "جميع أنحاء الجمهورية",
      description: "توصيل لكل المحافظات والقرى بدون استثناء"
    },
    {
      icon: <FaExchangeAlt className="service-icon" />,
      title: "14 يوم استبدال واسترجاع",
      description: "ضمان استبدال أو استرجاع خلال أسبوعين من الشراء"
    }
  ];

  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">خدماتنا المميزة</h2>
        <br></br><br></br>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="icon-container">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;