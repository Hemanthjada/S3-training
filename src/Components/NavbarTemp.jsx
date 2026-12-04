
import React, { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

function Navbar({ scrollToSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    ["Home", "home"],
    ["About", "about"],
    ["Solutions", "solutions"],
    ["Insights", "insights"],
    ["Careers", "careers"],
    ["Contact", "contact"],
  ];

  const handleNavigation = (id) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="nav-container">
        <button
          className="logo"
          onClick={() => handleNavigation("home")}
          aria-label="Go to home"
        >
          <img src="/s3-logo.webp" alt="S3 Data Com Solutions" />
        </button>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {navigation.map(([label, id]) => (
            <button key={id} onClick={() => handleNavigation(id)}>
              {label}
            </button>
          ))}

          <button
            className="nav-contact"
            onClick={() => handleNavigation("contact")}
          >
            Talk to us <ArrowUpRight size={16} />
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
