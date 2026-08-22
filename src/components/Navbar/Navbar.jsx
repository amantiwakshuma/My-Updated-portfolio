import React, { useState, useEffect } from "react";
import "./Navbar.css";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { Sun, Moon, Menu, X, Code2 } from "lucide-react";

const Navbar = ({ theme, setTheme }) => {
  const [menu, setMenu] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  let name = "<Amantii/>";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMode = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "stats", label: "Overview" },
    { id: "services", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "certifications", label: "Certifications" },
    { id: "testimonials", label: "Reviews" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className={`navbar-header ${isScrolled ? "scrolled" : ""} ${theme}`}>
      <div className="navbar-container">
        {/* LOGO */}
        <AnchorLink href="#home" className="logo-link" onClick={() => setMenu("home")}>
          <div className="brand-logo">
            <Code2 className="logo-icon" />
            <span className="logo-text">{name}</span>
            <span className="logo-dot"></span>
          </div>
        </AnchorLink>

        {/* DESKTOP NAV MENU */}
        <nav className="desktop-nav">
          <ul className={`nav-menu ${theme}`}>
            {navItems.map((item) => (
              <li key={item.id}>
                <AnchorLink
                  className={`anchor-link ${menu === item.id ? "active" : ""} ${theme}`}
                  offset={60}
                  href={`#${item.id}`}
                  onClick={() => setMenu(item.id)}
                >
                  <p>{item.label}</p>
                  {menu === item.id && <span className="active-glow"></span>}
                </AnchorLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* RIGHT CONTROLS */}
        <div className="nav-controls">
          <button
            onClick={toggleMode}
            className={`theme-toggle-btn desktop-theme-btn ${theme}`}
            aria-label="Toggle Theme"
            title={`Switch to ${theme === "light" ? "Dark" : "Light"} Mode`}
          >
            {theme === "light" ? (
              <Moon className="theme-icon moon-icon" />
            ) : (
              <Sun className="theme-icon sun-icon" />
            )}
          </button>

          <AnchorLink href="#contact" className="nav-cta-btn">
            <span>Hire Me</span>
          </AnchorLink>

          {/* MOBILE TOGGLE BUTTON */}
          <button
            className={`mobile-hamburger ${theme}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <div className={`mobile-drawer ${mobileOpen ? "open" : ""} ${theme}`}>
        <div className="drawer-header">
          <div className="brand-logo">
            <Code2 className="logo-icon" />
            <span className="logo-text">{name}</span>
          </div>
          <button className="close-drawer-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <X size={24} />
          </button>
        </div>

        {/* MOBILE SIDEBAR THEME TOGGLE */}
        <div className="drawer-theme-box">
          <span className="drawer-theme-title">Appearance</span>
          <button
            onClick={toggleMode}
            className={`drawer-theme-toggle-btn ${theme}`}
          >
            {theme === "light" ? (
              <>
                <Moon size={18} className="moon-icon" />
                <span>Switch to Dark Mode</span>
              </>
            ) : (
              <>
                <Sun size={18} className="sun-icon" />
                <span>Switch to Light Mode</span>
              </>
            )}
          </button>
        </div>

        <ul className="mobile-nav-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <AnchorLink
                className={`mobile-anchor-link ${theme}`}
                offset={60}
                href={`#${item.id}`}
                onClick={() => {
                  setMenu(item.id);
                  setMobileOpen(false);
                }}
              >
                {item.label}
              </AnchorLink>
            </li>
          ))}
        </ul>

        <div className="drawer-footer">
          <p className="drawer-email">amentiwakshuma@gmail.com</p>
        </div>
      </div>

      {mobileOpen && <div className="drawer-backdrop" onClick={() => setMobileOpen(false)}></div>}
    </header>
  );
};

export default Navbar;
