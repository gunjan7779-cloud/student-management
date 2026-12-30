 
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart, ArrowRight, ArrowLeft, CreditCard,
  ShieldCheck, CheckCircle2, ChevronRight, User, Mail,
  Phone, Smartphone, Landmark, Lock, FileText, Clock,
  BookOpen, Menu, X, Tag, Info, Receipt
} from "lucide-react";

import { exams } from "./Home.jsx";
import "./Home.css";
import "./Cart.css";
import "./Checkout.css";

const paymentMethods = [
  { id: "upi", title: "UPI Payment", description: "Google Pay, PhonePe, Paytm", icon: Smartphone },
  { id: "credit-card", title: "Credit Card", description: "Visa, Mastercard and RuPay", icon: CreditCard },
  { id: "Cash", title: "Cash", description: "Only Cash", icon: CreditCard },
  { id: "net-banking", title: "Net Banking", description: "All major Indian banks", icon: Landmark }
];

function getdata(Default) 
{
  try {
    const data = JSON.parse(localstorage.getitem(key));

  return Array,isArray(data) ? data : [];
  }
  catch 
  {
    return [];
  }
}
// Get LocalStorage Data
function getStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function Checkout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState(() => getStorage("shopsphere_cart"));
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [errors, setErrors] = useState({});
  const [paymentError, setPaymentError] = useState("");

  const [billingDetails, setBillingDetails] = useState({
    fullName: "",
    email: "",
    mobile: "",
    country: "India"
  });

  // Get Selected Exams
  const purchasedExams = getStorage("shopsphere_purchased");

  const cartExams = exams.filter(exam =>
    cart.includes(exam.id) &&
    exam.type === "Paid" &&
    !purchasedExams.includes(exam.id)
  );

  // Price Calculation
  const originalTotal = cartExams.reduce((total, exam) => total + (exam.originalPrice || exam.price), 0);
  const finalTotal = cartExams.reduce((total, exam) => total + exam.price, 0);
  const discount = originalTotal - finalTotal;

  const selectedPayment = paymentMethods.find(method => method.id === paymentMethod);

  // Handle Input
  function handleInputChange(e) {
    const { name, value } = e.target;

    setBillingDetails(previous => ({
      ...previous,
      [name]: name === "mobile" ? value.replace(/\D/g, "").slice(0, 10) : value
    }));

    setErrors(previous => ({ ...previous, [name]: "" }));
    setPaymentError("");
  }

  // Form Validation
  function validateForm() {
    const newErrors = {};

    if (billingDetails.fullName.trim().length < 3) {
      newErrors.fullName = "Enter a valid full name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billingDetails.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!/^[6-9]\d{9}$/.test(billingDetails.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number.";
    }

    if (!acceptedTerms) {
      newErrors.terms = "Please accept the terms and conditions.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // Complete Demo Payment
  function handlePayment(e) {
    e.preventDefault();

    if (cartExams.length === 0 || orderDetails) return;
    if (!validateForm()) return;

    setPaymentError("");

    try {
      const previousOrders = getStorage("shopsphere_orders");
      const purchased = getStorage("shopsphere_purchased");
      const newExamIds = cartExams.map(exam => exam.id);
  
      const updatedPurchased = [...new Set([...purchased, ...newExamIds])];

      const order = {
        
        orderId: "SS-" + Date.now(),
        customerName: billingDetails.fullName.trim(),
        examIds: newExamIds,
        exams: cartExams.map(exam => ({
          id: exam.id,
          title: exam.title,
          price: exam.price
        })),
        originalTotal: originalTotal,
        discount: discount,
        totalAmount: finalTotal,
        paymentMethod: selectedPayment.title,
        paymentStatus: "Demo Success",
        orderDate: new Date().toISOString()
      };

      // Save Purchased Exams
      localStorage.setItem("shopsphere_purchased", JSON.stringify(updatedPurchased));

      // Save Order History
      localStorage.setItem("shopsphere_orders", JSON.stringify([...previousOrders, order]));

      // Clear Shopping Cart
      localStorage.setItem("shopsphere_cart", JSON.stringify([]));

      setCart([]);
      setOrderDetails(order);
      window.scrollTo(0, 0);

    } catch {
      setPaymentError("Unable to save your order. Please try again.");
    }
  }

  return (
    <div className="exam-home checkout-page">

      {/* Navbar */}
      <header className="home-navbar">
        <Link to="/" className="home-brand">
          <span className="brand-icon">S</span>
          <span>ShopSphere <span className="brand-highlight">Exams</span></span>
        </Link>

        <nav className={`home-nav-links ${menuOpen ? "mobile-open" : ""}`}>
          <Link to="/">Home</Link>
          <Link to="/exams">Exams</Link>
          <Link to="/my-exams">My Exams</Link>
          <a href="/#about-us">About Us</a>
          <a href="/#faq-section">Help</a>
        </nav>

        <div className="navbar-actions">
          <Link to="/cart" className="cart-link">
            <ShoppingCart size={19} /> Cart
            <span className="shopping-cart-count">{cartExams.length}</span>
          </Link>

          <Link to="/login" className="login-link">Login</Link>
          <Link to="/signup" className="signup-link">Sign Up</Link>
        </div>

        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      {/* Breadcrumb */}
      <div className="checkout-breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={15} />
        <Link to="/cart">Shopping Cart</Link>
        <ChevronRight size={15} />
        <span>{orderDetails ? "Order Successful" : "Checkout"}</span>
      </div>

      {/* Hero Section */}
      <section className="checkout-hero">
        <div>
          <span className="checkout-hero-label"><ShieldCheck size={17} /> DEMONSTRATION CHECKOUT</span>

          <h1>{orderDetails ? "Order" : "Secure"} <span>{orderDetails ? "Completed" : "Checkout"}</span></h1>

          <p>{orderDetails ? "Your examinations have been unlocked successfully." : "Complete your billing details and unlock your premium examinations."}</p>

          {!orderDetails && (
            <Link to="/cart" className="checkout-back-link"><ArrowLeft size={17} /> Back to Shopping Cart</Link>
            
          )}
        </div>

        <div className="checkout-hero-icon">
          {orderDetails ? <CheckCircle2 size={65} /> : <CreditCard size={65} />}
        </div>
      </section>

      {/* Checkout Progress */}
      <section className="checkout-progress">
        <div className="checkout-step step-completed">
          <div className="checkout-step-icon"><CheckCircle2 size={22} /></div>
          <strong>Shopping Cart</strong>
        </div>

        <div className="checkout-step-line completed-line"></div>

        <div className={`checkout-step ${orderDetails ? "step-completed" : "step-current"}`}>
          <div className="checkout-step-icon"><CreditCard size={22} /></div>
          <strong>Checkout</strong>
        </div>

        <div className={`checkout-step-line ${orderDetails ? "completed-line" : ""}`}></div>

        <div className={`checkout-step ${orderDetails ? "step-completed" : ""}`}>
          <div className="checkout-step-icon"><CheckCircle2 size={22} /></div>
          <strong>Completed</strong>
        </div>
      </section> 

      {orderDetails ? (

        /* Payment Success */
        <section className="checkout-success-section">
          <div className="checkout-success-card">
            <div className="payment-success-icon"><CheckCircle2 size={65} /></div>

            <span className="payment-success-label">ORDER CONFIRMED</span>
            <h1>Payment Successful!</h1>
            <p>Thank you, {orderDetails.customerName}! Your examinations are now available in My Exams.</p>

            <div className="success-order-information">
              <div><span>Order ID</span><strong>{orderDetails.orderId}</strong></div>
              <div><span>Order Date</span><strong>{new Date(orderDetails.orderDate).toLocaleString("en-IN")}</strong></div>
              <div><span>Payment Method</span><strong>{orderDetails.paymentMethod}</strong></div>
              <div><span>Payment Status</span><strong className="success-payment-text">Demo Success</strong></div>
              <div><span>Amount Paid (Demo)</span><strong className="success-total-amount">₹{orderDetails.totalAmount}</strong></div>
            </div>

            <div className="success-purchased-exams">
              <h2><BookOpen size={22} /> Purchased Examinations</h2>

              {orderDetails.exams.map(exam => (
                <div className="success-exam-item" key={exam.id}>
                  <CheckCircle2 size={23} color="#059669" />
                  <div><strong>{exam.title}</strong><span>Ready to Attempt</span></div>
                  <strong>₹{exam.price}</strong>
                </div>
              ))}
            </div>
            <div className="success-action-buttons">
              <Link to="/my-exams" className="hero-primary-btn"><BookOpen size={19} /> Go to My Exams <ArrowRight size={17} /></Link>
              <Link to="/exams" className="checkout-secondary-btn">Continue Shopping</Link>
            </div>
          </div>
        </section>

      ) : cartExams.length > 0 ? (

        /* Checkout Form */
        <form className="checkout-main-container" onSubmit={handlePayment} noValidate>

          <div className="checkout-main-content">

            {/* Billing Details */}
            <section className="checkout-content-card">
              <div className="checkout-card-heading">
                <div className="checkout-heading-icon"><User size={24} /></div>
                <div>
                  <h2>Billing Details</h2>
                  <p>Enter your information to complete the demo purchase.</p>
                </div>
              </div>
             
              <div className="billing-form-grid">

                <div className="checkout-form-group billing-full-width">
                  <label htmlFor="fullName">Full Name <span>*</span></label>
                  <div className={`checkout-input-box ${errors.fullName ? "checkout-input-error" : ""}`}>
                    <User size={19} />
                    <input id="fullName" type="text" name="fullName" placeholder="Enter your full name" value={billingDetails.fullName} onChange={handleInputChange} />
                  </div>
                  {errors.fullName && <small className="checkout-error">{errors.fullName}</small>}
                </div>

                <div className="checkout-form-group">
                  <label htmlFor="email">Email Address <span>*</span></label>
                  <div className={`checkout-input-box ${errors.email ? "checkout-input-error" : ""}`}>
                    <Mail size={19} />
                    <input id="email" type="email" name="email" placeholder="Enter email address" value={billingDetails.email} onChange={handleInputChange} />
                  </div>
                  {errors.email && <small className="checkout-error">{errors.email}</small>}
                </div>

                <div className="checkout-form-group">
                  <label htmlFor="mobile">Mobile Number <span>*</span></label>
                  <div className={`checkout-input-box ${errors.mobile ? "checkout-input-error" : ""}`}>
                    <Phone size={18} />
                    {/* <span className="mobile-country-code"></span>
                  <select id="country" name="country" value={billingDetails.country} onChange={handleInputChange}>
                    <option value="India">+91</option>
                    <option value="United States">+1</option>
                    <option value="United Kingdom">+44</option>
                    <option value="Canada">+1</option>
                    <option value="Australia">+61</option>
                    <option value="Germany">+49</option>
                    <option value="France">+33</option>
                    <option value="Japan">+81</option>
                    <option value="China">+86</option>
                    <option value="Brazil">+55</option>
                    <option value="South Africa">+27</option>
                    <ArrowLeft size={16} />
                  </select> */}
                    <input id="mobile" type="tel" name="mobile" placeholder="Enter mobile number" value={billingDetails.mobile} onChange={handleInputChange} maxLength={10} inputMode="numeric" />
                  </div>
                  {errors.mobile && <small className="checkout-error">{errors.mobile}</small>}
                </div>

                <div className="checkout-form-group billing-full-width">
                  <label htmlFor="country">Country</label>
                  <select id="country" name="country" value={billingDetails.country} onChange={handleInputChange}>
                    <option value="India">India</option>
                    {/* <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="Germany">Germany</option>
                    <option value="France">France</option>
                    <option value="Japan">Japan</option>
                    <option value="China">China</option>
                    <option value="Brazil">Brazil</option>
                    <option value="South Africa">South Africa</option> */}
                    <ArrowLeft size={16} />
                  </select>
                </div>

              </div>

              <div className="billing-information-notice">
                <ShieldCheck size={19} />
                <span>Your billing information is used only for this demo checkout.</span>
              </div>
            </section>

            {/* Payment Method */}
            <section className="checkout-content-card">
              <div className="checkout-card-heading">
                <div className="checkout-heading-icon"><CreditCard size={24} /></div>
                <div>
                  <h2>Payment Method</h2>
                  <p>Choose your preferred demonstration payment method.</p>
                </div>
              </div>

              <div className="payment-method-grid">
                {paymentMethods.map(method => {
                  const PaymentIcon = method.icon;

                  return (
                    <label key={method.id} className={`checkout-payment-option ${paymentMethod === method.id ? "payment-option-active" : ""}`}>
                      <input type="radio" name="paymentMethod" value={method.id} checked={paymentMethod === method.id} onChange={() => setPaymentMethod(method.id)} />

                      <div className="payment-method-icon"><PaymentIcon size={25} /></div>

                      <div className="payment-method-details">
                        <strong>{method.title}</strong>
                        <span>{method.description}</span>
                      </div>
                    </label>
                  );
                })}
              </div>

              <div className="selected-payment-information">
                <CheckCircle2 size={21} />
                <span>{selectedPayment.title} Selected</span>
              </div>

              <div className="checkout-demo-warning">
                <Info size={22} />
                <div>
                  <strong>Demonstration Payment Only</strong>
                  <p>No real payment is required. Do not enter card numbers, OTPs or banking passwords.</p>
                </div>
              </div>
            </section>

            {/* Review Order */}
            <section className="checkout-content-card">
              <div className="checkout-card-heading">
                <div className="checkout-heading-icon"><Receipt size={24} /></div>
                <div>
                  <h2>Review Your Order</h2>
                  <p>Confirm your selected examinations.</p>
                </div>
              </div>

              <div className="checkout-order-items">
                {cartExams.map(exam => {
                  const ExamIcon = exam.icon || BookOpen;

                  return (
                    <div className="checkout-order-item" key={exam.id}>
                      <div className={`exam-icon ${exam.color}`}><ExamIcon size={26} /></div>

                      <div className="checkout-exam-info">
                        <span className="exam-category">{exam.category}</span>
                        <h3>{exam.title}</h3>

                        <div className="checkout-exam-meta">
                          <span><Clock size={14} /> {exam.duration}</span>
                          <span><FileText size={14} /> {exam.questions} Questions</span>
                        </div>
                      </div>

                      <div className="checkout-exam-price">
                        <strong>₹{exam.price}</strong>
                        {exam.originalPrice > exam.price && <del>₹{exam.originalPrice}</del>}
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link to="/cart" className="checkout-back-link"><ArrowLeft size={16} /> Edit Shopping Cart</Link>
            </section>

            {/* Terms and Conditions */}
            <section className="checkout-content-card checkout-terms-card">
              <h3>Terms and Conditions</h3>

              <div className="checkout-terms-row">
                <input id="acceptedTerms" type="checkbox" checked={acceptedTerms} onChange={e => {
                  setAcceptedTerms(e.target.checked);
                  setErrors(previous => ({ ...previous, terms: "" }));
                }} />

                <div>
                  <label htmlFor="acceptedTerms">I agree to the terms and conditions of this demonstration purchase.</label>

                  <button type="button" className="read-terms-btn" onClick={() => setShowTerms(!showTerms)} aria-expanded={showTerms}>
                    {showTerms ? "Hide Terms" : "Read Terms"}
                  </button>
                </div>
              </div>

              {errors.terms && <small className="checkout-error">{errors.terms}</small>}

              {showTerms && (
                <div className="checkout-terms-content">
                  <ul>
                    <li>This project is developed for academic purposes.</li>
                    <li>All payment transactions are simulated.</li>
                    <li>No real money will be deducted.</li>
                    <li>Purchased exams are stored in your browser.</li>
                    <li>Clearing browser storage may remove purchase history.</li>
                    <li>Exam results are for practice purposes only.</li>
                  </ul>
                </div>
              )}
            </section>

          </div>

          {/* Order Summary */}
          <aside className="checkout-summary-sidebar">
            <div className="checkout-summary-card">
              <h2>Order Summary</h2>
              <p>Review your purchase details.</p>

              <div className="checkout-summary-items">
                {cartExams.map(exam => (
                  <div className="checkout-summary-item" key={exam.id}>
                    <span>{exam.title}</span>
                    <strong>₹{exam.price}</strong>
                  </div>
                ))}
              </div>

              <div className="checkout-summary-pricing">
                <div className="checkout-price-row"><span>Total Examinations</span><strong>{cartExams.length}</strong></div>
                <div className="checkout-price-row"><span>Original Price</span><strong>₹{originalTotal}</strong></div>
                <div className="checkout-price-row"><span>Discount</span><strong className="checkout-discount">- ₹{discount}</strong></div>
                <div className="checkout-price-row"><span>Additional Charges</span><strong>₹0</strong></div>
              </div>

              <div className="checkout-total-amount">
                <h3>Total Payable</h3>
                <strong>₹{finalTotal}</strong>
              </div>

              {discount > 0 && (
                <div className="checkout-saving-banner"><Tag size={22} /> You are saving ₹{discount}</div>
              )}

              {paymentError && <p className="checkout-error" role="alert">{paymentError}</p>}

              <button className="checkout-pay-button" type="submit"><Lock size={18} /> Pay ₹{finalTotal} (Demo) <ArrowRight size={18} /></button>

              <div className="checkout-secure-text"><ShieldCheck size={18} /> No Real Money Will Be Deducted</div>

              <div className="checkout-summary-benefits">
                <h3>Purchase Benefits</h3>

                {["Instant examination access", "Unlimited practice attempts", "Detailed examination results", "Correct answer explanations"].map(benefit => (
                  <span key={benefit}><CheckCircle2 size={17} /> {benefit}</span>
                ))}
              </div>
            </div>

            <div className="checkout-help-card">
              <BookOpen size={28} />
              <h3>Need Help with Checkout?</h3>
              <p>Visit our help center to learn more.</p>
              <a href="/#faq-section">Visit Help Center <ArrowRight size={16} /></a>
            </div>
          </aside>

        </form>

      ) : (

        /* Empty Cart */
        <section className="checkout-empty-section">
          <div className="checkout-empty-card">
            <div className="checkout-empty-icon"><ShoppingCart size={65} /></div>

            <h1>No Examinations to Purchase</h1>
            <p>Your cart is empty or the selected exams have already been purchased.</p>

            <Link to="/exams" className="hero-primary-btn">Explore Examinations <ArrowRight size={18} /></Link>
            <Link to="/cart" className="checkout-back-link"><ArrowLeft size={17} /> Back to Cart</Link>
          </div>
        </section>

      )}

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-grid">

          <div className="footer-col">
            <Link to="/" className="footer-brand">
              <span className="brand-icon">S</span>
              <span>ShopSphere <span className="brand-highlight">Exams</span></span>
            </Link>
            <p className="footer-description">Improve your technical knowledge through online examinations.</p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/exams">All Exams</Link>
            <Link to="/my-exams">My Exams</Link>
            <Link to="/cart">Shopping Cart</Link>
          </div>

          <div className="footer-col">
            <h4>Exam Categories</h4>
            <Link to="/exams">Programming</Link>
            <Link to="/exams">Development</Link>
            <Link to="/exams">Computer Science</Link>
          </div>


          <div className="footer-col">
            <h4>Support</h4>
            <a href="/#faq-section">Help Center</a>
            <Link to="/login">Student Login</Link>
            <Link to="/signup">Create Account</Link>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ShopSphere Exams. All rights reserved.</span>
          <span>Developed with React.js</span>
        </div>
      </footer>

    </div>
  );
}

export default Checkout;