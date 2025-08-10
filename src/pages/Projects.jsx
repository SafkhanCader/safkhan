import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import {
  FaExternalLinkAlt,
  FaGithub,
  FaChevronDown,
  FaChevronUp,
} from 'react-icons/fa';
import {
  SiReact,
  SiTailwindcss,
  SiVite,
  SiFlutter,
  SiDart,
  SiFirebase,
  SiPython,
  SiGooglecolab,
  SiArduino,
  SiYoutubestudio,
  SiGooglecloud,
} from 'react-icons/si';
import { motion, AnimatePresence } from 'framer-motion';

// -------------------------------------------------------------
// Sample Projects Data with Type
// -------------------------------------------------------------
const projects = [
  {
    id: 1,
    type: 'React',
    title: 'SynkVerse Website',
    description: 'A responsive and modern landing page for a web and mobile app development agency.',
    longDescription: `SynkVerse Website is a beautifully designed responsive landing page built with React, Tailwind CSS, and Vite.
It features multi-route navigation using React Router and deploys optimized production builds for fast loading times.
The site is SEO-friendly, accessible, and showcases SynkVerse's service portfolio.`,
    image: '/images/SynkVerse.png',
    techStack: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Resend API'],
    liveDemo: 'https://synkverse.netlify.app',
    repo: 'https://github.com/yourprofile/synkverse-website',
    date: '2025-07-20',
  },
  {
    id: 2,
    type: 'Flutter',
    title: 'EduMateAI: AI-Powered Education App',
    description: 'A Flutter mobile app designed to provide UK and overseas curriculum tutoring.',
    longDescription: `EduMateAI uses OCR, GPT-powered AI tutors, voice input, and smart flashcards to help students revise effectively.
It bridges gaps in secondary and sixth-form education, offering personalized learning experiences.`,
    image: '/images/Edumate.png',
    techStack: ['Flutter', 'Dart', 'Firebase'],
    liveDemo: 'https://play.google.com/store/apps/details?id=silent.support',
    repo: 'https://github.com/yourprofile/silent-support-app',
    date: '2025-06-15',
  },
  {
    id: 3,
    type: 'Python',
    title: 'Parking System: IoT & ML',
    description: 'An IoT application for real-time vehicle detection & license plate recognition.',
    longDescription: `By integrating YOLOv8, Roboflow, and real-time data processing, this system automates parking management.
It detects vehicles, reads plates, and stores logs for analytics.`,
    image: 'https://source.unsplash.com/featured/?iot,home',
    techStack: ['Python', 'Google Colab', 'YOLOv8', 'Roboflow'],
    liveDemo: 'https://iot.home.example.com',
    repo: 'https://github.com/yourprofile/iot-home-automation',
    date: '2024-10-24',
  },
  {
    id: 4,
    type: 'IoT',
    title: 'Fingerprint Door Access System',
    description: 'IoT-based fingerprint door access with ESP32, Firebase & real-time notifications.',
    longDescription: `The system uses an AS608 fingerprint sensor with ESP32 for secure authentication.
It logs access events to Firebase and sends mobile notifications upon each attempt.`,
    image: '/images/Iot.png',
    techStack: ['Arduino', 'IoT', 'Firebase'],
    liveDemo: 'https://iot.home.example.com',
    repo: 'https://github.com/yourprofile/iot-home-automation',
    date: '2024-07-08',
  },
];

// -------------------------------------------------------------
// Animation Variants
// -------------------------------------------------------------
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
};

const expandVariants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: { height: 'auto', opacity: 1 },
};

const containerVariants = {
  hidden: { opacity: 0, height: 0, overflow: 'hidden' },
  visible: { opacity: 1, height: 'auto' },
};

// -------------------------------------------------------------
// Icon Color Mapping
// -------------------------------------------------------------
const iconColors = {
  React: '#61DBFB',
  'Tailwind CSS': '#38B2AC',
  Vite: '#646CFF',
  Flutter: '#02569B',
  Dart: '#0175C2',
  Firebase: '#FFA611',
  Python: '#3776AB',
  'Google Colab': '#F9AB00',
  Arduino: '#00979D',
  YOLOv8: '#E63C3C',
  Roboflow: '#483EFF',
};

