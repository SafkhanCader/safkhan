import React, { useState, useEffect } from 'react';
import MotionBlurSVG from '/logos/motion-blur-2.svg'; // Make sure this path is correct

const TYPING_TEXT = 'Weelcome to my portfolio...';

export default function Loader() {
  const [displayedText, setDisplayedText] = useState('');
  const [dotCount, setDotCount] = useState(0);
  const [typingDone, setTypingDone] = useState(false);

  useEffect(() => {
    let charIndex = 0;
    const typingInterval = setInterval(() => {
      if (charIndex < TYPING_TEXT.length) {
        setDisplayedText((prev) => prev + TYPING_TEXT[charIndex]);
        charIndex++;
      } else {
        clearInterval(typingInterval);
        setTypingDone(true);
      }
    }, 150);

    return () => clearInterval(typingInterval);
  }, []);

  useEffect(() => {
    if (!typingDone) return;

    const dotsInterval = setInterval(() => {
      setDotCount((prev) => (prev + 1) % 4);
    }, 500);

    const timeout = setTimeout(() => {
      clearInterval(dotsInterval);
      setDotCount(0);
    }, 3500);

    return () => {
      clearInterval(dotsInterval);
      clearTimeout(timeout);
    };
  }, [typingDone]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#f9fafb] via-[#e3e8f0] to-[#cbd2e1] z-50 backdrop-blur-sm">
      {/* SVG Loader */}
      <div className="w-50 h-50 mb-6 animate-pulse">
        <img
          src={MotionBlurSVG}
          alt="Loading animation"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Typing Text */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="text-gray-800 text-2xl font-semibold font-mono select-none"
      >
        {displayedText}
        <span className="inline-block text-pink-500">
          {typingDone ? '.'.repeat(dotCount) : ''}
          <span className="blinking-cursor">|</span>
        </span>
      </div>

      <style jsx>{`
        .blinking-cursor {
          display: inline-block;
          animation: blink 1.2s steps(2, start) infinite;
          color: #ec4899;
          margin-left: 2px;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
