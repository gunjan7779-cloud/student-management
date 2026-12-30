// import React from "react";
// import { Link, useParams } from "react-router-dom";
// import questions from "../data/questions.js";
// import "./Result.css";

// function Result() {
//   const { id } = useParams();

//   const results = JSON.parse(localStorage.getItem("shopsphere_results") || "[]");

//   const result = results.find((item) => String(item.id) === String(id));

//   if (!result) {
//     return (
//       <div className="result-container">
//         <h2>Result Not Found</h2>
//         <Link to="/my-exams">Back to Dashboard</Link>
//       </div>
//     );
//   }

//   const examQuestions = questions[result.examId] || [];
//   const answers = result.answers || {};

//   const total = result.total || examQuestions.length;
//   const score = Number(result.score) || 0;
//   const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  
//   const correct = result.correctAnswers ?? score;
//   const attempted = result.attemptedQuestions ?? Object.keys(answers).length;
//   const incorrect = result.incorrectAnswers ?? Math.max(0, attempted - correct);
//   const unanswered = result.unattemptedQuestions ?? Math.max(0, total - attempted);

//   const isPassed = percentage >= 50;

//   return (
//     <div className="result-container">
//       <div className="result-card">
//         <h1>Exam Result</h1>
//         <h2>{result.examTitle}</h2>

//         <div className="score-circle">
//           <h1>{percentage}%</h1>
//           <span>{score} / {total} Marks</span>
//         </div>

//         <h2 className={isPassed ? "pass" : "fail"}>
//           {isPassed ? "Congratulations! You Passed" : "Sorry! You Failed"}
//         </h2>

//         <div className="result-stats">
//           <div className="stat-box">
//             <h3>{total}</h3>
//             <p>Total Questions</p>
//           </div>

//           <div className="stat-box correct">
//             <h3>{correct}</h3>
//             <p>Correct Answers</p>
//           </div>

//           <div className="stat-box incorrect">
//             <h3>{incorrect}</h3>
//             <p>Incorrect Answers</p>
//           </div>

//           <div className="stat-box unanswered">
//             <h3>{unanswered}</h3>
//             <p>Unanswered</p>
//           </div>
//         </div>

//         <p>Passing Percentage: 50%</p>

//         <div className="result-buttons">
//           <Link to={`/attempt-exam/${result.examId}`} className="retake-btn">Retake Exam</Link>
//           <Link to="/my-exams" className="dashboard-btn">Dashboard</Link>
//         </div>
//       </div>

//       <div className="answer-review">
//         <h2>Answer Review</h2>

//         {examQuestions.map((question, index) => {
//           const selected = answers[index];
//           const isCorrect = selected === question.answer;

//           return (
//             <div className="question-card" key={index}>
//               <h3>{index + 1}. {question.question}</h3>
                
//               <p className={isCorrect ? "pass" : "fail"}>
//                 Your Answer: {question.options[selected] ?? "Not Answered"}
//               </p>
           

           
//               <p className="pass">
//                 Correct Answer: {question.options[question.answer]}
//               </p>
            
//               <p>Explanation: {question.explanation || "Not Available"}</p>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default Result;

import React from "react";
import { Link, useParams } from "react-router-dom";
import questions from "../data/questions.js";
import { restoreQuestions } from "../utils/questionShuffle.js";
import "./Result.css";

function Result() {
  const { id } = useParams();

  const results = JSON.parse(localStorage.getItem("shopsphere_results") || "[]");

  const result = results.find(item => String(item.id) === String(id));

  if (!result) {
    return (
      <div className="result-container">
        <h2>Result Not Found</h2>
        <Link to="/my-exams">Back to Dashboard</Link>
      </div>
    );
  }

  const questionBank = questions[result.examId] || [];
 

  // Restore Actual Examination Questions check this process
  const examQuestions = Array.isArray(result.questionSnapshot)
    ? result.questionSnapshot
    : Array.isArray(result.questionIds)
      ? restoreQuestions(questionBank, result.questionIds)
      : questionBank.slice(0, result.total ?? 10);

  const answers = result.answers || {};

  const total = result.total || examQuestions.length;
  const score = Number(result.score) || 0;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  const correct = result.correctAnswers ?? score;
  const attempted = result.attemptedQuestions ?? Object.keys(answers).length;
  const incorrect = result.incorrectAnswers ?? Math.max(0, attempted - correct);
  const unanswered = result.unattemptedQuestions ?? Math.max(0, total - attempted);

  const isPassed = percentage >= 50;

  return (
    <div className="result-container">
      <div className="result-card">

        <h1>Exam Result</h1>
        <h2>{result.examTitle}</h2>

        <div className="score-circle">
          <h1>{percentage}%</h1>
          <span>{score} / {total} Marks</span>
        </div>

        <h2 className={isPassed ? "pass" : "fail"}>
          {isPassed ? "Congratulations! You Passed" : "Sorry! You Failed"}
        </h2>

        <div className="result-stats">
          <div className="stat-box">
            <h3>{total}</h3>
            <p>Total Questions</p>
          </div>

          <div className="stat-box correct">
            <h3>{correct}</h3>
            <p>Correct Answers</p>
          </div>

          <div className="stat-box incorrect">
            <h3>{incorrect}</h3>
            <p>Incorrect Answers</p>
          </div>

          <div className="stat-box unanswered">
            <h3>{unanswered}</h3>
            <p>Unanswered</p>
          </div>
        </div>

        <p>Passing Percentage: 50%</p>

        <div className="result-buttons">
          <Link to={`/attempt-exam/${result.examId}`} className="retake-btn">Retake Exam</Link>
          <Link to="/my-exams" className="dashboard-btn">Dashboard</Link>
        </div>

      </div>

      {/* Answer Review */}
      <div className="answer-review">
        <h2>Answer Review</h2>

        {examQuestions.map((question, index) => {
          const selected = answers[index];
          const isCorrect = selected === question.answer;

          return (
            <div className="question-card" key={question.id}>

              <h3>{index + 1}. {question.question}</h3>

              <p className={isCorrect ? "pass" : "fail"}>
                Your Answer: {question.options[selected] ?? "Not Answered"}
              </p>

              <p className="pass">
                Correct Answer: {question.options[question.answer]}
              </p>

              <p>Explanation: {question.explanation || "Not Available"}</p>

            </div>
          );
        })}
      </div>

    </div>
  );
}

export default Result;