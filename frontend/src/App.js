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
import { Toaster } from "./components/ui/toaster";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : true; // Default to dark mode
  });

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', JSON.stringify(newMode));
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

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
    <div className={`App min-h-screen bg-dark-bg-primary text-white ${darkMode ? 'dark' : 'light'}`}>
      <BrowserRouter>
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<Homepage />} />
            
            {/* Specific Comparison Routes - Must come before /:slug */}
            <Route path="/lovescape-vs-replika" element={<ComparisonPage />} />
            <Route path="/crushon-ai-vs-janitorai" element={<ComparisonPage />} />
            <Route path="/lovescape-vs-crushon-ai" element={<ComparisonPage />} />
            <Route path="/lovescape-vs-candy-ai" element={<ComparisonPage />} />
            
            {/* Specific Guide Routes - Must come before /:slug */}
            <Route path="/best-ai-girlfriend-apps" element={<GuidePage />} />
            <Route path="/how-to-create-an-ai-girlfriend" element={<GuidePage />} />
            <Route path="/ai-girlfriend-roleplay-guide" element={<GuidePage />} />
            <Route path="/lovescape-alternatives" element={<GuidePage />} />
            
            {/* Category Pages */}
            <Route path="/reviews" element={<Homepage />} />
            <Route path="/comparisons" element={<Homepage />} />
            <Route path="/guides" element={<Homepage />} />
            <Route path="/about" element={<Homepage />} />
            <Route path="/category/:category" element={<Homepage />} />
            <Route path="/tag/:tag" element={<Homepage />} />
            
            {/* Generic slug route - Must be last */}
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