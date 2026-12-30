
import React, { useState, useEffect, useRef } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  Clock, ArrowLeft, ArrowRight, CheckCircle2, Flag,
  FileText, GraduationCap, BookOpen, AlertCircle,
  ShieldCheck, X, RotateCcw, Send, Lock, Info, Check, Target
} from "lucide-react";

import { exams } from "./Home.jsx";
import questions from "../data/questions.js";
// import { getRandomQuestions, restoreQuestions, shuffleQuestions } from "../utils/questionShuffle.js";
import {
  QUESTIONS_PER_EXAM,
  getRandomQuestions,
  restoreQuestions
} from "../utils/questionShuffle.js";
import "./Home.css";
import "./AttemptExam.css";

// Get LocalStorage Data
function getStorage(key, defaultValue) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? defaultValue;
  } catch {
    return defaultValue;
  }
}

// Format Timer
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function ExamSession() {
  const { id } = useParams();
  const navigate = useNavigate();

  const examId = Number(id);
  const exam = exams.find(item => item.id === examId);
  const questionBank = questions[examId] || [];

  const purchasedExams = getStorage("shopsphere_purchased", []);
  const attemptKey = `shopsphere_attempt_${examId}`;

  const hasAccess = exam && (
    exam.type === "Free" || purchasedExams.includes(examId)
  );

  const totalDuration = (parseInt(exam?.duration, 10) || 10) * 60;

  // Initialize Random Examination Questions
//   const [session] = useState(() => {

//     if (!hasAccess) {    // has access exam var check kare che use passe permission che ke nahi//
//       return {
//         savedAttempt: {},
//         examQuestions: questionBank.slice(0, 10),
//         remainingQueue: []
//       };
//     }

//     const previousResults = getStorage("shopsphere_results", []);

//     const latestResult = [...previousResults].reverse().find(
//       item => Number(item.examId) === examId
//     );

//     const saved = getStorage(attemptKey, {});

//     const alreadySubmitted = saved.attemptId && previousResults.some(
//       item => item.id === saved.attemptId
//     );

//     const savedAttempt = alreadySubmitted ? {} : saved;

//     // Restore Saved Question Snapshot
//     if (Array.isArray(savedAttempt.questionSnapshot) && savedAttempt.questionSnapshot.length) {
//       return {
//         savedAttempt,
//         examQuestions: savedAttempt.questionSnapshot,
//         remainingQueue: savedAttempt.remainingQueue || []
//       };
//     }
// //Question Snapshot mean  exam sharu thsyo tyare select thyelo complete questions ni saved copy.//
//     // Restore Saved Question IDs
//     if (Array.isArray(savedAttempt.questionIds) && savedAttempt.questionIds.length) {
//       const restored = restoreQuestions(questionBank, savedAttempt.questionIds);

//       if (restored.length === savedAttempt.questionIds.length) {
//         return {
//           savedAttempt,
//           examQuestions: restored,
//           remainingQueue: savedAttempt.remainingQueue || []
//         };
//       }
//     }

//     // Support Old Examination Attempts
     

//     // Get Remaining Unused Question IDs
//     const queue = Array.isArray(latestResult?.remainingQueue)
//       ? latestResult.remainingQueue
//       : [];

//     // Select 10 Random Questions
//     const { selectedQuestions, remainingQueue } = getRandomQuestions(
//       questionBank, queue, 10
//     );

//     return {
//       savedAttempt: {},
//       examQuestions: selectedQuestions,
//       remainingQueue
//     };
//   });
// Initialize Random Examination Questions
const [session] = useState(() => {

  if (!hasAccess) {
    return {
      savedAttempt: {},
      examQuestions: questionBank.slice(
        0,
        QUESTIONS_PER_EXAM
      ),
      remainingQueue: []
    };
  }

  const previousResults = getStorage(
    "shopsphere_results",
    []
  );

  const latestResult = [...previousResults]
    .reverse()
    .find(
      item => Number(item.examId) === examId
    );

  const saved = getStorage(attemptKey, {});

  const alreadySubmitted =
    saved.attemptId &&
    previousResults.some(
      item => item.id === saved.attemptId
    );

  const savedAttempt = alreadySubmitted ? {} : saved;


  // Restore Saved Question Snapshot
  if (
    Array.isArray(savedAttempt.questionSnapshot) &&
    savedAttempt.questionSnapshot.length
  ) {

    return {
      savedAttempt,
      examQuestions: savedAttempt.questionSnapshot,
      remainingQueue: savedAttempt.remainingQueue || []
    };
  }


  // Restore Saved Question IDs
  if (
    Array.isArray(savedAttempt.questionIds) &&
    savedAttempt.questionIds.length
  ) {

    const restored = restoreQuestions(
      questionBank,
      savedAttempt.questionIds
    );

    if (restored.length === savedAttempt.questionIds.length) {

      return {
        savedAttempt,
        examQuestions: restored,
        remainingQueue: savedAttempt.remainingQueue || []
      };
    }
  }


  // Get remaining unused question IDs
  const queue = Array.isArray(
    latestResult?.remainingQueue
  )
    ? latestResult.remainingQueue
    : [];


  // Select questions using Partial Fisher-Yates
  const {
    selectedQuestions,
    remainingQueue
  } = getRandomQuestions(
    questionBank,
    queue,
    QUESTIONS_PER_EXAM
  );
  return {
    savedAttempt: {},
    examQuestions: selectedQuestions,
    remainingQueue
  };
});

  const { savedAttempt, examQuestions, remainingQueue } = session;

  const totalQuestions = examQuestions.length;

  const [attemptId] = useState(() =>
    savedAttempt.attemptId ||
    (globalThis.crypto?.randomUUID?.() ??  //global object karvani acces trick ce//  or window.crypto kai shakay//
      `${Date.now()}-${Math.random().toString(36).slice(2)}`)
  );

  const [currentQuestion, setCurrentQuestion] = useState(
    Math.max(0, Math.min(savedAttempt.currentQuestion || 0, totalQuestions - 1))
  );

  const [answers, setAnswers] = useState(savedAttempt.answers || {});
  const [markedQuestions, setMarkedQuestions] = useState(savedAttempt.markedQuestions || []);
  const [visitedQuestions, setVisitedQuestions] = useState(savedAttempt.visitedQuestions || [0]);

  const [endTime] = useState(
    savedAttempt.endTime || Date.now() + totalDuration * 1000
  );

  const [timeLeft, setTimeLeft] = useState(
    Math.max(0, Math.ceil((endTime - Date.now()) / 1000))
  );

  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [storageWarning, setStorageWarning] = useState("");

  const submitted = useRef(false);

  // Examination Statistics
  const answeredCount = examQuestions.filter(
    (_, index) => answers[index] !== undefined
  ).length;

  const unansweredCount = totalQuestions - answeredCount;
  const markedCount = markedQuestions.length;

  const notVisitedCount = examQuestions.filter(
    (_, index) => !visitedQuestions.includes(index)
  ).length;

  const question = examQuestions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const isMarked = markedQuestions.includes(currentQuestion);

  // Countdown Timer
  useEffect(() => {
    if (!hasAccess || totalQuestions === 0) return;

    const timer = setInterval(() => {
      setTimeLeft(Math.max(0, Math.ceil((endTime - Date.now()) / 1000)));
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime, hasAccess, totalQuestions]);

  // Save Examination Progress
  useEffect(() => {
    if (!hasAccess || totalQuestions === 0 || submitted.current) return;

    const attemptData = {
      examId,
      attemptId,
      questionIds: examQuestions.map(question => question.id),
      questionSnapshot: examQuestions,
      remainingQueue,
      currentQuestion,
      answers,
      markedQuestions,
      visitedQuestions,
      endTime
    };

    try {
      localStorage.setItem(attemptKey, JSON.stringify(attemptData));
    } catch {
      setStorageWarning("Unable to save progress in browser storage.");
    }

  }, [currentQuestion, answers, markedQuestions, visitedQuestions, endTime,
      attemptKey, examId, hasAccess, totalQuestions, attemptId,
      examQuestions, remainingQueue]);

  // Submit Examination
  function submitExam(autoSubmit = false) {
    if (submitted.current || !hasAccess || totalQuestions === 0) return;

    submitted.current = true;

    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let unattemptedQuestions = 0;

    examQuestions.forEach((item, index) => {
      if (answers[index] === undefined) {
        unattemptedQuestions++;
      } else if (answers[index] === item.answer) {
        correctAnswers++;
      } else {
        incorrectAnswers++;
      }
    });
    
    
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);

    const timeTaken = Math.min(
      totalDuration,
      Math.max(0, totalDuration - Math.ceil((endTime - Date.now()) / 1000))
    );
    
    const result = {
      id: attemptId,
      examId: exam.id,
      examTitle: exam.title,
      category: exam.category,
      score: correctAnswers,
      total: totalQuestions,
      percentage,
      correctAnswers,
      incorrectAnswers,
      unattemptedQuestions,
      attemptedQuestions: correctAnswers + incorrectAnswers,
      status: percentage >= 50 ? "Passed" : "Failed",
      timeTaken,
      totalDuration,
      autoSubmitted: autoSubmit,
      questionIds: examQuestions.map(question => question.id),
      questionSnapshot: examQuestions,
      remainingQueue,
      answers: { ...answers },
      markedQuestions: [...markedQuestions],
      date: new Date().toISOString()
    };

    try {
      const previousResults = getStorage("shopsphere_results", []);

      const updatedResults = [
        ...previousResults.filter(item => item.id !== attemptId),
        result
      ];

      localStorage.setItem("shopsphere_results", JSON.stringify(updatedResults));

    } catch {
      submitted.current = false;
      setSubmissionError("Unable to save result. Please try again.");
      return;
    }

    try {
      localStorage.removeItem(attemptKey);
    } catch {
    }

    navigate(`/result/${result.id}`, { replace: true });
  }

  // Automatically Submit When Time Ends
  useEffect(() => {
    if (timeLeft === 0 && !submissionError) {
      submitExam(true);
    }
  });

  // Select Answer
  function selectAnswer(index) {
    if (timeLeft === 0 || submitted.current) return;

    setAnswers(previous => ({
      ...previous,
      [currentQuestion]: index
    }));
  }

  // Clear Answer
  function clearAnswer() {
    if (timeLeft === 0 || submitted.current) return;
    
    setAnswers(previous => {
      const updatedAnswers = { ...previous };
      delete updatedAnswers[currentQuestion];
      return updatedAnswers;
    });
  }

  // Question Navigation
  function goToQuestion(index) {
    if (index < 0 || index >= totalQuestions || timeLeft === 0) return;

    setCurrentQuestion(index);

    setVisitedQuestions(previous =>
      previous.includes(index) ? previous : [...previous, index]
    );
  }

  // Mark for Review
  function markForReview() {
    if (timeLeft === 0 || submitted.current) return;

    setMarkedQuestions(previous =>
      previous.includes(currentQuestion)
        ? previous.filter(index => index !== currentQuestion)
        : [...previous, currentQuestion]
    );
  }

  // Question Status
  function getQuestionStatus(index) {
    const answered = answers[index] !== undefined;
    const marked = markedQuestions.includes(index);

    if (answered && marked) return "question-answered-review";
    if (marked) return "question-review";
    if (answered) return "question-answered";
    if (visitedQuestions.includes(index)) return "question-unanswered";

    return "question-not-visited";
  }

  // Examination Not Available
  if (!exam || totalQuestions === 0) {
    return (
      <div className="attempt-access-page">
        <div className="attempt-access-card">
          <div className="attempt-access-icon"><AlertCircle size={45} /></div>
          <h1>Examination Not Available</h1>
          <p>Examination or questions could not be found.</p>
          <Link to="/exams" className="attempt-primary-btn"><ArrowLeft size={18} /> Back to Exams</Link>
        </div>
      </div>
    );
  }

  // Premium Exam Validation
  if (!hasAccess) {
    return (
      <div className="attempt-access-page">
        <div className="attempt-access-card">
          <div className="attempt-access-icon"><Lock size={45} /></div>
          <h1>Premium Examination</h1>
          <p>Please purchase {exam.title} before attempting this examination.</p>
          <Link to={`/exams/${exam.id}`} className="attempt-primary-btn">View Examination <ArrowRight size={18} /></Link>
          <Link to="/my-exams" className="attempt-secondary-btn">Back to My Exams</Link>
        </div>
      </div>
    );
  }

  const ExamIcon = exam.icon || BookOpen;

  const statistics = [
    { title: "Answered", count: answeredCount, className: "answered-stat" },
    { title: "Unanswered", count: unansweredCount, className: "unanswered-stat" },
    { title: "For Review", count: markedCount, className: "review-stat" },
    { title: "Not Visited", count: notVisitedCount, className: "not-visited-stat" }
  ];

  const questionStatuses = [
    { title: "Answered", className: "question-answered" },
    { title: "Not Answered", className: "question-unanswered" },
    { title: "Marked for Review", className: "question-review" },
    { title: "Answered & Review", className: "question-answered-review" },
    { title: "Not Visited", className: "question-not-visited" },
    { title: "Current Question", className: "legend-current" }
  ];

  return (
    <div className="attempt-exam-page">

      {/* Header */}
      <header className="attempt-exam-header">
        <div className="attempt-header-left">
          <div className="attempt-brand">
            <span className="brand-icon">S</span>
            <span>ShopSphere <span className="brand-highlight">Exams</span></span>
          </div>

          <div className="attempt-header-divider"></div>

          <div className="attempt-header-exam">
            <strong>{exam.title}</strong>
            <span>Online Examination</span>
          </div>
        </div>

        <div className="attempt-header-right">
          <span className="attempt-live-status">● Examination In Progress</span>
          <button className="attempt-exit-button" onClick={() => setShowExitModal(true)}><X size={17} /> Exit Exam</button>
        </div>
      </header>

      {/* Examination Information */}
      <section className="attempt-information-banner">
        <div className="attempt-exam-information">
          <div className={`exam-icon attempt-information-icon ${exam.color}`}><ExamIcon size={35} /></div>

          <div>
            <span className="attempt-category">{exam.category}</span>
            <h1>{exam.title}</h1>

            <div className="attempt-information-meta">
              <span><FileText size={16} /> {totalQuestions} Questions</span>
              <span><GraduationCap size={17} /> {exam.level}</span>
              <span><Target size={16} /> {totalQuestions} Marks</span>
            </div>
          </div>
        </div>

        {/* Timer */}
        <div className={`attempt-timer-card ${timeLeft <= 60 ? "attempt-timer-warning" : ""}`}>
          <div className="attempt-timer-heading"><Clock size={20} /> Time Remaining</div>
          <strong className="attempt-timer-value">{formatTime(timeLeft)}</strong>

          <div className="attempt-timer-track">
            <div style={{ width: `${Math.min(100, (timeLeft / totalDuration) * 100)}%` }} />
          </div>

          <small>{timeLeft <= 60 ? "Time is running out!" : "Complete before the timer ends"}</small>
        </div>
      </section>

      {storageWarning && <p className="attempt-error-message" role="alert">{storageWarning}</p>}

      {submissionError && (
        <div className="attempt-error-message" role="alert">
          <span>{submissionError}</span>
          <button onClick={() => submitExam(timeLeft === 0)}>Retry Submission</button>
        </div>
      )}

      {/* Main Examination */}
      <main className="attempt-main-layout">

        {/* Question Panel */}
        <section className="attempt-question-panel">
          <div className="attempt-question-header">
            <div>
              <span className="attempt-question-label">MULTIPLE CHOICE QUESTION</span>
              <h2>Question {currentQuestion + 1} of {totalQuestions}</h2>
            </div>

            <div className="attempt-question-marks">
              <span>+1 Mark</span>
              <span>Negative: 0</span>
            </div>
          </div>

          <div className="attempt-question-content">
            <h2>Q{currentQuestion + 1}. {question.question}</h2>
          </div>

          <p className="attempt-question-description">Select one correct answer from the options below.</p>

          {/* Answer Options */}
          <div className="attempt-answer-options">
            {question.options.map((option, index) => (
              <label key={index} className={`attempt-answer-option ${selectedAnswer === index ? "attempt-option-selected" : ""}`}>
                <input type="radio" name={`question-${currentQuestion}`} checked={selectedAnswer === index} onChange={() => selectAnswer(index)} disabled={timeLeft === 0} />
                <span className="attempt-option-letter">{String.fromCharCode(65 + index)}</span>
                <span className="attempt-option-text">{option}</span>
                {selectedAnswer === index && <CheckCircle2 size={21} className="attempt-option-check" />}
              </label>
            ))}
          </div>

          {/* Review and Clear Answer */}
          <div className="attempt-question-actions">
            <button className={`attempt-review-button ${isMarked ? "attempt-review-active" : ""}`} onClick={markForReview} disabled={timeLeft === 0}>
              <Flag size={17} /> {isMarked ? "Remove Review Mark" : "Mark for Review"}
            </button>

            <button className="attempt-clear-button" onClick={clearAnswer} disabled={selectedAnswer === undefined || timeLeft === 0}>
              <RotateCcw size={17} /> Clear Answer
            </button>
          </div>
 
          {/* Previous and Next */}
          <div className="attempt-question-navigation">
            <button className="attempt-secondary-btn" onClick={() => goToQuestion(currentQuestion - 1)} disabled={currentQuestion === 0 || timeLeft === 0}>
              <ArrowLeft size={18} /> Previous
            </button>

            {currentQuestion < totalQuestions - 1 ? (
              <button className="attempt-primary-btn" onClick={() => goToQuestion(currentQuestion + 1)} disabled={timeLeft === 0}>
                Save & Next <ArrowRight size={18} />
              </button>
            ) : (
              <button className="attempt-primary-btn" onClick={() => setShowSubmitModal(true)}>
                <Send size={18} /> Submit Exam
              </button>
            )}
          </div>
        </section>

        {/* Question Palette */}
        <aside className="attempt-sidebar">
          <div className="attempt-sidebar-card">
            <div className="attempt-sidebar-heading">
              <h3>Question Palette</h3>
              <p>Navigate between questions.</p>
            </div>

            {/* Statistics */}
            <div className="attempt-statistics-grid">
              {statistics.map(item => (
                <div key={item.title} className={`attempt-stat ${item.className}`}>
                  <strong>{item.count}</strong>
                  <span>{item.title}</span>
                </div>
              ))}
            </div>

            {/* Question Numbers */}
            <div className="attempt-palette-grid">
              {examQuestions.map((item, index) => (
                <button key={item.id} className={`attempt-palette-button ${getQuestionStatus(index)} ${currentQuestion === index ? "attempt-current-question" : ""}`} onClick={() => goToQuestion(index)} disabled={timeLeft === 0} aria-label={`Question ${index + 1}`}>
                  {index + 1}
                  {markedQuestions.includes(index) && <Flag size={9} className="palette-review-flag" />}
                </button>
              ))}
            </div>

            {/* Question Status */}
            <div className="attempt-palette-legend">
              <h4>Question Status</h4>

              {questionStatuses.map(item => (
                <div key={item.title}>
                  <span className={`legend-box ${item.className}`} /> {item.title}
                </div>
              ))}
            </div>

            <button className="attempt-submit-button" onClick={() => setShowSubmitModal(true)}>
              <Send size={18} /> Submit Examination
            </button>
          </div>

          {/* Instructions */}
          <div className="attempt-instructions-card">
            <div className="attempt-instructions-heading"><Info size={22} /><h3>Instructions</h3></div>

            <p><Check size={15} /> Select one answer per question.</p>
            <p><Check size={15} /> Each correct answer carries one mark.</p>
            <p><Check size={15} /> There is no negative marking.</p>
            <p><Check size={15} /> Review answers before submission.</p>
            <p><Check size={15} /> Exam automatically submits when time ends while this page is open.</p>
          </div>
        </aside>

      </main>

      {/* Footer */}
      <footer className="attempt-exam-footer">
        <span><ShieldCheck size={17} /> ShopSphere Online Examination</span>
        <span>Your examination is in progress.</span>
        <span>Developed with Gunjan</span>
      </footer>

      {/* Submit Confirmation */}
      {showSubmitModal && (
        <div className="attempt-modal-overlay">
          <div className="attempt-modal-card" role="dialog" aria-modal="true" aria-labelledby="submit-title">
            <div className="attempt-modal-icon"><Send size={35} /></div>

            <h2 id="submit-title">Submit Examination?</h2>
            <p>Review your examination summary before submitting.</p>

            <div className="attempt-modal-summary">
              <div><span>Total Questions</span><strong>{totalQuestions}</strong></div>
              <div><span>Answered Questions</span><strong>{answeredCount}</strong></div>
              <div><span>Unanswered Questions</span><strong>{unansweredCount}</strong></div>
              <div><span>Marked for Review</span><strong>{markedCount}</strong></div>
              <div><span>Remaining Time</span><strong>{formatTime(timeLeft)}</strong></div>
            </div>

            {unansweredCount > 0 && (
              <div className="attempt-modal-warning"><AlertCircle size={20} /> You have {unansweredCount} unanswered questions.</div>
            )}

            <div className="attempt-modal-actions">
              <button className="attempt-secondary-btn" onClick={() => setShowSubmitModal(false)}>Continue Exam</button>
              <button className="attempt-primary-btn" onClick={() => submitExam(timeLeft === 0)}>Confirm Submit</button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation */}
      {showExitModal && (
        <div className="attempt-modal-overlay">
          <div className="attempt-modal-card" role="dialog" aria-modal="true" aria-labelledby="exit-title">
            <div className="attempt-modal-icon exit-modal-icon"><AlertCircle size={38} /></div>

            <h2 id="exit-title">Leave Examination?</h2>
            <p>Your saved answers can be restored when you resume the examination.</p>

            <div className="attempt-modal-warning"><Clock size={20} /> The examination timer will not pause.</div>

            <div className="attempt-modal-actions">
              <button className="attempt-secondary-btn" onClick={() => setShowExitModal(false)}>Continue Exam</button>
              <button className="attempt-danger-btn" onClick={() => navigate("/my-exams", { replace: true })}>Exit Examination</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default function AttemptExam() {
  const { id } = useParams();
  return <ExamSession key={id} />;
}