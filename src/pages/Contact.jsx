import React, { useState } from 'react';

// Icons
const IconMessage = () => (
  <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />
  </svg>
);
const IconBriefcase = () => (
  <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 3h-8a2 2 0 0 0-2 2v2h12V5a2 2 0 0 0-2-2z" />
  </svg>
);
const IconHandshake = () => (
  <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M14 9l6 6M9 14l-6-6" />
    <path d="M12 12l3-3m0 6l-3-3" />
  </svg>
);

// Utility to handle dynamic Tailwind classes safely
const colorClasses = {
  blue: {
    bgActive: 'bg-blue-600',
    bgHover: 'hover:bg-blue-100',
    textActive: 'text-white',
    ringFocus: 'focus:ring-blue-400',
  },
  green: {
    bgActive: 'bg-green-600',
    bgHover: 'hover:bg-green-100',
    textActive: 'text-white',
    ringFocus: 'focus:ring-green-400',
  },
  purple: {
    bgActive: 'bg-purple-600',
    bgHover: 'hover:bg-purple-100',
    textActive: 'text-white',
    ringFocus: 'focus:ring-purple-400',
  },
};

const Contact = () => {
  const [activeForm, setActiveForm] = useState(null);

  // Button data for DRY code
  const buttonData = [
    {
      key: 'contact',
      label: 'Contact Me',
      icon: <IconMessage />,
      color: 'blue',
      description: 'Send me a message for any general inquiry or feedback.',
    },
    {
      key: 'hire',
      label: 'Hire Me',
      icon: <IconBriefcase />,
      color: 'green',
      description: 'Looking to hire? Share your project details here.',
    },
    {
      key: 'collaborate',
      label: 'Collaborate',
      icon: <IconHandshake />,
      color: 'purple',
      description: 'Let’s explore exciting collaboration opportunities.',
    },
  ];

  const renderForm = () => {
    switch (activeForm) {
      case 'contact':
        return <ContactForm />;
      case 'hire':
        return <HireForm />;
      case 'collaborate':
        return <CollaborateForm />;
      default:
        return null;
    }
  };

  return (
    <section className="max-w-7xl mx-auto p-10 rounded-xl mt-16">
      <header className="mb-8 text-center">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-indigo-800 tracking-tight drop-shadow-md mb-8">Get In Touch</h2>

        <div className="mb-8 mt-4 w-24 h-1 bg-indigo-500 mx-auto rounded-full" />

        <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
          Whether you want to say hello, discuss a project, or explore collaboration opportunities,
          I’m excited to connect with you. Please choose an option below to get started.
        </p>
      </header>

      <nav
        className="flex flex-col space-y-6 md:flex-row md:space-x-10 md:space-y-0 justify-center mb-12"
        aria-label="Contact form selection buttons"
      >
        {buttonData.map(({ key, label, icon, color, description }) => {
          const isActive = activeForm === key;
          const c = colorClasses[color];
          return (
            <button
              key={key}
              onClick={() => setActiveForm(isActive ? null : key)}
              className={`
                flex flex-col items-center space-y-2 px-8 py-4 rounded-lg font-semibold transition
                focus:outline-none focus:ring-4 ${c.ringFocus}
                ${isActive
                  ? `${c.bgActive} ${c.textActive} shadow-lg`
                  : `bg-gray-100 text-gray-700 ${c.bgHover}`
                }
              `}
              aria-pressed={isActive}
              aria-label={`${label} form button`}
              type="button"
            >
              <span aria-hidden="true">{icon}</span>
              <span>{label}</span>
              <p
                className={`
                  text-sm max-w-xs text-center
                  transition-opacity duration-300 ease-in-out
                  ${isActive ? `${c.textActive} opacity-100` : 'opacity-0 pointer-events-none'}
                `}
              >
                {description}
              </p>
            </button>
          );
        })}
      </nav>

      {/* Form Container with smooth transition */}
      <div
        className={`
          max-w-4xl mx-auto bg-gray-50 p-10 rounded-xl shadow-lg
          transition-all duration-500 ease-in-out
          overflow-hidden
        `}
        style={{
          maxHeight: activeForm ? '1500px' : '0',
          opacity: activeForm ? 1 : 0,
        }}
        aria-live="polite"
        aria-hidden={!activeForm}
      >
        {renderForm()}
      </div>
    </section>
  );
};

// Reuse your InputField and SubmitButton as is (no change needed, clean and accessible)

// ...InputField and SubmitButton definitions remain unchanged...

// ContactForm, HireForm, CollaborateForm implementations
// Assuming you want CollaborateForm similar to others, I'll add it as well:

