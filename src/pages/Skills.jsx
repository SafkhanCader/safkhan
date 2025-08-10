import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

// --- Animation variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const progressBarAnimation = {
  hidden: { width: 0 },
  visible: (width) => ({
    width: `${width}%`,
    transition: { duration: 1.2, ease: "easeOut" },
  }),
};

// --- Data for skills ---
const skillsData = [
  {
    id: "frontend",
    title: "Front-End Development",
    description:
      "Crafting seamless user experiences with modern front-end frameworks and styling tools.",
    color: "#EC4899",
    bg: "bg-gradient-to-tr from-[#fce7f3] to-white",
    technologies: [
      { name: "HTML5", src: "/logos/html5-color.svg", level: 95 },
      { name: "CSS3", src: "/logos/CSS3.svg", level: 90 },
      { name: "JavaScript", src: "/logos/javascript-color.svg", level: 85 },
      { name: "React", src: "/logos/react-color.svg", level: 80 },
      { name: "Tailwind CSS", src: "/logos/tailwindcss-color.svg", level: 75 },
      { name: "Angular", src: "/logos/Angular.svg", level: 65 },
      { name: "Vue.js", src: "/logos/vuedotjs-color.svg", level: 60 },
      { name: "Bootstrap", src: "/logos/Bootstrap.svg", level: 70 },
      { name: "Vite", src: "/logos/vite.svg", level: 65 },
    ],
  },
  {
    id: "backend",
    title: "Back-End Development",
    description:
      "Building fast, scalable APIs and server-side logic to support robust digital solutions.",
    color: "#10B981",
    bg: "bg-gradient-to-tr from-[#dcfce7] to-white",
    technologies: [
      { name: "Node.js", src: "/logos/nodedotjs-color.svg", level: 85 },
      { name: "Python", src: "/logos/Python.svg", level: 80 },
      { name: "Java", src: "/logos/Java.svg", level: 70 },
      { name: "Ruby", src: "/logos/Ruby.svg", level: 60 },
      { name: "Django", src: "/logos/django-color.svg", level: 55 },
      { name: "Express", src: "/logos/express-color.svg", level: 75 },
      { name: "Laravel", src: "/logos/Laravel.svg", level: 70 },
      { name: "C", src: "/logos/C.svg", level: 65 },
      { name: "C++", src: "/logos/C++ (CPlusPlus).svg", level: 60 },
      { name: "Resend", src: "/logos/resend-color.svg", level: 90 },
    ],
  },
  {
    id: "database",
    title: "Databases",
    description:
      "Designing structured and scalable data systems for modern applications.",
    color: "#8B5CF6",
    bg: "bg-gradient-to-tr from-[#ede9fe] to-white",
    technologies: [
      { name: "MySQL", src: "/logos/mysql-color.svg", level: 80 },
      { name: "PostgreSQL", src: "/logos/PostgresSQL.svg", level: 75 },
      { name: "Firebase", src: "/logos/Firebase.svg", level: 65 },
      { name: "MongoDB", src: "/logos/mongodb-color.svg", level: 70 },
      { name: "Oracle", src: "/logos/Oracle.svg", level: 50 },
      { name: "WordPress", src: "/logos/WordPress.svg", level: 60 },
    ],
  },
  {
    id: "infra",
    title: "Deployment & Infrastructure",
    description:
      "Delivering performant apps through modern deployment platforms and cloud solutions.",
    color: "#F59E0B",
    bg: "bg-gradient-to-tr from-[#fef9c3] to-white",
    technologies: [
      { name: "AWS", src: "/logos/AWS.svg", level: 70 },
      { name: "Docker", src: "/logos/Docker.svg", level: 80 },
      { name: "GitHub Actions", src: "/logos/GitHub Actions.svg", level: 70 },
      { name: "Google Cloud", src: "/logos/Google Cloud.svg", level: 65 },
      { name: "Azure", src: "/logos/Azure.svg", level: 60 },
      { name: "Vercel", src: "/logos/vercel-color.svg", level: 75 },
      { name: "Netlify", src: "/logos/netlify-color.svg", level: 80 },
      { name: "Heroku", src: "/logos/heroku-color.svg", level: 65 },
      { name: "Colab", src: "/logos/googlecolab-color.svg", level: 60 },
      { name: "TensorFlow", src: "/logos/TensorFlow.svg", level: 65 },
      { name: "Matlab", src: "/logos/MATLAB.svg", level: 55 },
    ],
  },
  {
    id: "os",
    title: "Operating Systems",
    description:
      "Cross-platform proficiency across Linux, Windows, and macOS environments.",
    color: "#3B82F6",
    bg: "bg-gradient-to-tr from-[#e0f2fe] to-white",
    technologies: [
      { name: "Linux", src: "/logos/Linux.svg", level: 85 },
      { name: "Windows", src: "/logos/Windows 11.svg", level: 80 },
      { name: "macOS", src: "/logos/Apple.svg", level: 75 },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Application & Tools",
    description:
      "Developing engaging and efficient mobile applications for various platforms.",
    color: "#EF4444",
    bg: "bg-gradient-to-tr from-[#fee2e2] to-white",
    technologies: [
      { name: "Android", src: "/logos/Android.svg", level: 80 },
      { name: "Apple iOS", src: "/logos/Apple.svg", level: 75 },
      { name: "Flutter", src: "/logos/Flutter.svg", level: 70 },
      { name: "Android Studio", src: "/logos/Android Studio.svg", level: 60 },
      { name: "VS Studio", src: "/logos/Visual Studio Code (VS Code).svg", level: 65 },
      { name: "IntelliJ", src: "/logos/IntelliJ IDEA.svg", level: 60 },
      { name: "Figma", src: "/logos/Figma.svg", level: 85 },
    ],
  },
  {
    id: "iot",
    title: "IoT Projects & Tools",
    description:
      "Integrating physical devices and sensors to build connected solutions.",
    color: "#14B8A6",
    bg: "bg-gradient-to-tr from-[#d1fae5] to-white",
    technologies: [
      { name: "Arduino", src: "/logos/Arduino.svg", level: 75 },
      { name: "Raspberry Pi", src: "/logos/Raspberry Pi.svg", level: 70 },
      { name: "Roboflow", src: "/logos/roboflow-color.svg", level: 65 },
      { name: "Ultralytics", src: "/logos/ultralytics-color.svg", level: 65 },
      { name: "Node-RED", src: "/logos/node-red.svg", level: 60 },
      { name: "MQTT", src: "/logos/mqtt.svg", level: 65 },
    ],
  },
  {
    id: "softskills",
    title: "Soft Skills",
    description:
      "Essential interpersonal and organizational skills for professional growth.",
    color: "#8B5CF6",
    bg: "bg-gradient-to-tr from-[#ede9fe] to-white",
    technologies: [
      { name: "Communication", src: "/logos/Communication.svg", level: 90 },
      { name: "Teamwork", src: "/logos/TeamWork.svg", level: 85 },
      { name: "Problem Solving", src: "/logos/ProblemSolving.svg", level: 80 },
      { name: "Leadership", src: "/logos/Leadership.svg", level: 75 },
      { name: "Time Management", src: "/logos/TimeManagement.svg", level: 80 },
      { name: "Adaptability", src: "/logos/change-svgrepo-com.svg", level: 70 },
    ],
  },
];

// --- Animated Percentage Counter ---
const AnimatedCounter = ({ target }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count < target) {
      const timeout = setTimeout(() => setCount(count + 1), 12);
      return () => clearTimeout(timeout);
    }
  }, [count, target]);

  return (
    <span
      aria-label={`${target} percent proficiency`}
      role="progressbar"
      aria-valuenow={count}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      {count}%
    </span>
  );
};

