import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import './index.css';


import Navbar from "./pages/Navbar";
import Footer from "./pages/Footer";
import Hero from "./pages/Hero";

import SocialSidebar from "./pages/SocialSidebar"; // Social icons sidebar
import ScrollToTopButton from "./pages/ScrollToTopButton"; // Scroll to top button

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 relative">
        <Navbar />

        {/* Social icons sidebar */}
        <SocialSidebar />

        <main className="pt-24 px-4 md:px-8 pb-16">
          <Routes>
            <Route path="/" element={<Hero />} />
          </Routes>
        </main>

        <Footer />

        {/* Scroll to top button */}
        <ScrollToTopButton />
      </div>
    </Router>
  );
}

export default App;
