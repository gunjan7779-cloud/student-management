import { Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Exams from "./pages/Exams.jsx";
import ExamDetails from "./pages/ExamDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import MyExams from "./pages/MyExams.jsx";
import AttemptExam from "./pages/AttemptExam.jsx";
import Result from "./pages/Result.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/exams" element={<Exams />} />
      <Route path="/exams/:id" element={<ExamDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
   
      <Route path="/my-exams" element={<MyExams />} />
      <Route path="/attempt-exam/:id" element={<AttemptExam />} />
      <Route path="/result/:id" element={<Result />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}