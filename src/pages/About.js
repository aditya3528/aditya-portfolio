import React, { useEffect, useRef } from "react";
import "./About.css";
import profileImg from "../assets/profile.jpg"; // ✅ image inside src/assets/

export default function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const element = aboutRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.3 }
    );
    if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" ref={aboutRef}>
      <h2>About Me</h2>
      <div className="about-container">
        <div className="about-img">
          <img src={profileImg} alt="Aditya" />
        </div>
        <div className="about-text">
          <p>
            A final-year Electronics and Electrical Engineering student at Vellore Institute of Technology with a strong passion for developing practical solutions at the intersection of software development, data analysis, and hardware innovation.
          </p>
          <p>
            As a MERN stack developer, I build responsive full-stack applications and interactive Power BI dashboards. I have also engineered ML-driven systems for robotics and energy efficiency projects.
          </p>
          <p>
            Winner of VIT’s Innovation Week 2025 and Yuvamanthan'24, I thrive where creativity meets technical rigor.
          </p>
          <h3>Top Skills</h3>
          <ul className="skills">
            <li>C/C++</li>
            <li>Python</li>
            <li>MongoDB</li>
            <li>Express.js</li>
            <li>React.js</li>
            <li>Node.js</li>
            <li>Git/Github</li>
            <li>Power BI</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
