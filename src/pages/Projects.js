import React from "react";
import "./Projects.css";

export default function Projects() {
  return (
    <div className="projects-container">
      <h2 className="projects-title">🚀 My Projects</h2>

      <div className="project-card">
        <h3>Food Delivery Website (MERN Stack)</h3>
        <p>
          Developed a full-stack food delivery app with responsive UI and
          RESTful APIs for authentication, listing, and order management.
        </p>
        <a
          href="https://github.com/aditya3528/foodproject_4.git"
          target="_blank"
          rel="noopener noreferrer"
          className="github-link"
          onClick={(e) => e.stopPropagation()}
        >
          🔗 View on GitHub
        </a>
      </div>

      <div className="project-card">
        <h3>AI Voice Assistant (Python, APIs)</h3>
        <p>
          Built an AI assistant integrating calendar, emails, and web search using Python and APIs for real-time responses.
        </p>
        <a
          href="https://github.com/aditya3528/AI_Voice_Assistant.git"
          target="_blank"
          rel="noopener noreferrer"
          className="github-link"
          onClick={(e) => e.stopPropagation()}
        >
          🔗 View on GitHub
        </a>
      </div>

      <div className="project-card">
        <h3>Car Sales Dashboard (Data Analytics)</h3>
        <p>
          Created a Power BI dashboard for car sales KPIs with automated workflows for improved decision-making.
        </p>
        <a
          href="https://github.com/aditya3528/Car-Sales-Power-BI.git"
          target="_blank"
          rel="noopener noreferrer"
          className="github-link"
          onClick={(e) => e.stopPropagation()}
        >
          🔗 View on GitHub
        </a>
      </div>
    </div>
  );
}
