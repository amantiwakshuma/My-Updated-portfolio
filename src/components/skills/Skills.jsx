
import React from "react";
import './Skills.css';

const Skills = ({ theme, setTheme }) => {
  const code_icon = "</>";
  
  return (
    <section id="services" className="services auto-show">
      <div className="services-container">
        <div className="skills-main-title">
          <h1>My Skills</h1>
        </div>

        <div className="skills-container">
          <div className={`skills ${theme}`}>
            <p>{code_icon}</p>
            <h2 className={`skills-title ${theme}`}>Frontend</h2>
            <div className="skills-images">
              <p>HTML</p>
              <p>CSS</p>
              <p>JavaScript</p>
              <p>React.js</p>
            </div>
          </div>

          <div className={`skills ${theme}`}>
            <p>{code_icon}</p>
            <h2 className={`skills-title ${theme}`}>Backend</h2>
            <div className="skills-images">
              <p>Node.js</p>
              <p>Java</p>
              <p>Express.js</p>
            </div>
          </div>

          <div className={`skills ${theme}`}>
            <p>{code_icon}</p>
            <h2 className={`skills-title ${theme}`}>Databases</h2>
            <div className="skills-images">
              <p>MySQL</p>
              <p>MongoDB</p>
              <p>PostgreSQL</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;