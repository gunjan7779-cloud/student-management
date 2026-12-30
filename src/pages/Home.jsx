import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart, Coffee, Atom, Code2, Laptop, Code, Brain,
  BookOpen, Clock, FileText, Star, Search, ArrowRight,
  Award, Users, Globe, CheckCircle2, LogOut, Menu, X, ShieldCheck, Cloud
} from "lucide-react";

import "./Home.css";

// Examination Data
export const exams = [
  { id: 1, title: "Java Programming", category: "Programming", type: "Free", price: 0, duration: "10 min", questions: 10, level: "Beginner", rating: 4.8, attempts: "12.4k", icon: Coffee, color: "orange", description: "Practice Java fundamentals, OOP and exception handling." },

  { id: 2, title: "React Developer Test", category: "Development", type: "Paid", price: 199, originalPrice: 399, duration: "10 min", questions: 10, level: "Intermediate", rating: 4.9, attempts: "8.2k", icon: Atom, color: "blue", description: "Practice React components, hooks, routing and state management." },

  { id: 3, title: "Python Fundamentals", category: "Programming", type: "Free", price: 0, duration: "10 min", questions: 10, level: "Beginner", rating: 4.7, attempts: "19.1k", icon: Code2, color: "green", description: "Practice Python syntax, functions and OOP concepts." },

  { id: 4, title: "Full Stack Developer", category: "Development", type: "Paid", price: 299, originalPrice: 599, duration: "10 min", questions: 10, level: "Advanced", rating: 4.9, attempts: "5.6k", icon: Laptop, color: "purple", description: "Practice frontend, backend, database and REST API development." },

  { id: 5, title: "JavaScript Assessment", category: "Programming", type: "Free", price: 0, duration: "10 min", questions: 10, level: "Intermediate", rating: 4.8, attempts: "15.0k", icon: Code, color: "yellow", description: "Practice JavaScript, arrays, promises and DOM concepts." },

  { id: 6, title: "Data Structures & Algorithms", category: "Computer Science", type: "Paid", price: 249, originalPrice: 499, duration: "10 min", questions: 10, level: "Advanced", rating: 4.9, attempts: "9.8k", icon: Brain, color: "pink", description: "Practice data structures, searching, sorting and algorithms." },

  { id: 7, title: "Web Development Basics", category: "Development", type: "Free", price: 0, duration: "10 min", questions: 10, level: "Beginner", rating: 4.6, attempts: "11.3k", icon: Globe, color: "teal", description: "Practice HTML, CSS and basic web development concepts." },

  { id: 8, title: "Database Management", category: "Computer Science", type: "Paid", price: 199, originalPrice: 399, duration: "10 min", questions: 10, level: "Intermediate", rating: 4.7, attempts: "7.5k", icon: BookOpen, color: "cyan", description: "Practice SQL queries, normalization and database design." },
   { id: 9, title: "Cybersecurity Fundamentals", category: "Computer Science", type: "Paid", price: 299, originalPrice: 599, duration: "10 min", questions: 10, level: "Advanced", rating: 4.8, attempts: "6.2k", icon: ShieldCheck, color: "red", description: "Practice network security, encryption and ethical hacking." },

   { id: 10, title: "Cloud Computing Basics", category: "Computer Science", type: "Free", price: 0, duration: "10 min", questions: 10, level: "Beginner", rating: 4.5, attempts: "10.1k", icon: Cloud, color: "indigo", description: "Practice cloud services, deployment and virtualization." },
 
   { id: 11, title: "Software Engineering Principles", category: "Computer Science", type: "Paid", price: 249, originalPrice: 499, duration: "10 min", questions: 10, level: "Intermediate", rating: 4.7, attempts: "8.9k", icon: Users, color: "lime", description: "Practice software development lifecycle, design patterns and testing." },
];

const categories = [
  "All Exams",
  "Programming",
  "Development",
  "Computer Science"
];

