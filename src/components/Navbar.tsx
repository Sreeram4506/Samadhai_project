import React, { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

const NAV_ITEMS = [
  { id: "/", label: "Home" },
  { id: "/services", label: "Services" },
  { id: "/about", label: "About" },
  { id: "/leadership", label: "Leadership" },
  { id: "/portfolio", label: "Portfolio" },
  { id: "/contact", label: "Contact" },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = useMemo(() => NAV_ITEMS, []);

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <Link to="/" className="brand-link">
            <img
              src={logo}
              alt="Samadhai Technologies logo"
              className="brand-logo"
            />
            <span className="brand-name brand-name--desktop">
              Samadhai Technologies
            </span>
            <span className="brand-name brand-name--mobile">
              SAMADHAI</span>
          </Link>
        </div>

        <button
          type="button"
          className="navbar-toggle"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((v) => !v)}
        >
          <span className="navbar-toggle-icon" aria-hidden="true">
            ☰
          </span>
        </button>

        <nav className="navbar-center" aria-label="Primary">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.id}
                  className={`nav-link ${
                    location.pathname === item.id ? "active" : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-right">
          <Link to="/contact" className="button-primary">
            Contact Us <span className="button-arrow">→</span>
          </Link>
        </div>
      </div>

      {/* Mobile dropdown (hidden on desktop via CSS) */}
      <div className={`navbar-mobile-panel ${isMenuOpen ? "open" : ""}`}>
        <ul className="nav-mobile-list" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <li key={item.id} className="nav-mobile-item">
              <Link
                to={item.id}
                className={`nav-mobile-link ${
                  location.pathname === item.id ? "active" : ""
                }`}
                onClick={handleNavClick}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};


