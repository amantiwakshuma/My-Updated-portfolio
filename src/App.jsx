import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/skills/Skills";
import Stats from "./components/Stats/Stats";
import Gallery from "./components/Gallery/Gallery";
import Certifications from "./components/Certifications/Certifications";
import Testimonials from "./components/Testimonials/Testimonials";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

const App = () => {
  const current_theme = localStorage.getItem('current_theme');
  const [theme, setTheme] = useState(current_theme ? current_theme : 'dark');

  useEffect(() => {
    localStorage.setItem('current_theme', theme);
  }, [theme]);

  return (
    <div className={`${theme} app`}>
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero theme={theme} setTheme={setTheme} />
      <About theme={theme} setTheme={setTheme} />
      <Skills theme={theme} setTheme={setTheme} />
      <Stats theme={theme} setTheme={setTheme} />
      <Gallery theme={theme} setTheme={setTheme} />
      <Certifications theme={theme} setTheme={setTheme} />
      <Testimonials theme={theme} setTheme={setTheme} />
      <Contact theme={theme} setTheme={setTheme} />
      <Footer theme={theme} setTheme={setTheme} />
    </div>
  );
};

export default App;
