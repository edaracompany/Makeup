import React from 'react';
import './Ntha.css';
import { FaFacebook, FaInstagram, FaTwitter, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const Ntha = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* القسم العلوي */}
        <div className="footer-top">
          <div className="footer-about">
            <h3>الابداع</h3>
            <p>
              نتطلع لخلق ذوق مختلف في عالم صناعة الأزياء للسيدات بهوية عربية تتماشى مع حداثته بصناعة وايدي مصرية
            </p>
            <div className="social-icons">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaTwitter /></a>
            </div>
          </div>

          <div className="footer-links">
            <h3>روابط مفيدة</h3>
            <ul>
              <li><a href="/">الرئيسية</a></li>
              <li><a href="/Hos">المتجر</a></li>
              <li><a href="/contact">تواصل معنا</a></li>
              <li><a href="/about">من نحن</a></li>
              <li><a href="/categories">التصنيفات</a></li>
            </ul>
          </div>

          <div className="footer-categories">
            <h3>التصنيفات</h3>
            <ul>
              <li><a href="#">دريسات</a></li>
              <li><a href="#">بنطلون</a></li>
              <li><a href="#">شميزات</a></li>
              <li><a href="#">كارديجان</a></li>
            </ul>
          </div>

          <div className="footer-branches">
            <h3>فروعنا</h3>
            <ul>
              <li><FaMapMarkerAlt /> القاهرة: 5 شارع حورس متفرع من شارع الأهرام - روكسي - مصر الجديدة</li>
              <li><FaMapMarkerAlt /> طنطا: 9 حسان بن ثابت أمام كوافير فرح وبجوار محل كارينا</li>
              <li><FaMapMarkerAlt /> المحلة الكبرى: شارع شكري القوتلي - أمام كنتاكي</li>
              <li><FaMapMarkerAlt /> المحلة الكبرى: ابريكوت شارع الجيش خلف جامع قادوس بالمشحمة</li>
              <li><FaMapMarkerAlt /> سمنود: شارع العراضي - أعلي مزلقان زهران</li>
              <li><FaMapMarkerAlt /> المنصورة: توشكي أمام ستاد جامعة المنصورة بجوار جيم profit</li>
              <li><FaMapMarkerAlt /> الفرع الرئيسي القاهرة: عباس العقاد - 8 شارع عبد العظيم الغلمي</li>
            </ul>
          </div>
        </div>

        {/* القسم السفلي */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} نثـاء. جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  );
};

export default Ntha;