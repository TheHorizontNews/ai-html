import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Homepage from "./pages/Homepage";
import ReviewPage from "./pages/ReviewPage";
import ComparisonPage from "./pages/ComparisonPage";
import GuidePage from "./pages/GuidePage";
import UniversalPage from "./pages/UniversalPage";
import { Toaster } from "./components/ui/toaster";
import { getAllPages } from "./data/allPages";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  // Simplified scroll animations
  useEffect(() => {
    // Remove complex observer, use simple timeout
    const timer = setTimeout(() => {
      const animatedElements = document.querySelectorAll('.scroll-animate');
      animatedElements.forEach(el => el.classList.add('visible'));
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const helloWorldApi = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  useEffect(() => {
    helloWorldApi();
  }, []);

  return (
    <div className="App min-h-screen bg-dark-bg-primary text-white dark">
      <BrowserRouter>
        <Navbar />
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<Homepage />} />
            
            {/* Category Pages */}
            <Route path="/reviews" element={<Homepage />} />
            <Route path="/comparisons" element={<Homepage />} />
            <Route path="/guides" element={<Homepage />} />
            <Route path="/about" element={<Homepage />} />
            <Route path="/category/:category" element={<Homepage />} />
            <Route path="/tag/:tag" element={<Homepage />} />
            
            {/* Universal catch-all route for all 70+ pages */}
            <Route path="/:slug" element={<UniversalPage />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;