import React from "react";
import "./App.css";

import Navbar from "./Components/NavbarTemp";
import Footer from "./Components/Footer";

import Home from "./Home";
import About from "./About";
import Stats from "./Stats";
import Solutions from "./Solutions";
import Insights from "./Insight";
import Careers from "./Careers";
import Contact from "./Contact";

import CustomCursor from "./CustomCursor";
import ScrollProgress from "./ScrollProgress";
import CuteRobot from "./CuteRobot";

function App() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="app">
      <div className="site-content">
        <ScrollProgress />

        <CustomCursor />

        <Navbar scrollToSection={scrollToSection} />

        <main>
          <Home scrollToSection={scrollToSection} />

          <About />

          <Stats />

          <Solutions scrollToSection={scrollToSection} />

          <Insights scrollToSection={scrollToSection} />

          <Careers scrollToSection={scrollToSection} />

          <Contact />
        </main>

        <Footer scrollToSection={scrollToSection} />
      </div>

      <CuteRobot />
    </div>
  );
}

export default App;