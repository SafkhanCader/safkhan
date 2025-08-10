// Hero.jsx
import React, { useEffect, useState } from 'react';
import Loader from './Loader';
import Home from './Home';
import Experiences from './Experiences';
import Skills from "./Skills";
import Projects from './Projects';
import Services from './Services';
import Educations from './Educations';
import Certifications from './Certifications';
import Contact from './Contact';
import Socials from './Socials';
import References from './References';

export default function Hero() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Show loader for 5 seconds then hide
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  // Original Hero content after loading finishes
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#fdfcff] via-[#e6ecf3] to-[#d0d4dc]">
      {/* 🌌 Background Layers */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Colorful Blobs */}
        <div className="absolute w-96 h-96 bg-pink-300 opacity-20 rounded-full mix-blend-multiply blur-3xl animate-blob1 top-[-10%] left-[-10%]" />
        <div className="absolute w-72 h-72 bg-blue-300 opacity-20 rounded-full mix-blend-multiply blur-3xl animate-blob2 top-[45%] right-[-15%]" />
        <div className="absolute w-80 h-80 bg-green-300 opacity-20 rounded-full mix-blend-multiply blur-3xl animate-blob3 bottom-[-15%] left-[20%]" />
        <div className="absolute w-64 h-64 bg-yellow-300 opacity-20 rounded-full mix-blend-multiply blur-3xl animate-blob4 bottom-[20%] right-[30%]" />
        <div className="absolute w-80 h-80 bg-indigo-300 opacity-10 rounded-full mix-blend-multiply blur-3xl animate-blob5 top-[25%] left-[30%]" />

        {/* Hex Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 800 600" preserveAspectRatio="none">
          <defs>
            <pattern id="hexGrid" width="40" height="35" patternUnits="userSpaceOnUse">
              <path d="M20 0 L40 10 L40 30 L20 40 L0 30 L0 10 Z" fill="none" stroke="#9ca3af" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="800" height="600" fill="url(#hexGrid)" />
        </svg>

        {/* Triangle Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 800 600" preserveAspectRatio="none">
          <defs>
            <pattern id="triangleGrid" width="30" height="26" patternUnits="userSpaceOnUse">
              <polygon points="15,0 30,26 0,26" fill="none" stroke="#9ca3af" strokeWidth="0.2" />
            </pattern>
          </defs>
          <rect width="800" height="600" fill="url(#triangleGrid)" />
        </svg>

        {/* Network Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20 animate-lines" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 10 }).map((_, i) => (
            <line
              key={i}
              x1={Math.random() * 800}
              y1={Math.random() * 600}
              x2={Math.random() * 800}
              y2={Math.random() * 600}
              stroke="#6b7280"
              strokeWidth="0.6"
              strokeOpacity="0.3"
              className="line-blink"
            />
          ))}
        </svg>

        {/* Stars + Dots */}
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={`dot-${i}`}
            className="absolute w-1.5 h-1.5 bg-white rounded-full animate-blink"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              opacity: 0.5,
            }}
          />
        ))}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute w-[2px] h-[2px] bg-yellow-200 rounded-full animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
            }}
          />
        ))}

        {/* Parallax Waves */}
        <div className="absolute bottom-0 left-0 w-full h-32 overflow-hidden">
          <svg className="w-full h-full animate-waves" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path fill="#e0f2fe" fillOpacity="0.4" d="M0,192L48,186.7C96,181,192,171,288,160C384,149,480,139,576,122.7C672,107,768,85,864,96C960,107,1056,149,1152,154.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
          </svg>
        </div>
      </div>

      {/* Main Content with Controlled Spacing */}
      <div className="relative space-y-10 pb-12 pt-10 z-10">
        <div id="home"><Home /></div>
        <div id="experiences"><Experiences /></div>
        <div id="skills"><Skills /></div>
        <div id="projects"><Projects /></div>
        <div id="services"><Services /></div>
        <div id="educations"><Educations /></div>
        <div id="certifications"><Certifications /></div>
        <div id="references"><References /></div>
        <div id="contact"><Contact /></div>
        <div id="socials"><Socials /></div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes blob1 { 0%, 100% { transform: translate(0,0) scale(1); } 33% { transform: translate(20px,-30px) scale(1.2); } 66% { transform: translate(-20px,20px) scale(0.8); } }
        @keyframes blob2 { 0%, 100% { transform: translate(0,0) scale(1); } 33% { transform: translate(-30px,20px) scale(1.1); } 66% { transform: translate(30px,-20px) scale(0.9); } }
        @keyframes blob3 { 0%, 100% { transform: translate(0,0) scale(1); } 33% { transform: translate(30px,30px) scale(1.2); } 66% { transform: translate(-30px,-20px) scale(0.9); } }
        @keyframes blob4 { 0%, 100% { transform: translate(0,0) scale(1); } 33% { transform: translate(-20px,-20px) scale(1.1); } 66% { transform: translate(20px,20px) scale(0.8); } }
        @keyframes blob5 { 0%, 100% { transform: translate(0,0) scale(1); } 33% { transform: translate(10px,20px) scale(1.1); } 66% { transform: translate(-10px,-10px) scale(0.9); } }
        .animate-blob1 { animation: blob1 8s ease-in-out infinite; }
        .animate-blob2 { animation: blob2 10s ease-in-out infinite; }
        .animate-blob3 { animation: blob3 7s ease-in-out infinite; }
        .animate-blob4 { animation: blob4 9s ease-in-out infinite; }
        .animate-blob5 { animation: blob5 11s ease-in-out infinite; }

        @keyframes linesBlink {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        .animate-lines line {
          animation: linesBlink 4s ease-in-out infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        .animate-blink {
          animation: blink 3s ease-in-out infinite;
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }
        .animate-twinkle {
          animation: twinkle 5s ease-in-out infinite;
        }

        @keyframes waves {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-waves path {
          animation: waves 15s linear infinite;
        }
      `}</style>
    </div>
  );
}
