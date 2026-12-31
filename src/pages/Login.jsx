 

import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  User,
  ShieldCheck,
  AlertCircle,
  Code
} from "lucide-react";

import "./Home.css";
import "./Login.css";

// ==========================================
// Constants
// ==========================================

const STORAGE_KEYS = {
  USERS: "shopsphere_users",
  CURRENT_USER: "shopsphere_user",
  REMEMBER_EMAIL: "shopsphere_remember_email"
};

const DEMO_ACCOUNT = {
  id: 1,
  name: "Demo Student",
  email: "student@example.com",
  password: "Student@123"
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ==========================================
// Utility Functions
// ==========================================

function getInitialFormData() {
  let savedEmail = "";

  try {
    savedEmail =
      localStorage.getItem(STORAGE_KEYS.REMEMBER_EMAIL) || "";
  } catch {
    savedEmail = "";
  }

  return {
    email: savedEmail,
    password: "",
    rememberMe: Boolean(savedEmail)
  };
}

function validateLoginForm({ email, password }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 6) {
    errors.password =
      "Password must contain at least 6 characters.";
  }

  return errors;
}

function getRegisteredUsers() {
  const storedUsers = JSON.parse(
    localStorage.getItem(STORAGE_KEYS.USERS) || "[]"
  );

  return Array.isArray(storedUsers) ? storedUsers : [];
}

function authenticateUser(email, password) {
  const registeredUsers = getRegisteredUsers();

  const users = [...registeredUsers, DEMO_ACCOUNT];

  return users.find(
    (user) =>
      typeof user?.email === "string" &&
      user.email.toLowerCase() === email.trim().toLowerCase() &&
      user.password === password
  );
}

function saveLoginSession(user, rememberMe, email) {
  const session = {
    id: user.id,
    name: user.name,
    email: user.email,
    loginTime: new Date().toISOString()
  };

  if (rememberMe) {
    localStorage.setItem(
      STORAGE_KEYS.REMEMBER_EMAIL,
      email.trim().toLowerCase()
    );
  } else {
    localStorage.removeItem(STORAGE_KEYS.REMEMBER_EMAIL);
  }

  localStorage.setItem(
    STORAGE_KEYS.CURRENT_USER,
    JSON.stringify(session)
  );
}

// ==========================================
// Reusable Input Component
// ==========================================

function LoginInput({
  id,
  label,
  name,
  type = "text",
  value,
  placeholder,
  icon: Icon,
  error,
  autoComplete,
  onChange,
  children
}) {
  return (
    <div className="login-form-group">
      <label htmlFor={id}>
        {label} <span>*</span>
      </label>

      <div
        className={`login-input-box ${
          error ? "login-input-error" : ""
        }`}
      >
        <Icon size={20} aria-hidden="true" />

        <input
          id={id}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          required
        />

        {children}
      </div>

      {error && (
        <small
          id={`${id}-error`}
          className="login-field-error"
        >
          {error}
        </small>
      )}
    </div>
  );
}

// ==========================================
// Header Component
// ==========================================

function LoginHeader() {
  return (
    <header className="login-header">
      <Link to="/" className="home-brand">
        <span className="brand-icon">S</span>

        <span>
          ShopSphere{" "}
          <span className="brand-highlight">Exams</span>
        </span>
      </Link>

      <Link to="/" className="login-back-home">
        <ArrowLeft size={17} />
        Back to Home
      </Link>
    </header>
  );
}

// ==========================================
// Footer Component
// ==========================================

function LoginFooter() {
  return (
    <footer className="login-footer">
      <span>
        © {new Date().getFullYear()} ShopSphere Exams.
        All rights reserved.
      </span>

      <div className="login-footer-links">
        <Link to="/">Home</Link>
        <Link to="/exams">Examinations</Link>
        <a href="/#about-us">About Us</a>
        <a href="/#faq-section">Help Center</a>
      </div>

      <span className="login-footer-developed">
        <Code size={17} />
        Developed by Gunjan
      </span>
    </footer>
  );
}

// ==========================================
// Main Login Component
// ==========================================

function Login() {
  const navigate = useNavigate();
  const submitLock = useRef(false);

  const [formData, setFormData] = useState(getInitialFormData);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle Input Changes
  function handleInputChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));

    setLoginError("");
  }

  // Toggle Password Visibility
  function togglePassword() {
    setShowPassword((previous) => !previous);
  }

  // Handle Login Submission
  function handleLogin(event) {
    event.preventDefault();

    if (submitLock.current) return;

    setLoginError("");

    const validationErrors = validateLoginForm(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    submitLock.current = true;
    setIsSubmitting(true);

    let loginSuccessful = false;

    try {
      const user = authenticateUser(
        formData.email,
        formData.password
      );

      if (!user) {
        setLoginError("Invalid email or password.");
        return;
      }

      saveLoginSession(
        user,
        formData.rememberMe,
        formData.email
      );

      navigate("/", { replace: true });

      loginSuccessful = true;
    } catch {
      setLoginError("Unable to login. Please try again.");
    } finally {
      if (!loginSuccessful) {
        submitLock.current = false;
        setIsSubmitting(false);
      }
    }
  }

  return (
    <div className="login-page">

      <LoginHeader />

      <main className="login-main-container">
        <section className="login-form-section">
          <div className="login-form-container">

            {/* Login Heading */}

            <div className="login-form-heading">
              <div className="login-user-icon">
                <User size={31} />
              </div>

              <span className="login-form-label">
                STUDENT PORTAL
              </span>

              <h1>Welcome Back!</h1>

              <p>
                Enter your account details to continue
                your learning journey.
              </p>
            </div>

            {/* Login Error */}

            {loginError && (
              <div
                className="login-error-alert"
                role="alert"
              >
                <AlertCircle size={21} />
                <span>{loginError}</span>
              </div>
            )}

            {/* Login Form */}

            <form
              className="student-login-form"
              onSubmit={handleLogin}
              aria-busy={isSubmitting}
              noValidate
            >

              {/* Email Input */}

              <LoginInput
                id="loginEmail"
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                placeholder="Enter your email address"
                icon={Mail}
                autoComplete="email"
                error={errors.email}
                onChange={handleInputChange}
              />

              {/* Password Input */}

              <LoginInput
                id="loginPassword"
                label="Password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                placeholder="Enter your password"
                icon={Lock}
                autoComplete="current-password"
                error={errors.password}
                onChange={handleInputChange}
              >
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={togglePassword}
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </LoginInput>

              {/* Remember Me */}

              <div className="login-form-options">
                <label className="remember-me-label">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                  />

                  Remember my email
                </label>

                <a
                  href="/#faq-section"
                  className="login-help-link"
                >
                  Need Help?
                </a>
              </div>

              {/* Submit Button */}

              <button
                type="submit"
                className="student-login-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Signing in..."
                ) : (
                  <>
                    Sign In <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>

            {/* Signup Link */}

            <div className="login-signup-section">
              <p>
                Don't have an account?{" "}
                <Link to="/signup">
                  Create Account
                </Link>
              </p>
            </div>

            {/* Security Information */}

            <div className="login-security-info">
              <ShieldCheck size={19} />

              <span>
                Demonstration login using browser storage.
              </span>
            </div>

          </div>
        </section>
      </main>

      <LoginFooter />

    </div>
  );
}

export default Login;