const categoryCards = [
  { title: "Programming", category: "Programming", icon: Code, color: "category-blue", description: "Java, Python, JavaScript" },
  { title: "Web Development", category: "Development", icon: Globe, color: "category-purple", description: "React, Full Stack, APIs" },
  { title: "Computer Science", category: "Computer Science", icon: Brain, color: "category-green", description: "Data Structures and Algorithms" },
  { title: "All Assessments", category: "All Exams", icon: BookOpen, color: "category-orange", description: "Explore all examinations" }
];

const features = [
  { icon: Clock, title: "Timed Examinations", description: "Practice with a countdown timer" },
  { icon: Award, title: "Instant Results", description: "Get results after submission" },
  { icon: Users, title: "Skill-Based Tests", description: "Improve your technical skills" },
  { icon: BookOpen, title: "Flexible Learning", description: "Practice anytime and anywhere" }
];

const faqs = [
  { question: "What is ShopSphere Exams?", answer: "An online platform for practicing technical examinations." },
  { question: "Are there any free examinations?", answer: "Yes, Java, Python and JavaScript examinations are free." },
  { question: "How can I purchase an examination?", answer: "Add a premium examination to your cart and complete checkout." },
  { question: "Can I view my examination results?", answer: "Yes, you can view your results from My Exams." },
  { question: "Can I attempt an examination again?", answer: "Yes, you can retake available examinations." },
  { question: "Is the payment system real?", answer: "No, this is a demonstration project. No actual payment is deducted." }
];

// Get LocalStorage Data
function getStorage(key, defaultValue) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? defaultValue;
  } catch {
    return defaultValue;
  }
}

