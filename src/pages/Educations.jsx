import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGraduationCap, FaUniversity, FaCalendarAlt, FaBookOpen } from "react-icons/fa";

const educationData = [
  {
    id: "bachelors",
    degree: "BEng (Hons) Computer Engineering",
    institution: "Mila International University, Malaysia",
    duration: "2018 - 2022",
    description:
      "Graduated with a Second Class Upper (2:1), CGPA 3.43. Covered embedded systems, software engineering, digital logic, and microprocessor design.",
  },
  {
    id: "higherlevel",
    degree: "Advanced Level (Sri Lanka)",
    institution: "Al-Manar Central College (National School)",
    duration: "2016 - 2018",
    description:
      "Subjects: Combined Mathematics (A), Physics (C), Chemistry (C). Achieved district rank 85 and earned over 120 UCAS points.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.8, 0.25, 1],
    },
  },
  exit: {
    opacity: 0,
    y: 40,
    transition: { duration: 0.5, ease: "easeInOut" },
  },
};

const buttonVariant = {
  hover: { scale: 1.05, boxShadow: "0 6px 15px rgba(99, 102, 241, 0.4)" },
  tap: { scale: 0.95 },
};

const buttonIcons = {
  bachelors: <FaGraduationCap className="inline mr-2 text-lg" />,
  higherlevel: <FaBookOpen className="inline mr-2 text-lg" />,
};

const Educations = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const filteredEducations = educationData.filter(
    (edu) => edu.id === selectedCategory
  );

  return (
    <section
      id="education"
      className="py-20 px-6 sm:px-10 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center mb-8 text-indigo-800 tracking-tight drop-shadow-md"
        >
          My Academic Journey
        </motion.h2>

        <div className="mb-8 mt-4 w-24 h-1 bg-indigo-500 mx-auto rounded-full" />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-center max-w-3xl mx-auto text-gray-700 mb-4 text-lg"
        >
          From a strong foundation in mathematics and science in Sri Lanka to an
          internationally accredited degree in Malaysia, my academic path reflects
          dedication, performance, and cross-cultural learning.
        </motion.p>

        {/* Buttons for filtering */}
        <div className="flex justify-center gap-6 mb-14 flex-wrap">
          {[
            { id: "bachelors", label: "Bachelors" },
            { id: "higherlevel", label: "Higher Level" },
          ].map(({ id, label }) => (
            <motion.button
              key={id}
              onClick={() =>
                setSelectedCategory((prev) => (prev === id ? null : id))
              }
              variants={buttonVariant}
              whileHover="hover"
              whileTap="tap"
              aria-pressed={selectedCategory === id}
              className={`inline-block bg-indigo-700 hover:bg-indigo-800 active:bg-indigo-900
              text-white text-xl font-semibold py-3 px-12 rounded-full shadow-xl
              transition-transform duration-300 ease-in-out transform hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:ring-opacity-50
              ring-offset-2 ring-offset-white
                ${
                  selectedCategory === id
                    ? "bg-indigo-600 text-white shadow-lg"
                    : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                }`}
            >
              {buttonIcons[id]}
              {label}
            </motion.button>
          ))}
        </div>

        {/* Education cards */}
        <AnimatePresence mode="wait">
          {selectedCategory && (
            <motion.div
              key={selectedCategory}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid gap-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2"
            >
              {filteredEducations.map((edu) => (
                <motion.div
                  key={edu.degree}
                  variants={cardVariant}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0 10px 20px rgba(99, 102, 241, 0.3)",
                  }}
                  className="group relative bg-gradient-to-tr from-indigo-50 via-purple-50 to-pink-50 shadow-2xl rounded-xl shadow-xl p-8 border-l-6 border-indigo-600 cursor-pointer"
                >
                  <div className="absolute -top-6 left-6 bg-indigo-100 rounded-full p-3 shadow-md group-hover:scale-110 transition-transform duration-300">
                    <FaGraduationCap className="text-2xl text-indigo-600" />
                  </div>

                  <div className="mt-10">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-indigo-700 transition-colors duration-300">
                      {edu.degree}
                    </h3>
                    <div className="flex items-center text-sm text-gray-600 gap-2 mb-1">
                      <FaUniversity />
                      <span>{edu.institution}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 gap-2 mb-4">
                      <FaCalendarAlt />
                      <span>{edu.duration}</span>
                    </div>
                    <p className="text-gray-700 text-[0.95rem] leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Educations;
