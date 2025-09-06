import React, { useState } from 'react';
import { FaUser, FaLock, FaEnvelope, FaEye, FaEyeSlash, FaGoogle, FaFacebook, FaCheck, FaExclamationTriangle } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './UserAuth.css';

const UserAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // محاكاة عملية انتظار للخادم
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (isLogin) {
        // محاكاة تسجيل الدخول
        console.log('بيانات تسجيل الدخول:', formData);
        toast.success('تم تسجيل الدخول بنجاح!', {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      } else {
        // محاكاة إنشاء حساب
        console.log('بيانات التسجيل:', formData);
        toast.success('تم إنشاء الحساب بنجاح!', {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
        
        // الانتقال إلى صفحة تسجيل الدخول بعد إنشاء الحساب
        setTimeout(() => {
          setIsLogin(true);
        }, 2000);
      }
    } catch (error) {
      toast.error('حدث خطأ، يرجى المحاولة مرة أخرى', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    
    // محاكاة تسجيل الدخول عبر جوجل
    setTimeout(() => {
      toast.info('جاري التوجيه إلى جوجل...', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      
      setIsLoading(false);
    }, 1000);
  };

  const handleFacebookLogin = () => {
    setIsLoading(true);
    
    // محاكاة تسجيل الدخول عبر فيسبوك
    setTimeout(() => {
      toast.info('جاري التوجيه إلى فيسبوك...', {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="user-auth-container">
      <ToastContainer />
      <div className="auth-background">
        <div className="auth-shape auth-shape-1"></div>
        <div className="auth-shape auth-shape-2"></div>
      </div>
      
      <div className="auth-card">
        <div className="auth-header">
          <h2>{isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}</h2>
          <p>{isLogin ? 'مرحباً بعودتك! سجل دخولك للمتابعة' : 'انضم إلينا واستمتع بتجربة تسوق فريدة'}</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">الاسم الكامل</label>
              <div className="input-with-icon">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="أدخل اسمك الكامل"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">البريد الإلكتروني</label>
            <div className="input-with-icon">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="أدخل بريدك الإلكتروني"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">كلمة المرور</label>
            <div className="input-with-icon">
              <FaLock className="input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder={isLogin ? "أدخل كلمة المرور" : "أنشئ كلمة مرور قوية"}
                required
                disabled={isLoading}
                minLength={6}
              />
              <span 
                className="password-toggle"
                onClick={() => !isLoading && setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {!isLogin && (
              <div className="password-hint">
                <FaExclamationTriangle /> كلمة المرور يجب أن تكون至少 6 أحرف
              </div>
            )}
          </div>

          {isLogin && (
            <div className="remember-forgot">
              <label className="remember-me">
                <input type="checkbox" disabled={isLoading} />
                <span>تذكرني</span>
              </label>
              <a href="#forgot" className="forgot-password">نسيت كلمة المرور؟</a>
            </div>
          )}

          <button 
            type="submit" 
            className={`auth-submit-btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <span>جاري المعالجة...</span>
            ) : (
              <span>{isLogin ? 'تسجيل الدخول' : 'إنشاء حساب'}</span>
            )}
          </button>

          <div className="auth-divider">
            <span>أو</span>
          </div>

          <div className="social-auth">
            <button 
              type="button" 
              className="social-btn google-btn"
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              <FaGoogle /> <span>المتابعة مع جوجل</span>
            </button>
            <button 
              type="button" 
              className="social-btn facebook-btn"
              onClick={handleFacebookLogin}
              disabled={isLoading}
            >
              <FaFacebook /> <span>المتابعة مع فيسبوك</span>
            </button>
          </div>

          <div className="auth-switch">
            <p>
              {isLogin ? 'ليس لديك حساب؟' : 'لديك حساب بالفعل؟'} 
              <span onClick={() => !isLoading && setIsLogin(!isLogin)}>
                {isLogin ? ' أنشئ حساب الآن' : ' سجل الدخول'}
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserAuth;