import React, { useEffect, useState } from "react";
import "./Home.css";
import { FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Home() {
  const [text, setText] = useState("");
  const fullText = "MERN Stack Developer | Data Analyst | Hardware Innovator";

  // Typewriter effect for subtitle
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="home">
      <div className="overlay"></div>
      <div className="glow-particles"></div>

      <div className="home-content">
        <h1 className="reveal-text">
          Hi, I'm <span className="highlight">Aditya Pratap Singh</span>
        </h1>

        <p className="subtitle">{text}</p>

        <p className="description">
          A final-year Electronics and Electrical Engineering student passionate
          about building scalable software, intelligent systems, and
          data-driven solutions that connect software and hardware innovation.
        </p>

        <div className="buttons">
          <a href="/projects" className="btn btn-glow">
            🚀 View Projects
          </a>
          <a href="/contact" className="btn btn-outline">
            ✉️ Contact Me
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://www.instagram.com/__adityapratap__?igsh=MWMwa21kMzcyNTUwZw=="
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon instagram"
          >
            <FaInstagram />
          </a>
          <a
            href="https://github.com/aditya3528"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon github"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/aditya-pratap-singh-61a157260"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon linkedin"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </section>
  );
}
