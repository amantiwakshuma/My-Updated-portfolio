import React from "react";
import "./Stats.css";
import { FolderCheck, Award, Terminal, GraduationCap, CheckCircle } from "lucide-react";

const statsData = [
  {
    id: 1,
    number: "7+",
    label: "PROJECTS COMPLETED",
    description: "Web applications, mobile software, and IoT system projects",
    icon: FolderCheck,
    color: "#ff1867"
  },
  {
    id: 2,
    number: "2+",
    label: "YEARS CODING EXPERIENCE",
    description: "Hands-on engineering, web app projects, and problem solving",
    icon: Award,
    color: "#e13cf0"
  },
  {
    id: 3,
    number: "10+",
    label: "TECH STACKS MASTERED",
    description: "React, JS, Node, Express, Python, Java, C++, MySQL, Git",
    icon: Terminal,
    color: "#00d2ff"
  },
  {
    id: 4,
    number: "5th Year",
    label: "COMPUTER ENGINEERING @ AAU",
    description: "Electrical and Computer Engineering at Addis Ababa University",
    icon: GraduationCap,
    color: "#ff9100"
  },
  {
    id: 5,
    number: "100%",
    label: "COMMITMENT TO QUALITY",
    description: "Dedicated to clean code, responsive layouts, and performance",
    icon: CheckCircle,
    color: "#00e676"
  }
];

const Stats = ({ theme }) => {
  return (
    <section id="stats" className={`stats-section ${theme}`}>
      <div className="stats-container">
        <div className="stats-header">
          <span className="stats-subtitle">MILESTONES & IMPACT</span>
          <h2 className="stats-title">EXPERIENCE & OVERVIEW</h2>
          <div className="stats-line"></div>
        </div>

        <div className="stats-grid">
          {statsData.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div key={stat.id} className="stat-card">
                <div className="stat-icon-wrapper" style={{ borderColor: stat.color, color: stat.color }}>
                  <IconComponent size={28} />
                </div>
                <div className="stat-body">
                  <h3 className="stat-number" style={{ color: stat.color }}>{stat.number}</h3>
                  <h4 className={`stat-label ${theme}`}>{stat.label}</h4>
                  <p className="stat-desc">{stat.description}</p>
                </div>
                <div className="stat-glow" style={{ background: stat.color }}></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
