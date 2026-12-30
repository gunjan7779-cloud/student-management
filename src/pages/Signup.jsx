
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  User, UserPlus, Mail, Phone, Lock, Eye, EyeOff,
  ArrowRight, ArrowLeft, CheckCircle2, ShieldCheck, X
} from "lucide-react";
import "./Home.css";
import "./Signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [signupSuccess, setSignupSuccess] = useState(false);

   const passwordRules = [
    { label: "At least 8 characters", valid: formData.password.length >= 8 },
    { label: "One uppercase letter", valid: /[A-Z]/.test(formData.password) },
    { label: "One lowercase letter", valid: /[a-z]/.test(formData.password) },
    { label: "One numeric character", valid: /[0-9]/.test(formData.password) },
    { label: "One special character", valid: /[^A-Za-z0-9\s]/.test(formData.password) }
  ];

  
  function getSavedUsers() {
    try {
      const users = JSON.parse(localStorage.getItem("shopsphere_users"));
      return Array.isArray(users) ? users : [];
    } catch {
      return [];
    }
  }

  // Handle Input
  function handleInputChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: name === "mobile" ? value.replace(/\D/g, "").slice(0, 10) : value
    });

    setErrors({ ...errors, [name]: "", general: "" });
  }

  // Form Validation
  function validateForm() {
    const newErrors = {};

    if (formData.name.trim().length < 3) {
      newErrors.name = "Enter a valid full name.";
    } else if (!/^[\p{L}\s.'-]+$/u.test(formData.name.trim())) {
      newErrors.name = "Name must contain valid letters.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number.";
    }

    if (!passwordRules.every((rule) => rule.valid)) {
      newErrors.password = "Password must meet all requirements.";
    } else if (/\s/.test(formData.password)) {
      newErrors.password = "Password must not contain spaces.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (!acceptedTerms) {
      newErrors.terms = "Please accept the terms and conditions.";
    }

    const users = getSavedUsers();
    const email = formData.email.trim().toLowerCase();

    if (users.some((user) => user.email?.toLowerCase() === email) || email === "student@example.com") {
      newErrors.email = "This email is already registered.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // Registration
  function handleSignup(e) {
    e.preventDefault();

    if (!validateForm()) return;

    const users = getSavedUsers();

    const newUser = {
      id: Date.now(),
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      mobile: formData.mobile,
      password: formData.password,
      role: "Student",
      isActive: true,
      createdAt: new Date().toISOString()
    };

    try {
      localStorage.setItem("shopsphere_users", JSON.stringify([...users, newUser]));
      setSignupSuccess(true);
      window.scrollTo(0, 0);
    } catch {
      setErrors({ general: "Unable to create account. Please try again." });
    }
  }
  function handle(){
    
  }

  return (
    <div className="signup-page">

      {/* Header */}
      <header className="signup-header">
        <Link to="/" className="home-brand">
          <span className="brand-icon">S</span>
          <span>ShopSphere <span className="brand-highlight">Exams</span></span>
        </Link>

        <Link to="/" className="signup-back-home"><ArrowLeft size={17} /> Back to Home</Link>
      </header>

      <main className="signup-main-container">
        <section className="signup-form-section">

          {signupSuccess ? (

            /* Registration Success */
            <div className="signup-success-container">
              <div className="signup-success-icon"><CheckCircle2 size={65} /></div>

              <h1>Account Created Successfully!</h1>
              <p>Welcome, {formData.name}! Your account has been created.</p>

              <div className="registered-user-card">
                <div className="registered-user-avatar">{formData.name.trim().charAt(0).toUpperCase()}</div>

                <div className="registered-user-info">
                  <strong>{formData.name}</strong>
                  <span>{formData.email}</span>
                  <span>Student Account</span>
                </div>
              </div>

              <div className="signup-success-actions">
                <Link to="/login" className="signup-submit-button">Continue to Login <ArrowRight size={19} /></Link>
                <Link to="/" className="signup-secondary-button">Back to Home</Link>
              </div>
            </div>

          ) : (

            /* Registration Form */
            <div className="signup-form-container">
              <div className="signup-form-heading">
                <div className="signup-user-icon"><UserPlus size={31} /></div>
                <span className="signup-form-label">STUDENT REGISTRATION</span>
                <h1>Create Your Account</h1>
                <p>Join ShopSphere Exams and improve your technical skills.</p>
              </div>

              {errors.general && <p className="signup-field-error">{errors.general}</p>}

              <form className="student-signup-form" onSubmit={handleSignup} noValidate>

                {/* Full Name */}
                <div className="signup-form-group">
                  <label htmlFor="signupName">Full Name <span>*</span></label>

                  <div className="signup-input-box">
                    <User size={19} />
                    <input id="signupName" type="text" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleInputChange} />
                  </div>

                  {errors.name && <small className="signup-field-error">{errors.name}</small>}
                </div>
    

                 {/* Email */}
                <div className="signup-form-group">
                  <label htmlFor="signupEmail">Email Address <span>*</span></label>

                  <div className="signup-input-box">
                    <Mail size={19} />
                    <input id="signupEmail" type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleInputChange} />
                  </div>

                  {errors.email && <small className="signup-field-error">{errors.email}</small>}
                </div>

                {/* Mobile Number */}
                <div className="signup-form-group">
                  <label htmlFor="signupMobile">Mobile Number <span>*</span></label>

                  <div className="signup-input-box">
                    <Phone size={19} />
                    <span className="signup-country-code">+91</span>
                    <input id="signupMobile" type="tel" name="mobile" placeholder="Enter mobile number" maxLength={10} value={formData.mobile} onChange={handleInputChange} />
                  </div>

                  {errors.mobile && <small className="signup-field-error">{errors.mobile}</small>}
                </div>

                {/* Password */}
                <div className="signup-form-group">
                  <label htmlFor="signupPassword">Password <span>*</span></label>

                  <div className="signup-input-box">
                    <Lock size={19} />
                    <input id="signupPassword" type={showPassword ? "text" : "password"} name="password" placeholder="Create a demo password" value={formData.password} onChange={handleInputChange} />

                    <button type="button" className="signup-password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>

                  {errors.password && <small className="signup-field-error">{errors.password}</small>}
                  
                  <div className="password-requirements">
                    <h4>Password Requirements</h4>

                    {passwordRules.map((rule, index) => (
                      <div key={index} className={`password-rule ${rule.valid ? "rule-valid" : ""}`}>
                        {rule.valid ? <CheckCircle2 size={15} /> : <X size={15} />}
                        <span>{rule.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="signup-form-group">
                  <label htmlFor="signupConfirmPassword">Confirm Password <span>*</span></label>

                  <div className="signup-input-box">
                    <Lock size={19} />
                    <input id="signupConfirmPassword" type={showConfirmPassword ? "text" : "password"} name="confirmPassword" placeholder="Confirm your password" value={formData.confirmPassword} onChange={handleInputChange} />

                    <button type="button" className="signup-password-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)} aria-label="Toggle confirm password visibility">
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>

                  {errors.confirmPassword && <small className="signup-field-error">{errors.confirmPassword}</small>}

                  {formData.confirmPassword && formData.password === formData.confirmPassword && (
                    <small className="password-match-message"><CheckCircle2 size={15} /> Passwords match successfully.</small>
                  )}
                </div>

                {/* Terms and Conditions */}
                <div className="signup-terms-container">
                  <div className="signup-terms-row">
                    <input id="signupTerms" type="checkbox" checked={acceptedTerms} onChange={(e) => {
                      setAcceptedTerms(e.target.checked);
                      setErrors({ ...errors, terms: "" });
                    }} />

                    <div>
                      <label htmlFor="signupTerms">I agree to the terms and conditions.</label>

                      <button type="button" className="signup-terms-button" onClick={() => setShowTerms(!showTerms)}>
                        {showTerms ? "Hide Terms" : "Read Terms and Conditions"}
                      </button>
                    </div>
                  </div>

                  {errors.terms && <small className="signup-field-error">{errors.terms}</small>}

                  {showTerms && (
                    <div className="signup-terms-content">
                      <h4>Terms and Conditions</h4>
                      <ul>
                        <li>This platform is for academic demonstration.</li>
                        <li>Registration is completely free.</li>
                        <li>Account data is stored in your browser.</li>
                        <li>Use sample details and demo passwords only.</li>
                        <li>Premium exam payments are simulated.</li>
                        <li>Clearing browser storage may remove your account.</li>
                      </ul> 
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button type="submit" className="signup-submit-button">
                  <UserPlus size={20} /> Create Account <ArrowRight size={19} />
                </button>
              </form>

              {/* Login Link */}
              <div className="signup-login-section">
                <p>Already have an account? <Link to="/login">Login</Link></p>
              </div>

              <div className="signup-security-information">
                <ShieldCheck size={19} />
                <span>Frontend demonstration only. Do not use real passwords.</span>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="signup-footer">
        <span>© {new Date().getFullYear()} ShopSphere Exams. All rights reserved.</span>

        <div className="signup-footer-links">
          <Link to="/">Home</Link>
          <Link to="/exams">Examinations</Link>
          <a href="/#about-us">About Us</a>
          <a href="/#faq-section">Help Center</a>
        </div>

        <span className="signup-footer-developed">Developed with Gunjan</span>
      </footer>
    </div>
  );
}

export default Signup;