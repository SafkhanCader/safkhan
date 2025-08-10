import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import {
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaInstagram,
  FaWhatsapp,
  FaTelegramPlane,
  FaChevronRight,
  FaFire,
} from "react-icons/fa";

const socialLinks = [
  { icon: <FaFacebookF />, href: "https://facebook.com/yourprofile", label: "Facebook" },
  { icon: <FaInstagram />, href: "https://instagram.com/yourprofile", label: "Instagram" },
  { icon: <FaGithub />, href: "https://github.com/yourprofile", label: "GitHub" },
  { icon: <FaLinkedinIn />, href: "https://linkedin.com/in/yourprofile", label: "LinkedIn" },
  { icon: <FaTwitter />, href: "https://twitter.com/yourprofile", label: "Twitter" },
  { icon: <FaWhatsapp />, href: "https://wa.me/1234567890", label: "WhatsApp" },
  { icon: <FaTelegramPlane />, href: "https://t.me/yourtelegram", label: "Telegram" },
  { icon: <FaEnvelope />, href: "mailto:contact@myportfolio.com", label: "Email" },
];

const quickLinks = [
  { label: "Home", to: "home" },
  { label: "About", to: "about" },
  { label: "Experiences", to: "experiences" },
  { label: "Skills", to: "skills" },
  { label: "Projects", to: "projects" },
  { label: "Services", to: "services" },
  { label: "Educations", to: "educations" },
  { label: "Certifications", to: "certifications" },
  { label: "Contact", to: "contact" },
  { label: "Socials", to: "socials" },
];

const servicesLinks = [
  { label: "Web Development", to: "/services/web" },
  { label: "Mobile App Development", to: "/services/mobile" },
  { label: "UI/UX Design", to: "/services/design" },
  { label: "Backend/API Development", to: "/services/backend" },
  { label: "Cloud & DevOps", to: "/services/cloud" },
  { label: "IoT Solutions", to: "/services/iot" },
];

const resourcesLinks = [
  { label: "MDN Web Docs", href: "https://developer.mozilla.org/" },
  { label: "React Docs", href: "https://reactjs.org/" },
  { label: "Tailwind CSS", href: "https://tailwindcss.com/" },
  { label: "GitHub", href: "https://github.com/" },
  { label: "Stack Overflow", href: "https://stackoverflow.com/" },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-black via-zinc-900 to-black text-white pt-28 pb-20 select-none relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-16">
          {/* Branding */}
          <div className="flex flex-col items-center md:items-start space-y-8">
            <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-white shadow-2xl hover:shadow-white transition-shadow duration-400">
              <img src="/images/safkhan.jpg" alt="Safkhan" className="object-cover w-full h-full" loading="lazy" />
            </div>

            <div className="text-center md:text-left">
              <h2 className="text-4xl font-extrabold text-white flex items-center gap-4 justify-center md:justify-start" tabIndex={0}>
                Safkhan
                <FaFire className="text-white animate-pulse-fire" size={40} />
              </h2>
              <p className="text-lg mt-4 max-w-xs md:max-w-sm leading-relaxed tracking-wide font-light text-gray-400">
                Building elegant and scalable software with passion and precision.
              </p>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-6" role="list">
              {socialLinks.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-white hover:text-gray-400 transition-transform transform hover:scale-125 text-[2rem] relative group"
                >
                  {icon}
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-semibold rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick navigation links">
            <h3 className="text-white text-2xl font-semibold mb-7 border-b border-white pb-2">Quick Links</h3>
            <ul className="space-y-5">
              {quickLinks.map(({ label, to }) => (
                <li key={label}>
                  <ScrollLink
                    to={to}
                    smooth
                    duration={600}
                    offset={-80}
                    className="cursor-pointer flex items-center hover:text-gray-300 transition-colors text-lg font-medium"
                  >
                    <FaChevronRight className="mr-4 text-white" />
                    {label}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Our services links">
            <h3 className="text-white text-2xl font-semibold mb-7 border-b border-white pb-2">Services</h3>
            <ul className="space-y-5">
              {servicesLinks.map(({ label, to }) => (
                <li key={label}>
                  <RouterLink to={to} className="flex items-center hover:text-gray-300 transition-colors text-lg font-medium">
                    <FaChevronRight className="mr-4 text-white" />
                    {label}
                  </RouterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav aria-label="Resources links">
            <h3 className="text-white text-2xl font-semibold mb-7 border-b border-white pb-2">Resources</h3>
            <ul className="space-y-5">
              {resourcesLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center hover:text-gray-300 transition-colors text-lg font-medium"
                  >
                    <FaChevronRight className="mr-4 text-white" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info */}
          <section aria-label="Contact information">
            <h3 className="text-white text-2xl font-semibold mb-7 border-b border-white pb-2">Contact</h3>
            <ul className="space-y-8">
              <li className="flex items-start gap-5">
                <FaPhoneAlt className="text-white mt-1" size={24} />
                <a href="tel:+447743593453" className="hover:text-gray-300 text-lg font-medium">
                  +44 7743 593453
                </a>
              </li>
              <li className="flex items-start gap-5">
                <FaEnvelope className="text-white mt-1" size={24} />
                <a href="mailto:abdulcadermohamedsafkhan@gmail.com" className="hover:text-gray-300 text-lg font-medium">
                  abdulcadermohamedsafkhan@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-5">
                <FaMapMarkerAlt className="text-white mt-1" size={24} />
                <address className="not-italic leading-tight text-lg font-medium">
                  London,
                  <br />
                  United Kingdom
                </address>
              </li>
            </ul>
          </section>
        </div>

        {/* Footer Bottom */}
        <div className="mt-24 border-t border-gray-600 pt-10 text-center text-base text-gray-400">
          <p className="mb-4">
            © {new Date().getFullYear()} <span className="text-white font-semibold">Safkhan</span>. All rights reserved.
          </p>
          <p>
            Built with <strong className="text-white">React</strong>,{" "}
            <strong className="text-white">Tailwind CSS</strong>, and{" "}
            <span role="img" aria-label="love" className="text-white">
              💜
            </span>{" "}
            by me.
          </p>
        </div>
      </div>

      <style>
        {`
          @keyframes pulseFire {
            0%, 100% {
              filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.8));
              transform: scale(1);
            }
            50% {
              filter: drop-shadow(0 0 10px rgba(255, 255, 255, 1));
              transform: scale(1.2);
            }
          }
          .animate-pulse-fire {
            animation: pulseFire 1.5s infinite;
          }
        `}
      </style>
    </footer>
  );
}
