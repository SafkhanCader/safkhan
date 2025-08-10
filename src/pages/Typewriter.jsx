import React, { useState, useEffect, useRef } from "react";

const Typewriter = ({
  words = [],
  loop = true,
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetweenWords = 1500,
  cursor = true,
  cursorStyle = "|",
  className = "",
  ariaLabel = "",
}) => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingDelay, setTypingDelay] = useState(typingSpeed);
  const [blink, setBlink] = useState(true);
  const typingRef = useRef(null);

  useEffect(() => {
    const handleTyping = () => {
      const currentWord = words[wordIndex];
      if (!isDeleting) {
        // Typing forward
        setText(currentWord.substring(0, text.length + 1));

        if (text.length + 1 === currentWord.length) {
          // Pause at full word before deleting
          setIsDeleting(true);
          setTypingDelay(delayBetweenWords);
        } else {
          setTypingDelay(typingSpeed);
        }
      } else {
        // Deleting backward
        setText(currentWord.substring(0, text.length - 1));

        if (text.length - 1 === 0) {
          setIsDeleting(false);
          setTypingDelay(typingSpeed);
          setWordIndex((prev) =>
            prev + 1 === words.length ? (loop ? 0 : prev) : prev + 1
          );
        } else {
          setTypingDelay(deletingSpeed);
        }
      }
    };

    typingRef.current = setTimeout(handleTyping, typingDelay);

    return () => clearTimeout(typingRef.current);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, delayBetweenWords, loop, typingDelay]);

  // Cursor blinking effect
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <span
      aria-label={ariaLabel}
      className={className}
      style={{ whiteSpace: "nowrap" }}
    >
      {text}
      {cursor && (
        <span
          aria-hidden="true"
          style={{
            display: "inline-block",
            marginLeft: "2px",
            opacity: blink ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        >
          {cursorStyle}
        </span>
      )}
    </span>
  );
};

export default Typewriter;
