import React from 'react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { FaLaptopCode, FaDatabase, FaTools } from 'react-icons/fa';
import "../styles/Skills.css";
const SkillsTimeline = () => {
  return (
    <div className="skills-timeline">
      <h1>Skill Showcase</h1>
      <VerticalTimeline lineColor="#e0e0e0">
        {/* Frontend */}
        <VerticalTimelineElement
          position="left"
  contentStyle={{
    background: "#fff",
    color: "#000",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  }}
  contentArrowStyle={{
    borderRight: "7px solid #f2f2f2",
  }}
  date="Front-End Development"
  iconStyle={{
    background: "#2563eb",
    color: "#fff",
  }}
  icon={<FaLaptopCode />}
>
  <h3>Front-End Skills</h3>

  <p>
    Building responsive and user-friendly web applications using modern
    frontend technologies.
  </p>

  <p>
    <strong>Skills:</strong> React.js, JavaScript (ES6+), HTML5,
    CSS3, Tailwind CSS, Bootstrap, React Router, Responsive Web Design
  </p>
</VerticalTimelineElement>

        {/* Mobile Development */}
        <VerticalTimelineElement
          position="right"
  contentStyle={{
    background: "#fff",
    color: "#000",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  }}
  contentArrowStyle={{
    borderRight: "7px solid #f2f2f2",
  }}
  date="Mobile App Development"
  iconStyle={{
    background: "#0ea5e9",
    color: "#fff",
  }}
  icon={<FaLaptopCode />}
>
  <h3>Mobile Development Skills</h3>

  <p>
    Developing cross-platform mobile applications with Flutter and modern
    state management solutions.
  </p>

  <p>
    <strong>Skills:</strong> Flutter, Dart, Firebase, REST APIs,
    Provider, Riverpod, Responsive Mobile UI
  </p>
</VerticalTimelineElement>

        {/* Backend & Database */}
        <VerticalTimelineElement
          position="left"
  contentStyle={{
    background: "#fff",
    color: "#000",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  }}
  contentArrowStyle={{
    borderRight: "7px solid #f2f2f2",
  }}
  date="Backend & Database"
  iconStyle={{
    background: "#16a34a",
    color: "#fff",
  }}
  icon={<FaDatabase />}
>
  <h3>Backend & Database Skills</h3>

  <p>
    Experience working with databases, SQL queries, API integration and
    backend development using Python.
  </p>

  <p>
    <strong>Skills:</strong> Python, SQL, MySQL, REST APIs, Database Design
  </p>
</VerticalTimelineElement>

        {/* Tools */}
        <VerticalTimelineElement
          position="right"
  contentStyle={{
    background: "#fff",
    color: "#000",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  }}
  contentArrowStyle={{
    borderRight: "7px solid #f2f2f2",
  }}
  date="Tools & Platforms"
  iconStyle={{
    background: "#f59e0b",
    color: "#fff",
  }}
  icon={<FaTools />}
>
  <h3>Development Tools</h3>

  <p>
    Tools and platforms used for development, deployment and version control.
  </p>

  <p>
    <strong>Skills:</strong> Git, GitHub, VS Code, Vercel, NPM, Postman
  </p>
</VerticalTimelineElement>
      </VerticalTimeline>
    </div>
  );
};

export default SkillsTimeline;
