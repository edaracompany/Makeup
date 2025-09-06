import React, { useState } from 'react';
import { FaCreditCard, FaMobileAlt, FaCheckCircle, FaLock } from 'react-icons/fa';
import './checkout.css';

const Checkout = ({ cart, totalCart }) => {
  const [paymentMethod, setPaymentMethod] = useState('visa');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handlePayment = (e) => {
    e.preventDefault();
    // محاكاة عملية الدفع
    setTimeout(() => {
      setPaymentSuccess(true);
    }, 2000);
  };

  if (paymentSuccess) {
    return (
      <div className="checkout-container">
        <div className="payment-success">
          <FaCheckCircle className="success-icon" />
          <h2>تم الدفع بنجاح!</h2>
          <p>سيصل الطلب خلال يومين</p>
          <button className="back-to-shopping" onClick={() => window.location.href = '/'}>
            العودة للتسوق
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-content">
        <h1>إتمام الشراء</h1>
        
        <div className="checkout-summary">
          <h2>ملخص الطلب</h2>
          <div className="order-items">
            {cart.map(item => (
              <div key={item.id} className="order-item">
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p>الكمية: {item.quantity}</p>
                </div>
                <div className="item-price">EGP{(item.price * item.quantity).toLocaleString()}</div>
              </div>
            ))}
          </div>
          <div className="order-total">
            <span>المجموع الكلي:</span>
            <span>EGP{totalCart.toLocaleString()}</span>
          </div>
        </div>

        <div className="payment-methods">
          <h2>اختر طريقة الدفع</h2>
          <div className="method-options">
            <div 
              className={`method-option ${paymentMethod === 'visa' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('visa')}
            >
              <FaCreditCard />
              <span>الدفع بالفيزا</span>
            </div>
            <div 
              className={`method-option ${paymentMethod === 'vodafone' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('vodafone')}
            >
              <FaMobileAlt />
              <span>فودافون كاش</span>
            </div>
          </div>

          {paymentMethod === 'visa' ? (
            <form className="visa-form" onSubmit={handlePayment}>
              <div className="form-group">
                <label>رقم البطاقة</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>اسم صاحب البطاقة</label>
                <input
                  type="text"
                  placeholder="اسمك كما هو مدون على البطاقة"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>تاريخ الانتهاء</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="text"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="security-note">
                <FaLock />
                <span>بياناتك محمية ومشفرة</span>
              </div>
              <button type="submit" className="pay-now-btn">
                دفع الآن
              </button>
            </form>
          ) : (
            <form className="vodafone-form" onSubmit={handlePayment}>
              <div className="form-group">
                <label>رقم الهاتف</label>
                <input
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                />
              </div>
              <p className="vodafone-instructions">
                ستصلك رسالة على هاتفك لتأكيد عملية الدفع
              </p>
              <button type="submit" className="pay-now-btn">
                تأكيد الدفع
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checkout;