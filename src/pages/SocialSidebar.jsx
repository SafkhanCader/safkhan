// src/components/SocialSidebar.jsx

import React, { useState, useEffect } from "react";
import {
  FaShareAlt,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaWhatsapp,
  FaTelegramPlane,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

/** Official brand colors per network */
const BRAND_COLORS = {
  LinkedIn: "#0A66C2",
  GitHub:   "#181717",
  Twitter:  "#1DA1F2",
  Email:    "#D14836",
  WhatsApp: "#25D366",
  Telegram: "#0088CC",
  Facebook: "#1877F2",
  Instagram:"#E1306C",
};

/** Full config for each social link */
const SOCIALS = [
  { label: "LinkedIn",  url: "https://linkedin.com/in/your-profile", Icon: FaLinkedin       },
  { label: "GitHub",    url: "https://github.com/your-profile",     Icon: FaGithub         },
  { label: "Twitter",   url: "https://twitter.com/your-profile",    Icon: FaTwitter        },
  { label: "Email",     url: "mailto:you@example.com",              Icon: FaEnvelope       },
  { label: "WhatsApp",  url: "https://wa.me/1234567890",            Icon: FaWhatsapp       },
  { label: "Telegram",  url: "https://t.me/yourtelegram",           Icon: FaTelegramPlane  },
  { label: "Facebook",  url: "https://facebook.com/yourprofile",    Icon: FaFacebookF      },
  { label: "Instagram", url: "https://instagram.com/yourprofile",   Icon: FaInstagram      },
];

/** Motion variants for each icon in the left‐fanned arc */
const itemVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: (angle) => {
    const radius = window.innerWidth < 640 ? 80 : 120;
    return {
      opacity: 1,
      scale: 1,
      x: -Math.cos(angle) * radius,
      y: Math.sin(angle) * -radius,
      transition: { type: "spring", stiffness: 400, damping: 20 },
    };
  },
  exit: { opacity: 0, scale: 0, transition: { duration: 0.2 } },
};

/** Tooltip animations */
const tooltipVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

/**
 * Single social icon + tooltip
 */
const SocialItem = ({ label, url, Icon, angle, open }) => {
  const [hovered, setHovered] = useState(false);
  const color = BRAND_COLORS[label] || "#555";

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`
        absolute flex items-center justify-center rounded-full cursor-pointer
        bg-white border border-gray-200
        shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500
      `}
      style={{
        width: window.innerWidth < 640 ? 36 : 48,
        height: window.innerWidth < 640 ? 36 : 48,
        color,
        filter: hovered
          ? `drop-shadow(0 0 6px orange) drop-shadow(0 0 12px orange)`
          : "none",
      }}
      initial="hidden"
      animate={open ? "visible" : "hidden"}
      custom={angle}
      variants={itemVariants}
      exit="exit"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Icon className="w-5 h-5" />

      <AnimatePresence>
        {hovered && (
          <motion.span
            role="tooltip"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={tooltipVariants}
            className={`
              absolute -top-8 bg-orange-600 text-white text-xs font-medium
              px-2 py-1 rounded pointer-events-none whitespace-nowrap shadow-md
            `}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.a>
  );
};

/**
 * SocialSidebar: toggle button on right, fans icons out to the left half‑circle
 */
const SocialSidebar = () => {
  const [open, setOpen] = useState(false);
  const [angles, setAngles] = useState([]);

  // Compute evenly spaced angles over 180° (π radians) from -90° to +90°
  useEffect(() => {
    const compute = () => {
      const n = SOCIALS.length;
      const arc = Math.PI;
      setAngles(SOCIALS.map((_, i) => arc * (i / (n - 1)) - arc / 2));
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  return (
    <>
      <nav
        aria-label="Social media sidebar"
        className={`
          fixed right-4 top-1/2 transform -translate-y-1/2 z-50
          w-12 h-12 flex items-center justify-center
          bg-gradient-to-br from-purple-600 to-indigo-600
          rounded-full shadow-2xl border border-gray-200
        `}
      >
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close socials" : "Open socials"}
          className="w-full h-full flex items-center justify-center text-white text-lg
                     focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
        >
          <FaShareAlt className="w-6 h-6" />
        </button>

        <AnimatePresence>
          {open &&
            SOCIALS.map((s, i) => (
              <SocialItem
                key={s.label}
                {...s}
                angle={angles[i]}
                open={open}
              />
            ))}
        </AnimatePresence>
      </nav>

      {/* Transparent backdrop to close when clicking outside */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/20"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default SocialSidebar;
