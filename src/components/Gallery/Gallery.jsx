import React, { useState } from "react";
import "./Gallery.css";
import { ExternalLink, Code, Layers, Check } from "lucide-react";

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

import website1 from "../../assets/uni.jfif";
import website2 from "../../assets/fooddelivery.png";
import healthImg from "../../assets/healthmonitoringsystem.jpg";
import ilmaImg from "../../assets/ilmamootii.jfif";
import portfolioImg from "../../assets/portfolio.png";
// import tictactoeImg from "../../assets/tictactoe.png";

const projectsData = [
  {
    id: 1,
    category: "website",
    title: "Ilma Mootii Poem Website",
    subtitle: "Android Mobile App Development",
    desc: "A feature-rich website built with smooth Android navigation, clean UI screens, attractive and user friendly reading page for Ilma Mootii poem I wrote years ago.",
    img: ilmaImg,
    tech: ["React.js", "Tailwind CSS", "HTML", ],
    demoUrl: "https://ilma-mootii-poem.vercel.app/",
    githubUrl: "https://github.com/amantiwakshuma/ilma-mootii-poem",
    featured: true
  },
   {
    id: 2,
    category: "website",
    title: "Food Delivery Web App",
    subtitle: "MERN Stack Food delivery website application",
    desc: "User friendly, responsive, secured with user authentication, developed using modern frameworks",
    img: website2,
    tech: ["React.js", "Node.js", "Express", "REST APIs", "MongoDB"],
    demoUrl: "#",
    githubUrl: "https://github.com/amantiwakshuma/food-delivery-website",
    featured: false
  },
  {
    id: 2,
    category: "system",
    title: "Embedded System Health Monitoring System",
    subtitle: "Hardware Sensors & Real-time Web Dashboard",
    desc: "A comprehensive Embedded Systems and Web health monitoring solution engineered to track real-time patient vitals, hardware sensor data streams, and emergency alerts.",
    img: healthImg,
    tech: ["Embedded System", "Java", "Arduino", "C++", "Sensors"],
    demoUrl: "#",
    githubUrl: "https://github.com/amantiwakshuma",
    featured: true
  },
  
  {
    id: 3,
    category: "website",
    title: "University Management System",
    subtitle: "Full Stack Web Application",
    desc: "Interactive Role Based Access Control web application featuring modular React components, Node js, Express, MySQL Database.",
    img: website1,
    tech: ["React.js", "Node.js", "Express.js", "Vite", "MySQL"],
    demoUrl: "https://university-management-system-v2.vercel.app/",
    githubUrl: "https://github.com/amantiwakshuma/university-management-system-v2",
    featured: false
  },
  // {
  //   id: 4,
  //   category: "website",
  //   title: "Interactive Tic-Tac-Toe Game",
  //   subtitle: "Web Game & Score Tracking",
  //   desc: "An interactive browser-based game with custom game loop logic, single-player AI mode, two-player local mode, and animated win animations.",
  //   img: tictactoeImg,
  //   tech: ["JavaScript", "HTML5", "CSS3 Animations"],
  //   demoUrl: "#",
  //   githubUrl: "https://github.com/amantiwakshuma",
  //   featured: false
  // },
  {
    id: 5,
    category: "website",
    title: "My Personal Engineering Portfolio",
    subtitle: "My Personal Portfolio Website",
    desc: "Sleek, responsive portfolio showcasing my engineering achievements, skills, projects, and direct contact forms.",
    img: portfolioImg,
    tech: ["React", "Lucide Icons", "Glassmorphism"],
    demoUrl: "#",
    githubUrl: "https://github.com/amantiwakshuma",
    featured: false
  },
 
];

const Gallery = ({ theme }) => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = activeFilter === "all"
    ? projectsData
    : projectsData.filter((proj) => proj.category === activeFilter);

  return (
    <section id="projects" className={`projects-timeline-section ${theme}`}>
      <div className="projects-container">
        {/* SECTION TITLE */}
        <div className="section-title-wrap">
          <span className="section-subtitle">PERSONAL PORTFOLIO</span>
          <h2 className="section-title">FEATURED PROJECTS</h2>
          <div className="section-line"></div>
        </div>

        {/* FILTER CATEGORY BUTTONS */}
        <div className="project-filter-bar">
          <button
            className={`filter-btn ${activeFilter === "all" ? "active" : ""} ${theme}`}
            onClick={() => setActiveFilter("all")}
          >
            All Projects ({projectsData.length})
          </button>
          <button
            className={`filter-btn ${activeFilter === "website" ? "active" : ""} ${theme}`}
            onClick={() => setActiveFilter("website")}
          >
            Web Apps
          </button>
          <button
            className={`filter-btn ${activeFilter === "mobile" ? "active" : ""} ${theme}`}
            onClick={() => setActiveFilter("mobile")}
          >
            Mobile Apps
          </button>
          <button
            className={`filter-btn ${activeFilter === "system" ? "active" : ""} ${theme}`}
            onClick={() => setActiveFilter("system")}
          >
            Systems & IoT
          </button>
        </div>

        {/* TIMELINE CONTAINER WITH CENTRAL LINE */}
        <div className="timeline-tree">
          {/* Central Vertical Line */}
          <div className="timeline-central-spine"></div>

          {filteredProjects.map((project, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={project.id}
                className={`timeline-item ${isLeft ? "item-left" : "item-right"}`}
              >
                {/* CENTER TIMELINE NODE & BRANCH CONNECTOR */}
                <div className="timeline-node">
                  <div className="node-glow-ring"></div>
                  <div className="node-core-dot"></div>
                </div>

                {/* HORIZONTAL CONNECTING LINE */}
                <div className="timeline-branch-connector"></div>

                {/* PROJECT CARD */}
                <div className={`project-timeline-card ${theme}`}>
                  {/* Image Container */}
                  <div className="card-image-wrap">
                    <img src={project.img} alt={project.title} className="card-img" />
                    <div className="card-img-overlay"></div>
                    <span className="card-cat-badge">{project.category.toUpperCase()}</span>
                  </div>

                  {/* Card Content */}
                  <div className="card-content-wrap">
                    <span className="project-subtitle-tag">{project.subtitle}</span>
                    <h3 className={`project-card-title ${theme}`}>{project.title}</h3>
                    <p className="project-card-desc">{project.desc}</p>

                    {/* Tech Stack Pills */}
                    <div className="project-tech-pills">
                      {project.tech.map((techItem, i) => (
                        <span key={i} className="tech-pill">
                          {techItem}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="project-card-actions">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-action-btn primary"
                      >
                        <ExternalLink size={16} />
                        <span>Live Preview</span>
                      </a>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`project-action-btn secondary ${theme}`}
                      >
                        <GithubIcon size={16} />
                        <span>GitHub Code</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
