import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import MyWork from "./components/MyWork/MyWork";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Skills from "./components/skills/Skills";
import Gallery from "./components/Gallery/Gallery";

const App = ()=>{

  const current_theme = localStorage.getItem('current_theme');

  const [theme, setTheme] = useState(current_theme? current_theme:'dark');

  useEffect(()=>{
    localStorage.setItem('current_theme', theme)

  }, [theme])


  return (
    <div className={`${theme} app`
}>
      <Navbar theme={theme} setTheme={setTheme}/>
      <Hero theme={theme} setTheme={setTheme}/>
      <About theme={theme} setTheme={setTheme}/>
      <Skills theme={theme} setTheme={setTheme}/>
      {/* <MyWork theme={theme} setTheme={setTheme}/> */}
      <Gallery/>
      <Contact theme={theme} setTheme={setTheme}/>
      <Footer theme={theme} setTheme={setTheme}/>

    </div>
  )
}

export default App