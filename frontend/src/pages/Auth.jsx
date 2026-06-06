import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser, clearError } from '../store/slices/authSlice';
import { FiUser, FiLock, FiMail, FiPhone, FiGlobe, FiInfo, FiCamera, FiCheckCircle, FiSun, FiMoon, FiEye, FiEyeOff } from 'react-icons/fi';
import './Auth.css';
import Dropdown from '../components/Dropdown';

const Auth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [avatarImage, setAvatarImage] = useState(null);
  
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark-theme');
      root.classList.remove('light-theme');
    } else {
      root.classList.add('light-theme');
      root.classList.remove('dark-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const { isAuthenticated, authError, isLoading } = useSelector((state) => state.auth);

  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'

  // Login form state
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  
  // Registration form state
  const [registerForm, setRegisterForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'Procurement Officer',
    country: '',
    password: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Clear Redux auth error when toggling tabs
    dispatch(clearError());
    setErrors({});
  }, [activeTab, dispatch]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm(prev => ({ ...prev, [name]: value }));
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginForm.username.trim() || !loginForm.password.trim()) {
      alert('Please fill in both fields.');
      return;
    }
    dispatch(loginUser(loginForm));
  };

  const validateRegister = () => {
    const tempErrors = {};
    if (!registerForm.firstName.trim()) tempErrors.firstName = 'First name is required.';
    if (!registerForm.lastName.trim()) tempErrors.lastName = 'Last name is required.';
    if (!registerForm.country.trim()) tempErrors.country = 'Country is required.';
    
    if (!registerForm.email.trim()) {
      tempErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(registerForm.email)) {
      tempErrors.email = 'Enter a valid email address.';
    }

    if (!registerForm.phone.trim()) {
      tempErrors.phone = 'Phone number is required.';
    }

    if (!registerForm.password) {
      tempErrors.password = 'Password is required.';
    } else if (registerForm.password.length < 8) {
      tempErrors.password = 'Password must be at least 8 characters.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!validateRegister()) return;

    dispatch(registerUser({
      ...registerForm,
      avatarUrl: avatarImage
    }));
  };

  return (
    <div className="auth-page-container">
      <button onClick={toggleTheme} className="auth-theme-toggle-btn" title="Toggle theme">
        {theme === 'dark' ? <FiSun /> : <FiMoon />}
      </button>
      <div className="auth-glass-shape shape1"></div>
      <div className="auth-glass-shape shape2"></div>
      
      <div className="auth-card">
        <div className="auth-tabs">
          <button 
            className={`auth-tab-btn ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button 
            className={`auth-tab-btn ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            Register
          </button>
        </div>

        {authError && (
          <div className="auth-error-alert">
            <span>{authError}</span>
          </div>
        )}

        {activeTab === 'login' ? (
          <div className="auth-form-wrapper login-screen-animated">
            <div className="photo-container">
              <div className="photo-circle">
                <FiUser className="placeholder-avatar" />
                <div className="photo-badge">
                  <FiCheckCircle />
                </div>
              </div>
              <h3>MKD Vendor Portal</h3>
              <p className="photo-caption">Log in to enter the system</p>
            </div>

            <form onSubmit={handleLoginSubmit} className="auth-inputs-form">
              <div className="input-field-group">
                <FiMail className="field-icon" />
                <input 
                  type="text" 
                  name="username" 
                  placeholder="Username or Email" 
                  value={loginForm.username}
                  onChange={handleLoginChange}
                  required
                />
              </div>

              <div className="input-field-group">
                <FiLock className="field-icon" />
                <input 
                  type={showLoginPassword ? 'text' : 'password'} 
                  name="password" 
                  placeholder="Password" 
                  value={loginForm.password}
                  onChange={handleLoginChange}
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowLoginPassword(prev => !prev)}
                  title={showLoginPassword ? "Hide password" : "Show password"}
                >
                  {showLoginPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              <button type="submit" className="auth-submit-btn" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
              </button>
            </form>
          </div>
        ) : (
          <div className="auth-form-wrapper register-screen-animated">
            <div className="photo-container">
              <div className="photo-circle uploadable" onClick={triggerFileInput}>
                {avatarImage ? (
                  <img src={avatarImage} alt="Preview" className="photo-preview-img" />
                ) : (
                  <>
                    <FiCamera className="placeholder-avatar" />
                    <span className="photo-overlay-text">Photo</span>
                  </>
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  accept="image/*"
                  onChange={handlePhotoChange}
                />
              </div>
              <h3>ERP Account Registry</h3>
            </div>

            <form onSubmit={handleRegisterSubmit} className="auth-register-form">
              <div className="auth-register-grid">
                <div className="input-field-group">
                  <FiUser className="field-icon" />
                  <input 
                    type="text" 
                    name="firstName" 
                    placeholder="First Name" 
                    value={registerForm.firstName}
                    onChange={handleRegisterChange}
                    className={errors.firstName ? 'error-border' : ''}
                  />
                  {errors.firstName && <span className="reg-error">{errors.firstName}</span>}
                </div>

                <div className="input-field-group">
                  <FiUser className="field-icon" />
                  <input 
                    type="text" 
                    name="lastName" 
                    placeholder="Last Name" 
                    value={registerForm.lastName}
                    onChange={handleRegisterChange}
                    className={errors.lastName ? 'error-border' : ''}
                  />
                  {errors.lastName && <span className="reg-error">{errors.lastName}</span>}
                </div>

                <div className="input-field-group">
                  <FiMail className="field-icon" />
                  <input 
                    type="email" 
                    name="email" 
                    placeholder="Email Address" 
                    value={registerForm.email}
                    onChange={handleRegisterChange}
                    className={errors.email ? 'error-border' : ''}
                  />
                  {errors.email && <span className="reg-error">{errors.email}</span>}
                </div>

                <div className="input-field-group">
                  <FiPhone className="field-icon" />
                  <input 
                    type="text" 
                    name="phone" 
                    placeholder="Phone Number" 
                    value={registerForm.phone}
                    onChange={handleRegisterChange}
                    className={errors.phone ? 'error-border' : ''}
                  />
                  {errors.phone && <span className="reg-error">{errors.phone}</span>}
                </div>

                <div className="input-field-group">
                  <Dropdown
                    name="role"
                    value={registerForm.role}
                    onChange={handleRegisterChange}
                    options={[
                      'Procurement Officer',
                      'Vendor',
                      'Manager / Approver',
                      'Admin'
                    ]}
                    icon={<FiInfo />}
                  />
                </div>

                <div className="input-field-group">
                  <FiGlobe className="field-icon" />
                  <input 
                    type="text" 
                    name="country" 
                    placeholder="Country" 
                    value={registerForm.country}
                    onChange={handleRegisterChange}
                    className={errors.country ? 'error-border' : ''}
                  />
                  {errors.country && <span className="reg-error">{errors.country}</span>}
                </div>

                <div className="input-field-group full-width-span">
                  <FiLock className="field-icon" />
                  <input 
                    type={showRegisterPassword ? 'text' : 'password'} 
                    name="password" 
                    placeholder="Password (minimum 8 characters)" 
                    value={registerForm.password}
                    onChange={handleRegisterChange}
                    className={errors.password ? 'error-border' : ''}
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowRegisterPassword(prev => !prev)}
                    title={showRegisterPassword ? "Hide password" : "Show password"}
                  >
                    {showRegisterPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                  {errors.password && <span className="reg-error">{errors.password}</span>}
                </div>
              </div>

              <button type="submit" className="auth-submit-btn" disabled={isLoading}>
                {isLoading ? 'Registering...' : 'Register'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;
