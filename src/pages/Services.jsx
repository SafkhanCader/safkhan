// src/components/Services.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCode,
  FaMobileAlt,
  FaLaptopCode,
  FaPaintBrush,
  FaRobot,
  FaCloud,
  FaCheckCircle,
  FaExternalLinkAlt,
  FaLinkedin,
} from "react-icons/fa";

// === Custom SVG icons for Fiverr & Freelancer ===
// These have been corrected so they render at full fidelity

const FiverrIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12 text-green-500"
    viewBox="0 0 512 512"
    fill="currentColor"
  >
    {/* Official Fiverr path data */}
    <path d="M256 0C114.837 0 0 114.837 0 256s114.837 256 256 256 256-114.837 256-256S397.163 0 256 0zm14.091 362.182c-49.982 0-80.864-29.091-80.864-68.364 0-49.98 30.882-68.363 80.864-68.363 46.182 0 63.664 21.82 63.664 21.82l-10.91 33.818s-12.364-14.364-51.273-14.364c-25.822 0-38.91 12.364-38.91 38.91 0 28.364 16.727 38.91 49.998 38.91 33.273 0 49.729-14.91 49.729-14.91l10.91 34.182s-17.455 20.218-71.409 20.218zm-57.091-177.091h36.364v-36.364h-36.364v36.364z" />
  </svg>
);

const FreelancerIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12 text-blue-600"
    viewBox="0 0 128 128"
    fill="currentColor"
  >
    {/* Simplified Freelancer logo path */}
    <path d="M64 2C30.656 2 2 30.656 2 64s28.656 62 62 62 62-28.656 62-62S97.344 2 64 2zm0 112c-27.614 0-50-22.386-50-50s22.386-50 50-50 50 22.386 50 50-22.386 50-50 50z" />
    <path d="M40 92l12-32h8l-12 32h-8zm28-32h8l-8 32h-8l8-32zM76 92l12-32h8l-12 32h-8z" />
  </svg>
);

