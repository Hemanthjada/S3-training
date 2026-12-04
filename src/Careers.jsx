
import React from "react";
import { Briefcase, ArrowUpRight } from "lucide-react";

import ScrollReveal from "./ScrollReveal";
import Section3D from "./Section3D";

function Careers({ scrollToSection }) {
  return (
    <section id="careers" className="section careers">
      <div className="section-container">
        <ScrollReveal>
          <div className="careers-content">
            <div>
              <p className="section-label">BUILD YOUR FUTURE</p>

              <h2>
                Grow with
                <br />
                <span>technology and innovation.</span>
              </h2>

              <p>
                Be part of a team that values ideas, learning,
                collaboration and new possibilities.
              </p>

              <button
                className="primary-button"
                onClick={() => scrollToSection("contact")}
              >
                Connect with us <ArrowUpRight size={18} />
              </button>
            </div>

            <div className="career-icon">
              <Briefcase size={100} strokeWidth={1} />
            </div>
          </div>
        </ScrollReveal>

        {/* 3D Careers Animation */}
        <Section3D variant="careers" className="careers-3d" />

      </div>
    </section>
  );
}

export default Careers;
