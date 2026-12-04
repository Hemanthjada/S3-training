
import React from "react";
import { ArrowUp } from "lucide-react";
import Section3D from "../Section3D";

function Footer({ scrollToSection }) {
  return (
    <footer className="footer">

      {/* Footer Heading */}
      <div className="footer-3d-heading">
        <p>THE FUTURE IS CONNECTED</p>

        <h2>
          Innovation in <span>Motion.</span>
        </h2>

        {/* 3D Animation Only in Footer */}
        <Section3D
          variant="contact"
          className="footer-3d"
        />
      </div>

      {/* Footer Content */}
      <div className="footer-content">

        <div className="footer-brand">
          <img
            src="/s3-logo.webp"
            alt="S3 Data Com Solutions"
          />

          <p>CONNECT. INTEGRATE. TRANSFORM.</p>
        </div>

        {/* Back to Top */}
        <button
          className="back-top"
          onClick={() => scrollToSection("home")}
          aria-label="Back to top"
        >
          <ArrowUp />
        </button>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} S3 Data Com Solutions.
          All rights reserved.
        </p>

        <p>CONNECT · INTEGRATE · TRANSFORM</p>
      </div>

    </footer>
  );
}

export default Footer;
