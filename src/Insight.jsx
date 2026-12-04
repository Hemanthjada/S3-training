
import React from "react";
import { ArrowUpRight } from "lucide-react";

import ScrollReveal from "./ScrollReveal";
import Section3D from "./Section3D";

function Insights({ scrollToSection }) {
  const insights = [
    {
      category: "TECHNOLOGY",
      title: "Building a Connected Digital Future",
      description:
        "Discover how connected technologies can support modern businesses.",
    },
    {
      category: "INNOVATION",
      title: "The Role of Innovation in Business",
      description:
        "Explore how new ideas and digital approaches create opportunities.",
    },
    {
      category: "DIGITAL TRANSFORMATION",
      title: "Adapting to a Changing Digital World",
      description:
        "Understand the importance of evolving with technology.",
    },
  ];

  return (
    <section id="insights" className="section insights">
      <div className="section-container">
        <ScrollReveal>
          <p className="section-label">LATEST THINKING</p>

          <h2 className="section-title">
            Insights & <span>Perspectives</span>
          </h2>

          <p className="section-subtitle">
            Ideas, perspectives and developments shaping the digital world.
          </p>
        </ScrollReveal>

        <div className="insights-grid">
          {insights.map((item, index) => (
            <ScrollReveal delay={index * 0.12} key={item.title}>
              <article className="insight-card">
                <div className="insight-top">
                  <span>{item.category}</span>
                  <ArrowUpRight />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <button
                  className="text-link"
                  onClick={() => scrollToSection("contact")}
                >
                  Read more <ArrowUpRight size={16} />
                </button>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* 3D Insights Animation */}
        <Section3D variant="insights" className="insights-3d" />

      </div>
    </section>
  );
}

export default Insights;
