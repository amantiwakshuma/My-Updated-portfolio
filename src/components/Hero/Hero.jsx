import React, { useState, useEffect } from "react";
import "./Hero.css";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { ChevronLeft, ChevronRight, FileText, Send, Code, Cpu, Award } from "lucide-react";
import resume from "../../assets/resume_updated.pdf";

import heroTechLabImg from "../../assets/images/ce_hero_tech_lab_1785253905988.jpg";
import hardwareSiliconImg from "../../assets/images/ce_hardware_silicon_1785253920231.jpg";
import softwareWorkspaceImg from "../../assets/images/ce_software_workspace_1785253934842.jpg";
import ceHardwareImg from "../../assets/images/ce_hardware_circuit_1785251908285.jpg";
import ceSoftwareImg from "../../assets/images/software_code_arch_1785251922711.jpg";

const slideImages = [
  {
    url: heroTechLabImg,
    caption: "High-Tech Computer Engineering Workstation",
    tag: "Hardware & Labs"
  },
  {
    url: softwareWorkspaceImg,
    caption: "Modern Software Engineering & Full-Stack Development",
    tag: "Software Engineering"
  },
  {
    url: hardwareSiliconImg,
    caption: "Microprocessor Architecture & Embedded Hardware",
    tag: "Computer Engineering"
  },
  {
    url: ceSoftwareImg,
    caption: "React, Web & System Architecture",
    tag: "Frontend & Web"
  },
  {
    url: ceHardwareImg,
    caption: "IoT Electronics & Embedded Circuit Design",
    tag: "Embedded Systems"
  }
];

const titles = [
  "Full Stack Developer",
  "Computer Engineer",
  "AI/ML Enthusiast",
];

const Hero = ({ theme }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Typewriter state
  const [titleIndex, setTitleIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Background Slider Effect
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Typewriter Effect
  useEffect(() => {
    if (subIndex === titles[titleIndex].length + 1 && !isDeleting) {
      const timeout = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? 40 : 90
    );

    return () => clearTimeout(timeout);
  }, [subIndex, titleIndex, isDeleting]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slideImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slideImages.length) % slideImages.length);
  };

  return (
    <section
      id="home"
      className={`hero-section ${theme}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* SLIDING IMAGE BACKGROUND CAROUSEL */}
      <div className="hero-slider-bg">
        {slideImages.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? "active" : ""}`}
            style={{ backgroundImage: `url(${slide.url})` }}
          >
            <div className={`slide-overlay ${theme}`}></div>
          </div>
        ))}
      </div>

      {/* SLIDER CONTROLS & CAPTION */}
      <div className="slider-controls">
        <button className="slide-arrow prev-arrow" onClick={prevSlide} aria-label="Previous Slide">
          <ChevronLeft size={20} />
        </button>
        <div className="slide-badge-info">
          <span className="slide-tag">{slideImages[currentSlide].tag}</span>
          <span className="slide-caption">{slideImages[currentSlide].caption}</span>
        </div>
        <button className="slide-arrow next-arrow" onClick={nextSlide} aria-label="Next Slide">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* SLIDE INDICATORS */}
      <div className="slide-indicators">
        {slideImages.map((_, idx) => (
          <span
            key={idx}
            className={`indicator-dot ${idx === currentSlide ? "active" : ""}`}
            onClick={() => setCurrentSlide(idx)}
          ></span>
        ))}
      </div>

      {/* HERO CONTENT */}
      <div className="hero-content">
        <div className="hero-badge">
          <span>Computer Engineering & Emerging Technologies</span>
        </div>

        {/* Hero Code Title */}
        <div className="hero-title">
          <span className="code-tag">&lt;engineer&gt;</span>
          <span className={`hello-world ${theme}`}>Hello World</span>
          <span className="code-tag">&lt;/engineer&gt;</span>
        </div>

        {/* Dynamic Typewriter Headline */}
        <div className="hero-headline-wrap">
          <h1 className={`greeting-name ${theme}`}>Hello, I'm Amanti Wakshuma</h1>
          <div className="typewriter-container">
            <span className="typewriter-static">I am a </span>
            <span className="typewriter-text">
              {titles[titleIndex].substring(0, subIndex)}
            </span>
            <span className="typewriter-cursor">|</span>
          </div>
        </div>

        {/* Bio Paragraph */}
        {/* <p className={`hero-bio ${theme}`}>
          Driven by <span>curiosity</span> and a passion for engineering, I transform complex ideas into
          elegant, high-performance <span>web, mobile & hardware software</span>. 4th-year Computer Engineering student at Addis Ababa University.
        </p> */}

        {/* Highlight Pills */}
        <div className="hero-highlights">
          <div className="highlight-pill">
            <Cpu size={16} />
            <span>Computer Engineer @ AAU</span>
          </div>
          <div className="highlight-pill">
            <Code size={16} />
            <span>React & Full-Stack Specialist</span>
          </div>
          <div className="highlight-pill">
            <Award size={16} />
            <span>7+ Projects Delivered</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="hero-action">
          <AnchorLink href="#contact" className="hero-connect">
            <Send size={18} />
            <span>Connect With Me</span>
          </AnchorLink>

          <a href={resume} download className={`hero-resume-btn ${theme}`}>
            <FileText size={18} />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
