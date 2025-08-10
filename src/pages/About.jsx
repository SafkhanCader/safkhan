import React from "react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const About = () => {
  return (
    <main
      className="max-w-7xl mx-auto px-6 md:px-12 py-24 scroll-smooth"
      role="main"
      aria-label="About Me Section"
    >
      {/* Section Heading */}
      <motion.section
        className="mb-20 text-center max-w-3xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={fadeInUp}
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-indigo-800 tracking-tight drop-shadow-md mb-6">
          About Me
        </h2>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
          I’m a frontend developer focused on building accessible, responsive,
          and elegant user experiences. With a commitment to clean code and
          thoughtful design, I transform ideas into scalable digital solutions.
        </p>
        <div className="mt-4 w-24 h-1 bg-indigo-500 mx-auto rounded-full" />
      </motion.section>

      {/* Content Body */}
      <motion.section
        className="flex flex-col items-center justify-center gap-12 max-w-4xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={staggerContainer}
      >
        <motion.div
          className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed"
          variants={fadeInUp}
        >
          <p>
            Hello! I’m a frontend engineer who thrives on creating delightful
            digital interfaces and performant applications. I enjoy combining
            creativity with functionality to deliver impactful web experiences.
          </p>
          <p>
            My work spans from single-page applications to enterprise-level
            dashboards, and I take pride in writing scalable, accessible, and
            maintainable code. I value design systems, performance
            optimizations, and user-centric development.
          </p>
          <p>
            Outside of coding, I mentor aspiring developers, contribute to open
            source, and explore the evolving landscape of UI/UX design.
          </p>

          <blockquote className="pl-4 border-l-4 border-indigo-400 italic text-indigo-600 font-semibold">
            “Strive not to be a success, but rather to be of value.” – Albert
            Einstein
          </blockquote>

          {/* Navigation Buttons */}
          <div className="flex flex-wrap gap-6 mt-10 justify-center md:justify-start">
            <motion.a
              href="#projects"
              className="inline-block bg-indigo-700 hover:bg-indigo-800 active:bg-indigo-900
              text-white text-xl font-semibold py-3 px-12 rounded-full shadow-xl
              transition-transform duration-300 ease-in-out transform hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:ring-opacity-50
              ring-offset-2 ring-offset-white"
              whileTap={{ scale: 0.95 }}
              aria-label="Navigate to Projects Section"
            >
              View Projects
            </motion.a>

            <motion.a
              href="#services"
              className="inline-block bg-green-600 hover:bg-green-700 active:bg-green-800
              text-white text-xl font-semibold py-3 px-12 rounded-full shadow-xl
              transition-transform duration-300 ease-in-out transform hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-green-300 focus:ring-opacity-50
              ring-offset-2 ring-offset-white"
              whileTap={{ scale: 0.95 }}
              aria-label="Navigate to Services Section"
            >
              Explore Services
            </motion.a>
          </div>
        </motion.div>
      </motion.section>
    </main>
  );
};

export default About;
