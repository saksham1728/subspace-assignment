import React, { useState } from 'react';
import { useSignInEmailPassword } from '@nhost/react';
import { Link, useNavigate } from 'react-router-dom';
import { validateEmail, validatePassword, sanitizeInput } from '../utils/validation';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationErrors, setValidationErrors] = useState({});
  const { signInEmailPassword, isLoading, error } = useSignInEmailPassword();
  const navigate = useNavigate();

  const validateForm = () => {
    const errors = {};
    
    const emailError = validateEmail(email);
    if (emailError) errors.email = emailError;
    
    const passwordError = validatePassword(password);
    if (passwordError) errors.password = passwordError;
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      const sanitizedEmail = sanitizeInput(email);
      const result = await signInEmailPassword(sanitizedEmail, password);
      
      console.log('Login result:', result); // Debug log
      
      if (result.isSuccess) {
        navigate('/', { replace: true });
      } else if (result.isError) {
        console.error('Login error:', result.error);
      }
    } catch (err) {
      console.error('Login error:', err);
    }
  };

  return (
    <div className="auth-container">
      <div className="floating-shapes">
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
      </div>
      
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-header">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to continue your conversations</p>
          <a 
            href="https://github.com/saksham1728/subspace-assignment" 
            target="_blank" 
            rel="noopener noreferrer"
            className="github-button"
          >
            <svg className="github-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            View Repository
          </a>
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (validationErrors.email) {
                setValidationErrors(prev => ({ ...prev, email: null }));
              }
            }}
            required
            placeholder="Enter your email"
          />
          {validationErrors.email && (
            <div className="error">{validationErrors.email}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (validationErrors.password) {
                setValidationErrors(prev => ({ ...prev, password: null }));
              }
            }}
            required
            placeholder="Enter your password"
          />
          {validationErrors.password && (
            <div className="error">{validationErrors.password}</div>
          )}
        </div>

        {error && (
          <div className="error">
            {error.error === 'unverified-user' ? (
              <div>
                <strong>Email verification required!</strong>
                <br />
                Please check your email and click the verification link, or disable email verification in your Nhost project settings.
              </div>
            ) : (
              error.message || 'An error occurred during sign in'
            )}
          </div>
        )}

        <button 
          type="submit" 
          className="btn" 
          disabled={isLoading || !email || !password}
        >
          {isLoading ? 'Signing In...' : 'Sign In'}
        </button>

        <div className="auth-footer">
          <p style={{ color: "#718096", marginBottom: "0.5rem" }}>
            Don't have an account?{" "}
            <Link to="/signup" className="auth-link">
              Sign Up
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;