import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../api/api';
import './AuthPages.css';

function LoginPage({ onLoginSuccess }) {
  // State for form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // State for UI feedback
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Navigation hook
  const navigate = useNavigate();

  /**
   * Handle form submission
   * This function:
   * 1. Prevents default form behavior
   * 2. Validates inputs
   * 3. Calls login API
   * 4. Saves user to localStorage
   * 5. Updates parent state
   * 6. Redirects to home
   */
  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent page reload

    // Clear previous errors
    setError('');

    // Validate inputs
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    if (!password.trim()) {
      setError('Password is required');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    // Show loading state
    setLoading(true);

    try {
      // Call backend API
      const response = await userAPI.login(email, password);
      const user = response.data;

      // Success! User object received
      console.log('Login successful:', user);

      // Save user to browser localStorage
      // This persists login across page refreshes
      localStorage.setItem('user', JSON.stringify(user));

      // Update parent component state
      onLoginSuccess(user);

      // Redirect to home page
      navigate('/');

    } catch (err) {
      // Handle login errors
      console.error('Login error:', err);

      // Show error message to user
      if (err.response?.status === 401) {
        setError('Invalid email or password');
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Login failed. Please try again.');
      }

    } finally {
      // Hide loading state (regardless of success/failure)
      setLoading(false);
    }
  };

  /**
   * Handle "Register" link click
   * Navigate to register page
   */
  const handleRegisterClick = () => {
    navigate('/register');
  };

  /**
   * Handle "Forgot Password" (placeholder)
   * In real app, this would trigger password reset flow
   */
  const handleForgotPassword = () => {
    alert('Password reset feature coming soon!');
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        {/* Header */}
        <div className="auth-header">
          <h1 className="auth-title">🚗 CarRent</h1>
          <h2>Welcome Back</h2>
          <p className="auth-subtitle">Sign in to your account to continue</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="error-message" role="alert">
            ⚠️ {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="auth-form-content">
          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              disabled={loading}
              autoFocus
              required
              className="form-input"
            />
            <small className="form-hint">
              Use your registered email address
            </small>
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <div className="password-input-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                disabled={loading}
                required
                className="form-input"
              />
              {/* Show/Hide Password Button */}
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Remember Me Checkbox */}
          <div className="form-group checkbox">
            <input
              id="remember"
              type="checkbox"
              defaultChecked={false}
              disabled={loading}
            />
            <label htmlFor="remember" className="checkbox-label">
              Remember me
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !email || !password}
            className="form-button"
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Forgot Password Link */}
        <div className="auth-links">
          <button
            type="button"
            className="link-button"
            onClick={handleForgotPassword}
          >
            Forgot password?
          </button>
        </div>

        {/* Register Link */}
        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <button
              type="button"
              className="link-button-prominent"
              onClick={handleRegisterClick}
            >
              Sign up now
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;