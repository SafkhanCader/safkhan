// src/components/ScrollToTopButton.jsx
import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    let timeoutId;
    const handleScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        setScrollPercent(scrolled);
        setIsVisible(scrollTop > 200);
      }, 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const size = 64;
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (scrollPercent / 100) * circumference;

  if (!isVisible) return null;

  return (
    <>
      <div aria-live="polite" className="sr-only">Scroll to top button is now visible</div>

      <div
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Scroll to top"
        className="
          fixed bottom-4 right-4 sm:bottom-5 sm:right-5 md:bottom-6 md:right-6
          z-50 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16
          flex items-center justify-center
          cursor-pointer group
        "
      >
        {/* Hidden defs for gradient */}
        <svg width={0} height={0}>
          <defs>
            <linearGradient id="scrollGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
        </svg>

        {/* Button with SVG ring in background */}
        <div
          className="
            relative w-full h-full rounded-full shadow-2xl
            bg-gradient-to-br from-teal-500 to-pink-600
            hover:from-teal-600 hover:to-blue-700
            transition-transform duration-300 ease-in-out
            transform group-hover:scale-110 active:scale-95
            focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-blue-300
          "
        >
          {/* Circular progress ring */}
          <svg
            className="absolute top-0 left-0 w-full h-full"
            viewBox={`0 0 ${size} ${size}`}
            aria-hidden="true"
          >
            <circle
              stroke="rgba(255,255,255,0.2)"
              fill="transparent"
              strokeWidth={strokeWidth}
              r={radius}
              cx={size / 2}
              cy={size / 2}
            />
            <circle
              stroke="url(#scrollGradient)"
              fill="transparent"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              r={radius}
              cx={size / 2}
              cy={size / 2}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ transition: "stroke-dashoffset 0.25s ease-out" }}
            />
          </svg>

          {/* Arrow Icon centered */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <FaArrowUp className="text-white text-sm sm:text-base md:text-lg" />
          </div>
        </div>
      </div>
    </>
  );
};

export default ScrollToTopButton;