// === Data for Your Services ===
const servicesData = [
  {
    title: "Web Development",
    icon: <FaLaptopCode className="text-indigo-600 text-6xl" />,
    intro:
      "I build scalable, SEO-optimized, responsive websites using React, Next.js, and modern tech stacks to ensure your online presence is professional and performant.",
    features: [
      "Responsive design adapting to any device or screen size.",
      "SEO best practices integrated for better search engine ranking.",
      "Custom CMS integrations like WordPress, Contentful, or Strapi.",
      "Cross-browser compatibility for a seamless experience.",
      "Progressive Web Apps (PWA) for offline support and app‑like behavior.",
      "Integration with analytics and marketing tools.",
      "Fast loading times optimized with code splitting and lazy loading.",
      "Comprehensive testing including unit, integration, and E2E.",
      "Deployment and hosting on platforms like Vercel, Netlify, or AWS.",
      "Continuous maintenance and feature updates.",
    ],
  },
  {
    title: "Mobile App Development",
    icon: <FaMobileAlt className="text-pink-600 text-6xl" />,
    intro:
      "Developing beautiful, performant mobile apps on both iOS and Android using Flutter and React Native for a unified and engaging user experience.",
    features: [
      "Cross-platform apps with a native look and feel.",
      "Integration with device hardware: cameras, GPS, sensors.",
      "App Store and Google Play submission support.",
      "Push notifications and real-time updates.",
      "Robust offline support with data synchronization.",
      "User-friendly interfaces optimized for touch interaction.",
      "State management using Redux, Provider, or Riverpod.",
      "Performance monitoring and crash analytics.",
      "Regular updates and feature additions.",
      "Accessibility compliance for inclusive apps.",
    ],
  },
  {
    title: "UI/UX Design",
    icon: <FaPaintBrush className="text-yellow-500 text-6xl" />,
    intro:
      "Creating visually appealing and user-centered designs focused on usability, accessibility, and branding consistency.",
    features: [
      "Wireframes, mockups, and clickable prototypes.",
      "User journey mapping and persona development.",
      "User testing and feedback integration.",
      "Brand identity development and style guides.",
      "Responsive design tailored for all screen sizes.",
      "Accessibility-first design meeting WCAG standards.",
      "Use of industry-standard design tools: Figma, Adobe XD.",
      "Iterative design process with client collaboration.",
      "Animation and micro‑interactions for engaging UX.",
      "Design handoff with clear developer specifications.",
    ],
  },
  {
    title: "Backend API Development",
    icon: <FaCode className="text-green-600 text-6xl" />,
    intro:
      "Building secure, scalable RESTful and GraphQL APIs with Node.js, Express, and MongoDB tailored to your business needs.",
    features: [
      "Design and implementation of scalable database schemas.",
      "Authentication with JWT, OAuth2, and role-based access.",
      "API documentation with Swagger and Postman collections.",
      "Integration with third‑party services and payment gateways.",
      "Performance optimization and caching strategies.",
      "Unit and integration testing for API reliability.",
      "Real-time communication using WebSockets and Socket.io.",
      "Serverless backend setup for event-driven workflows.",
      "Cloud deployment with monitoring and autoscaling.",
      "Maintenance and regular security audits.",
    ],
  },
  {
    title: "IoT Solutions",
    icon: <FaRobot className="text-red-600 text-6xl" />,
    intro:
      "Integrating smart devices and cloud platforms to automate and monitor processes for improved business efficiency.",
    features: [
      "Firmware development for IoT hardware.",
      "Cloud data syncing and storage on AWS IoT, Azure IoT Hub.",
      "Real‑time dashboards and alerting systems.",
      "Custom automation workflows and triggers.",
      "Integration with mobile and web apps.",
      "Sensor data collection and analysis.",
      "Secure device authentication and communication.",
      "Over-the-air updates and device management.",
      "Prototype development and scalability planning.",
      "Consultation on hardware and software solutions.",
    ],
  },
  {
    title: "Cloud & DevOps Services",
    icon: <FaCloud className="text-blue-600 text-6xl" />,
    intro:
      "Deploy and manage your applications with CI/CD pipelines, containerization, and infrastructure as code for reliability and scalability.",
    features: [
      "Infrastructure as code using Terraform and AWS CloudFormation.",
      "Docker containerization and Kubernetes orchestration.",
      "CI/CD pipelines with GitHub Actions, Jenkins, or CircleCI.",
      "Cloud hosting on AWS, Azure, Google Cloud, Firebase.",
      "Monitoring with Prometheus, Grafana, and CloudWatch.",
      "Automated backups and disaster recovery planning.",
      "Security hardening and compliance checks.",
      "Logging and error tracking setup.",
      "Cost optimization and resource management.",
      "24/7 support and incident response.",
    ],
  },
];

// === External platforms to showcase ===
const externalPlatforms = [
  {
    name: "Fiverr",
    url: "https://www.fiverr.com/inbox/safkhan_cader",
    icon: <FiverrIcon />,
    description: "Hire me on Fiverr for freelance projects and quick gigs.",
  },
  {
    name: "Freelancer",
    url: "https://www.freelancer.com/u/Fiha21",
    icon: <FreelancerIcon />,
    description: "Find my professional services on Freelancer platform.",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/mohamed-safkhan-abdul-cader",
    icon: <FaLinkedin className="w-12 h-12 text-blue-700" />,
    description: "Connect with me professionally on LinkedIn.",
  },
];

// === Animation variants ===
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4 } },
  hover: { scale: 1.05, boxShadow: "0 10px 30px rgba(0,0,0,0.12)" },
};

const platformVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

