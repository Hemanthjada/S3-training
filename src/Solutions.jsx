
import React from "react";
import {
  Cloud,
  Database,
  ShieldCheck,
  Code,
  Network,
  Cpu,
  ArrowUpRight,
} from "lucide-react";

import ScrollReveal from "./ScrollReveal";
import Section3D from "./Section3D";

function Solutions({ scrollToSection }) {
  const solutions = [
    {
      icon: <Cloud />,
      title: "Cloud Solutions",
      description:
        "Modern cloud technology to support flexible and scalable business operations.",
    },
    {
      icon: <Database />,
      title: "Data Management",
      description:
        "Organize and manage business data with structured digital solutions.",
    },
    {
      icon: <ShieldCheck />,
      title: "Cyber Security",
      description:
        "Security-focused approaches to help protect digital systems and information.",
    },
    {
      icon: <Code />,
      title: "Software Development",
      description:
        "Building digital applications and software experiences for business needs.",
    },
    {
      icon: <Network />,
      title: "System Integration",
      description:
        "Connecting platforms and systems to support smoother workflows.",
    },
    {
      icon: <Cpu />,
      title: "Digital Innovation",
      description:
        "Exploring modern technologies to improve digital capabilities.",
    },
  ];

  return (
    <section id="solutions" className="section solutions">
      <div className="section-container">
        <ScrollReveal>
          <p className="section-label">WHAT WE DO</p>

          <h2 className="section-title">
            Our <span>Solutions</span>
          </h2>

          <p className="section-subtitle">
            Technology-driven capabilities for a connected digital world.
          </p>
        </ScrollReveal>

        <div className="solutions-grid">
          {solutions.map((item, index) => (
            <ScrollReveal delay={index * 0.08} key={item.title}>
              <div className="solution-card">
                <div className="solution-icon">{item.icon}</div>

                <span className="card-number">
                  0{index + 1}
                </span>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <button
                  className="text-link"
                  onClick={() => scrollToSection("contact")}
                >
                  Learn more <ArrowUpRight size={16} />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* 3D Solutions Animation */}
        <Section3D variant="solutions" className="solutions-3d" />

      </div>
    </section>
  );
}

export default Solutions;
