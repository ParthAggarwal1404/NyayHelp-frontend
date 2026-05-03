import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Ipc from "./pages/Ipc.jsx";
import About from "./pages/About.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import Article from "./pages/Article.jsx";
import Navbar from "./components/Navbar.jsx";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/Footer.jsx";
import FindLawyer from "./pages/FindLawyer.jsx";
import "./i18n/i18n";
import LawyerSignup from "./pages/LawyerSignup.jsx";
import LawyerLogin from "./pages/LawyerLogin.jsx";
import PostCase from "./pages/PostCase.jsx";
import ClientDashboard from "./pages/ClientDashboard.jsx";
import LawyerDashboard from "./pages/LawyerDashboard.jsx";
import Chat from "./pages/Chat.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

const App = () => {
  return (
    <div data-theme="gov" className="min-h-screen bg-gov-paper text-gov-text">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ipc" element={<Ipc />} />
        <Route path="/article" element={<Article />} />
        <Route path="/lawyers" element={<FindLawyer />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/lawyerSignup" element={<LawyerSignup />} />
        <Route path="/lawyerLogin" element={<LawyerLogin />} />

        {/* CLIENT */}
        <Route
          path="/post-case"
          element={
            <ProtectedRoute role="CLIENT">
              <PostCase />
            </ProtectedRoute>
          }
        />
        <Route
          path="/client/dashboard"
          element={
            <ProtectedRoute role="CLIENT">
              <ClientDashboard />
            </ProtectedRoute>
          }
        />

        {/* LAWYER */}
        <Route
          path="/lawyer/dashboard"
          element={
            <ProtectedRoute role="LAWYER">
              <LawyerDashboard />
            </ProtectedRoute>
          }
        />

        {/* CHAT — both roles allowed */}
        <Route
          path="/chat/:caseId"
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