// === Main Component ===
export default function Services() {
  // Active section toggle state: 'services', 'platforms', or null
  const [activeSection, setActiveSection] = useState(null);
  // Expanded service card index for showing full details
  const [expandedIndex, setExpandedIndex] = useState(null);

  // Toggle between showing a section or hiding it if clicked again
  const toggleSection = (section) => {
    if (activeSection === section) {
      setActiveSection(null);
      setExpandedIndex(null);
    } else {
      setActiveSection(section);
      setExpandedIndex(null);
    }
  };

  // Toggle expanding the feature list of a service card
  const toggleExpand = (index) => {
    if (expandedIndex === index) setExpandedIndex(null);
    else setExpandedIndex(index);
  };

  return (
    <section
      id="services"
      className="relative w-full py-28 px-8 sm:px-16 lg:px-32"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-indigo-800 tracking-tight drop-shadow-md tracking-tight mb-8">
            My Services
          </h2>

          <div className="mb-8 mt-4 w-24 h-1 bg-indigo-500 mx-auto rounded-full" />

          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
            I provide end-to-end digital solutions customized for your unique needs,
            from idea conception to deployment and ongoing maintenance.
          </p>
        </header>

        {/* Buttons */}
        <div className="flex justify-center gap-8 mb-12 flex-wrap">
          <button
            onClick={() => toggleSection("services")}
            aria-pressed={activeSection === "services"}
            aria-label="Toggle view my services"
            className={`inline-block bg-indigo-700 hover:bg-indigo-800 active:bg-indigo-900
              text-white text-xl font-semibold py-3 px-12 rounded-full shadow-xl
              transition-transform duration-300 ease-in-out transform hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:ring-opacity-50
              ring-offset-2 ring-offset-white ${
              activeSection === "services"
                ? "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-400"
                : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200 focus:ring-indigo-300"
            }`}
          >
            View My Services
          </button>

          <button
            onClick={() => toggleSection("platforms")}
            aria-pressed={activeSection === "platforms"}
            aria-label="Toggle find other platforms"
            className={`inline-block bg-green-600 hover:bg-green-700 active:bg-green-800
              text-white text-xl font-semibold py-3 px-12 rounded-full shadow-xl
              transition-transform duration-300 ease-in-out transform hover:scale-105
              focus:outline-none focus:ring-4 focus:ring-green-300 focus:ring-opacity-50
              ring-offset-2 ring-offset-white ${
              activeSection === "platforms"
                ? "bg-green-600 text-white hover:bg-green-700 focus:ring-green-400"
                : "bg-green-100 text-green-700 hover:bg-green-200 focus:ring-green-300"
            }`}
          >
            Find Other Platforms
          </button>
        </div>

        {/* Services Grid */}
        <AnimatePresence mode="wait">
          {activeSection === "services" && (
            <motion.div
              key="services"
              className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              {servicesData.map(({ title, icon, intro, features }, index) => (
                <motion.article
                  key={index}
                  className="bg-white rounded-3xl shadow-lg p-8 flex flex-col cursor-pointer select-none"
                  variants={cardVariants}
                  whileHover="hover"
                  layout
                  onClick={() => toggleExpand(index)}
                  aria-expanded={expandedIndex === index}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") toggleExpand(index);
                  }}
                >
                  <div className="flex items-center gap-6 mb-4">
                    <div className="shrink-0">{icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
                  </div>
                  <p className="text-gray-700 mb-6">{intro}</p>

                  {/* Expand/Collapse features */}
                  <motion.ul
                    className={`text-gray-600 list-disc list-inside space-y-2 overflow-hidden ${
                      expandedIndex === index ? "max-h-96" : "max-h-0"
                    } transition-[max-height] duration-500 ease-in-out`}
                  >
                    {features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <FaCheckCircle className="text-indigo-500 mt-1 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </motion.ul>

                  <div className="mt-auto pt-6 text-indigo-600 font-semibold select-none">
                    {expandedIndex === index ? "Click to collapse ▲" : "Click to expand ▼"}
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}

          {/* External Platforms Grid */}
          {activeSection === "platforms" && (
            <motion.div
              key="platforms"
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 max-w-5xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              {externalPlatforms.map(({ name, url, icon, description }, index) => (
                <motion.a
                  key={index}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center p-8 bg-white rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300 text-center cursor-pointer group"
                  variants={platformVariants}
                  whileHover={{ scale: 1.05 }}
                  aria-label={`Visit my profile on ${name}`}
                >
                  <div className="mb-5">{icon}</div>
                  <h4 className="text-2xl font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors duration-300">
                    {name}
                  </h4>
                  <p className="text-gray-600 mb-3">{description}</p>
                  <div className="text-indigo-600 font-bold flex items-center justify-center gap-2">
                    Visit <FaExternalLinkAlt />
                  </div>
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer note */}
        <footer className="max-w-4xl mx-auto mt-24 text-center text-sm text-gray-500 select-none">
          <p>
            Interested in custom projects?{" "}
            <a
              href="#contact"
              className="text-indigo-600 underline hover:text-indigo-800"
            >
              Contact me
            </a>{" "}
            to discuss your requirements.
          </p>
        </footer>
      </div>
    </section>
  );
}
