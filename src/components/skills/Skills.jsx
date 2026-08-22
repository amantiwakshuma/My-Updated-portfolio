
import React, { useState } from "react";
import "./Skills.css";
import { Layout, Server, Database, Wrench, Code2, CheckCircle } from "lucide-react";

const skillCategories = [
  {
    id: "all",
    label: "All Skills",
    icon: Code2
  },
  {
    id: "frontend",
    label: "Frontend Dev",
    icon: Layout
  },
  {
    id: "backend",
    label: "Backend & APIs",
    icon: Server
  },
  {
    id: "database",
    label: "Databases",
    icon: Database
  },
  {
    id: "tools",
    label: "Engineering & Tools",
    icon: Wrench
  }
];

const skillsData = [
  // FRONTEND
  { name: "React.js", category: "frontend", level: 92, icon: "⚛️", desc: "Hooks, Router, State Management, Custom Components" },
  { name: "JavaScript (ES6+)", category: "frontend", level: 90, icon: "🟨", desc: "Async/Await, DOM, Scope, Event Loops, Functional Programming" },
  { name: "HTML5 & CSS3", category: "frontend", level: 95, icon: "🎨", desc: "Flexbox, Grid, Animations, Responsive Media Queries" },
  { name: "Tailwind CSS", category: "frontend", level: 88, icon: "💨", desc: "Utility-first design, dark mode, custom design system" },

  // BACKEND
  { name: "Node.js", category: "backend", level: 82, icon: "🟢", desc: "Event-driven runtime, NPM ecosystem, file I/O" },
  { name: "Express.js", category: "backend", level: 85, icon: "🚀", desc: "REST APIs, Router, Middleware, Error Handling" },
  { name: "Java", category: "backend", level: 78, icon: "☕", desc: "Object-oriented programming" },

  // DATABASES
  { name: "MySQL", category: "database", level: 82, icon: "🐬", desc: "Relational schema, SQL queries, indexing & joins" },
  { name: "MongoDB", category: "database", level: 80, icon: "🍃", desc: "NoSQL document store, Mongoose ODM, aggregations" },
  { name: "PostgreSQL", category: "database", level: 78, icon: "🐘", desc: "Relational database, relational schema, data integrity" },

  // TOOLS & ENGINEERING
  { name: "Git & GitHub", category: "tools", level: 88, icon: "🐙", desc: "Version control, branching workflows, PR review" },
  { name: "Python", category: "tools", level: 76, icon: "🟨", desc: "Data Structures and Algorithms" },
  { name: "Computer Systems & Hardware", category: "tools", level: 85, icon: "💻", desc: "Embedded logic, digital design, computer architecture" }
];

const Skills = ({ theme }) => {
  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills = activeTab === "all"
    ? skillsData
    : skillsData.filter((skill) => skill.category === activeTab);

  return (
    <section id="services" className={`skills-section ${theme}`}>
      <div className="skills-container">
        {/* SECTION TITLE */}
        <div className="section-title-wrap">
          <span className="section-subtitle">MY TECHNICAL TOOLKIT</span>
        <h2 className="section-title" >MY SKILLS</h2>
          <div className="section-line"></div>
        </div>

        {/* CATEGORY TABS */}
        <div className="skills-tabs">
          {skillCategories.map((tab) => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? "active" : ""} ${theme}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <TabIcon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* SKILLS CARDS GRID */}
        <div className="skills-grid">
          {filteredSkills.map((skill, index) => (
            <div key={index} className="skill-card">
              <div className="skill-card-header">
                <div className="skill-title-group">
                  <span className="skill-emoji-icon">{skill.icon}</span>
                  <h3 className={`skill-name ${theme}`}>{skill.name}</h3>
                </div>
                <span className="skill-percentage">{skill.level}%</span>
              </div>

              <p className="skill-desc">{skill.desc}</p>

              {/* PROFICIENCY BAR */}
              <div className="skill-bar-track">
                <div
                  className="skill-bar-fill"
                  style={{ width: `${skill.level}%` }}
                >
                  <span className="fill-glow"></span>
                </div>
              </div>

              <div className="skill-card-footer">
                <CheckCircle size={14} className="check-icon" />
                <span className="skill-cat-tag">{skill.category.toUpperCase()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
