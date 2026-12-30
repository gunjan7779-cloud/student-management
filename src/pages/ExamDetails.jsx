

import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  ShoppingCart, ArrowRight, ArrowLeft, ChevronRight, ChevronDown,
  Clock, FileText, Award, BookOpen, CheckCircle2, GraduationCap,
  Target, Monitor, Globe, Play, X, Info, Menu, ShieldCheck, Star
} from "lucide-react";

import { exams } from "./Home.jsx";
import "./Home.css";
import "./ExamDetails.css";

// Exam Syllabus
const examSyllabus = {
  1: [
    { title: "Java Fundamentals", topics: ["Java Introduction", "Variables and Data Types", "Operators", "Control Statements"] },
    { title: "Object Oriented Programming", topics: ["Classes and Objects", "Inheritance", "Polymorphism", "Encapsulation", "Abstraction"] },
    { title: "Advanced Java Concepts", topics: ["Exception Handling", "Collections", "Multithreading", "Interfaces"] }
  ],
  2: [
    { title: "React Fundamentals", topics: ["Introduction to React", "JSX", "Components", "Props", "State"] },
    { title: "React Hooks", topics: ["useState", "useEffect", "useContext", "useMemo", "useRef"] },
    { title: "Advanced React Concepts", topics: ["React Router", "Conditional Rendering", "Forms", "API Integration", "State Management"] }
  ],
  3: [
    { title: "Python Basics", topics: ["Variables", "Data Types", "Operators", "Conditional Statements", "Loops"] },
    { title: "Python Collections", topics: ["Lists", "Tuples", "Sets", "Dictionaries"] },
    { title: "Advanced Python", topics: ["Functions", "Classes and Objects", "Exception Handling", "File Handling"] }
  ],
  4: [
    { title: "Frontend Development", topics: ["HTML", "CSS", "JavaScript", "React"] },
    { title: "Backend Development", topics: ["REST APIs", "HTTP Methods", "Authentication", "Server Concepts"] },
    { title: "Database and Deployment", topics: ["SQL", "MySQL", "Git", "Application Deployment"] }
  ],
  5: [
    { title: "JavaScript Fundamentals", topics: ["Variables", "Data Types", "Operators", "Functions", "Loops"] },
    { title: "Modern JavaScript", topics: ["ES6", "Arrow Functions", "Destructuring", "Spread Operator", "Modules"] },
    { title: "Advanced JavaScript", topics: ["Promises", "Async Await", "DOM Manipulation", "Event Handling"] }
  ],
  6: [
    { title: "Data Structures", topics: ["Arrays", "Linked Lists", "Stacks", "Queues", "Trees", "Graphs"] },
    { title: "Searching and Sorting", topics: ["Linear Search", "Binary Search", "Bubble Sort", "Merge Sort", "Quick Sort"] },
    { title: "Algorithm Concepts", topics: ["Recursion", "Time Complexity", "Space Complexity", "Dynamic Programming"] }
  ]
};

// Exam Instructions
const instructions = [
  "Read all questions carefully before selecting an answer.",
  "Each question contains multiple answer options.",
  "Select the most appropriate answer for each question.",
  "Each correct answer carries one mark.",
  "There is no negative marking.",
  "You can navigate between questions before submission.",
  "Complete the examination within the specified time.",
  "The examination will automatically submit when the timer ends.",
  "Your result will be displayed after submission."
];

const examFeatures = [
  { icon: Clock, title: "Timed Assessment", description: "Practice within a specified time limit." },
  { icon: FileText, title: "Multiple Choice Questions", description: "Evaluate your technical knowledge." },
  { icon: Target, title: "Performance Analysis", description: "Understand your strengths and weaknesses." },
  { icon: Award, title: "Instant Results", description: "View your score after submission." },
  { icon: Monitor, title: "Online Access", description: "Attempt exams from your browser." },
  { icon: Globe, title: "Flexible Learning", description: "Practice at your convenience." }
];


function getStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function ExamDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");
  const [activeSyllabus, setActiveSyllabus] = useState(0);
  const [message, setMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState(() => getStorage("shopsphere_cart"));

  const purchasedExams = getStorage("shopsphere_purchased");
  const exam = exams.find(item => item.id === Number(id));


  // Exam Not Found
  if (!exam) {
    return (
      <div className="exam-not-found">
        <Info size={60} />
        <h1>Exam Not Found</h1>
        <p>The examination is not available.</p>
        <Link to="/exams" className="hero-primary-btn"><ArrowLeft size={18} /> Back to Exams</Link>
      </div>
    );
  }

  const ExamIcon = exam.icon || BookOpen;
  const syllabus = examSyllabus[exam.id] || [];
  const isFree = exam.price === 0;
  const isInCart = cart.includes(exam.id);
  const isPurchased = purchasedExams.includes(exam.id);

  const discount = exam.originalPrice
    ? Math.round((exam.originalPrice - exam.price) / exam.originalPrice * 100)
    : 0;


  const relatedExams = exams.filter(item => item.id !== exam.id && item.category === exam.category).slice(0, 3);

  // Add to Cart
  function handleAddToCart() {
    if (isPurchased || isFree) return;

    if (isInCart) {
      setMessage("This examination is already in your cart.");
      return;
    }

    const updatedCart = [...cart, exam.id];

    localStorage.setItem("shopsphere_cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
    setMessage("Exam added to your cart successfully!");
  }

  // Buy Now
  function handleBuyNow() {
    if (isFree || isPurchased) {
      navigate(`/attempt-exam/${exam.id}`);
      return;
    }

    if (!isInCart) {
      handleAddToCart();
    }

    navigate("/checkout");
  }

  // Exam Information
  const examInformation = [
    { icon: FileText, label: "Total Questions", value: exam.questions },
    { icon: Clock, label: "Duration", value: exam.duration },
    { icon: Award, label: "Total Marks", value: exam.questions },
    { icon: GraduationCap, label: "Difficulty", value: exam.level },
    { icon: Globe, label: "Language", value: "English" },
    { icon: Target, label: "Passing Marks", value: "50%" },
    { icon: Monitor, label: "Exam Mode", value: "Online" },
    {icon: ShieldCheck, label: "security", value: "secure"}
  ];

  return (
    <div className="exam-home exam-details-page">

      {/* Navbar */}
      <header className="home-navbar">
        <Link to="/" className="home-brand">
          <span className="brand-icon">S</span>
          <span>ShopSphere <span className="brand-highlight">Exams</span></span>
        </Link>

        <nav className={`home-nav-links ${menuOpen ? "mobile-open" : ""}`}>
          <Link to="/">Home</Link>
          <Link to="/exams" className="active-link">Exams</Link>
          <Link to="/my-exams">My Exams</Link>
          <a href="/#about-us">About Us</a>
          <a href="/#faq-section">Help</a>
        </nav>

        <div className="navbar-actions">
          <Link to="/cart" className="cart-link">
            <ShoppingCart size={19} /> Cart
            {cart.length > 0 && <span className="details-cart-count">{cart.length}</span>}
          </Link>
          <Link to="/login" className="login-link">Login</Link>
          <Link to="/signup" className="signup-link">Sign Up</Link>
        </div>

        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      {/* Breadcrumb */}
      <div className="details-breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={15} />
        <Link to="/exams">Exams</Link>
        <ChevronRight size={15} />
        <span>{exam.title}</span>
      </div>

      {/* Notification */}
      {message && (
        <div className="details-notification" role="status">
          <CheckCircle2 size={22} />
          <span>{message}</span>
          <button onClick={() => setMessage("")} aria-label="Close notification"><X size={18} /></button>
        </div>
      )}

      {/* Hero Section */}
      <section className="exam-details-hero">
        <div className="details-hero-content">
          <Link to="/exams" className="details-back-link"><ArrowLeft size={17} /> Back to All Exams</Link>

          <div className="details-hero-tags">
            <span className="details-category-tag">{exam.category}</span>
            <span className={`exam-badge ${isFree ? "free-badge" : "paid-badge"}`}>{isFree ? "Free Assessment" : "Premium Assessment"}</span>
          </div>

          <h1>{exam.title}</h1>
          <p>{exam.description}</p>

          <div className="details-hero-meta">
            <span><Clock size={19} /> {exam.duration}</span>
            <span><FileText size={19} /> {exam.questions} Questions</span>
            <span><GraduationCap size={20} /> {exam.level}</span>
            <span><Globe size={19} /> English</span>
          </div>

          <div className="details-hero-benefits">
            {["Instant Results", "Self-Paced Practice", "Answer Review"].map(item => (
              <span key={item}><CheckCircle2 size={17} /> {item}</span>
            ))}
          </div>
        </div>

        <div className="details-visual-card">
          <div className={`exam-icon details-large-icon ${exam.color}`}><ExamIcon size={60} /></div>
          <h2>{exam.title}</h2>
          <p>Online Technical Assessment</p>

          <div className="details-visual-stats">
            <div><FileText size={23} /><strong>{exam.questions}</strong><span>Questions</span></div>
            <div><Clock size={23} /><strong>{exam.duration}</strong><span>Duration</span></div>
            <div><Award size={23} /><strong>{exam.questions}</strong><span>Total Marks</span></div>
          </div>

          <span className="details-visual-status"><CheckCircle2 size={16} /> Available for Practice</span>
        </div>
      </section>

      {/* Main Content */}
      <section className="exam-details-container">

        <div className="exam-details-main">

          {/* Tabs */}
          <div className="exam-details-tabs">
            {["overview", "syllabus", "instructions"].map(tab => (
              <button key={tab} className={activeTab === tab ? "details-tab-active" : ""} onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
            

 
          {/* Overview */}
          {activeTab === "overview" && (
            <div className="details-tab-content">

              <div className="details-section-card">
                <h2>About This Examination</h2>
                <p>{exam.description}</p>
                <p>This examination helps students and developers improve their technical knowledge and problem-solving skills.</p>
              </div>

              <div className="details-section-card">
                <h2>What You Will Learn</h2>

                <div className="learning-outcomes">
                  {syllabus.flatMap(module => module.topics).map((topic, index) => (
                    <div className="learning-outcome" key={index}><CheckCircle2 size={18} /> {topic}</div>
                  ))}
                </div>
              </div>

              <div className="details-section-card">
                <h2>Examination Features</h2>

                <div className="details-features-grid">
                  {examFeatures.map(feature => {
                    const FeatureIcon = feature.icon;

                    return (
                      <div className="details-feature-card" key={feature.title}>
                        <div className="details-feature-icon"><FeatureIcon size={24} /></div>
                        <h3>{feature.title}</h3>
                        <p>{feature.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="details-section-card">
                <h2>Who Should Attempt This Exam?</h2>

                <div className="target-audience-list">
                  {["College and university students", "Beginners learning technical concepts", "Developers improving programming skills", "Candidates preparing for technical interviews"].map(item => (
                    <div key={item}><GraduationCap size={20} /> {item}</div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* Syllabus */}
          {activeTab === "syllabus" && (
            <div className="details-tab-content">
              <div className="details-section-card">
                <h2>Examination Syllabus</h2>
                <p>Explore the topics covered in this examination.</p>

                <div className="syllabus-summary">
                  <span><BookOpen size={18} /> {syllabus.length} Modules</span>
                  <span><FileText size={18} /> {syllabus.reduce((total, item) => total + item.topics.length, 0)} Topics</span>
                </div>

                {syllabus.map((module, index) => (
                  <div className="syllabus-item" key={index}>

                    <button className="syllabus-heading" onClick={() => setActiveSyllabus(activeSyllabus === index ? null : index)} aria-expanded={activeSyllabus === index}>
                      <div className="syllabus-title">
                        <span className="module-number">0{index + 1}</span>
                        <div>
                          <strong>{module.title}</strong>
                          <small>{module.topics.length} Topics</small>
                        </div>
                      </div>

                      <ChevronDown size={20} className={activeSyllabus === index ? "syllabus-arrow rotated" : "syllabus-arrow"} />
                    </button>

                    {activeSyllabus === index && (
                      <div className="syllabus-topics">
                        {module.topics.map(topic => (
                          <div className="syllabus-topic" key={topic}><CheckCircle2 size={17} /> {topic}</div>
                        ))}
                      </div>
                    )}

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Instructions */}
          {activeTab === "instructions" && (
            <div className="details-tab-content">
              <div className="details-section-card">
                <h2>Examination Instructions</h2>
                <p>Please read all instructions before starting your examination.</p>

                <div className="instructions-notice">
                  <Info size={24} />
                  <span>Make sure you have enough time to complete the examination.</span>
                </div>

                <div className="instructions-list">
                  {instructions.map((instruction, index) => (
                    <div className="instruction-item" key={index}>
                      <span>{index + 1}</span>
                      <p>{instruction}</p>
                    </div>
                  ))}
                </div>

                <div className="marking-information">
                  <h3>Marking Scheme</h3>

                  <div className="marking-grid">
                    <div className="marking-card correct-mark">
                      <CheckCircle2 size={25} />
                      <strong>+1 Mark</strong>
                      <span>Correct Answer</span>
                    </div>

                    <div className="marking-card incorrect-mark">
                      <X size={25} />
                      <strong>0 Marks</strong>
                      <span>Incorrect Answer</span>
                    </div>

                    <div className="marking-card unattempted-mark">
                      <FileText size={25} />
                      <strong>0 Marks</strong>
                      <span>Unattempted</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Purchase Sidebar */}
        <aside className="exam-purchase-sidebar">

          <div className="exam-purchase-card">
            <div className="purchase-card-heading">
              <span className="section-eyebrow">EXAM ACCESS</span>
              <h2>{exam.title}</h2>
            </div>

            <div className="purchase-price-section">
              {isFree ? (
                <strong className="purchase-free-price">FREE</strong>
              ) : (
                <>
                  <div className="purchase-price">
                    <strong>₹{exam.price}</strong>
                    {exam.originalPrice > 0 && <del>₹{exam.originalPrice}</del>}
                  </div>
                  {discount > 0 && <span className="purchase-discount">{discount}% OFF</span>}
                </>
              )} 
            </div>

            <p className="purchase-access-text">
              {isPurchased ? "You have purchased this examination." : isFree ? "Start practicing without any payment." : "Unlock this premium assessment with a one-time demo payment."}
            </p>

            {/* Action Buttons */}
            {isFree || isPurchased ? (
              <Link to={`/attempt-exam/${exam.id}`} className="purchase-primary-btn"><Play size={19} /> Start Examination</Link>
            ) : (
              <div className="purchase-buttons">
                {isInCart ? (
                  <Link to="/cart" className="purchase-primary-btn"><CheckCircle2 size={19} /> Go to Cart</Link>
                ) : (
                  <button className="purchase-primary-btn" onClick={handleAddToCart}><ShoppingCart size={19} /> Add to Cart</button>
                )}

                <button className="purchase-secondary-btn" onClick={handleBuyNow}>Buy Now <ArrowRight size={18} /></button>
              </div>
            )}

            {/* Exam Information */}
            <div className="purchase-exam-information">
              <h3>This Exam Includes</h3>

              {examInformation.map(item => {
                const ItemIcon = item.icon;
                const isfree = exam.price === 0;
                return (
                  <div className="purchase-info-row" key={item.label}>
                    <span><ItemIcon size={18} /> {item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                );
              })}
            </div>

            <div className="purchase-benefits">
              {["Instant examination access", "Detailed result and scorecard", "Unlimited practice attempts", "Answer review after submission"].map(item => (
                <span key={item}><CheckCircle2 size={17} /> {item}</span>
              ))}
            </div>

            <div className="purchase-security">
              <ShieldCheck size={20} />
              <span>{isFree ? "Free Practice Access" : "Demo Payment — No Real Charges"}</span>
            </div>
          </div>

          {/* Help Card */}
          <div className="details-help-card">
            <BookOpen size={27} />
            <h3>Need Help?</h3>
            <p>Have questions about our examinations?</p>
            <a href="/#faq-section">Visit Help Center <ArrowRight size={16} /></a>
          </div>

        </aside>
      </section>

      {/* Related Exams */}
      {relatedExams.length > 0 && (
        <section className="home-section related-exams-section">
          <div className="section-heading">
            <div>
              <h2>Related Examinations</h2>
              <p className="section-description">Explore other assessments in this category.</p>
            </div>
            <Link to="/exams" className="view-all-link">View All Exams <ArrowRight size={17} /></Link>
          </div>

          <div className="exam-card-grid">
            {relatedExams.map(item => {
              const RelatedIcon = item.icon || BookOpen;

              return (
                <article className="exam-card" key={item.id}>
                  <div className="exam-card-top">
                    <div className={`exam-icon ${item.color}`}><RelatedIcon size={28} /></div>
                    <span className={`exam-badge ${item.type === "Free" ? "free-badge" : "paid-badge"}`}>{item.type === "Free" ? "Free" : "Premium"}</span>
                  </div>

                  <div className="exam-meta-top">
                    <span className="exam-category">{item.category}</span>
                    <span className="exam-rating"><Star size={14} fill="currentColor" /> {item.rating}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p className="exam-description">{item.description}</p>

                  <div className="exam-details">
                    <span><Clock size={16} /> {item.duration}</span>
                    <span><FileText size={16} /> {item.questions} Questions</span>
                  </div>

                  <div className="exam-level">
                    Difficulty: <strong className={`level-${item.level.toLowerCase()}`}>{item.level}</strong>
                  </div>

                  <div className="exam-card-footer">
                    <div className="exam-price"><strong className={item.price === 0 ? "free-price" : ""}>{item.price === 0 ? "FREE" : `₹${item.price}`}</strong></div>
                    <Link to={`/exams/${item.id}`} className="exam-action-btn">View Details <ArrowRight size={16} /></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Bottom Section */}
      <section className="details-bottom-cta">
        <div>
          <h2>Discover More Technical Assessments</h2>
          <p>Explore our collection of free and premium examinations.</p>
        </div>

        <Link to="/exams" className="hero-primary-btn">Explore All Exams <ArrowRight size={18} /></Link>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-grid">

          <div className="footer-col">
            <Link to="/" className="footer-brand">
              <span className="brand-icon">S</span>
              <span>ShopSphere <span className="brand-highlight">Exams</span></span>
            </Link>
            <p className="footer-description">Improve your technical skills through online examinations.</p>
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

export default ExamDetails;