import React, { useState } from "react";
import "./BookingModal.css";

export default function BookingModal({ isOpen, title, onClose }) {
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setSent(false);
    onClose?.();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div
      className="era-modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="era-modal-card">
        <button
          type="button"
          className="era-modal-close"
          onClick={handleClose}
          aria-label="Close"
        >
          ✕
        </button>

        <span className="era-micro">Sôjour Private Concierge</span>
        <h3>{sent ? "Request Received" : title || "Reserve Your Stay"}</h3>
        <p>
          {sent
            ? "Thank you. Our private concierge will respond within 24 hours with bespoke suite availability."
            : "Share your preferred dates and suite, and our hosts will tailor a quiet Mediterranean stay around your rhythm."}
        </p>

        {!sent && (
          <form className="era-modal-form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <select defaultValue="The Sea View Suite">
              <option>The Sea View Suite</option>
              <option>The Garden Suite</option>
              <option>The Signature Suite</option>
            </select>
            <button type="submit" className="era-modal-submit">
              Confirm Private Inquiry ↗
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
