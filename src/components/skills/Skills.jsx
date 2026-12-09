import React, { useState } from "react";
import "./Skills.css";
import { BrainCircuit, Code2, Cpu, Database, Layout, Server, Wrench } from "lucide-react";
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss
} from "react-icons/si";

const skillCategories = [
  { id: "all", label: "All Skills", icon: Code2 },
  { id: "frontend", label: "Frontend", icon: Layout },
  { id: "backend", label: "Backend & APIs", icon: Server },
  { id: "database", label: "Databases", icon: Database },
  { id: "ai", label: "AI & Data", icon: BrainCircuit },
  { id: "tools", label: "Tools & Design", icon: Wrench }
];

const skillsData = [
  { name: "React", category: "frontend", icon: SiReact, color: "#61DAFB" },
  { name: "JavaScript", category: "frontend", icon: SiJavascript, color: "#F7DF1E" },
  { name: "HTML5", category: "frontend", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", category: "frontend", icon: SiCss, color: "#1572B6" },
  { name: "Tailwind CSS", category: "frontend", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", category: "backend", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express.js", category: "backend", icon: SiExpress, color: "#FFFFFF" },
  { name: "Java", category: "backend", icon: SiOpenjdk, color: "#ED8B00" },
  { name: "MySQL", category: "database", icon: SiMysql, color: "#4479A1" },
  { name: "MongoDB", category: "database", icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", category: "database", icon: SiPostgresql, color: "#4169E1" },
  { name: "Redis", category: "database", icon: SiRedis, color: "#FF4438" },
  {
    name: "Machine Learning",
    category: "ai",
    icon: BrainCircuit,
    color: "#A78BFA",
    description: "Using data to train models that identify patterns and make predictions."
  },
  { name: "Git", category: "tools", icon: SiGit, color: "#F05032" },
  { name: "GitHub", category: "tools", icon: SiGithub, color: "#FFFFFF" },
  { name: "Python", category: "tools", icon: SiPython, color: "#3776AB" },
  { name: "Docker", category: "tools", icon: SiDocker, color: "#2496ED" },
  { name: "CI/CD Pipelines", category: "tools", icon: SiGithubactions, color: "#2088FF" },
  { name: "UI/UX Design", category: "tools", icon: SiFigma, color: "#F24E1E" },
  { name: "Computer Systems", category: "tools", icon: Cpu, color: "#A78BFA" }
];

const Skills = ({ theme }) => {
  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills = activeTab === "all"
    ? skillsData
    : skillsData.filter((skill) => skill.category === activeTab);

  const renderSkillSet = (duplicate = false) => (
    <div className="skills-set" aria-hidden={duplicate || undefined}>
      {filteredSkills.map((skill) => {
        const SkillIcon = skill.icon;

        return (
          <div
            key={`${duplicate ? "duplicate-" : ""}${skill.name}`}
            className={`skill-card ${skill.description ? "skill-card-detailed" : ""}`}
            style={{ "--skill-color": skill.color }}
          >
            <span className="skill-icon">
              <SkillIcon aria-hidden="true" />
            </span>
            <span className="skill-details">
              <span className={`skill-name ${theme}`}>{skill.name}</span>
              {skill.description && (
                <span className={`skill-description ${theme}`}>{skill.description}</span>
              )}
            </span>
          </div>
        );
      })}
    </div>
  );

  return (
    <section id="services" className={`skills-section ${theme}`}>
      <div className="skills-container">
        <div className="section-title-wrap">
          <span className="section-subtitle">MY TECHNICAL TOOLKIT</span>
          <h2 className="section-title">MY SKILLS</h2>
          <div className="section-line"></div>
        </div>

        <div className="skills-tabs" aria-label="Filter skills by category">
          {skillCategories.map((tab) => {
            const TabIcon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                className={`tab-btn ${activeTab === tab.id ? "active" : ""} ${theme}`}
                aria-pressed={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                <TabIcon size={16} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="skills-marquee">
          <div className="skills-track">
            {renderSkillSet()}
            {renderSkillSet(true)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
