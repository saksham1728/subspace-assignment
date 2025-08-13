import React, { useState, useEffect } from "react";
import { useSignUpEmailPassword, useAuthenticationStatus } from "@nhost/react";
import { Link, useNavigate } from "react-router-dom";
import {
  validateEmail,
  validatePassword,
  sanitizeInput,
} from "../utils/validation";

const SignupForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [validationErrors, setValidationErrors] = useState({});
  const [signupSuccess, setSignupSuccess] = useState(false);
  const { signUpEmailPassword, isLoading, error } = useSignUpEmailPassword();
  const { isAuthenticated } = useAuthenticationStatus();
  const navigate = useNavigate();

  // Cleanup effect to reset form state when component unmounts
  useEffect(() => {
    return () => {
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setValidationErrors({});
      setSignupSuccess(false);
    };
  }, []);

  const validateForm = () => {
    const errors = {};

    const emailError = validateEmail(email);
    if (emailError) errors.email = emailError;

    const passwordError = validatePassword(password);
    if (passwordError) errors.password = passwordError;

    if (!confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Monitor authentication status after signup
  useEffect(() => {
    if (signupSuccess && isAuthenticated) {
      // User is now authenticated after signup, redirect to dashboard
      console.log("User authenticated after signup, redirecting to dashboard");
      setTimeout(() => {
        navigate("/", { replace: true });
      }, 1500);
    }
  }, [signupSuccess, isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const sanitizedEmail = sanitizeInput(email);

      // Sign up the user - Nhost will automatically sign them in
      const signupResult = await signUpEmailPassword(sanitizedEmail, password);
      console.log("Signup result:", signupResult);

      // Check if signup was successful
      if (signupResult.isSuccess || (!signupResult.isError && !error)) {
        setSignupSuccess(true);
        // The useEffect above will handle the redirect when isAuthenticated becomes true
      }
    } catch (err) {
      console.error("Signup error:", err);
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
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join us and start chatting with AI</p>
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
                setValidationErrors((prev) => ({ ...prev, email: null }));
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
                setValidationErrors((prev) => ({ ...prev, password: null }));
              }
            }}
            required
            placeholder="Enter your password (min 6 characters)"
          />
          {validationErrors.password && (
            <div className="error">{validationErrors.password}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (validationErrors.confirmPassword) {
                setValidationErrors((prev) => ({
                  ...prev,
                  confirmPassword: null,
                }));
              }
            }}
            required
            placeholder="Confirm your password"
          />
          {validationErrors.confirmPassword && (
            <div className="error">{validationErrors.confirmPassword}</div>
          )}
        </div>

        {signupSuccess && (
          <div className="success-message">
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🎉</div>
            <strong>Account created successfully!</strong>
            <br />
            <small>Redirecting to dashboard...</small>
          </div>
        )}

        {error && (
          <div className="error">
            {error?.message || "An error occurred during sign up"}
          </div>
        )}

        <button
          type="submit"
          className="btn"
          disabled={
            isLoading ||
            signupSuccess ||
            !email ||
            !password ||
            !confirmPassword
          }
        >
          {isLoading
            ? "Creating Account..."
            : signupSuccess
            ? "Success!"
            : "Sign Up"}
        </button>

        <div className="auth-footer">
          <p style={{ color: "#718096", marginBottom: "0.5rem" }}>
            Already have an account?{" "}
            <Link to="/login" className="auth-link">
              Sign In
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default SignupForm;
