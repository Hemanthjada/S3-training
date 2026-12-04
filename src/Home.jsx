
import React from "react";
import {
  ArrowUpRight,
  MoveDown,
} from "lucide-react";

import DigitalGlobe from "./DigitalGlobe";
import FloatingObjects from "./FloatingObjects";
import NetworkBackground from "./NetworkBackground";
import DownwardObjects from "./DownwardObjects";
import ScrollReveal from "./ScrollReveal";

function Home({ scrollToSection }) {
  return (
    <section className="hero" id="home">

      {/* Animated Network Background */}
      <NetworkBackground />

      {/* Background Effects */}
      <div className="hero-background" />
      <div className="hero-glow" />
      <div className="hero-glow hero-glow-two" />

      {/* Main Hero Content */}
      <div className="hero-content">
        <ScrollReveal>
          <p className="eyebrow">
            <span className="status-dot"></span>
            CONNECTING IDEAS THROUGH TECHNOLOGY
          </p>

          <h1 className="hero-main-title">
            S3 DATA COM
            <br />
            <span>SOLUTIONS</span>
          </h1>

          <p className="hero-tagline">
            CONNECT. INTEGRATE. TRANSFORM.
          </p>

          <p className="hero-description">
            Connecting technology, people and possibilities
            through innovative digital solutions.
          </p>

          {/* Hero Buttons */}
          <div className="hero-buttons">

            <button
              className="primary-button"
              onClick={() => scrollToSection("about")}
            >
              Explore More
              <ArrowUpRight size={18} />
            </button>

            <button
              className="secondary-button"
              onClick={() => scrollToSection("solutions")}
            >
              Our Solutions
            </button>

          </div>
        </ScrollReveal>
      </div>

      {/* Existing 3D Globe */}
      <div className="hero-visual">
        <DigitalGlobe />
      </div>

      {/* Floating 3D Objects Around Globe */}
      <FloatingObjects />

      {/* Downward 3D Animation Area */}
      <div className="downward-area">

        {/* Different Rotating 3D Objects */}
        <DownwardObjects />

        {/* Animated Scroll Down Button */}
        <button
          className="scroll-down"
          onClick={() => scrollToSection("about")}
        >
          <MoveDown size={17} />
          <span>Scroll to Explore</span>
        </button>

      </div>

      {/* Bottom Labels */}
      <div className="hero-bottom-label">
        <span>INNOVATION</span>
        <span>TECHNOLOGY</span>
        <span>CONNECTIVITY</span>
      </div>

    </section>
  );
}

export default Home;
