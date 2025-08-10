import React from "react";
import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
} from "react-icons/fa";
import { MdWorkOutline } from "react-icons/md";

// Timeline data (same as you provided)
const experiences = [
  {
    id: 1,
    title: "Frontend Developer | Freelancer",
    company: "SynkVerse Ltd.",
    date: "Jan 2025 – Present",
    description: [
      "Built and maintained scalable React applications with robust design systems.",
      "Collaborated closely with product and design teams to ship features rapidly.",
      "Implemented CI/CD pipelines and ensured responsive design across devices.",
    ],
    tags: [
      { name: "React" },
      { name: "Tailwind CSS" },
      { name: "TypeScript" },
      { name: "REST API" },
      { name: "CI/CD" },
      { name: "Agile" },
    ],
    icon: <FaLaptopCode aria-label="Frontend Developer icon" />,
    link: "https://techspark.example.com",
  },
  {
    id: 4,
    title: "Software Engineer Intern",
    company: "SLT Digital Lab, Sri Lanka",
    date: "Jul 2024 – Nov 2024",
    description: [
      "Collaborated effectively with a cross-functional team in a large distributed computing environment to design and develop a new system feature, leading to a successful launch.",
      "Resolved a critical performance bottleneck in a web application, resulting in improved system efficiency.",
      "Participated in code reviews, version control, and testing cycles to maintain high code quality across deployments.",
      "Contributed to a 25% acceleration in release cycles and enhanced development speed.",
    ],
    tags: [
      { name: "Distributed Computing" },
      { name: "Performance Optimization" },
      { name: "Code Reviews" },
      { name: "Version Control" },
      { name: "Testing" },
      { name: "Agile" },
    ],
    icon: <FaLaptopCode aria-label="Software Engineer Intern icon" />,
    link: "https://slt.example.com",
  },
  {
    id: 5,
    title: "Private Mathematics Teacher",
    company: "Iconic Academy",
    date: "Dec 2018 – Dec 2024",
    description: [
      "Delivered mathematics lessons for A-level and engineering mathematics students in both physical and online settings.",
      "Designed tailored learning plans and interactive sessions to improve engagement and conceptual understanding.",
    ],
    tags: [
      { name: "Mathematics" },
      { name: "A-level" },
      { name: "Engineering Mathematics" },
      { name: "Online Teaching" },
      { name: "Lesson Planning" },
      { name: "Student Engagement" },
    ],
    icon: <FaCode aria-label="Private Mathematics Teacher icon" />,
    link: "https://iconicacademy.example.com",
  },
];

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

// Section header
const SectionHeader = () => (
  <motion.div
    className="text-center mb-16 max-w-4xl mx-auto px-4 sm:px-6"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeUp}
  >
    <h2
      className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-indigo-800 tracking-tight drop-shadow-md mb-4 leading-tight"
    >
      My Professional Experience
    </h2>

    <div className="mb-6 w-20 h-1 bg-indigo-500 mx-auto rounded-full shadow-md" />

    <p className="text-sm sm:text-base text-gray-700 max-w-3xl mx-auto leading-relaxed">
      Here’s a detailed timeline of my growth as a developer — spanning internships,
      real-world projects, and open-source contributions.
    </p>
  </motion.div>
);

// Experience Card
const ExperienceCard = ({ exp, index }) => {
  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <motion.article
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={fadeUp}
      tabIndex={-1}
      aria-labelledby={`exp-title-${exp.id}`}
      className={`relative mb-12 max-w-xl sm:max-w-2xl md:max-w-3xl mx-auto
        bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50
        rounded-2xl shadow-lg
        p-6 sm:p-8 md:p-10
        hover:shadow-2xl transition-shadow duration-300
        focus-within:shadow-2xl outline-none`}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      <header className="mb-4 flex items-center gap-3 sm:gap-4">
        <div
          className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-indigo-600 text-white text-2xl sm:text-3xl shadow-lg"
          aria-hidden="true"
        >
          {exp.icon}
        </div>
        <div className="flex flex-col flex-grow">
          <h3
            id={`exp-title-${exp.id}`}
            className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 flex items-center gap-2 sm:gap-3"
          >
            {exp.title}
            <a
              href={exp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto text-indigo-600 hover:text-indigo-800 transition"
              aria-label={`Visit ${exp.company} website`}
            >
              <MdWorkOutline size={24} />
            </a>
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 italic mt-0.5">@ {exp.company}</p>
          <time className="text-indigo-500 font-medium mt-1 block text-sm sm:text-base">{exp.date}</time>
        </div>
      </header>

      <section className="space-y-2 sm:space-y-3 text-gray-700 leading-relaxed mb-6 sm:mb-8">
        {exp.description.map((desc, i) => (
          <p
            key={i}
            className="text-sm sm:text-base before:content-['•'] before:text-indigo-600 before:mr-2 before:text-lg before:align-middle"
          >
            {desc}
          </p>
        ))}
      </section>

      <section aria-label="Technologies and skills used">
        <h4 className="font-semibold text-indigo-700 mb-3 sm:mb-4 text-sm sm:text-base">Technologies & Skills:</h4>
        <ul className="flex flex-wrap gap-2 sm:gap-3" role="list">
          {exp.tags.map((tag, i) => (
            <li key={i}>
              <button
                className="bg-indigo-100 text-indigo-700 px-2 py-0.5 sm:px-3 sm:py-1 text-xs sm:text-sm rounded-full shadow-sm
                  cursor-default"
                tabIndex={-1}
                aria-label={tag.name}
                type="button"
                disabled
              >
                {tag.name}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </motion.article>
  );
};

// Main Experience Section
export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="py-20 px-4 sm:px-6 min-h-screen"
      aria-label="Professional experience timeline"
    >
      <SectionHeader />

      <div className="space-y-12 max-w-4xl mx-auto">
        {experiences.map((exp, index) => (
          <ExperienceCard key={exp.id} exp={exp} index={index} />
        ))}
      </div>

      <motion.div
        className="mt-20 max-w-3xl mx-auto text-center px-4 sm:px-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-base sm:text-lg italic text-indigo-700 max-w-2xl mx-auto">
          “I’m passionate about continuously learning new technologies and building
          intuitive, performant applications that solve real-world problems.”
        </p>
      </motion.div>

      <footer className="mt-16 text-center">
        <a
          href="#contact"
          className="inline-block px-6 py-3 sm:px-8 sm:py-4 bg-indigo-600 hover:bg-indigo-700
            text-white rounded-full font-semibold shadow-lg transition"
          aria-label="Contact me"
        >
          Get In Touch
        </a>
      </footer>
    </section>
  );
}
