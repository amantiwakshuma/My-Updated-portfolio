

import React from "react";
import "./Hero.css";
import profile_img from "../../assets/myphoto4.png";
import AnchorLink from "react-anchor-link-smooth-scroll";
import resume from "../../assets/resume_updated.pdf";

const Hero = ({ theme, setTheme }) => {
  return (
    <div id="home" className="hero">
      {/* Profile Image */}
      {/* <img src={profile_img} alt="Profile" className="profile-image" /> */}

      {/* Hero Title with HTML tags */}
      <div className="hero-title">
        <span>&lt;span&gt;</span>
        <span className={`hello-world ${theme}`}>Hello World</span>
        <span>&lt;/span&gt;</span>
      </div>

      {/* Typing Animation Section */}
      <h1 className={`typing ${theme}`}>
        <span style={{ color: '#ff4500', background: 'none', WebkitTextFillColor: '#ff4500' , fontWeight:'500'}}>Hello, I'm Amanti</span>
        <ol>
          <li><span> Frontend Developer</span></li>
          <li><span>Computer Engineer</span></li>
        </ol>
      </h1>

      {/* Description Paragraph */}
      <p>
        Driven by <span>curiosity</span> and a love for problem-solving, I'm motivated to
        understand how complex systems work and turn ideas into meaningful,
        real-world <span>solutions</span>. I enjoy learning continuously, improving my
        <span> skills</span>, and building things that are both functional and impactful. My
        goal is to grow through challenges, contribute to innovative projects,
        and create solutions that make a positive difference.
      </p>

      {/* Action Buttons */}
      <div className="hero-action">
        

        <button className={`hero-resume ${theme}`}>
          <span>
            <a href={resume} download className={`${theme}`}>
              My Resume
            </a>
          </span>
          <i></i>
        </button>
      </div>
    </div>
  );
};

export default Hero;
