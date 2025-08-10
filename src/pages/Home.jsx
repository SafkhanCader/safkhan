import React from "react";
import { Link } from "react-router-dom";
import Typewriter from "./Typewriter"; // Ensure this path is correct

const Home = () => {
  return (
    <main className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 xl:px-32 2xl:px-40 py-20 text-gray-900 select-none">
      {/* Hero Section */}
      <section
        className="text-center mb-20 animate-fadeIn will-change-transform"
        aria-labelledby="hero-heading"
      >
        {/* Greeting */}
        <h1
          id="hero-heading"
          className="text-5xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 text-indigo-800 tracking-tight drop-shadow-lg"
          tabIndex={-1}
        >
          Hello, I&apos;m
        </h1>

        {/* Typewriter Titles */}
        <div
          className="inline-flex items-center justify-center text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-none min-h-[110px] overflow-hidden"
          aria-label="Professional Titles rotating"
        >
          <Typewriter
            words={[
              "A Professional Developer",
              "A Full Stack Engineer",
              "A Creative Technologist",
              "A Cloud Native Architect",
              "An API Integration Expert",
              "A Frontend Developer",
              "A Mobile App Developer",
              "A Tech Lead & Mentor",
              "An Agile Team Player",
              "A DevOps Learner",
            ]}
            loop={true}
            typingSpeed={65}
            deletingSpeed={45}
            delayBetweenWords={2200}
            cursor
            cursorStyle="_"
          />
        </div>

        {/* Hero Description */}
        <p
          className="text-base sm:text-lg md:text-xl lg:text-2xl max-w-4xl mx-auto mt-8 mb-10 leading-relaxed tracking-wide text-gray-800 font-light"
        >
          I design and develop modern, scalable web applications with seamless user experiences.
          From sleek, responsive landing pages to robust full-stack solutions, I deliver
          pixel-perfect UI, clean maintainable code, and business-driven value.
        </p>

        <blockquote className="mb-15 text-2xl sm:text-3xl md:text-3xl lg:text-3xl border-indigo-400 italic text-indigo-600 font-semibold">
            “Strive not to be a success, but rather to be of value.” – Albert
            Einstein
          </blockquote>

        {/* Buttons: View Projects + Services */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          {/* View Projects */}
          <a
            href="#projects"
            className="inline-block bg-indigo-700 hover:bg-indigo-800 active:bg-indigo-900
              text-white text-xl font-semibold py-3 px-12 rounded-full shadow-xl
              transition-transform duration-300 ease-in-out transform hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:ring-opacity-50
              ring-offset-2 ring-offset-white"
            aria-label="Navigate to Projects section"
          >
            View My Projects
          </a>

          {/* Services Button */}
          <a
            href="#services"
            className="inline-block bg-green-600 hover:bg-green-700 active:bg-green-800
              text-white text-xl font-semibold py-3 px-12 rounded-full shadow-xl
              transition-transform duration-300 ease-in-out transform hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-green-300 focus:ring-opacity-50
              ring-offset-2 ring-offset-white"
            aria-label="Navigate to Services section"
          >
            Explore Services
          </a>
        </div>
      </section>

      {/* Passion Section */}
      <section
        className="text-center mb-20 max-w-5xl mx-auto"
        aria-labelledby="passion-heading"
      >
        <p
          id="passion-heading"
          className="text-lg text-indigo-700 mb-4 tracking-widest uppercase font-semibold select-text"
        >
          What drives me every day:
        </p>

        <div
          className="inline-flex items-center justify-center text-indigo-800 text-2xl sm:text-4xl md:text-5xl font-extrabold whitespace-nowrap min-h-[90px] overflow-hidden tracking-tight"
          aria-label="Typewriter passions"
        >
          <Typewriter
            words={[
              "Code.",
              "Design.",
              "Deliver.",
              "Collaborate.",
              "Innovate.",
              "Debug with Purpose.",
              "Craft Seamless UIs.",
              "Architect Clean Code.",
              "Push to GitHub.",
              "Ship Fast, Iterate Faster.",
              "Review, Refactor, Repeat.",
              "Simplify Complex Ideas.",
              "Automate the Boring.",
              "Design for Users.",
              "Prototype Rapidly.",
              "Think in Components.",
              "Write Tests, Not Just Code.",
              "Celebrate Clean Commits.",
              "Solve Real-World Problems.",
              "Grow as a Creator.",
            ]}
            loop={true}
            typingSpeed={85}
            deletingSpeed={55}
            delayBetweenWords={1800}
            cursor={true}
            cursorStyle="|"
          />
        </div>
      </section>

      {/* Call to Action Section */}
      <section
        className="text-center animate-fadeUp max-w-4xl mx-auto px-6 sm:px-8 md:px-12 py-16 rounded-3xl
                   bg-gradient-to-tr from-indigo-50 via-purple-50 to-pink-50 shadow-2xl"
        aria-labelledby="cta-heading"
      >
        <h2
          id="cta-heading"
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-indigo-800 tracking-tight drop-shadow-md"
          tabIndex={-1}
        >
          Let’s build something great together
        </h2>

        <p
          className="text-lg sm:text-xl md:text-2xl text-gray-800 mb-8 font-light leading-relaxed max-w-3xl mx-auto"
        >
          I’m available for freelance projects, exciting collaborations, or full-time
          opportunities. Let&apos;s innovate, build, and shape the future through technology.
        </p>

        {/* Contact button */}
        <a
          href="#contact"
          className="inline-block bg-gradient-to-r from-purple-700 to-indigo-700 text-white
                    py-3 px-14 text-xl font-extrabold rounded-full shadow-3xl
                    hover:shadow-4xl transition-shadow duration-400 ease-in-out
                    hover:scale-110 transform focus:outline-none focus:ring-4 focus:ring-purple-400 focus:ring-opacity-70
                    ring-offset-2 ring-offset-white"
          aria-label="Contact Me"
        >
          💌 Contact Me
        </a>
      </section>
    </main>
  );
};

export default Home;
