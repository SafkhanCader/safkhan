import React, { useState } from "react";
import { motion } from "framer-motion";

// Dummy references
const referencesData = [
  {
    id: 1,
    name: "Ir. Ts. Gs. EUR ING. Inv. Keith Chong Peng Lean",
    role: "Head of Department, School of Engineering & Computing",
    company: "Mila University of Malaysia",
    photo: "/images/keith.png",
    quote:
      "Mr Mohammed Safkhan had shown his complete dedication with his 'Never give up' attitude in his Bachelor of Computer Engineering with Honours study in MILA University. He is always attentive and proactive to follow up in his study with the always eager to learn attitude which helps him to go through the thick and thin in his journey of study. He is a person who can take a job and work towards completion without you to worry. Hence, I wish to recommend here for anyone who look forward to give an opportunity for job placement / advance study placement to him, kindly please consider him as a good asset to your team.",
    type: "Academic",
  },
  {
    id: 2,
    name: "Assoc. Prof. Ir. Ts. Dr. Vengadeshwaran Velu",
    role: "Head of Department, Lecturer",
    company: "Mila University of Malaysia",
    photo: "/images/Velu.png",
    quote:
      "I am delighted to write a recommendation for Mr Mohamed Safkhan. During his bachelor’s study, Safkhan consistently demonstrated strong academic performance. He is a dedicated, independent individual with a positive approach to education and clear academic goals. His excellent character, motivation, and passion have greatly impressed me. He has strong critical thinking abilities, along with a good command of both spoken and written English. His approachable and friendly nature, combined with his collaborative skills, will make him a valuable asset to any organization he joins",
    type: "Professional",
  },
  {
    id: 3,
    name: "Ms. Siti Hajar Mokhter",
    role: "Lecturer",
    company: "Mila University of Malaysia",
    photo: "/images/Siti.png",
    quote:
      "Safkhan is an outstanding student who is hardworking, highly motivated, and a fast learner. Throughout class, he consistently showed dedication, quickly mastering new concepts and contributing effectively to discussions. His proactive approach and enthusiasm make him a valuable team member in any professional environment.",
    type: "Professional",
  },
  {
    id: 4,
    name: "Ms. Nadiah Kamaruzaman",
    role: "Lecturer",
    company: "Mila University of Malaysia",
    photo: "/images/Nadiah.png",
    quote:
      "Mohemad Safkhan is a highly dedicated individual in his chosen field. He is highly competitive, eager to learn diligently, and strongly emphasizes quality.",
    type: "Academic",
  },
];

// Filters Component
const Filters = ({ selected, onSelect, isHidden, toggleHide }) => (
  <div className="flex flex-wrap justify-center gap-4 mb-10">
    {["All", "Academic", "Professional"].map((label) => (
      <button
        key={label}
        onClick={() => {
          onSelect(label);
          toggleHide(false); // show again on filter select
        }}
        className={`px-6 py-2 font-medium rounded-full border transition-all duration-300 ${
          selected === label
            ? "bg-indigo-600 text-white border-indigo-600"
            : "bg-white text-indigo-600 border-indigo-300 hover:bg-indigo-50"
        }`}
      >
        {label}
      </button>
    ))}
    <button
      onClick={() => toggleHide((prev) => !prev)}
      className={`px-6 py-2 font-medium rounded-full border transition-all duration-300 ${
        isHidden
          ? "bg-red-500 text-white border-red-500"
          : "bg-white text-red-500 border-red-300 hover:bg-red-50"
      }`}
    >
      {isHidden ? "Show" : "Hide"}
    </button>
  </div>
);

// Framer motion variants
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      type: "spring",
      stiffness: 100,
    },
  }),
};

// Quote icon
const QuoteIcon = () => (
  <svg
    className="w-6 h-6 text-indigo-300 mb-2"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M7.17 6.17A4.978 4.978 0 015 9v2H3v6h6V9c0-1.1.9-2 2-2V5c-1.66 0-3.14.81-4.03 2.07zM17.17 6.17A4.978 4.978 0 0115 9v2h-2v6h6V9c0-1.1.9-2 2-2V5c-1.66 0-3.14.81-4.03 2.07z" />
  </svg>
);

export default function References() {
  const [filter, setFilter] = useState("All");
  const [isHidden, setIsHidden] = useState(false);

  const filteredRefs =
    filter === "All"
      ? referencesData
      : referencesData.filter((ref) => ref.type === filter);

  return (
    <section id="references" className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-extrabold text-indigo-800 tracking-tight drop-shadow-md mb-6 tracking-wide">
          Academic & Professional References
        </h2>

        <div className="mb-8 mt-4 w-24 h-1 bg-indigo-500 mx-auto rounded-full" />

        <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Here are a few kind words from mentors, supervisors, and industry
          professionals who have worked closely with me in both educational and
          workplace environments. Their perspectives reflect my passion,
          diligence, and drive to deliver quality.
        </p>
      </div>

      <Filters
        selected={filter}
        onSelect={setFilter}
        isHidden={isHidden}
        toggleHide={setIsHidden}
      />

      {!isHidden && (
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRefs.map((ref, index) => (
            <motion.article
              key={ref.id}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center"
              tabIndex={0}
              aria-label={`Reference from ${ref.name}`}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
            >
              <img
                src={ref.photo}
                alt={`Portrait of ${ref.name}`}
                className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-indigo-300 shadow-md"
                loading="lazy"
              />
              <QuoteIcon />
              <blockquote className="text-gray-700 italic mb-6 text-sm md:text-base leading-relaxed">
                “{ref.quote}”
              </blockquote>
              <footer>
                <p className="text-lg font-semibold text-indigo-800">
                  {ref.name}
                </p>
                <p className="text-sm text-indigo-600">
                  {ref.role}, <span className="font-medium">{ref.company}</span>
                </p>
              </footer>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
