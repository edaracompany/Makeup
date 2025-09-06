import React, { useState, useEffect } from 'react';
import './contact.css';

const BeautyTips = () => {
  const [tips, setTips] = useState([]);
  const [activeTab, setActiveTab] = useState('tips');

  useEffect(() => {
    // بيانات وهمية للنصائح
    const mockTips = [
      {
        id: 1,
        title: "كيفية العناية بالبشرة الجافة في الشتاء",
        category: "العناية بالبشرة",
        description: "اكتشفي أفضل الطرق للعناية بالبشرة الجافة خلال فصل الشتاء للحفاظ على نضارتها ورطوبتها.",
        beforeImage: "https://th.bing.com/th/id/R.adac8c4ab87629b9b8465a3ed2110955?rik=vvc2hOGKa0%2fQ0Q&riu=http%3a%2f%2fvillanomd.com%2ffacechart%2fimg%2ffacechart-Villano.jpg&ehk=L%2by%2fsFk%2ffxkZ6%2b9vWdBrpVF%2bY5YefIWdgKHKBJFkxTM%3d&risl=&pid=ImgRaw&r=0",
        afterImage: "https://i.pinimg.com/736x/74/10/d8/7410d8fbc0d0e8febfd8bd55120c32ac.jpg",
        author: {
          name: "سارة أحمد",
          avatar: "https://th.bing.com/th/id/OIP.7_dy5pT3w1w7q4JfZ5q2JAHaHa?rs=1&pid=ImgDetMain"
        },
        date: "15 نوفمبر 2023",
        rating: 4.8
      },
      {
        id: 2,
        title: "أفضل تقنيات المكياج للعيون الواسعة",
        category: "مكياج",
        description: "تعلمي تقنيات المكياج التي تبرز جمال عينيك وتجعلها تبدو أكثر اتساعًا وجاذبية.",
        beforeImage: "https://thumbs.dreamstime.com/z/woman-natural-beauty-makeup-portrait-fashion-model-touching-face-hands-beautiful-girl-skin-care-treatment-woman-natural-140288618.jpg?w=768",
        afterImage: "https://thumbs.dreamstime.com/b/beautiful-woman-clean-fresh-skin-face-young-close-up-isolated-white-beauty-portrait-spa-smiling-perfect-55949681.jpg",
        author: {
          name: "ليلى مصطفى",
          avatar: "https://th.bing.com/th/id/OIP.-_6x6tq8-5hVK6dR4zJQzgHaHa?rs=1&pid=ImgDetMain"
        },
        date: "10 نوفمبر 2023",
        rating: 4.5
      },
      {
        id: 3,
        title: "روتين ليلي للعناية بالبشرة الدهنية",
        category: "العناية بالبشرة",
        description: "أفضل المنتجات والخطوات للعناية بالبشرة الدهنية خلال الليل للاستيقاظ ببشرة نقية.",
        beforeImage: "https://thumbs.dreamstime.com/z/female-model-touching-her-face-beauty-shot-young-female-model-woman-touching-her-face-eyes-closed-218954725.jpg",
        afterImage: "https://thumbs.dreamstime.com/b/beautiful-woman-face-eyelashes-beauty-healthy-skin-natural-makeup-studio-shot-beautiful-woman-face-eyelashes-beauty-134292235.jpg",
        author: {
          name: "نورا كمال",
          avatar: "https://th.bing.com/th/id/OIP.9fE_0sXx2Q2Q2Q2Q2Q2Q2QHaHa?rs=1&pid=ImgDetMain"
        },
        date: "5 نوفمبر 2023",
        rating: 4.9
      },
      {
        id: 4,
        title: "كيفية تطبيق العطور ليدوم تأثيرها طويلاً",
        category: "عطور",
        description: "أسرار تطبيق العطور على الجسم لضمان بقاء الرائحة الزكية لأطول فترة ممكنة.",
        beforeImage: "https://thumbs.dreamstime.com/z/beautiful-young-woman-healthy-skin-facial-treatment-skincare-cosmetology-concept-beautiful-young-woman-healthy-skin-138800035.jpg",
        afterImage: "https://thumbs.dreamstime.com/b/portret-van-jonge-mooie-kaukasische-vrouw-wat-betreft-haar-gezicht-78066372.jpg",
        author: {
          name: "ريم علي",
          avatar: "https://th.bing.com/th/id/OIP.0Q2Q2Q2Q2Q2Q2Q2Q2Q2Q2QHaHa?rs=1&pid=ImgDetMain"
        },
        date: "1 نوفمبر 2023",
        rating: 4.7
      }
    ];

    setTips(mockTips);
  }, []);

  // بيانات المكونات
  const componentsData = [
    {
      id: 1,
      name: "هيالورونيك أسيد",
      description: "مادة طبيعية تعمل على ترطيب البشرة بعمق وتحسين مرونتها",
      benefits: ["ترطيب عميق", "ملئ الخطوط الدقيقة", "تحسين نضارة البشرة"],
      image: "https://tse3.mm.bing.net/th/id/OIP.BaOV9uipCwjqF6sj2Z2-CgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
      id: 2,
      name: "فيتامين C",
      description: "مضاد قوي للأكسدة يحمي البشرة ويضيء البقع الداكنة",
      benefits: ["تفتيح البشرة", "مكافحة الشيخوخة", "حماية من الشمس"],
      image: "https://tse2.mm.bing.net/th/id/OIP._88BaYoL-MGmjP7Tm4qbGAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
      id: 3,
      name: "الريتينول",
      description: "صيغة متقدمة من فيتامين A تنشط تجدد الخلايا",
      benefits: ["مكافحة التجاعيد", "تنظيم إفراز الزيوت", "تحسين ملمس البشرة"],
      image: "https://tse1.mm.bing.net/th/id/OIP.D-_x96S9E493Y06MppIMKAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
      id: 4,
      name: "النياسيناميد",
      description: "يساعد في تقليل المسام الواسعة وتحسين حاجز البشرة",
      benefits: ["تهدئة البشرة", "تقليل الاحمرار", "تحسين مرونة الجلد"],
      image: "https://vanillacosmetics.com/wp-content/uploads/2022/11/WhatsApp-Image-2023-04-24-at-5.58.06-PM.jpeg"
    }
  ];

  // دالة للتحكم في السلايدر
  const handleSlider = (e, id) => {
    const slider = e.target;
    const afterImage = document.querySelector(`#tip-${id} .after-image`);
    afterImage.style.width = `${slider.value}%`;
  };

  return (
    <section className="beauty-tips-section">
      <div className="beauty-header">
        <div className="header-content">
          <h2 className="beauty-title">عالم الجمال الفاخر</h2>
          <p className="beauty-subtitle">
            اكتشفي أسرار الجمال مع أفضل النصائح والخبرات في عالم المكياج والعناية بالبشرة والعطور
          </p>
        </div>
      </div>

      {/* أزرار التبويب */}
      <div className="tabs-container">
        <button 
          className={`tab-btn ${activeTab === 'tips' ? 'active' : ''}`}
          onClick={() => setActiveTab('tips')}
        >
          نصائح تجميلية
        </button>
        <button 
          className={`tab-btn ${activeTab === 'components' ? 'active' : ''}`}
          onClick={() => setActiveTab('components')}
        >
          مكونات بعض منتجاتنا
        </button>
      </div>

      {activeTab === 'tips' && (
        <div className="tips-grid">
          {tips.map(tip => (
            <div className="tip-card" key={tip.id} id={`tip-${tip.id}`}>
              <div className="card-badge">نصيحة جديدة</div>
              
              <div className="card-image-container">
                <div className="before-after-slider">
                  <div className="before-image">
                    <img src={tip.beforeImage} alt="قبل النصيحة" />
                    <span className="image-label">قبل</span>
                  </div>
                  <div className="after-image" style={{ width: '50%' }}>
                    <img src={tip.afterImage} alt="بعد النصيحة" />
                    <span className="image-label">بعد</span>
                  </div>
                  <input 
                    type="range" 
                    className="slider" 
                    min="0" 
                    max="100" 
                    value="50"
                    onChange={(e) => handleSlider(e, tip.id)}
                  />
                </div>
              </div>
              
              <div className="card-content">
                <div className="tip-meta">
                  <span className="tip-category">{tip.category}</span>
                  <div className="tip-rating">
                    <i className="fas fa-star star-icon"></i>
                    <span>{tip.rating}</span>
                  </div>
                </div>
                
                <h3 className="tip-title">{tip.title}</h3>
                <p className="tip-description">{tip.description}</p>
                
                <div className="tip-footer">
                  <div className="tip-author">
                    <img src={tip.author.avatar} alt={tip.author.name} className="author-avatar" />
                    <span className="author-name">{tip.author.name}</span>
                  </div>
                  <span className="tip-date">{tip.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'components' && (
        <div className="components-section">
          <h3 className="components-title">مكونات منتجاتنا الفاخرة</h3>
          <p className="components-subtitle">نختار أفضل المكونات الطبيعية والفعالة لمنتجاتنا لضمان أفضل النتائج لبشرتك</p>
          
          <div className="components-grid">
            {componentsData.map(component => (
              <div className="component-card" key={component.id}>
                <div className="component-image">
                  <img src={component.image} alt={component.name} />
                </div>
                <div className="component-content">
                  <h4 className="component-name">{component.name}</h4>
                  <p className="component-description">{component.description}</p>
                  <div className="component-benefits">
                    <h5>الفوائد:</h5>
                    <ul>
                      {component.benefits.map((benefit, index) => (
                        <li key={index}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default BeautyTips;