import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Search,
  Clock,
  FileText,
  BookOpen,
  Trophy,
  Target,
  Star,
  Code,
  Globe,
  Brain,
  BarChart3,
  Coffee,
  Atom,
  Code2,
  Laptop,
  ArrowRight,
  GraduationCap,
  CheckCircle2,
  ShieldCheck,
  Award,
  Users,
  Sparkles,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

import "./Home.css";

const exams = [
  {
    id: 1,
    title: "Java Programming",
    category: "Programming",
    type: "Free",
    price: 0,
    duration: "30 min",
    questions: 30,
    level: "Beginner",
    rating: 4.8,
    attempts: "12.4k",
    icon: Coffee,
    color: "orange",
  },
  {
    id: 2,
    title: "React Developer Test",
    category: "Development",
    type: "Paid",
    price: 199,
    duration: "60 min",
    questions: 50,
    level: "Intermediate",
    rating: 4.9,
    attempts: "8.2k",
    icon: Atom,
    color: "blue",
  },
  {
    id: 3,
    title: "Python Fundamentals",
    category: "Programming",
    type: "Free",
    price: 0,
    duration: "30 min",
    questions: 25,
    level: "Beginner",
    rating: 4.7,
    attempts: "19.1k",
    icon: Code2,
    color: "green",
  },
  {
    id: 4,
    title: "Full Stack Developer",
    category: "Development",
    type: "Paid",
    price: 299,
    duration: "90 min",
    questions: 75,
    level: "Advanced",
    rating: 4.9,
    attempts: "5.6k",
    icon: Laptop,
    color: "purple",
  },
  {
    id: 5,
    title: "JavaScript Assessment",
    category: "Programming",
    type: "Free",
    price: 0,
    duration: "40 min",
    questions: 40,
    level: "Intermediate",
    rating: 4.8,
    attempts: "15.0k",
    icon: Code,
    color: "yellow",
  },
  {
    id: 6,
    title: "Data Structures & Algorithms",
    category: "Computer Science",
    type: "Paid",
    price: 249,
    duration: "60 min",
    questions: 50,
    level: "Advanced",
    rating: 4.9,
    attempts: "9.8k",
    icon: Brain,
    color: "pink",
  },
];

const categories = [
  "All Exams",
  "Programming",
  "Development",
  "Computer Science",
];

const testimonials = [
  {
    name: "samosa Singh",
    role: "Frontend Developer",
    text: "The React Developer Test mirrored actual technical interview questions. The instant scorecard helped me fix my weak areas.",
    rating: 5,
  },
  {
    name: "Gunjan Patel",
    role: "CS Undergrad",
    text: "Started with the free Python and Java tests before upgrading to DSA. Clean interface and zero distractions during timed exams.",
    rating: 5,
  },
  {
    name: "Rohan patel",
    role: "Software Engineer",
    text: "Having verified certificates and detailed answer explanations makes ShopSphere Exams worth every rupee.",
    rating: 5,
  },
];

