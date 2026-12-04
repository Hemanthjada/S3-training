
import React from "react";
import ScrollReveal from "./ScrollReveal";
import Section3D from "./Section3D";

function About() {
  const items = [
    {
      number: "01",
      title: "CONNECT",
      description:
        "Bringing systems, teams and technology together for better communication and collaboration.",
    },
    {
      number: "02",
      title: "INTEGRATE",
      description:
        "Combining digital platforms and processes into connected business solutions.",
    },
    {
      number: "03",
      title: "TRANSFORM",
      description:
        "Using technology and innovation to support business growth and digital change.",
    },
  ];

  return (
    <section id="about" className="section about">
      <div className="section-container">
        <ScrollReveal>
          <p className="section-label">WHO WE ARE</p>

          <div className="about-heading">
            <h2>
              Technology that
              <br />
              <span>moves businesses forward.</span>
            </h2>

            <p>
              We focus on bringing people, processes and technology
              together to create connected digital experiences.
              Our approach centers on innovation, integration
              and meaningful transformation.
            </p>
          </div>
        </ScrollReveal>

        <div className="about-cards">
          {items.map((item, index) => (
            <ScrollReveal delay={index * 0.15} key={item.number}>
              <div className="about-card">
                <span className="card-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* 3D About Animation */}
        <Section3D variant="about" className="about-3d" />

      </div>
    </section>
  );
}

export default About;
