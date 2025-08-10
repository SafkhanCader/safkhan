import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Data (same as you provided)
const certifications = [
  {
    id: 1,
    org: "Amazon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    title: "Amazon Junior Software Developer",
    issued: "Jun 2025",
    skills: [
      "Development Environment",
      "Program Development",
      "Software Development Life Cycle (SDLC)",
      "Software Development",
      "Java",
      "Object-Oriented Programming (OOP)",
      "Integrated Development Environments",
      "Programming Principles",
      "Software Engineering",
      "Object Oriented Design",
      "Debugging",
      "File Management",
      "Data Import/export",
      "Maintainability",
    ],
    description: `This was the second course in the Amazon Junior Software Developer Professional Certificate. In this course, I explored advanced Object-Oriented Programming (OOP) concepts in Java, including Interfaces, Abstract Classes, Exception Handling, File I/O operations, and Serialization/Deserialization techniques.`,
    details: [
      "Develop methods to organize and reuse code effectively.",
      "Apply object-oriented programming concepts within the Java language to design modular and scalable code.",
      "Handle errors and exceptions in Java to create robust applications.",
    ],
    certificateLink: "https://www.coursera.org/account/accomplishments/verify/YRIWQJ18SZOP?utm_source=ios&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
  },
  {
    id: 2,
    org: "Amazon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    title: "Completion Certificate for Introduction to Software Development",
    issued: "Jun 2025",
    skills: [
      "Java programming",
      "Software Development Lifecycle (SDLC)",
      "Java Development Environment",
      "Java syntax and structure",
      "Variables, data types, operators",
      "Object-oriented programming",
    ],
    description: `This was the first course in the Amazon Junior Software Developer Professional Certificate. It covered foundational Java programming and software development practices, including SDLC and IDE usage.`,
    details: [
      "Explain the advantages of using an IDE.",
      "Identify and describe the fundamental concepts of the SDLC.",
      "Understand and apply fundamental programming concepts using Java.",
      "Write and execute simple Java programs demonstrating basic syntax and control structures.",
      "Apply object-oriented programming concepts within the Java language.",
    ],
    certificateLink: "https://www.coursera.org/account/accomplishments/verify/7L92KDTSEFHO?utm_source=ios&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
  },
  {
    id: 3,
    org: "PacktPub",
    logo: "/images/Packt.png",
    title: "Certified Associate in Project Management (CAPM)",
    issued: "May 2025",
    credentialId: "02RCAP49AVWR",
    description: `This certification covers fundamental project management knowledge and methodology, business analysis, and CAPM exam preparation.`,
    details: [
      "Fundamental of Project Management",
      "Project Management Methodology",
      "Business Analysis and CAPM Exam Preparation",
    ],
    certificateLink: "https://www.coursera.org/account/accomplishments/specialization/02RCAP49AVWR",
  },
  {
    id: 4,
    org: "IBM",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    title: "Introduction to Data Engineering",
    issued: "May 2025",
    credentialId: "C5QAUQF3ARF4",
    skills: [
      "Databases",
      "Data Management",
      "Big Data",
      "Network Security",
      "Leadership and Management",
    ],
    description: `Gained foundational knowledge in data engineering including data management, big data handling, network security, and leadership skills.`,
    certificateLink: "https://example.com/ibm-data-engineering-certificate",
  },
  {
    id: 5,
    org: "Microsoft",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    title: "Preparing Data for Analysis with Microsoft Excel",
    issued: "May 2025",
    credentialId: "83XNXBZNEO6E",
    description: `Learned how to prepare data for analysis using Microsoft Excel efficiently.`,
    certificateLink: "https://example.com/microsoft-excel-certificate",
  },
  {
    id: 6,
    org: "Howard University",
    logo: "/images/Howard.png",
    title: "Project Management Essentials",
    issued: "May 2025",
    credentialId: "DUOARWK6IGH7",
    description: `Covered essential skills and knowledge required for effective project management.`,
    certificateLink: "https://www.coursera.org/account/accomplishments/verify/DUOARWK6IGH7?utm_source=ios&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
  },
  {
    id: 7,
    org: "MathWorks",
    logo: "/images/Math.png",
    title: "Systems Engineering",
    issued: "May 2025",
    credentialId: "ROL6WIC2XJEY",
    description: `Training on systems engineering concepts and practices.`,
    certificateLink: "https://www.coursera.org/account/accomplishments/verify/ROL6WIC2XJEY?utm_source=ios&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
  },
  {
    id: 8,
    org: "Hashicorp",
    logo: "/images/Hashi.png",
    title: "Hashicorp Certified: Terraform Associate",
    issued: "Apr 2025",
    skills: ["AWS EC2", "AWS EBS", "AWS S3"],
    description: `Certified in Terraform infrastructure automation.`,
    certificateLink: "https://example.com/hashicorp-terraform-certificate",
  },
  {
    id: 9,
    org: "Microsoft",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    title: "Describe cloud service types",
    issued: "Feb 2025",
    description: `Certified knowledge on cloud service types.`,
    certificateLink: "https://example.com/microsoft-cloud-services-certificate",
  },
  {
    id: 10,
    org: "Alison",
    logo: "/images/Alison.png",
    title: "Artificial Intelligence for Supply Chains and Logistics",
    issued: "Oct 2024",
    credentialId: "6774-37822449",
    skills: ["Artificial Intelligence (AI)"],
    description: `Explored AI's impact on supply chain and logistics using machine learning and predictive analytics.`,
    certificateLink: "https://example.com/alison-ai-supply-chain-certificate",
  },
  {
    id: 11,
    org: "Cisco",
    logo: "/images/Cisco.png",
    title: "Introduction to Cybersecurity",
    issued: "Oct 2024",
    skills: [
      "Cyber Best Practices",
      "Cybersecurity",
      "Network Vulnerabilities",
      "Privacy and Data Confidentiality",
      "Threat Detection",
    ],
    description: `Learned cybersecurity fundamentals and threat detection strategies.`,
    certificateLink: "https://example.com/cisco-cybersecurity-certificate",
  },
  {
    id: 12,
    org: "Alison",
    logo: "/images/Alison.png",
    title: "Diploma in Software Testing",
    issued: "Apr 2024",
    credentialId: "1582-37822449",
    description: `Comprehensive diploma covering software testing principles and practices.`,
    certificateLink: "https://example.com/alison-software-testing-certificate",
  },
];

