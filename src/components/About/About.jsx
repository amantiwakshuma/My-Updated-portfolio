


import React from "react";
import './About.css';
import profile_img from '../../assets/ofiikoo.png';

const About = ({theme, setTheme}) => {
  return (
    <div id="about" className="about auto-show">
      <div className="about-title">
        <h1>ABOUT ME</h1>
      </div>
      
      <div className="about-sections">
        <div className="about-right">
          <div  className={`about-para ${theme}`}>
            <p>
              I'm Amanti Wakshuma, a 4th-year Electrical and Computer Engineering 
              (Computer Stream) student at Addis Ababa University and a junior 
              front-end developer.
            </p>
            <p>
              I build clean, responsive, and user-focused web applications using 
              HTML, CSS, JavaScript, and React.js. I'm motivated to apply my skills 
              in internships, freelance projects, or entry-level roles while 
              continuing to grow as a developer and contribute to real-world products.
            </p>
          </div>

          {/* Skills Section - Uncomment when ready to add */}
          {/* <div className="about-skills">
            <div className="about-skill">
              <p>HTML & CSS</p>
              <div className="skill-bar">
                <div className="skill-progress" style={{width: '90%'}}></div>
              </div>
            </div>
            <div className="about-skill">
              <p>JavaScript</p>
              <div className="skill-bar">
                <div className="skill-progress" style={{width: '75%'}}></div>
              </div>
            </div>
            <div className="about-skill">
              <p>React.js</p>
              <div className="skill-bar">
                <div className="skill-progress" style={{width: '70%'}}></div>
              </div>
            </div>
          </div> */}
        </div>

        <div className="about-left">
          <img src={profile_img} alt="Amanti Wakshuma" />
        </div>
      </div>

      {/* Achievements Section - Uncomment when ready to add */}
      {/* <div className="about-achievements">
        <div className="about-achievement">
          <h1>0.5+</h1>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <div className="about-achievement">
          <h1>10+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <div className="about-achievement">
          <h1>0</h1>
          <p>HAPPY CLIENTS</p>
        </div>
      </div> */}
    </div>
  );
};

export default About;