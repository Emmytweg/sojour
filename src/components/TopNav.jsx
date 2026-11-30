import React from "react";
import "./TopNav.css";

export default function TopNav({ isDarkInk, onOpenBooking }) {
  const scrollToSection = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (window.__sojourLenis) {
      window.__sojourLenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`era-top-actions ${isDarkInk ? "is-dark-ink" : ""}`}
      aria-label="Primary actions"
    >
      <button
        type="button"
        className="era-primary-action"
        onClick={() => scrollToSection("#era-suites-explorer")}
      >
        Select
        <br />
        A Suite
      </button>

      <div className="era-secondary-actions">
        <button type="button" onClick={() => onOpenBooking?.("Book a Private Call")}>
          Book A Call
        </button>
        <button type="button" onClick={() => scrollToSection("#era-footer")}>
          Contact
        </button>
      </div>
    </nav>
  );
}
