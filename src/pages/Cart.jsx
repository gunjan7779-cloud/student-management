import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart, ArrowRight, ArrowLeft, Trash2, Clock,
  FileText, Star, ShieldCheck, CheckCircle2, GraduationCap,
  ChevronRight, BookOpen, Award, Menu, X, CreditCard, Tag
} from "lucide-react";

import { exams } from "./Home.jsx";
import "./Home.css";
import "./Cart.css";

// Get LocalStorage Data
function getStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}


function Cart() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [cart, setCart] = useState(() => getStorage("shopsphere_cart"));

  const purchasedExams = getStorage("shopsphere_purchased");

  // Get Cart Exams
  const cartExams = exams.filter(exam => cart.includes(exam.id));

  // Price Calculation
  const originalTotal = cartExams.reduce((total, exam) => total + (exam.originalPrice || exam.price), 0);
  const finalTotal = cartExams.reduce((total, exam) => total + exam.price, 0);
  const totalSavings = originalTotal - finalTotal;
  const discountPercentage = originalTotal > 0 ? Math.round(totalSavings / originalTotal * 100) : 0;

  // Recommended Exams
  const recommendedExams = exams.filter(exam =>
    exam.type === "Paid" && !cart.includes(exam.id) && !purchasedExams.includes(exam.id)
  ).slice(0, 3);

  // Save Cart
  useEffect(() => {
    localStorage.setItem("shopsphere_cart", JSON.stringify(cart));
  }, [cart]);

  // Remove Exam
  function handleRemove(examId) {
    if(window.confirm("Are you sure you want to clear your cart?")){
    setCart(previousCart => previousCart.filter(id => id !== examId));
    setMessage("Examination removed from your cart.");
    setTimeout(() => setMessage(""), 2500);
  }

  }

  // Clear Cart
  function handleClearCart() {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      setCart([]);
      setMessage("Your shopping cart has been cleared.");
      setTimeout(() => setMessage(""), 2500);
    }
  }

  // Add to Cart
  function handleAddToCart(examId) {
    if (cart.includes(examId) || purchasedExams.includes(examId)) return;

    setCart(previousCart => previousCart.includes(examId) ? previousCart : [...previousCart, examId]);
    setMessage("Examination added to your cart successfully!");
        setTimeout(() => setMessage(""), 2000);

  }
  return (
    <div className="exam-home shopping-cart-page">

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
          <Link to="/cart" className="cart-link cart-active-link">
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

      <div className="cart-breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={15} />
        <Link to="/exams">Exams</Link>
        <ChevronRight size={15} />
        <span>Shopping Cart</span>
      </div>

      {message && (
        <div className="cart-notification" role="status">
          <CheckCircle2 size={22} />
          <span>{message}</span>
          <button onClick={() => setMessage("")} aria-label="Close notification"><X size={18} /></button>
        </div>
      )}

      <section className="cart-hero">
        <div className="cart-hero-content">
          <h1>Shopping <span>Cart</span></h1>
          <p>Review your selected examinations before completing your purchase.</p>
          <Link to="/exams" className="cart-continue-link"><ArrowLeft size={17} /> Continue Shopping</Link>
        </div>

        <div className="cart-hero-icon">
          <ShoppingCart size={60} />
          <span>{cartExams.length}</span>
        </div>
      </section>
 

      <section className="checkout-progress">
        <div className="checkout-step step-current">
          <div className="checkout-step-icon"><ShoppingCart size={21} /></div>
          <strong>Shopping Cart</strong>
        </div>

        <div className="checkout-step-line"></div>

        <div className="checkout-step">
          <div className="checkout-step-icon"><CreditCard size={21} /></div>
          <strong>Checkout</strong>
        </div>

        <div className="checkout-step-line"></div>

        <div className="checkout-step">
          <div className="checkout-step-icon"><CheckCircle2 size={21} /></div>
          <strong>Completed</strong>
        </div>
      </section>

      {cartExams.length > 0 ? (
        <section className="cart-main-container">

          {/* Cart Items */}
          <div className="cart-items-section">
            <div className="cart-section-heading">
              <div>
                <h2>Cart Items ({cartExams.length})</h2>
                <p>Review your selected examinations.</p>
              </div>

              <button className="clear-cart-button" onClick={handleClearCart}><Trash2 size={16} /> Clear Cart</button>
            </div>

            <div className="cart-items-list">
              {cartExams.map(exam => {
                const ExamIcon = exam.icon || BookOpen;

                return (
                  <article className="shopping-cart-item" key={exam.id}>

                    <div className={`exam-icon cart-exam-icon ${exam.color}`}><ExamIcon size={40} /></div>

                    <div className="cart-exam-content">
                      <div className="cart-exam-tags">
                        <span className="exam-category">{exam.category}</span>
                        <span className="exam-badge paid-badge">Premium</span>
                      </div>

                      <Link to={`/exams/${exam.id}`} className="cart-exam-title"><h3>{exam.title}</h3></Link>

                      <p className="cart-exam-description">{exam.description}</p>

                      <div className="cart-exam-meta">
                        <span><Clock size={15} /> {exam.duration}</span>
                        <span><FileText size={15} /> {exam.questions} Questions</span>
                        <span><GraduationCap size={16} /> {exam.level}</span>
                      </div>

                      <div className="cart-exam-rating">
                        <Star size={15} fill="currentColor" />
                        <strong>{exam.rating}</strong>
                        <span>({exam.attempts} Sample Attempts)</span>
                      </div>

                      <button className="cart-remove-link" onClick={() => handleRemove(exam.id)}><Trash2 size={15} /> Remove</button>
                    </div>

                    <div className="cart-exam-price">
                      <strong>₹{exam.price}</strong>

                      {exam.originalPrice > exam.price && (
                        <>
                          <del>₹{exam.originalPrice}</del>
                          <span className="cart-item-saving">Save ₹{exam.originalPrice - exam.price}</span>
                        </>
                      )}
                    </div>

                  </article>
                );
              })}
            </div>

            <div className="cart-information-box">
              <ShieldCheck size={22} />
              <p>Your purchased examinations will be available in My Exams after completing checkout.</p>
            </div>
            <div className="cart-information-box">
              <BookOpen size={22} />
              <p>All examinations are for practice purposes only. No real certification is provided.</p>
            </div>

            <div className="cart-bottom-actions">
              <Link to="/exams" className="cart-secondary-btn"><ArrowLeft size={17} /> Continue Shopping</Link>
            </div>
          </div>

          <aside className="cart-summary-sidebar">
            <div className="cart-summary-card">
              <h2>Order Summary</h2>
              <p>Review your purchase details.</p>

              <div className="cart-summary-details">
                <div className="cart-summary-row">
                  <span>Total Examinations</span>
                  <strong>{cartExams.length}</strong>
                </div>

                <div className="cart-summary-row">
                  <span>Original Price</span>
                  <strong>₹{originalTotal}</strong>
                </div>

                <div className="cart-summary-row">
                  <span>Discount</span>
                  <strong className="cart-discount-text">- ₹{totalSavings}</strong>
                </div>

                <div className="cart-summary-row">
                  <span>Additional Charges</span>
                  <strong>₹0</strong>
                </div>
              </div>

              <div className="cart-total-row">
                <h3>Total Amount</h3>
                <strong>₹{finalTotal}</strong>
              </div>

              {totalSavings > 0 && (
                <div className="cart-savings-banner">
                  <Tag size={21} />
                  <div>
                    <strong>You Save ₹{totalSavings}!</strong>
                    <span>{discountPercentage}% off the original price.</span>
                  </div>
                </div>
              )}

              <Link to="/checkout" className="cart-checkout-btn">Proceed to Checkout <ArrowRight size={19} /></Link>

              <div className="cart-payment-security"><ShieldCheck size={20} /> Demo Payment — No Real Charges</div>

              <div className="cart-purchase-benefits">
                <h3>What You Get</h3>

                {["Instant examination access", "Detailed result and scorecard", "Unlimited practice attempts", "Review correct answers"].map(item => (
                  <span key={item}><CheckCircle2 size={17} /> {item}</span>
                ))}
              </div>
            </div>

            <div className="cart-payment-card">
              <h3>Demo Payment Methods</h3>
              <div className="cart-payment-methods">
                {["UPI", "VISA", "Mastercard"].map(method => <span key={method}>{method}</span>)}
              </div>
              <p>No actual payment information is required.</p>
            </div>

            <div className="cart-help-card">
              <BookOpen size={26} />
              <h3>Need Assistance?</h3>
              <p>Find answers to common examination questions.</p>
              <a href="/#faq-section">Visit Help Center <ArrowRight size={16} /></a>
            </div>
          </aside>
        </section>

      ) : (

        <section className="cart-empty-section">
          <div className="cart-empty-card">
            <div className="cart-empty-icon"><ShoppingCart size={65} /></div>

            <h1>Your Shopping Cart is Empty</h1>
            <p>You haven't added any examinations to your cart yet. Explore our examinations and start learning.</p>

            <div className="cart-empty-buttons">
              <Link to="/exams" className="hero-primary-btn">Explore All Exams <ArrowRight size={18} /></Link>
              <Link to="/" className="cart-secondary-btn"><ArrowLeft size={17} /> Back to Home</Link>
            </div>
          </div>
        </section>
      )}

      {recommendedExams.length > 0 && (
        <section className="home-section cart-recommended-section">
          <div className="section-heading">
            <div>
              <h2>Recommended Examinations</h2>
              <p className="section-description">Discover more premium examinations.</p>
            </div>

            <Link to="/exams" className="view-all-link">View All Exams <ArrowRight size={17} /></Link>
          </div>

          <div className="exam-card-grid">
            {recommendedExams.map(exam => {
              const ExamIcon = exam.icon || BookOpen;

              return (
                <article className="exam-card" key={exam.id}>
                  
                  <div className="exam-card-to">
                    <div className={`exam-icon ${exam.color}`}><ExamIcon size={28} /></div>
                    <span className="exam-badge paid-badge">Premium</span>
                  </div>

                  <div className="exam-meta-top">
                    <span className="exam-category">{exam.category}</span>
                    <span className="exam-rating"><Star size={14} fill="currentColor" /> {exam.rating}</span>
                  </div>

                  <Link to={`/exams/${exam.id}`} className="cart-exam-title"><h3>{exam.title}</h3></Link>
                  <p className="exam-description">{exam.description}</p>

                  <div className="exam-details">
                    <span><Clock size={16} /> {exam.duration}</span>
                    <span><FileText size={16} /> {exam.questions} Questions</span>
                  </div>

                  <div className="exam-level">Difficulty: <strong>{exam.level}</strong></div>

                  <div className="exam-card-footer">
                    <div className="exam-price">
                      <strong>₹{exam.price}</strong>
                      {exam.originalPrice > exam.price && <del>₹{exam.originalPrice}</del>}
                    </div>

                    <button className="exam-action-btn recommended-add-btn" onClick={() => handleAddToCart(exam.id)}><ShoppingCart size={16} /> Add to Cart</button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
  

  
      
      <section className="cart-platform-benefits">
        {[
          { icon: ShieldCheck, title: "Demo Checkout", text: "No real payment required." },
          { icon: BookOpen, title: "Instant Access", text: "Start after completing checkout." },
          { icon: Award, title: "Instant Results", text: "Review your performance." },
          { icon: GraduationCap, title: "Flexible Learning", text: "Practice at your convenience." }
        ].map(item => {
          const Icon = item.icon;

          return (
            <div className="cart-platform-item" key={item.title}>
              <Icon size={29} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          );
        })}
      </section>

      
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
          <span>© {new Date().getFullYear()} exam chalu che.</span>
          <span>Developed with Gunjan</span>
        </div>
      </footer>

    </div>
  );
}

export default Cart;