import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import {
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaInstagram,
} from 'react-icons/fa';
import { FiSend } from 'react-icons/fi';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

const SOCIALS = [
  {
    label: 'Twitter',
    href: 'https://twitter.com/yourprofile',
    Icon: FaTwitter,
    color: 'hover:text-blue-400',
    bgColor: 'hover:bg-blue-100',
    tooltip: 'Follow on Twitter',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/yourprofile',
    Icon: FaLinkedinIn,
    color: 'hover:text-blue-700',
    bgColor: 'hover:bg-blue-200',
    tooltip: 'Connect on LinkedIn',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/yourprofile',
    Icon: FaGithub,
    color: 'hover:text-gray-900',
    bgColor: 'hover:bg-gray-300',
    tooltip: 'Star on GitHub',
  },
  {
    label: 'Email',
    href: 'mailto:youremail@example.com',
    Icon: FaEnvelope,
    color: 'hover:text-red-600',
    bgColor: 'hover:bg-red-100',
    tooltip: 'Send me an email',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/yourprofile',
    Icon: FaInstagram,
    color: 'hover:text-pink-500',
    bgColor: 'hover:bg-pink-100',
    tooltip: 'View Instagram',
  },
];

const Socials = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setSubmitStatus({
        success: false,
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setSubmitting(true);
    setSubmitStatus(null);

    const templateParams = {
      user_email: email,
      to_email: 'youremail@example.com', // optional: if using a fixed admin inbox
    };

    emailjs
      .send(
        'service_mlrheqh',
        'template_ios0r8j',
        templateParams,
        'Z9uH2JbktnY8EwRbv'
      )
      .then(
        (response) => {
          setSubmitting(false);
          setSubmitStatus({
            success: true,
            message: 'Thank you for subscribing!',
          });
          setEmail('');
        },
        (error) => {
          setSubmitting(false);
          setSubmitStatus({
            success: false,
            message: 'Oops! Something went wrong. Please try again.',
          });
          console.error('EmailJS Error:', error);
        }
      );
  };

  return (
    <section className="relative mt-12 py-16 px-6 sm:px-12 md:px-24 max-w-7xl mx-auto overflow-hidden">
      <svg
        className="absolute top-0 right-0 w-64 h-64 opacity-10 text-blue-200"
        fill="currentColor"
        viewBox="0 0 100 100"
      >
        <circle cx="50" cy="50" r="50" />
      </svg>

      <div className="text-center mb-12">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-indigo-800 tracking-tight drop-shadow-md mb-8">
          Let’s Connect & Grow Together!
        </h2>

        <div className="mb-8 mt-4 w-24 h-1 bg-indigo-500 mx-auto rounded-full" />

        <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
          Whether you're here to collaborate, explore ideas, or simply stay updated — I'm always excited to connect.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 place-items-center mb-16">
        {SOCIALS.map(({ label, href, Icon, color, bgColor, tooltip }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={tooltip}
            className={`group flex items-center space-x-4 w-full max-w-xs px-6 py-4 rounded-xl border border-gray-200 shadow-md bg-white transition transform hover:scale-105 focus:outline-none ${color} ${bgColor}`}
          >
            <div className="text-3xl transition-transform duration-200 group-hover:rotate-6">
              <Icon />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-lg">{label}</span>
              <span className="text-sm text-gray-500 group-hover:text-black transition">{tooltip}</span>
            </div>
          </a>
        ))}
      </div>

      <div className="bg-gradient-to-tr from-indigo-50 via-purple-50 to-pink-50 shadow-2xl rounded-xl p-10 max-w-xl mx-auto">
        <h3 className="text-3xl font-extrabold text-center text-indigo-800 mb-3">
          📬 Subscribe to My Newsletter
        </h3>
        <p className="text-center text-gray-600 mb-6">
          Join a growing community of curious minds and get monthly insights, updates, and exclusive content.
        </p>
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            required
            className="w-full px-5 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitting}
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full flex justify-center items-center gap-2 px-5 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <AiOutlineLoading3Quarters className="animate-spin text-xl" />
                Submitting...
              </>
            ) : (
              <>
                <FiSend className="text-xl" />
                Subscribe
              </>
            )}
          </button>
        </form>
        {submitStatus && (
          <div
            className={`mt-4 text-center font-medium ${
              submitStatus.success ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {submitStatus.message}
          </div>
        )}
        <p className="text-xs text-gray-400 mt-4 text-center">
          No spam ever. Unsubscribe anytime.
        </p>
      </div>

      <div className="mt-20 text-center text-sm text-gray-500 max-w-xl mx-auto">
        💡 Tip: Networking is powerful. Don't hesitate to reach out — let’s build something amazing together!
      </div>
    </section>
  );
};

export default Socials;