function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Exams");
  const [selectedType, setSelectedType] = useState("All");

  const filteredExams = useMemo(() => {
    return exams.filter((exam) => {
      const matchesSearch =
        exam.title.toLowerCase().includes(search.toLowerCase()) ||
        exam.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All Exams" ||
        exam.category === selectedCategory;

      const matchesType =
        selectedType === "All" || exam.type === selectedType;

      return matchesSearch && matchesCategory && matchesType;
    });
  }, [search, selectedCategory, selectedType]);

  const handleCategorySelect = (categoryName) => {
    setSelectedCategory(categoryName);
    const section = document.getElementById("featured-exams");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="exam-home">
      {/* Sticky Glass Navbar */}
      <header className="home-navbar">
        <Link to="/" className="home-brand">
          <span className="brand-icon">S</span>
          <span>
            ShopSphere
            <span className="brand-highlight"> Exams</span>
          </span>
        </Link>

        <nav className="home-nav-links">
          <Link to="/" className="active-link">
            Home
          </Link>
          <Link to="/exams">Exams</Link>
          <Link to="/my-exams">My Exams</Link>
        </nav>

        <div className="navbar-actions">
          <Link to="/cart" className="cart-link">
            <ShoppingCart size={18} />
            <span>Cart</span>
            <span className="cart-badge">0</span>
          </Link>

          <Link to="/login" className="login-link">
            Login
          </Link>

          <Link to="/signup" className="signup-link">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-label">
            <Sparkles size={14} /> LEARN • PRACTICE • GET CERTIFIED
          </span>

          <h1>
            Master Tech Skills.
            <br />
            <span>Prove Your Expertise.</span>
          </h1>

          <p>
            Industry-standard online assessments with real-time analytics,
            instant scorecards, and verified certificates to accelerate your
            career.
          </p>

          <div className="hero-buttons">
            <Link to="/exams" className="hero-primary-btn">
              Explore All Exams
              <ArrowRight size={18} />
            </Link>

            <a href="#featured-exams" className="hero-secondary-btn">
              Try Free Practice Tests
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>100+</h3>
              <span>Curated Tests</span>
            </div>
            <div className="stat-divider" />
            <div>
              <h3>50k+</h3>
              <span>Active Learners</span>
            </div>
            <div className="stat-divider" />
            <div>
              <h3>4.9/5</h3>
              <span>Student Rating</span>
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="hero-visual">
          <div className="hero-main-card">
            <div className="hero-card-top">
              <div className="hero-icon-pill">
                <BookOpen size={24} />
              </div>

              <span className="hero-live">
                <span className="live-dot"></span>
                Live Assessment Portal
              </span>
            </div>

            <h2>Ready to benchmark your skills?</h2>
            <p>
              Take a timed mock test and receive a topic-wise performance
              breakdown immediately.
            </p>

            <div className="hero-progress">
              <div className="progress-info">
                <span>Weekly Skill Readiness</span>
                <strong>80%</strong>
              </div>
              <div className="progress-track">
                <div className="progress-value" style={{ width: "80%" }}></div>
              </div>
            </div>

            <div className="hero-card-bottom">
              <span>
                <CheckCircle2 size={16} /> Instant Results
              </span>
              <span>
                <Award size={16} /> Verified Badges
              </span>
            </div>
          </div>

          <div className="floating-badge">
            <Trophy size={18} />
            <span>Top 5% Performer Badge</span>
          </div>
        </div>
      </section>

      Trust / Highlights Bar
      <section className="trust-strip">
        <div className="trust-item">
          <ShieldCheck size={22} />
          <div>
            <strong>Proctored & Timed</strong>
            <span>Real exam environment</span>
          </div>
        </div>
        <div className="trust-item">
          <BarChart3 size={22} />
          <div>
            <strong>Detailed Analytics</strong>
            <span>Topic-level accuracy insights</span>
          </div>
        </div>
        <div className="trust-item">
          <Award size={22} />
          <div>
            <strong>Instant Certificates</strong>
            <span>Shareable on LinkedIn</span>
          </div>
        </div>
        <div className="trust-item">
          <Users size={22} />
          <div>
            <strong>Expert Curated</strong>
            <span>Updated for 2026 standards</span>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="home-search-section">
        <div>
          <h2>Find Your Perfect Exam</h2>
          <p>Filter instantly by technology, role, or skill level.</p>
        </div>

        <div className="home-search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search Java, React, Python,..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <a href="#featured-exams">Find Exams</a>
        </div>
      </section>

      {/* Categories Section */}
      <section className="home-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">EXPLORE BY DOMAIN</span>
            <h2>Popular Categories</h2>
          </div>

          <Link to="/exams" className="view-all-link">
            Browse all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="category-grid">
          <button
            type="button"
            onClick={() => handleCategorySelect("Programming")}
            className="category-card"
          >
            <span className="category-icon category-blue">
              <Code size={26} />
            </span>
            <h3>Programming</h3>
            <p>Java, Python, JavaScript</p>
          </button>

          <button
            type="button"
            onClick={() => handleCategorySelect("Development")}
            className="category-card"
          >
            <span className="category-icon category-purple">
              <Globe size={26} />
            </span>
            <h3>Web Development</h3>
            <p>React, Full Stack, APIs</p>
          </button>

          <button
            type="button"
            onClick={() => handleCategorySelect("Computer Science")}
            className="category-card"
          >
            <span className="category-icon category-green">
              <Brain size={26} />
            </span>
            <h3>Computer Science</h3>
            <p>DSA, Algorithms, System Design</p>
          </button>

          <Link to="/exams" className="category-card">
            <span className="category-icon category-orange">
              <BarChart3 size={26} />
            </span>
            <h3>Data & Analytics</h3>
            <p>SQL, Data Science, BI</p>
          </Link>
        </div>
      </section>

      {/* Featured Exams */}
      <section className="home-section featured-section" id="featured-exams">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">START YOUR PREPARATION</span>
            <h2>Featured Assessments</h2>
            <p className="section-description">
              Begin with a free practice test or unlock a comprehensive
              certification exam.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="exam-filter-row">
          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  selectedCategory === category ? "filter-active" : ""
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="exam-type-select"
          >
            <option value="All">All Pricing</option>
            <option value="Free">Free Only</option>
            <option value="Paid">Premium Only</option>
          </select>
        </div>

        {/* Exam Cards */}
        <div className="exam-card-grid">
          {filteredExams.length > 0 ? (
            filteredExams.map((exam) => {
              const ExamIcon = exam.icon;

              return (
                <article className="exam-card" key={exam.id}>
                  <div className="exam-card-top">
                    <div className={`exam-icon ${exam.color}`}>
                      <ExamIcon size={26} strokeWidth={2} />
                    </div>

                    <span
                      className={
                        exam.type === "Free"
                          ? "exam-badge free-badge"
                          : "exam-badge paid-badge"
                      }
                    >
                      {exam.type}
                    </span>
                  </div>
                    
                  <div className="exam-meta-top">
                    <span className="exam-category">{exam.category}</span>
                    <span className="exam-rating">
                      <Star size={14} fill="currentColor" /> {exam.rating} (
                      {exam.attempts})
                    </span>
                  </div>

                  <h3>{exam.title}</h3>

                  <div className="exam-details">
                    <span>
                      <Clock size={15} />
                      {exam.duration}
                    </span>
                    <span>
                      <FileText size={15} />
                      {exam.questions} Questions
                    </span>
                  </div>

                  <div className="exam-level">
                    Difficulty: <strong>{exam.level}</strong>
                  </div>

                  <div className="exam-card-footer">
                    <div className="exam-price">
                      {exam.price === 0 ? (
                        <strong className="free-price">FREE</strong>
                      ) : (
                        <strong>₹{exam.price}</strong>
                      )}
                    </div>

                    <Link to="/exams" className="exam-action-btn">
                      {exam.type === "Free" ? "Start Free" : "Buy Now"}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="no-exams">
              <Search size={35} />
              <h3>No matching exams found</h3>
              <p>Try clearing your filters or searching another keyword.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All Exams");
                  setSelectedType("All");
                }}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="home-section">
        <div className="section-heading centered-heading">
          <span className="section-eyebrow">SIMPLE PROCESS</span>
          <h2>How ShopSphere Exams Works</h2>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span className="step-number">01</span>
            <h3>Choose Your Test</h3>
            <p>
              Browse free mock exams or select a premium certification tailored
              to your target role.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">02</span>
            <h3>Attempt Timed Exam</h3>
            <p>
              Experience a distraction-free test interface with auto-save and
              question navigation.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>
            <h3>Get Score & Certificate</h3>
            <p>
              Review detailed solutions, track your percentile, and download
              your achievement badge.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="home-section testimonials-section">
        <div className="section-heading centered-heading">
          <span className="section-eyebrow">STUDENT STORIES</span>
          <h2>Trusted by Developers & Students</h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <div className="testimonial-card" key={item.name}>
              <div className="testimonial-stars">
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star key={idx} size={16} fill="currentColor" />
                ))}
              </div>
              <p>"{item.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{item.name[0]}</div>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Free and Paid Banner */}
      <section className="access-banner">
        <div className="access-box free-access">
          <span className="access-icon">
            <GraduationCap size={32} />
          </span>
          <div>
            <h3>Start with Free Exams</h3>
            <p>Practice your fundamentals without spending anything.</p>
            <Link to="/exams">
              Explore Free Exams <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="access-box paid-access">
          <span className="access-icon">
            <ChartNoAxesColumnIncreasing size={32} />
          </span>
          <div>
            <h3>Upgrade with Premium Exams</h3>
            <p>
              Unlock full-length mock interviews and verified certificates.
            </p>
            <Link to="/exams">
              Explore Premium Exams <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
<section className="home-section newsletter-section">
        <div className="newsletter-content">
          <h1>Stay Updated with ShopSphere Exams</h1>
          <p>
            Subscribe to our newsletter for the latest exam releases, tips, and
            exclusive offers.
          </p>

          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
      
      
      <footer className="home-footer">
        <div className="footer-grid">
          <div className="footer-about">
            <Link to="/" className="home-brand footer-brand">
              <span className="brand-icon">S</span>
              <span>
                ShopSphere
                <span className="brand-highlight"> Exams</span>
              </span>
            </Link>
            <p>
              Empowering students and professionals to validate their skills
              through structured, real-world assessments.
            </p>
          </div>

          <div className="footer-col">
            <h4>Platform</h4>
            <Link to="/exams">All Exams</Link>
            <Link to="/my-exams">My Dashboard</Link>
            <Link to="/cart">Cart</Link>
          </div>

          <div className="footer-col">
            <h4>Popular Tracks</h4>
            <Link to="/exams">Full Stack Web</Link>
            <Link to="/exams">Java & Python</Link>
            <Link to="/exams">Data Structures</Link>
          </div>

          <div className="footer-col">
            <h4>Account</h4>
            <Link to="/login">Student Login</Link>
            <Link to="/signup">Create Account</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ShopSphere Exams. All rights reserved.</span>
          <span>Built for modern learners.</span>
        </div>
      </footer>
    </div>
  );
}

export default Home;