// pages/Resume.jsx
import React from "react";

export default function Resume() {
  return (
    <div className="max-w-4xl mx-auto p-6 text-gray-900 dark:text-white">
      <h1 className="text-4xl font-bold mb-6">My Resume</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Experience</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Software Engineer at SynkVerse</strong> (2024 - Present)
            <p>Building full-stack web applications using React, Node.js, and AWS.</p>
          </li>
          <li>
            <strong>Frontend Developer Intern</strong> (Summer 2023)
            <p>Worked on React components, responsive design, and UI/UX improvements.</p>
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Education</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>BSc Computer Science</strong>, University XYZ (2020 - 2024)
            <p>Graduated with Honors. Relevant coursework: Data Structures, Web Dev, AI.</p>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Skills</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>React, JavaScript (ES6+), TypeScript</li>
          <li>Node.js, Express, REST APIs</li>
          <li>HTML5, CSS3, Tailwind CSS</li>
          <li>Git, CI/CD, Agile methodologies</li>
        </ul>
      </section>
    </div>
  );
}
