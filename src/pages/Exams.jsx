
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart, Search, Grid, ArrowRight, ArrowUpRight,
  Clock, FileText, Star, BookOpen, GraduationCap,
  SlidersHorizontal, RotateCcw, List, Filter, X,
  CheckCircle2, Award, ShieldCheck, ChevronRight
} from "lucide-react";

import { exams } from "./Home.jsx";
import "./Home.css";
import "./Exams.css";

const categories = ["Programming", "Development", "Computer Science"];
const difficultyLevels = ["Beginner", "Intermediate", "Advanced"];

function Exams() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Exams");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);

  // Exam Counts
  const totalExams = exams.length;
  const freeExams = exams.filter(exam => exam.type === "Free").length;
  const premiumExams = exams.filter(exam => exam.type === "Paid").length;

  // Search and Filter
  const filteredExams = exams.filter(exam => {
    const searchValue = search.trim().toLowerCase();

    const matchesSearch =
      exam.title.toLowerCase().includes(searchValue) ||
      exam.category.toLowerCase().includes(searchValue) ||
      exam.level.toLowerCase().includes(searchValue) ||
      exam.description.toLowerCase().includes(searchValue);

    const matchesCategory = selectedCategory === "All Exams" || exam.category === selectedCategory;
    const matchesType = selectedType === "All" || exam.type === selectedType;
    const matchesLevel = selectedLevel === "All" || exam.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesType && matchesLevel;
  });

  // Sorting
  if (sortBy === "price-low") {
    filteredExams.sort((a, b) => a.price - b.price);
  }

  if (sortBy === "price-high") {
    filteredExams.sort((a, b) => b.price - a.price);
  }

  if (sortBy === "rating") {
    filteredExams.sort((a, b) => b.rating - a.rating);
  }

  if (sortBy === "name") {
    filteredExams.sort((a, b) => a.title.localeCompare(b.title));
  }

  // Reset Filters
  function resetFilters() {
    setSearch("");
    setSelectedCategory("All Exams");
    setSelectedType("All");
    setSelectedLevel("All");
    setSortBy("default");
  }

  // Scroll to Exams
  function scrollToExams() {
    document.getElementById("exam-catalog")?.scrollIntoView({ behavior: "smooth" });
  }

  // Explore Free Exams
  function exploreFreeExams() {
    resetFilters();
    setSelectedType("Free");
    setShowFilters(false);
    scrollToExams();
  }

  // Active Filters
  const activeFilters = [
    selectedCategory !== "All Exams",
    selectedType !== "All",
    selectedLevel !== "All"
  ].filter(Boolean).length;

  return (
    <div className="exam-home exams-page">

      {/* Navbar */}
      <header className="home-navbar">
        <Link to="/" className="home-brand">
          <span className="brand-icon">S</span>
          <span>ShopSphere <span className="brand-highlight">Exams</span></span>
        </Link>

        <nav className="home-nav-links">
          <Link to="/">Home</Link>
          <Link to="/exams" className="active-link">Exams</Link>
          <Link to="/my-exams">My Exams</Link>
          <a href="/#about-us">About Us</a>
          <a href="/#faq-section">Help</a>
        </nav>

        <div className="navbar-actions">
          <Link to="/cart" className="cart-link"><ShoppingCart size={19} /> Cart</Link>
          <Link to="/login" className="login-link">Login</Link>
          <Link to="/signup" className="signup-link">Sign Up <ArrowUpRight size={15} /></Link>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="exams-breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRight size={15} />
        <span>All Exams</span>
      </div>

      {/* Hero Section */}
      <section className="exams-hero">
        <div className="exams-hero-content">
          <span className="exams-hero-label"><GraduationCap size={18} /> ONLINE ASSESSMENT PLATFORM</span>

          <h1>Explore Our <span>Technical Exams</span></h1>

          <p>Discover free and premium examinations designed to improve your programming skills and technical knowledge.</p>

          <div className="exams-main-search">
            <Search size={22} />

            <input type="text" placeholder="Search Java, React, Python, DSA..." value={search} onChange={e => setSearch(e.target.value)} aria-label="Search exams" />

            {search && (
              <button className="exam-clear-search" onClick={() => setSearch("")} aria-label="Clear search"><X size={20} /></button>
            )}

            <button className="exam-search-button" onClick={scrollToExams}>Search Exams</button>
          </div>
        </div>

        {/* Statistics */}
        <div className="exam-hero-stats">
          <div className="exam-stat-item">
            <BookOpen size={26} />
            <strong>{totalExams}</strong>
            <span>Total Assessments</span>
          </div>

          <div className="exam-stat-item">
            <GraduationCap size={26} />
            <strong>{freeExams}</strong>
            <span>Free Exams</span>
          </div>

          <div className="exam-stat-item">
            <Award size={26} />
            <strong>{premiumExams}</strong>
            <span>Premium Exams</span>
          </div>

          <div className="exam-stat-item">
            <ShieldCheck size={26} />
            <strong>24/7</strong>
            <span>Practice Access</span>
          </div>
        </div>
      </section>

      {/* Exam Catalog */}
      <section className="exam-catalog" id="exam-catalog">

        <button className="mobile-filter-button" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters}>
          <Filter size={18} /> Filters
          {activeFilters > 0 && <span>{activeFilters}</span>}
        </button>

        {/* Sidebar */}
        <aside className={`exams-sidebar ${showFilters ? "sidebar-open" : ""}`}>

          <div className="sidebar-heading">
            <div>
              <SlidersHorizontal size={20} />
              <h3>Filters</h3>
            </div>

            <button className="reset-filter-btn" onClick={resetFilters}><RotateCcw size={19} /> Reset</button>
          </div>

          {/* Category Filter */}
          <div className="sidebar-filter-section">
            <h4>Categories</h4>
     
            {["All Exams", ...categories].map(category => (
              <label className="sidebar-filter-option" key={category}>
                <input type="radio" name="category" checked={selectedCategory === category} onChange={() => setSelectedCategory(category)} />
                <span>{category}</span>
                <small>{category === "All Exams" ? totalExams : exams.filter(exam => exam.category === category).length}</small>
              </label>
            ))}
          </div>

          {/* Pricing Filter */}
          <div className="sidebar-filter-section">
            <h4>Pricing</h4>

            <label className="sidebar-filter-option">
              <input type="radio" name="pricing" checked={selectedType === "All"} onChange={() => setSelectedType("All")} />
              <span>All Pricing</span>
              <small>{totalExams}</small>
            </label>

            <label className="sidebar-filter-option">
              <input type="radio" name="pricing" checked={selectedType === "Free"} onChange={() => setSelectedType("Free")} />
              <span>Free Exams</span>
              <small>{freeExams}</small>
            </label>

            <label className="sidebar-filter-option">
              <input type="radio" name="pricing" checked={selectedType === "Paid"} onChange={() => setSelectedType("Paid")} />
              <span>Premium Exams</span>
              <small>{premiumExams}</small>
            </label>
          </div>

          {/* Difficulty Filter */}
          <div className="sidebar-filter-section">
            <h4>Difficulty Level</h4>

            {["All", ...difficultyLevels].map(level => (
              <label className="sidebar-filter-option" key={level}>
                <input type="radio" name="difficulty" checked={selectedLevel === level} onChange={() => setSelectedLevel(level)} />
                <span>{level === "All" ? "All Levels" : level}</span>
                <small>{level === "All" ? totalExams : exams.filter(exam => exam.level === level).length}</small>
              </label>
            ))}
          </div>

          {/* Sidebar Promotion */}
          <div className="sidebar-promo">
            <GraduationCap size={35} />
            <h3>Start Learning Today</h3>
            <p>Explore our free examinations and improve your technical knowledge.</p>
            <button onClick={exploreFreeExams}>Explore Free Exams <ArrowRight size={16} /></button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="exams-main-content">

          <div className="exam-catalog-heading">
            <div>
              <span className="section-eyebrow">FIND YOUR NEXT CHALLENGE</span>
              <h2>Available Assessments</h2>
              <p>Showing {filteredExams.length} of {totalExams} examinations</p>
            </div>
          </div>

          {/* Sorting Toolbar */}
          <div className="exams-toolbar">
            <div className="toolbar-left">
              <span>{filteredExams.length} Results Found</span>

              {activeFilters > 0 && (
                <span className="active-filter-count">{activeFilters} Active Filters</span>
              )}
            </div>
    
            <div className="toolbar-right">
              <select className="exam-sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="default">Sort By: Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rating</option>
                <option value="name">Name: A to Z</option>
              </select>

              <div className="view-toggle">
                <button className={viewMode === "grid" ? "view-active" : ""} onClick={() => setViewMode("grid")} aria-label="Grid view" aria-pressed={viewMode === "grid"}>
                  <Grid size={21} />
                </button>

                <button className={viewMode === "list" ? "view-active" : ""} onClick={() => setViewMode("list")} aria-label="List view" aria-pressed={viewMode === "list"}>
                  <List size={21} />
                </button>
              </div>
            </div>
          </div>

          {/* Selected Filters */}
          {(activeFilters > 0 || search) && (
            <div className="selected-filter-tags">

              {search && (
                <div className="filter-tag">
                  Search: {search}
                  <button onClick={() => setSearch("")} aria-label="Remove search"><X size={14} /></button>
                </div>
              )}

              {selectedCategory !== "All Exams" && (
                <div className="filter-tag">
                  {selectedCategory}
                  <button onClick={() => setSelectedCategory("All Exams")} aria-label="Remove category"><X size={14} /></button>
                </div>
              )}

              {selectedType !== "All" && (
                <div className="filter-tag">
                  {selectedType === "Paid" ? "Premium" : selectedType}
                  <button onClick={() => setSelectedType("All")} aria-label="Remove pricing filter"><X size={14} /></button>
                </div>
              )}

              {selectedLevel !== "All" && (
                <div className="filter-tag">
                  {selectedLevel}
                  <button onClick={() => setSelectedLevel("All")} aria-label="Remove difficulty filter"><X size={14} /></button>
                </div>
              )}

              <button className="clear-all-filters" onClick={resetFilters}>Clear All</button>
            </div>
          )}

          {/* Exam Cards */}
          <div className={`catalog-exam-grid ${viewMode === "list" ? "exam-list-view" : ""}`}>

            {filteredExams.length > 0 ? (
              filteredExams.map(exam => {
                const ExamIcon = exam.icon || BookOpen;
  
                return (
                  <article className="exam-card catalog-card" key={exam.id}>

                    <div className="exam-card-top">
                      <div className={`exam-icon ${exam.color}`}><ExamIcon size={28} /></div>

                      <span className={`exam-badge ${exam.type === "Free" ? "free-badge" : "paid-badge"}`}>
                        {exam.type === "Free" ? "Free" : "Premium"}
                      </span>
                    </div>
                    <div className="exam-meta-top">
                      <span className="exam-category">{exam.category}</span>

                      <span className="exam-rating">
                        <Star size={12} fill="currentColor" />
                        {exam.rating}
                        <span className="rating-count">({exam.attempts})</span>
                      </span>
                    </div>

                    <h3>{exam.title}</h3>
                    <p className="exam-description">{exam.description}</p>

                    <div className="exam-details">
                      <span><Clock size={16} /> {exam.duration}</span>
                      <span><FileText size={16} /> {exam.questions} Questions</span>
                    </div>

                    <div className="exam-level">
                      <span>Difficulty:</span>
                      <strong className={`level-${exam.level.toLowerCase()}`}>{exam.level}</strong>
                    </div>

                    <div className="catalog-card-benefits">
                      <span><CheckCircle2 size={14} /> Instant Results</span>
                      <span><CheckCircle2 size={14} /> Online Access</span>
                    </div>

                    <div className="exam-card-footer">
                      <div className="exam-price">
                      
                        {exam.price === 0 ? (
                          <strong className="free-price">FREE</strong>
                        ) : (
                          <div className="price-container">
                            <strong>₹{exam.price}</strong>
                            {exam.originalPrice > 0 && <del>₹{exam.originalPrice}</del>}
                          </div>
                        )}

                      </div>

                      <Link to={`/exams/${exam.id}`} className="exam-action-btn">
                        {exam.type === "Free" ? "Start Free" : "Buy Now"} <ArrowRight size={16} />
                      </Link>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="catalog-empty-state">
                <div className="empty-search-icon"><Search size={45} /></div>
                <h2>No Examinations Found</h2>
                <p>Try another search or reset your filters.</p>
                <button className="exam-action-btn" onClick={resetFilters}><RotateCcw size={17} /> Reset All Filters</button>
              </div>
            )}
          </div>
        </main>
      </section>

      {/* Bottom Section */}
      <section className="exams-bottom-cta">
        <div>
          <span className="section-eyebrow">CONTINUE YOUR LEARNING JOURNEY</span>
          <h2>Ready to Test Your Knowledge?</h2>
          <p>Start with a free examination and discover your strengths.</p>
        </div>

        <button className="hero-primary-btn" onClick={exploreFreeExams}>Start Free Practice <ArrowRight size={18} /></button>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-grid">

          <div className="footer-col">
            <Link to="/" className="footer-brand">
              <span className="brand-icon">S</span>
              <span>ShopSphere <span className="brand-highlight">Exams</span></span>
            </Link>

            <p className="footer-description">Improve your technical knowledge through online examinations and skill assessments.</p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/exams">All Exams</Link>
            <Link to="/my-exams">My Exams</Link>
            <Link to="/cart">Shopping Cart</Link>
          </div>

          <div className="footer-col">
            <h4>Categories</h4>

            {categories.map(category => (
              <button key={category} className="footer-link-btn" onClick={() => {
                resetFilters();
                setSelectedCategory(category);
                scrollToExams();
              }}>
                {category}
              </button>
            ))}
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
        </div>
      </footer>

    </div>
  );
}

export default Exams;