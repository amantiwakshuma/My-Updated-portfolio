import React from "react";
import "./Footer.css";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { Code2, ArrowUp, Heart, Mail, Phone, MapPin } from "lucide-react";

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Footer = ({ theme }) => {
  return (
    <footer className={`footer-wrapper ${theme}`}>
      <div className="footer-container">
        <div className="footer-top-row">
          {/* BRAND COL */}
          <div className="footer-brand">
            <div className="brand-logo">
              <Code2 className="logo-icon" />
              <span className="logo-text">&lt;Amanti/&gt;</span>
            </div>
            <p className={`footer-tagline ${theme}`}>
              Computer Engineer & Full stack Developer. Building responsive, high-impact web and software solutions.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-nav-col">
            <h4 className={`footer-col-title ${theme}`}>Quick Navigation</h4>
            <ul className="footer-links-list">
              <li><AnchorLink href="#home" className={`footer-link ${theme}`}>Home</AnchorLink></li>
              <li><AnchorLink href="#about" className={`footer-link ${theme}`}>About Me</AnchorLink></li>
              <li><AnchorLink href="#services" className={`footer-link ${theme}`}>Skills & Tech</AnchorLink></li>
              <li><AnchorLink href="#projects" className={`footer-link ${theme}`}>Projects</AnchorLink></li>
              <li><AnchorLink href="#certifications" className={`footer-link ${theme}`}>Certifications</AnchorLink></li>
              <li><AnchorLink href="#contact" className={`footer-link ${theme}`}>Contact</AnchorLink></li>
            </ul>
          </div>

          {/* SOCIAL & CONNECT */}
          <div className="footer-social-col">
            <h4 className={`footer-col-title ${theme}`}>Connect With Me</h4>
            <div className="footer-social-btns">
              <a
                href="https://github.com/amantiwakshuma"
                target="_blank"
                rel="noopener noreferrer"
                className={`footer-social-icon ${theme}`}
                title="GitHub Profile"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href="https://linkedin.com/in/amantiwakshuma"
                target="_blank"
                rel="noopener noreferrer"
                className={`footer-social-icon ${theme}`}
                title="LinkedIn Profile"
              >
                <LinkedinIcon size={20} />
              </a>
              <a
                href="mailto:amentiwakshuma@gmail.com"
                className={`footer-social-icon ${theme}`}
                title="Email Me"
              >
                <Mail size={20} />
              </a>
            </div>

            <AnchorLink href="#home" className="scroll-top-btn" title="Back to Top">
              <ArrowUp size={18} />
              <span>Back To Top</span>
            </AnchorLink>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom-row">
          <p className={`copyright-text ${theme}`}>
            &copy; {new Date().getFullYear()} Amanti Wakshuma. Built with React.js
          </p>
          <div className="crafted-by">
            
            <span>Addis Ababa, Ethiopia</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