// --- Individual Technology Card with animated progress and tooltip ---
const TechnologyCard = ({ tech, color }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <div
      ref={ref}
      className="w-full max-w-xs bg-white border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-lg transition-shadow cursor-default"
      title={`${tech.name} proficiency level is ${tech.level}%`}
      role="group"
      tabIndex={0}
      aria-describedby={`desc-${tech.name.replace(/\s/g, "")}`}
    >
      <div className="flex items-center gap-3 mb-3">
        <img
          src={tech.src}
          alt={`${tech.name} logo`}
          className="w-8 h-8 object-contain"
          loading="lazy"
          aria-hidden="true"
        />
        <span className="text-lg font-semibold text-gray-900 flex-grow">{tech.name}</span>
        <AnimatedCounter target={tech.level} />
      </div>
      <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden" aria-hidden="true">
        <motion.div
          className="h-2 rounded-full"
          style={{ backgroundColor: color }}
          initial="hidden"
          animate={controls}
          variants={progressBarAnimation}
          custom={tech.level}
        />
      </div>
      <p
        id={`desc-${tech.name.replace(/\s/g, "")}`}
        className="sr-only"
      >
        Skill level in {tech.name} is {tech.level} percent.
      </p>
    </div>
  );
};

// --- Skill Category Section ---
const SkillCategory = ({ category }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <section
      ref={ref}
      className={`rounded-3xl p-6 md:p-10 shadow-lg ${category.bg} mb-12`}
      aria-labelledby={`${category.id}-heading`}
    >
      <motion.h2
        id={`${category.id}-heading`}
        className="text-4xl font-extrabold mb-6"
        initial="hidden"
        animate={controls}
        variants={fadeInUp}
        custom={0}
      >
        {category.title}
      </motion.h2>
      <motion.p
        className="mb-8 text-lg text-gray-600"
        initial="hidden"
        animate={controls}
        variants={fadeInUp}
        custom={1}
      >
        {category.description}
      </motion.p>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        initial="hidden"
        animate={controls}
        variants={fadeInUp}
        custom={2}
      >
        {category.technologies.map((tech) => (
          <TechnologyCard key={tech.name} tech={tech} color={category.color} />
        ))}
      </motion.div>
    </section>
  );
};

// --- Main Skills Component ---
export default function Skills() {
  const [visibleCategories, setVisibleCategories] = useState(
    skillsData.reduce((acc, cat) => {
      acc[cat.id] = true; // all visible by default
      return acc;
    }, {})
  );

  // Toggle visibility of a category by id
  const toggleCategory = (id) => {
    setVisibleCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-20 py-16">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-indigo-800 tracking-tight drop-shadow-md tracking-tight mb-8 text-center">My Skills & Expertise</h1>

      <div className="mb-8 mt-4 w-24 h-1 bg-indigo-500 mx-auto rounded-full" />

      {/* Buttons to toggle each category */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {skillsData.map(({ id, title }) => (
          <button
            key={id}
            onClick={() => toggleCategory(id)}
            aria-pressed={visibleCategories[id]}
            className={`px-5 py-2 rounded-full font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              visibleCategories[id]
                ? "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-gray-400"
            }`}
          >
            {visibleCategories[id] ? `Hide ${title}` : `Show ${title}`}
          </button>
        ))}
      </div>

      {/* Render skill categories based on visibility */}
      {skillsData.map((category) =>
        visibleCategories[category.id] ? (
          <SkillCategory key={category.id} category={category} />
        ) : null
      )}
    </div>
  );
}