function Home() {

  // States
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Exams");
  const [type, setType] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [message, setMessage] = useState("");

  const [cart, setCart] = useState(() => getStorage("shopsphere_cart", []));
  const [user, setUser] = useState(() => getStorage("shopsphere_user", null));

  const purchased = getStorage("shopsphere_purchased", []);
  const results = getStorage("shopsphere_results", []);

  // Examination Statistics
  const freeExams = exams.filter(exam => exam.type === "Free");

  const availableExams = exams.filter(exam =>
    exam.type === "Free" || purchased.includes(exam.id)
  );

  const cartExams = exams.filter(exam =>
    cart.includes(exam.id) && exam.type === "Paid" && !purchased.includes(exam.id)
  );

  const cartTotal = cartExams.reduce((total, exam) => total + exam.price, 0);

  const averageScore = results.length
    ? Math.round(results.reduce((total, result) => total + Number(result.percentage || 0), 0) / results.length)
    : 0;

  // Search and Filter
  const filteredExams = exams.filter(exam => {
    const searchValue = search.trim().toLowerCase();

    const matchesSearch = [exam.title, exam.category, exam.level, exam.description]
      .some(value => value.toLowerCase().includes(searchValue));

    const matchesCategory = category === "All Exams" || exam.category === category;

    const matchesType = type === "All" || exam.type === type;

    return matchesSearch && matchesCategory && matchesType;
  });

  // Sorting
  if (sortBy === "price-low") filteredExams.sort((a, b) => a.price - b.price);
  if (sortBy === "price-high") filteredExams.sort((a, b) => b.price - a.price);
  if (sortBy === "rating") filteredExams.sort((a, b) => b.rating - a.rating);
  if (sortBy === "name") filteredExams.sort((a, b) => a.title.localeCompare(b.title));

  // Scroll to Examinations
  function scrollToExams() {
    document.getElementById("featured-exams")?.scrollIntoView({ behavior: "smooth" });
  }

  // Select Filter
  function selectFilter(selectedCategory = "All Exams", selectedType = "All") {
    setCategory(selectedCategory);
    setType(selectedType);
    setSearch("");
    scrollToExams();
  }

  // Reset Filters
  function resetFilters() {
    setSearch("");
    setCategory("All Exams");
    setType("All");
    setSortBy("default");
  }

  // Add to Cart
  function addToCart(examId) {
    const exam = exams.find(item => item.id === examId);

    if (!exam || exam.type === "Free") return;

    const savedCart = getStorage("shopsphere_cart", []);
    const savedPurchased = getStorage("shopsphere_purchased", []);

    if (savedPurchased.includes(examId)) {
      setMessage("Examination already purchased!");
      return;
    }

    if (savedCart.includes(examId)) {
      setMessage("Examination already in cart!");
      return;
    }

    const updatedCart = [...savedCart, examId];

    localStorage.setItem("shopsphere_cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
    setMessage("Examination added to cart successfully!");
    setTimeout(() => setMessage(""), 3000);
  }

  // Logout
  function handleLogout() {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("shopsphere_user");
      setUser(null);
      setMessage("Logout successful!");
    }
  }

  return (
    <div className="exam-home">

      {/* Navbar */}
      <header className="home-navbar">
        <Link to="/" className="home-brand">
          <span className="brand-icon">S</span>
          <span>ShopSphere <span className="brand-highlight">Exams</span></span>
        </Link>

        <nav className={`home-nav-links ${menuOpen ? "mobile-open" : ""}`}>
          <Link to="/" className="active-link">Home</Link>
          <Link to="/exams">Exams</Link>
          <Link to="/my-exams">My Exams</Link>
          <a href="#about-us">About Us</a>
          <a href="#faq-section">Help</a>
        </nav>

        <div className="navbar-actions">
          <Link to="/cart" className="cart-link">
            <ShoppingCart size={20} /> Cart <span className="home-cart-count">{cartExams.length}</span>
          </Link>

          {user ? (
            <>
              <Link to="/my-exams" className="home-user-profile">
                <span className="home-user-avatar">{user.name?.charAt(0).toUpperCase() || "S"}</span>
                <span className="home-user-name">{user.name}</span>
              </Link>

              <button className="home-logout-btn" onClick={handleLogout}><LogOut size={16} /> Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-link">Login</Link>
              <Link to="/signup" className="signup-link">Sign Up</Link>
            </>
          )}
        </div>

        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Notification */}
      {message && (
        <div className="home-cart-notification">
          <span>{message}</span>
          <button className="home-notification-close" onClick={() => setMessage("")}><X size={20} /></button>
        </div>
      )}

      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-label">LEARN • PRACTICE • SUCCEED</span>

          <h1>Master Tech Skills.<br /><span>Prove Your Expertise.</span></h1>

          <p>Improve your technical knowledge with online examinations, practice tests and instant results.</p>

          <div className="hero-buttons">
            <Link to="/exams" className="hero-primary-btn">Explore All Exams <ArrowRight size={18} /></Link>
            <button className="hero-secondary-btn" onClick={() => selectFilter("All Exams", "Free")}>Try Free Practice Tests</button>
          </div>

          <div className="hero-stats">
            <div><h3>{exams.length}</h3><span>Curated Tests</span></div>
            <div className="stat-divider"></div>
            <div><h3>{freeExams.length}</h3><span>Free Assessments</span></div>
            <div className="stat-divider"></div>
            <div><h3>{exams.reduce((total, exam) => total + exam.questions, 0)}</h3><span>Practice Questions</span></div>
          </div>
        </div>

        {/* Student Dashboard */}
        <div className="hero-visual">
          <div className="hero-main-card">
            <div className="hero-card-top">
              <div className="hero-icon-pill"><BookOpen size={26} /></div>
              <span className="hero-live">● Online Assessment Portal</span>
            </div>

            <span className="hero-dashboard-label">YOUR LEARNING JOURNEY</span>

            <h2>{user ? `Welcome, ${user.name}!` : "Ready to test your skills?"}</h2>

            <p>Attempt examinations and improve your performance.</p>

            <div className="hero-mini-grid">
              <div className="hero-mini-card">
                <FileText size={22} />
                <strong>{availableExams.length}</strong>
                <span>Available Tests</span>
              </div>

              <div className="hero-mini-card">
                <Award size={22} />
                <strong>{results.length ? `${averageScore}%` : "--"}</strong>
                <span>Average Score</span>
              </div>
            </div>

            <div className="hero-card-bottom">
              <span><CheckCircle2 size={17} /> Instant Results</span>
              <span><Award size={17} /> Skill Assessment</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="trust-strip">
        {features.map(feature => (
          <div className="trust-item" key={feature.title}>
            <feature.icon size={25} />
            <div><strong>{feature.title}</strong><span>{feature.description}</span></div>
          </div>
        ))}
      </section>

      {/* Search Section */}
      <section className="home-search-section">
        <div>
          <h2>Find Your Next Examination</h2>
          <p>Search by technology, category or skill level.</p>
        </div>

        <form className="home-search-box" onSubmit={e => { e.preventDefault(); scrollToExams(); }}>
          <Search size={20} />

          <input type="text" placeholder="Search Java, React, Python..." value={search} onChange={e => setSearch(e.target.value)} />

          {search && <button type="button" className="clear-search-btn" onClick={() => setSearch("")}><X size={17} /></button>}

          <button type="submit" className="search-submit-btn">Find Exams</button>
        </form>
      </section>

      {/* Categories */}
      <section className="home-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">EXPLORE BY DOMAIN</span>
            <h2>Popular Categories</h2>
            <p className="section-description">Choose a category and start learning.</p>
          </div>

          <Link to="/exams" className="view-all-link">Browse All <ArrowRight size={17} /></Link>
        </div>

        <div className="category-grid">
          {categoryCards.map(item => (
            <button className="category-card" key={item.title} onClick={() => selectFilter(item.category)}>
              <div className="category-card-top">
                <span className={`category-icon ${item.color}`}><item.icon size={26} /></span>
                <ArrowRight size={18} />
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <span className="category-count">
                {item.category === "All Exams" ? exams.length : exams.filter(exam => exam.category === item.category).length} Available Exams
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Examinations */}
      <section className="home-section featured-section" id="featured-exams">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">START YOUR PREPARATION</span>
            <h2>Featured Assessments</h2>
            <p className="section-description">Explore free and premium examinations.</p>
          </div>

          <Link to="/exams" className="view-all-link">View All Exams <ArrowRight size={17} /></Link>
        </div>

        {/* Cart Summary */}
       

        {/* Filters */}
        <div className="home-filter-bar">
          <div className="category-tabs">
            {categories.map(item => (
              <button key={item} className={category === item ? "filter-active" : ""} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>

          <div className="home-filter-options">
            <select value={type} onChange={e => setType(e.target.value)}>
              <option value="All">All Exams</option>
              <option value="Free">Free Exams</option>
              <option value="Paid">Premium Exams</option>
            </select>

            <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="default">Sort By</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name A-Z</option>
            </select>

            <button className="reset-home-filter" onClick={resetFilters}>Reset</button>
          </div>
        </div>

        <p className="exam-result-count">Showing {filteredExams.length} examinations</p>

        {/* Examination Cards */}
        <div className="exam-grid">
          {filteredExams.map(exam => {
            const ExamIcon = exam.icon;
            const isPurchased = purchased.includes(exam.id);
            const isInCart = cart.includes(exam.id);

            return (
              <div className="exam-card" key={exam.id}>
                <div className="exam-card-top">
                  <div className={`exam-icon ${exam.color}`}><ExamIcon size={28} /></div>

                  <span className={`exam-badge ${exam.type === "Free" ? "free-badge" : "paid-badge"}`}>
                    {isPurchased ? "Purchased" : exam.type === "Free" ? "Free" : "Premium"}
                  </span>
                </div>

                <div className="exam-meta-top">
                  <span className="exam-category">{exam.category}</span>
                  <span className="exam-rating"><Star size={14} fill="#f59e0b" /> {exam.rating} <small className="rating-count">({exam.attempts})</small></span>
                </div>

                <h3>{exam.title}</h3>
                <p className="exam-description">{exam.description}</p>

                <div className="exam-details">
                  <span><Clock size={15} /> {exam.duration}</span>
                  <span><FileText size={15} /> {exam.questions} Questions</span>
                  <span className={`exam-level level-${exam.level.toLowerCase()}`}>{exam.level}</span>
                </div>

                <div className="exam-card-footer">
                  <div className="exam-price">
                    {exam.type === "Free" ? (
                      <strong className="free-price">Free</strong>
                    ) : (
                      <div className="price-container">
                        <strong>₹{exam.price}</strong>
                        <del>₹{exam.originalPrice}</del>
                      </div>
                    )}
                  </div>

                  {exam.type === "Free" || isPurchased ? (
                    <Link to={`/exams/${exam.id}`} className="exam-action-btn">Start Exam <ArrowRight size={16} /></Link>
                  ) : isInCart ? (
                    <Link to="/cart" className="exam-action-btn">View Cart <ShoppingCart size={16} /></Link>
                  ) : (
                    <button className="exam-action-btn" onClick={() => addToCart(exam.id)}>Add to Cart <ShoppingCart size={16} /></button>
                  )}
                </div>

                <Link to={`/exams/${exam.id}`} className="exam-view-details">View Exam Details</Link>
              </div>
            );
          })}
        </div>

        {filteredExams.length === 0 && (
          <div className="home-empty-state">
            <Search size={40} />
            <h2>No Examinations Found</h2>
            <p>Try another search or reset your filters.</p>
            <button className="hero-primary-btn" onClick={resetFilters}>Reset Filters</button>
          </div>
        )}
      </section>

      {/* About Us */}
      <section className="home-section" id="about-us">
        <div className="section-heading centered-heading">
          <span className="section-eyebrow">ABOUT US</span>
          <h2>How ShopSphere Exams Works</h2>
          <p className="section-description">Start your learning journey in three simple steps.</p>
        </div>

        <div className="steps-grid">
          {[
            { icon: Search, title: "Choose Your Exam", description: "Select a free or premium examination." },
            { icon: BookOpen, title: "Attempt Examination", description: "Answer questions within the given time." },
            { icon: Award, title: "Get Your Results", description: "Review your score and improve your skills." }
          ].map((step, index) => (
            <div className="step-card" key={step.title}>
              <div className="step-icon"><step.icon size={30} /></div>
              <span>STEP {index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
        
        {/* <div className="steps-grid">
          {[
            { icon: title , title: "Choose Your Exam", description: "Select a free or premium examination." },
            { icon: Bookmark, title: "Attempt Examination", description: "Answer questions within the given time." },
            { icon: CheckCircle2, title: "Get Your Results", description: "Review your score and improve your skills." }
          ].map((step, index) => (
            <div></div>
          ))}
            </div> */}
            
      </section>

       <section className="home-section faq-section" id="faq-section">
        <div className="section-heading centered-heading">
          <span className="section-eyebrow">NEED HELP?</span>
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={index}>
              <button className="faq-question" onClick={() => setActiveFaq(activeFaq === index ? null : index)}>
                {faq.question}<span>{activeFaq === index ? "−" : "+"}</span>
              </button>

              {activeFaq === index && <p className="faq-answer">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="home-bottom-cta">
        <h2>Ready to Improve Your Skills?</h2>
        <p>Start your technical examination journey today.</p>
        <Link to="/exams" className="hero-primary-btn">Explore Examinations <ArrowRight size={18} /></Link>
      </section>

  
      <footer className="home-footer">
        <div className="footer-grid">
          <div className="footer-col">
            <Link to="/" className="footer-brand">
              <span className="brand-icon">S</span>
              <span>ShopSphere Exams</span>
            </Link>

            <p className="footer-description">An online examination platform for students and developers.</p>
          </div>

          <div className="footer-col">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/exams">Examinations</Link>
            <Link to="/my-exams">My Exams</Link>
            <Link to="/cart">Shopping Cart</Link>
          </div>

          <div className="footer-col">
            <h3>Categories</h3>
            {categories.slice(1).map(item => (
              <button className="footer-link-btn" key={item} onClick={() => selectFilter(item)}>{item}</button>
            ))}
          </div>

          <div className="footer-col">
            <h3>Support</h3>
            <a href="#about-us">About Us</a>
            <a href="#faq-section">FAQs</a>
            <Link to="/login">Login</Link>
            <Link to="/signup">Register</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ShopSphere Exams. All rights reserved.</span>
          <span>Developed with Gunjan</span>
        </div>
      </footer>

    </div>
  );
}

export default Home;