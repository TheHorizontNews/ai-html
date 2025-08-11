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
            
            {/* Specific Comparison Routes */}
            <Route path="/lovescape-vs-replika" element={<ComparisonPage />} />
            <Route path="/crushon-ai-vs-janitorai" element={<ComparisonPage />} />
            <Route path="/lovescape-vs-crushon-ai" element={<ComparisonPage />} />
            <Route path="/lovescape-vs-candy-ai" element={<ComparisonPage />} />
            
            {/* Specific Guide Routes */}
            <Route path="/best-ai-girlfriend-apps" element={<GuidePage />} />
            <Route path="/how-to-create-an-ai-girlfriend" element={<GuidePage />} />
            <Route path="/ai-girlfriend-roleplay-guide" element={<GuidePage />} />
            <Route path="/lovescape-alternatives" element={<GuidePage />} />
            
            {/* Generic slug route for reviews - Must be last */}
            <Route path="/:slug" element={<ReviewPage />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;