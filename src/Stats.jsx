
import React, { useEffect, useRef, useState } from "react";
import ScrollReveal from "./ScrollReveal";

function Counter({ value, suffix = "+" }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let current = 0;
    const duration = 1600;
    const steps = 50;
    const increment = value / steps;
    const interval = duration / steps;

    const timer = setInterval(() => {
      current += increment;

      if (current >= value) {
        current = value;
        clearInterval(timer);
      }

      setCount(Math.floor(current));
    }, interval);

    return () => clearInterval(timer);
  }, [started, value]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

function Stats() {
  const items = [
    { number: 10, suffix: "+", label: "Technology Focus" },
    { number: 24, suffix: "/7", label: "Digital Connectivity" },
    { number: 100, suffix: "%", label: "Innovation Mindset" },
  ];

  return (
    <section className="stats-section">
      <div className="stats-container">
        {items.map((item, index) => (
          <ScrollReveal key={item.label} delay={index * 0.15}>
            <div className="stat-card">
              <h2>
                <Counter value={item.number} suffix={item.suffix} />
              </h2>
              <p>{item.label}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export default Stats;
