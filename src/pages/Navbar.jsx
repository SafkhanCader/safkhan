import React, { useState, useEffect } from 'react';

const SECTIONS = [
  { name: 'Home', id: 'home' },
  { name: 'Experiences', id: 'experiences' },
  { name: 'Skills', id: 'skills' },
  { name: 'Services', id: 'services' },
  { name: 'Projects', id: 'projects' },
  { name: 'Certifications', id: 'certifications' },
  { name: 'Contact', id: 'contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex justify-between items-center">
        {/* Logo + Name */}
        <a
          href="#home"
          className="flex items-center space-x-2 text-3xl font-extrabold tracking-tight drop-shadow-md text-indigo-800 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded"
          aria-label="Go to homepage"
          onClick={handleLinkClick}
        >
          <img
            src="/images/safkhan.jpg"
            alt="Logo"
            className="w-10 h-10 object-cover rounded-full border-2 border-indigo-500"
          />
          <span className="tracking-tight drop-shadow-md">Safkhan</span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex space-x-10 text-lg font-semibold items-center">
          {SECTIONS.map(({ name, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={handleLinkClick}
              className="relative tracking-tight text-indigo-800 drop-shadow-md hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded transition duration-300 ease-in-out"
            >
              <span className="py-2 px-1 group relative">
                {name}
                <span
                  aria-hidden="true"
                  className="absolute left-0 bottom-0 w-0 group-hover:w-full transition-all duration-300 h-0.5 bg-indigo-600 rounded"
                ></span>
              </span>
            </a>
          ))}
        </div>

        {/* Mobile Hamburger Icon */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center space-y-1.5 p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <span
            className={`block w-7 h-0.5 bg-indigo-600 transform transition duration-300 ease-in-out ${
              menuOpen ? 'rotate-45 translate-y-1.5' : ''
            }`}
          />
          <span
            className={`block w-7 h-0.5 bg-indigo-600 transition-opacity duration-300 ease-in-out ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-7 h-0.5 bg-indigo-600 transform transition duration-300 ease-in-out ${
              menuOpen ? '-rotate-45 -translate-y-1.5' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-6 space-y-6 text-center font-semibold">
          {SECTIONS.map(({ name, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={handleLinkClick}
              className="block py-2 px-3 rounded text-indigo-800 tracking-tight drop-shadow-md hover:bg-indigo-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            >
              {name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
