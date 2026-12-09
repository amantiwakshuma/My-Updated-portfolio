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
import LoadingScreen from "./components/LoadingScreen/LoadingScreen";

const App = () => {
  const current_theme = localStorage.getItem('current_theme');
  const [theme, setTheme] = useState(current_theme ? current_theme : 'dark');
  const [loaderState, setLoaderState] = useState("loading");

  useEffect(() => {
    localStorage.setItem('current_theme', theme);
  }, [theme]);

  useEffect(() => {
    const startedAt = performance.now();
    let isReady = false;
    let fallbackTimeout;
    let minimumTimeout;
    let fadeTimeout;
    let isCancelled = false;

    const revealSite = () => {
      if (isReady) return;
      isReady = true;
      window.clearTimeout(fallbackTimeout);

      document.fonts.ready.then(() => {
        if (isCancelled) return;

        const remainingTime = Math.max(0, 1000 - (performance.now() - startedAt));
        minimumTimeout = window.setTimeout(() => {
          setLoaderState("exiting");
          fadeTimeout = window.setTimeout(() => {
            if (!isCancelled) setLoaderState("hidden");
          }, 400);
        }, remainingTime);
      });
    };

    if (document.readyState === "complete") {
      revealSite();
    } else {
      window.addEventListener("load", revealSite, { once: true });
      fallbackTimeout = window.setTimeout(revealSite, 5000);
    }

    return () => {
      isCancelled = true;
      window.removeEventListener("load", revealSite);
      window.clearTimeout(fallbackTimeout);
      window.clearTimeout(minimumTimeout);
      window.clearTimeout(fadeTimeout);
    };
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const sections = document.querySelectorAll(".app > section, .app > footer");
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    sections.forEach((section) => {
      section.classList.add("scroll-reveal");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className={`${theme} app`} aria-hidden={loaderState !== "hidden"}>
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
      {loaderState !== "hidden" && (
        <LoadingScreen theme={theme} isExiting={loaderState === "exiting"} />
      )}
    </>
  );
};

export default App;
