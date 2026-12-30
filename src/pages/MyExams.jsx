import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, BookOpen, ShoppingCart, Award,
  User, LogOut, Receipt, Clock, FileText,
  CheckCircle2, BarChart3, Globe, Search
} from "lucide-react";

import { exams } from "./Home.jsx";
import "./Home.css";
import "./MyExams.css";

function MyExams() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const user = JSON.parse(localStorage.getItem("shopsphere_user") || "null");
  const purchased = JSON.parse(localStorage.getItem("shopsphere_purchased") || "[]");
  const results = JSON.parse(localStorage.getItem("shopsphere_results") || "[]");
  const orders = JSON.parse(localStorage.getItem("shopsphere_orders") || "[]");
  const cart = JSON.parse(localStorage.getItem("shopsphere_cart") || "[]");

  const studentName = user?.name || "Guest Student";
  const studentEmail = user?.email || "Guest Account";

  // Available Exams
  const availableExams = exams.filter((exam) =>
    exam.type === "Free" || purchased.includes(exam.id)
  );

  // Purchased Exams
  const purchasedExams = availableExams.filter((exam) =>
    exam.type === "Paid"
  );

  // Completed Exams
  const completedExams = availableExams.filter((exam) =>
    results.some((result) => result.examId === exam.id)
  );

  const  pendingExams = availableExams.filter((exam) =>
    !results.some((result) => result.examId === exam.id)
  );

  // Average Score
  const averageScore = results.length > 0
    ? Math.round(results.reduce((sum, result) => sum + Number(result.percentage), 0) / results.length)
    : 0;

  // Dashboard Statistics
  const statistics = [
    { title: "Available Exams", value: availableExams.length, icon: BookOpen, color: "stat-purple" },
    { title: "Purchased Exams", value: purchasedExams.length, icon: ShoppingCart, color: "stat-blue" },
    { title: "Completed Exams", value: completedExams.length, icon: CheckCircle2, color: "stat-green" },
    { title: "Pending Exams", value: pendingExams.length, icon: Clock, color: "stat-yellow" },
    { title: "Average Score", value: `${averageScore}%`, icon: BarChart3, color: "stat-orange" }
  ];

  // Sidebar Navigation
  const navigation = [
    { id: "overview", title: "Dashboard", icon: LayoutDashboard },
    { id: "exams", title: "My Exams", icon: BookOpen },
    { id: "results", title: "Exam Results", icon: Award },
    { id: "orders", title: "Order History", icon: Receipt },
    { id: "profile", title: "My Profile", icon: User }
  ];

  // Search and Filter
  const filteredExams = availableExams.filter((exam) => {
    const matchesSearch = exam.title.toLowerCase().includes(search.toLowerCase());

    const completed = results.some((result) => result.examId === exam.id);

    if (!matchesSearch) return false;
    if (filter === "free") return exam.type === "Free";
    if (filter === "purchased") return exam.type === "Paid";
    if (filter === "completed") return completed;
    if (filter === "pending") return !completed;

    return true;
  });

  // Change Tab
  function changeTab(tab) {
    setActiveTab(tab);
    setSearch("");
    setFilter("all");
  }

  // Logout
  function handleLogout() {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("shopsphere_user");
      navigate("/login", { replace: true });
      
    }
  }

  // Date Format
  function formatDate(date) {
    return date ? new Date(date).toLocaleDateString("en-IN") : "--";
  }

  // Exam Card
  function renderExamCard(exam) {
    const latestResult = [...results].reverse().find((result) => result.examId === exam.id);
    const ExamIcon = exam.icon || BookOpen;

    return (
      <article className="student-exam-card" key={exam.id}>
        <div className="student-exam-card-top">
          <div className={`exam-icon ${exam.color}`}>
            <ExamIcon size={28} />
          </div>

          <span className={`student-exam-status ${latestResult ? "status-completed" : "status-pending"}`}>
            {latestResult ? "Completed" : "Pending"}
          </span>
        </div>

        <span className="exam-category">{exam.category}</span>

        <h3>{exam.title}</h3>
        <p className="student-exam-description">{exam.description}</p>

        <div className="student-exam-meta">
          <span><Clock size={16} /> {exam.duration}</span>
          <span><FileText size={16} /> {exam.questions} Questions</span>
        </div>
      
        <p>Type: {exam.type === "Free" ? "Free" : "Purchased"}</p>

        {latestResult && <p>Last Score: {latestResult.percentage}%</p>}

        <div className="student-exam-actions">
          <Link to={`/attempt-exam/${exam.id}`} className="dashboard-primary-btn">
            {latestResult ? "Retake Exam" : "Start Exam"}
          </Link>

          {latestResult ? (
            <Link to={`/result/${latestResult.id}`} className="dashboard-secondary-btn">View Result</Link>
          ) : (
            <Link to={`/exams/${exam.id}`} className="dashboard-secondary-btn">Details</Link>
          )}
        </div>
      </article>
    );
  }
 
  // Results Table
  function renderResultsTable(resultList) {
    if (resultList.length === 0) {
      return <p>No examination results found.</p>;
    }

    return (
      <div className="dashboard-table-wrapper">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Exam Name</th>
              <th>Date</th>
              <th>Score</th>
              <th>Percentage</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {resultList.map((result) => (
              <tr key={result.id}>
                <td>{result.examTitle}</td>
                <td>{formatDate(result.date)}</td>
                <td>{result.score}/{result.total}</td>
                <td>{result.percentage}%</td>
                <td>
                  <span className={`result-status ${result.percentage >= 50 ? "result-passed" : "result-failed"}`}>
                    {result.percentage >= 50 ? "Passed" : "Failed"}
                  </span>
                </td>
                <td>
                  <Link to={`/result/${result.id}`} className="dashboard-table-link">View Result</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="student-dashboard-page">

      {/* Sidebar */}
      <aside className="student-dashboard-sidebar">
        <div className="dashboard-sidebar-brand">
          <Link to="/" className="home-brand">
            <span className="brand-icon">S</span>
            <span>ShopSphere <span className="brand-highlight">Exams</span></span>
          </Link>
        </div>

        <div className="dashboard-sidebar-profile">
          <div className="dashboard-profile-avatar">{studentName.charAt(0).toUpperCase()}</div>
          <div className="dashboard-profile-information">
            <strong>{studentName}</strong>
            <span>Student Account</span>
          </div>
        </div>

        <nav className="dashboard-sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button key={item.id} className={`dashboard-nav-item ${activeTab === item.id ? "dashboard-nav-active" : ""}`} onClick={() => changeTab(item.id)}>
                <Icon size={20} />
                <span>{item.title}</span>
              </button>
            );
          })}

          <Link to="/" className="dashboard-nav-item"><Globe size={20} /> Home Page</Link>
          <Link to="/exams" className="dashboard-nav-item"><BookOpen size={20} /> Explore Exams</Link>
          <Link to="/cart" className="dashboard-nav-item"><ShoppingCart size={20} /> Shopping Cart ({cart.length})</Link>
        </nav>

        <div className="dashboard-sidebar-bottom">
          {user ? (
            <button className="dashboard-logout-btn" onClick={handleLogout}><LogOut size={20} /> Logout</button>
          ) : (
            <Link to="/login" className="dashboard-login-link">Student Login</Link>
          )}
        </div>
      </aside>

      {/* Main Dashboard */}
      <div className="student-dashboard-layout">

        <header className="dashboard-topbar">
          <h3>{navigation.find((item) => item.id === activeTab)?.title}</h3>

          <div className="dashboard-topbar-right">
            <Link to="/cart"><ShoppingCart size={22} /></Link>
            <button className="dashboard-topbar-user" onClick={() => changeTab("profile")}>
              {studentName.charAt(0).toUpperCase()}
            </button>
          </div>
        </header>

        <main className="student-dashboard-content">

          {/* Dashboard Overview */}
          {activeTab === "overview" && (
            <>
              <section className="dashboard-welcome-banner">
                <div className="dashboard-welcome-content">
                  <h1>Welcome back, {studentName}!</h1>
                  <p>Manage your exams and check your performance.</p>
                  <button className="dashboard-welcome-button" onClick={() => changeTab("exams")}>View My Exams</button>
                </div>
              </section>

              <section className="dashboard-stats-grid">
                {statistics.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div className="dashboard-stat-card" key={item.title}>
                      <div className={`dashboard-stat-icon ${item.color}`}><Icon size={24} /></div>
                      <span>{item.title}</span>
                      <h2>{item.value}</h2>
                    </div>
                  );
                })}
              </section>


              <section className="dashboard-section">
                <h2>My Examinations</h2>

                <div className="student-exam-grid">
                  {availableExams.slice(0, 7).map(renderExamCard)}
                </div>
              </section>

              <section className="dashboard-panel">
                <h2>Recent Results</h2>
                {renderResultsTable([...results].reverse().slice(0,3))}
              </section>
            </>
          )}

          {/* My Exams */}
          {activeTab === "exams" && (
            <>
              <div className="dashboard-page-heading">
                <h1>My Examinations</h1>
                <p>View your free and purchased examinations.</p>
              </div>

              <section className="dashboard-panel">
                <div className="my-exams-filter-toolbar">
                  <div className="my-exams-search">
                    <Search size={20} />
                    <input type="text" placeholder="Search Exams..." value={search} onChange={(e) => setSearch(e.target.value)} />
                  </div>

                  <div className="my-exams-filter-buttons">
                    {["all", "free", "purchased", "completed", "pending"].map((item) => (
                      <button key={item} className={filter === item ? "my-filter-active" : ""} onClick={() => setFilter(item)}>
                        {item.charAt(0).toUpperCase() + item.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              <div className="student-exam-grid">
                {filteredExams.map(renderExamCard)}
              </div>

              {filteredExams.length === 0 && <p>No Exams Found.</p>}
            </>
          )}

          {/* Exam Results */}
          {activeTab === "results" && (
            <>
              <div className="dashboard-page-heading">
                <h1>Examination Results</h1>
                <p>Check your examination scores.</p>
              </div>

              <section className="dashboard-panel">
                {renderResultsTable([...results].reverse())}
              </section>
            </>
          )}

          {/* Order History */}
          {activeTab === "orders" && (
            <>
              <div className="dashboard-page-heading">
                <h1>My Orders</h1>
                <p>View your purchased examinations.</p>
              </div>

              <section className="dashboard-panel">
                {orders.length === 0 ? (
                  <p>No Orders Found.</p>
                ) : (
                  <div className="dashboard-table-wrapper">
                    <table className="dashboard-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Date</th>
                          <th>Amount</th>
                          <th>Payment Method</th>
                          <th>Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        {orders.map((order) => (
                          <tr key={order.orderId}>
                            <td>{order.orderId}</td>
                            <td>{formatDate(order.orderDate)}</td>
                            <td>₹{order.totalAmount}</td>
                            <td>{order.paymentMethod}</td>
                            <td>{order.paymentStatus}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </>
          )}

          {/* My Profile */}
          {activeTab === "profile" && (
            <>
              <div className="dashboard-page-heading">
                <h1>My Profile</h1>
                <p>View your account information.</p>
              </div>

              <section className="dashboard-panel student-profile-panel">
                <div className="student-profile-header">
                  <div className="student-large-avatar">{studentName.charAt(0).toUpperCase()}</div>
                  <div>
                    <h2>{studentName}</h2>
                    <p>{studentEmail}</p>
                  </div>
                </div>

                <div className="student-profile-grid">
                  <div><span>Full Name</span><strong>{studentName}</strong></div>
                  <div><span>Email Address</span><strong>{studentEmail}</strong></div>
                  <div><span>Account Type</span><strong>{user ? "Student" : "Guest"}</strong></div>
                  <div><span>Last Login</span><strong>{formatDate(user?.loginTime)}</strong></div>
                </div>

                <div className="student-profile-actions">
                  {user ? (
                    <button className="dashboard-danger-btn" onClick={handleLogout}>Logout</button>
                  ) : (
                    <Link to="/login" className="dashboard-primary-btn">Login</Link>
                  )}
                </div>
              </section>
            </>
          )}

          {/* Footer */}
          <footer className="dashboard-footer">
            <span>© {new Date().getFullYear()} ShopSphere Exams. All rights reserved.</span>
            <span>Developed with Gunjan</span>
          </footer>

        </main>
      </div>
    </div>
  );
}

export default MyExams;