const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Email is invalid';
    if (!form.message.trim()) newErrors.message = 'Message cannot be empty';
    return newErrors;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const formErrors = validate();
    if (Object.keys(formErrors).length) {
      setErrors(formErrors);
      setSubmitted(false);
    } else {
      // Simulate API submit
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
      setErrors({});
    }
  };

  return (
    <>
      <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center space-x-2">
        <IconMessage />
        <span>Send Me a Message</span>
      </h3>

      {submitted && (
        <div
          role="alert"
          className="mb-6 rounded-lg bg-green-100 border border-green-400 text-green-700 px-4 py-3"
        >
          Thank you for reaching out! I will get back to you shortly.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="Full Name"
          type="text"
          name="name"
          placeholder="Your full name"
          required
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          helperText="Please enter your full name"
        />
        <InputField
          label="Email Address"
          type="email"
          name="email"
          placeholder="your.email@example.com"
          required
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          helperText="Your email address will remain private"
        />
        <InputField
          label="Message"
          type="textarea"
          name="message"
          placeholder="Write your message here"
          required
          value={form.message}
          onChange={handleChange}
          error={errors.message}
          helperText="Feel free to ask any questions or share your thoughts"
        />

        <SubmitButton label="Send Message" />
      </form>
    </>
  );
};

const HireForm = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    projectDetails: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Email is invalid';
    if (!form.company.trim()) newErrors.company = 'Company name is required';
    if (!form.projectDetails.trim()) newErrors.projectDetails = 'Project details are required';
    return newErrors;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const formErrors = validate();
    if (Object.keys(formErrors).length) {
      setErrors(formErrors);
      setSubmitted(false);
    } else {
      setSubmitted(true);
      setForm({ name: '', email: '', company: '', projectDetails: '' });
      setErrors({});
    }
  };

  return (
    <>
      <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center space-x-2">
        <IconBriefcase />
        <span>Hire Me</span>
      </h3>

      {submitted && (
        <div
          role="alert"
          className="mb-6 rounded-lg bg-green-100 border border-green-400 text-green-700 px-4 py-3"
        >
          Thank you for your interest! I will review your project and get back to you soon.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="Full Name"
          type="text"
          name="name"
          placeholder="Your full name"
          required
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          helperText="Please enter your full name"
        />
        <InputField
          label="Email Address"
          type="email"
          name="email"
          placeholder="your.email@example.com"
          required
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          helperText="Your email address will remain private"
        />
        <InputField
          label="Company"
          type="text"
          name="company"
          placeholder="Your company name"
          required
          value={form.company}
          onChange={handleChange}
          error={errors.company}
          helperText="Company or organization you represent"
        />
        <InputField
          label="Project Details"
          type="textarea"
          name="projectDetails"
          placeholder="Describe your project"
          required
          value={form.projectDetails}
          onChange={handleChange}
          error={errors.projectDetails}
          helperText="Provide a brief overview of your project requirements"
        />

        <SubmitButton label="Submit Inquiry" />
      </form>
    </>
  );
};

const CollaborateForm = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    ideas: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Email is invalid';
    if (!form.ideas.trim()) newErrors.ideas = 'Collaboration ideas cannot be empty';
    return newErrors;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const formErrors = validate();
    if (Object.keys(formErrors).length) {
      setErrors(formErrors);
      setSubmitted(false);
    } else {
      setSubmitted(true);
      setForm({ name: '', email: '', ideas: '' });
      setErrors({});
    }
  };

  return (
    <>
      <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center space-x-2">
        <IconHandshake />
        <span>Collaborate</span>
      </h3>

      {submitted && (
        <div
          role="alert"
          className="mb-6 rounded-lg bg-green-100 border border-green-400 text-green-700 px-4 py-3"
        >
          Thanks for your collaboration interest! I look forward to exploring ideas with you.
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <InputField
          label="Full Name"
          type="text"
          name="name"
          placeholder="Your full name"
          required
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          helperText="Please enter your full name"
        />
        <InputField
          label="Email Address"
          type="email"
          name="email"
          placeholder="your.email@example.com"
          required
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          helperText="Your email address will remain private"
        />
        <InputField
          label="Collaboration Ideas"
          type="textarea"
          name="ideas"
          placeholder="Share your ideas"
          required
          value={form.ideas}
          onChange={handleChange}
          error={errors.ideas}
          helperText="Describe how you'd like to collaborate"
        />

        <SubmitButton label="Send Proposal" />
      </form>
    </>
  );
};

// InputField component
const InputField = ({
  label,
  type = 'text',
  name,
  placeholder,
  required = false,
  value,
  onChange,
  error,
  helperText,
}) => {
  return (
    <div className="mb-6">
      <label htmlFor={name} className="block mb-2 font-semibold text-gray-700">
        {label} {required && <span aria-hidden="true" className="text-red-600">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={onChange}
          rows="4"
          className={`w-full rounded-md border px-4 py-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
            error ? 'border-red-500' : 'border-gray-300'
          }`}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={onChange}
          className={`w-full rounded-md border px-4 py-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
            error ? 'border-red-500' : 'border-gray-300'
          }`}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
        />
      )}
      {helperText && (
        <p className="mt-1 text-sm text-gray-500">{helperText}</p>
      )}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-600 font-semibold">
          {error}
        </p>
      )}
    </div>
  );
};

// SubmitButton component
const SubmitButton = ({ label, disabled = false }) => {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={`
        w-full md:w-auto px-8 py-3 rounded-lg font-semibold text-white
        bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-400
        disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300
      `}
    >
      {label}
    </button>
  );
};

export default Contact;
