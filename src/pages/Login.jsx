
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail, Lock, Eye, EyeOff, ArrowRight,
  ArrowLeft, User, ShieldCheck, AlertCircle, Code
} from "lucide-react";

import "./Home.css";
import "./Login.css";

const demoAccount = {
  id: 1,
  name: "Demo Student",
  email: "student@example.com",
  password: "Student@123"
};

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: localStorage.getItem("shopsphere_remember_email") || "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(Boolean(localStorage.getItem("shopsphere_remember_email")));
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");

  // Handle Input Change
  function handleInputChange(e) {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setLoginError("");
  }

  // Form Validation
  function validateForm() {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // Handle Login
  function handleLogin(e) {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const savedUsers = JSON.parse(localStorage.getItem("shopsphere_users") || "[]");
      const registeredUsers = Array.isArray(savedUsers) ? savedUsers : [];
      const allUsers = [...registeredUsers, demoAccount];

      const matchedUser = allUsers.find((user) =>
        user.email?.toLowerCase() === formData.email.trim().toLowerCase() &&
        user.password === formData.password
      );

      if (!matchedUser) {
        setLoginError("Invalid email or password.");
        return;
      }


      const loggedInUser = {
        id: matchedUser.id,
        name: matchedUser.name,
        email: matchedUser.email,
        loginTime: new Date().toISOString()
      };

      localStorage.setItem("shopsphere_user", JSON.stringify(loggedInUser));

      if (rememberMe) {
        localStorage.setItem("shopsphere_remember_email", formData.email.trim().toLowerCase());
      } else {
        localStorage.removeItem("shopsphere_remember_email");
      }

      navigate("/", { replace: true });

    } catch {
      setLoginError("Unable to login. Please try again.");
    }
  }

  return (
    <div className="login-page">

      {/* Header */}
      <header className="login-header">
        <Link to="/" className="home-brand">
          <span className="brand-icon">S</span>
          <span>ShopSphere <span className="brand-highlight">Exams</span></span>
        </Link>

        <Link to="/" className="login-back-home"><ArrowLeft size={17} /> Back to Home</Link>
      </header>

      {/* Main Login Section */}
      <main className="login-main-container">
        <section className="login-form-section">
          <div className="login-form-container">

            {/* Login Heading */}
            <div className="login-form-heading">
              <div className="login-user-icon"><User size={31} /></div>
              <span className="login-form-label">STUDENT PORTAL</span>
              <h1>Welcome Back!</h1>
              <p>Enter your account details to continue your learning journey.</p>
            </div>

            {/* Login Error */}
            {loginError && (
              <div className="login-error-alert" role="alert">
                <AlertCircle size={21} />
                <span>{loginError}</span>
              </div>
            )}

            {/* Login Form */}
            <form className="student-login-form" onSubmit={handleLogin} noValidate>

              {/* Email */}
              <div className="login-form-group">
                <label htmlFor="loginEmail">Email Address <span>*</span></label>

                <div className={`login-input-box ${errors.email ? "login-input-error" : ""}`}>
                  <Mail size={20} />
                  <input id="loginEmail" type="email" name="email" placeholder="Enter your email address" value={formData.email} onChange={handleInputChange} autoComplete="email" />
                </div>

                {errors.email && <small className="login-field-error">{errors.email}</small>}
              </div>

              {/* Password */}
              <div className="login-form-group">
                <label htmlFor="loginPassword">Password <span>*</span></label>

                <div className={`login-input-box ${errors.password ? "login-input-error" : ""}`}>
                  <Lock size={20} />
                  <input id="loginPassword" type={showPassword ? "text" : "password"} name="password" placeholder="Enter your password" value={formData.password} onChange={handleInputChange} autoComplete="current-password" />

                  <button type="button" className="password-toggle-btn" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                {errors.password && <small className="login-field-error">{errors.password}</small>}
              </div>

              {/* Remember Me */}
              <div className="login-form-options">
                <label className="remember-me-label">
                  <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                  Remember my email
                </label>

                <a href="/#faq-section" className="login-help-link">Need Help?</a>
              </div>

              {/* Login Button */}
              <button type="submit" className="student-login-button">
                Sign In <ArrowRight size={20} />
              </button>
            </form>

            {/* Signup Link */}
            <div className="login-signup-section">
              <p>Don't have an account? <Link to="/signup">Create Account</Link></p>
            </div>

            <div className="login-security-info">
              <ShieldCheck size={19} />
              <span>Demonstration login using browser storage.</span>
            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="login-footer">
        <span>@ {new Date().getFullYear()} ShopSphere Exams. All rights reserved.</span>

        <div className="login-footer-links">
          <Link to="/">Home</Link>
          <Link to="/exams">Examinations</Link>
          <a href="/#about-us">About Us</a>
          <a href="/#faq-section">Help Center</a>
        </div>

        <span className="login-footer-developed"><Code size={17} /> Developed with Gunjan</span>
      </footer>

    </div>
  );
}

export default Login;