// -------------------------------------------------------------
// Tech Icon Component with Colors
// -------------------------------------------------------------
const TechIcon = ({ tech }) => {
  const color = iconColors[tech] || '#4A5568';
  switch (tech) {
    case 'React':
      return <SiReact size={24} color={color} title="React" />;
    case 'Tailwind CSS':
      return <SiTailwindcss size={24} color={color} title="Tailwind CSS" />;
    case 'Vite':
      return <SiVite size={24} color={color} title="Vite" />;
    case 'Flutter':
      return <SiFlutter size={24} color={color} title="Flutter" />;
    case 'Dart':
      return <SiDart size={24} color={color} title="Dart" />;
    case 'Firebase':
      return <SiFirebase size={24} color={color} title="Firebase" />;
    case 'Python':
      return <SiPython size={24} color={color} title="Python" />;
    case 'Google Colab':
      return <SiGooglecolab size={24} color={color} title="Google Colab" />;
    case 'Arduino':
      return <SiArduino size={24} color={color} title="Arduino" />;
    default:
      return (
        <span
          className="text-xs font-semibold"
          style={{ color }}
          title={tech}
        >
          {tech}
        </span>
      );
  }
};

TechIcon.propTypes = {
  tech: PropTypes.string.isRequired,
};

// -------------------------------------------------------------
// Project Card Component
// -------------------------------------------------------------
const ProjectCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false);
  const {
    image,
    title,
    description,
    longDescription,
    techStack,
    liveDemo,
    repo,
    date,
  } = project;

  const formattedDate = new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <motion.article
      className="flex flex-col rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition-shadow duration-300 relative group cursor-pointer focus:outline-none focus:ring-4 focus:ring-indigo-400"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
      tabIndex={0}
      role="button"
      aria-expanded={expanded}
      aria-label={`Project: ${title}`}
      onClick={() => setExpanded(!expanded)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setExpanded(!expanded);
        }
      }}
    >
      <div className="relative h-48 overflow-hidden rounded-t-xl">
        <img
          src={image}
          alt={`Screenshot of ${title}`}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm font-medium text-indigo-600 mb-4">{formattedDate}</p>
        <p className="text-gray-700 flex-grow mb-4">{description}</p>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="expand"
              variants={expandVariants}
              initial="collapsed"
              animate="expanded"
              exit="collapsed"
              className="overflow-hidden text-gray-600 mb-4 select-text"
            >
              <p>{longDescription}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <ul className="flex flex-wrap gap-3 mb-6">
          {techStack.map((tech) => (
            <li
              key={tech}
              className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold"
              style={{ backgroundColor: `${iconColors[tech] || '#EDF2F7'}33` }}
            >
              <TechIcon tech={tech} />
              <span style={{ color: iconColors[tech] || '#4A5568' }}>{tech}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex gap-4">
          <a
            href={liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            aria-label={`Live demo of ${title}`}
          >
            Live Demo <FaExternalLinkAlt />
          </a>
          <a
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-700 transition"
            aria-label={`GitHub repo of ${title}`}
          >
            GitHub <FaGithub />
          </a>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(!expanded);
          }}
          aria-label={expanded ? `Collapse ${title}` : `Expand ${title}`}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/90 hover:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        >
          {expanded ? <FaChevronUp size={20} /> : <FaChevronDown size={20} />}
        </button>
      </div>
    </motion.article>
  );
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.number,
    type: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    longDescription: PropTypes.string,
    image: PropTypes.string,
    techStack: PropTypes.arrayOf(PropTypes.string),
    liveDemo: PropTypes.string,
    repo: PropTypes.string,
    date: PropTypes.string,
  }).isRequired,
};

// -------------------------------------------------------------
// Main Projects Component with Filters
// -------------------------------------------------------------
export default function Projects() {
  const [filterType, setFilterType] = useState('All');

  const types = useMemo(
    () => ['All', 'React', 'Flutter', 'Python', 'IoT'],
    []
  );

  const filteredProjects = useMemo(() => {
    if (filterType === 'All') return projects;
    return projects.filter((proj) => proj.type === filterType);
  }, [filterType]);

  return (
    <section id="projects" className="px-6 py-10 max-w-7xl mx-auto">
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-indigo-800 tracking-tight drop-shadow-md tracking-tight mb-8 text-center">
        Project Portfolio
      </h2>

      <div className="mb-8 mt-4 w-24 h-1 bg-indigo-500 mx-auto rounded-full" />

      <p className="max-w-3xl mx-auto text-center text-gray-600 mb-10 text-lg">
        Explore my key projects showcasing various technologies. Click below to view.
      </p>

      {/* Filter Buttons */}
      <div className="flex justify-center gap-4 mb-8">
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={
              `px-4 py-2 rounded-full font-semibold transition ` +
              (filterType === type
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300')
            }
          >
            {type} Projects
          </button>
        ))}
      </div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        layout
      >
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