// Group by org name for quick lookup
const groupedCertifications = certifications.reduce((acc, cert) => {
  if (!acc[cert.org]) {
    acc[cert.org] = {
      logo: cert.logo,
      certs: [],
    };
  }
  acc[cert.org].certs.push(cert);
  return acc;
}, {});

// Framer Motion animation variants for cards
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  hover: { scale: 1.05, boxShadow: "0 10px 30px rgba(0,0,0,0.2)" },
};

const Certifications = () => {
  // State for selected org filter button
  const [selectedOrg, setSelectedOrg] = useState(null);

  // Track which cert is expanded and the view mode (description or skills)
  const [expandedId, setExpandedId] = useState(null);
  const [viewMode, setViewMode] = useState(null); // 'description' or 'skills'

  // When clicking a button to show org certs
  const handleOrgSelect = (org) => {
    if (org === selectedOrg) {
      // Toggle off if clicking same again
      setSelectedOrg(null);
      setExpandedId(null);
      setViewMode(null);
    } else {
      setSelectedOrg(org);
      setExpandedId(null);
      setViewMode(null);
    }
  };

  // Toggle card expanded content and view mode
  const toggleExpand = (id, mode) => {
    if (expandedId === id && viewMode === mode) {
      // Close if same clicked twice
      setExpandedId(null);
      setViewMode(null);
    } else {
      setExpandedId(id);
      setViewMode(mode);
    }
  };

  // List of organizations for buttons with logos
  const orgs = Object.entries(groupedCertifications).map(([orgName, data]) => ({
    orgName,
    logo: data.logo,
  }));

  return (
    <section
      className="certifications-section"
      style={{
        color: "#222",
        padding: "40px 20px",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
      aria-label="Certifications"
    >
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-indigo-800 tracking-tight drop-shadow-md text-center mb-8 select-none">
        Certifications & Achievements
      </h1>

      <div className="mb-8 mt-4 w-24 h-1 bg-indigo-500 mx-auto rounded-full" />

      <p
        style={{
          textAlign: "center",
          fontSize: "1.2rem",
          marginBottom: "20px",
          color: "#555",
          maxWidth: "700px",
          marginLeft: "auto",
          marginRight: "auto",
          lineHeight: "1.5",
        }}
      >
        Browse certifications from leading organizations by selecting an organization
        below. Click on each certificate card to view detailed descriptions or
        skills covered.
      </p>

      {/* Organization Buttons */}
      <nav
        className="org-buttons"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "15px",
          marginBottom: "40px",
        }}
        aria-label="Select certification organization"
      >
        {orgs.map(({ orgName, logo }) => (
          <button
            key={orgName}
            onClick={() => handleOrgSelect(orgName)}
            aria-pressed={selectedOrg === orgName}
            style={{
              cursor: "pointer",
              borderRadius: "8px",
              border: selectedOrg === orgName ? "3px solid #007acc" : "2px solid #ccc",
              backgroundColor: selectedOrg === orgName ? "#e6f0ff" : "#fff",
              padding: "10px 15px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              minWidth: "150px",
              boxShadow:
                selectedOrg === orgName
                  ? "0 0 12px rgba(0, 122, 204, 0.4)"
                  : "0 1px 4px rgba(0,0,0,0.1)",
              transition: "all 0.3s ease",
              userSelect: "none",
            }}
          >
            <img
              src={logo}
              alt={`${orgName} logo`}
              style={{ height: "28px", objectFit: "contain" }}
              loading="lazy"
            />
            <span
              style={{
                fontWeight: "600",
                fontSize: "1rem",
                color: "#007acc",
                userSelect: "none",
              }}
            >
              {orgName}
            </span>
          </button>
        ))}
      </nav>

      {/* Certifications Cards */}
      <AnimatePresence>
        {selectedOrg && (
          <motion.div
            key="certifications-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
              paddingBottom: "60px",
            }}
            aria-live="polite"
          >
            {groupedCertifications[selectedOrg].certs.map((cert) => (
              <motion.article
                key={cert.id}
                className="cert-card"
                tabIndex={0}
                role="region"
                aria-labelledby={`cert-title-${cert.id}`}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "12px",
                  padding: "20px",
                  boxShadow: "0 3px 12px rgba(0,0,0,0.1)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  userSelect: "none",
                }}
              >
                <header
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    marginBottom: "12px",
                  }}
                >
                  <img
                    src={cert.logo}
                    alt={`${cert.org} logo`}
                    style={{ height: "40px", objectFit: "contain" }}
                    loading="lazy"
                  />
                  <div>
                    <h2
                      id={`cert-title-${cert.id}`}
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: "700",
                        margin: "0 0 4px 0",
                        color: "#007acc",
                      }}
                    >
                      {cert.title}
                    </h2>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        margin: 0,
                        fontStyle: "italic",
                      }}
                    >
                      Issued: {cert.issued}
                    </p>
                    {cert.credentialId && (
                      <p
                        style={{
                          fontSize: "0.8rem",
                          color: "#999",
                          margin: "4px 0 0 0",
                        }}
                      >
                        Credential ID: {cert.credentialId}
                      </p>
                    )}
                  </div>
                </header>

                {/* Expandable content toggles */}
                <nav
                  aria-label="Toggle certificate details"
                  style={{ marginBottom: "12px" }}
                >
                  <button
                    onClick={() => toggleExpand(cert.id, "description")}
                    aria-expanded={expandedId === cert.id && viewMode === "description"}
                    style={{
                      cursor: "pointer",
                      backgroundColor:
                        expandedId === cert.id && viewMode === "description"
                          ? "#007acc"
                          : "#e6f0ff",
                      color:
                        expandedId === cert.id && viewMode === "description"
                          ? "#fff"
                          : "#007acc",
                      border: "none",
                      borderRadius: "6px",
                      padding: "8px 14px",
                      marginRight: "12px",
                      fontWeight: "600",
                      boxShadow:
                        expandedId === cert.id && viewMode === "description"
                          ? "0 4px 12px rgba(0, 122, 204, 0.4)"
                          : "none",
                      transition: "all 0.3s ease",
                      userSelect: "none",
                    }}
                  >
                    Description
                  </button>
                  {cert.skills && cert.skills.length > 0 && (
                    <button
                      onClick={() => toggleExpand(cert.id, "skills")}
                      aria-expanded={expandedId === cert.id && viewMode === "skills"}
                      style={{
                        cursor: "pointer",
                        backgroundColor:
                          expandedId === cert.id && viewMode === "skills"
                            ? "#007acc"
                            : "#e6f0ff",
                        color:
                          expandedId === cert.id && viewMode === "skills"
                            ? "#fff"
                            : "#007acc",
                        border: "none",
                        borderRadius: "6px",
                        padding: "8px 14px",
                        fontWeight: "600",
                        boxShadow:
                          expandedId === cert.id && viewMode === "skills"
                            ? "0 4px 12px rgba(0, 122, 204, 0.4)"
                            : "none",
                        transition: "all 0.3s ease",
                        userSelect: "none",
                      }}
                    >
                      Skills Covered
                    </button>
                  )}
                </nav>

                {/* Expandable content */}
                <AnimatePresence initial={false}>
                  {expandedId === cert.id && viewMode === "description" && (
                    <motion.section
                      key="desc"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{
                        overflow: "hidden",
                        color: "#444",
                        fontSize: "0.95rem",
                        lineHeight: "1.5",
                        marginBottom: "16px",
                        userSelect: "text",
                      }}
                    >
                      <p>{cert.description}</p>
                      {cert.details && cert.details.length > 0 && (
                        <ul
                          style={{
                            marginTop: "12px",
                            paddingLeft: "20px",
                            listStyleType: "disc",
                            color: "#555",
                          }}
                        >
                          {cert.details.map((detail, i) => (
                            <li key={i}>{detail}</li>
                          ))}
                        </ul>
                      )}
                    </motion.section>
                  )}
                  {expandedId === cert.id && viewMode === "skills" && cert.skills && (
                    <motion.section
                      key="skills"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{
                        overflow: "hidden",
                        color: "#444",
                        fontSize: "0.95rem",
                        lineHeight: "1.5",
                        marginBottom: "16px",
                        userSelect: "text",
                      }}
                    >
                      <h3
                        style={{
                          fontWeight: "700",
                          fontSize: "1.1rem",
                          marginBottom: "10px",
                          color: "#007acc",
                        }}
                      >
                        Skills Covered:
                      </h3>
                      <ul
                        style={{
                          paddingLeft: "20px",
                          listStyleType: "square",
                          color: "#555",
                        }}
                      >
                        {cert.skills.map((skill, i) => (
                          <li key={i}>{skill}</li>
                        ))}
                      </ul>
                    </motion.section>
                  )}
                </AnimatePresence>

                <footer style={{ marginTop: "auto" }}>
                  <a
                    href={cert.certificateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      marginTop: "auto",
                      backgroundColor: "#007acc",
                      color: "#fff",
                      textDecoration: "none",
                      padding: "10px 18px",
                      borderRadius: "8px",
                      fontWeight: "600",
                      boxShadow: "0 4px 10px rgba(0,122,204,0.3)",
                      userSelect: "none",
                      transition: "background-color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = "#005fa3")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = "#007acc")
                    }
                    aria-label={`View certificate for ${cert.title}`}
                  >
                    View Certificate
                  </a>
                </footer>
              </motion.article>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
