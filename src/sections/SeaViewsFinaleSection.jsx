import React, { useEffect, useRef } from "react";
import { gsap, resolveAsset } from "../animation/gsap";
import "./SeaViewsFinaleSection.css";

export default function SeaViewsFinaleSection({ onOpenBooking }) {
  const stageRef = useRef(null);
  const bgImgRef = useRef(null);
  const curtainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(bgImgRef.current, { scale: 1.12 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1
        }
      });

      tl
        // Hold PERFECT SEA VIEWS terrace frame while gently zooming out
        .to(bgImgRef.current, { scale: 1.0, duration: 1, ease: "none" }, 0)
        // Rise the signature Deep Plum (#280919) closing curtain cleanly from bottom
        .to(curtainRef.current, { yPercent: -100, duration: 1, ease: "none" }, 0.95);
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const seaViewImg = resolveAsset("/suites/sea-view-terrace.png", [
    "/suites/sea-view-terrace.png",
    "/sea-view-terrace.png"
  ]);

  return (
    <section className="era-seaviews-stage" id="era-footer" ref={stageRef}>
      <div className="era-seaviews-bg">
        <img ref={bgImgRef} {...seaViewImg} alt="Panoramic sea view terrace at SÔJOUR" />
        <div className="era-seaviews-tint" />
      </div>

      <div className="era-seaviews-content">
        <h2 className="era-seaviews-title">
          PERFECT
          <br />
          SEA VIEWS
        </h2>
        <p className="era-seaviews-sub">From Private Rooftop Terraces</p>

        <button
          type="button"
          className="era-circle-cta on-dark"
          onClick={() => onOpenBooking?.("Select Your Suite")}
        >
          View
          <br />
          Available
          <br />
          Suites
        </button>
      </div>

      {/* Rising Deep Plum (#280919) Closing Curtain matching ERA Frame 00:41–00:42 */}
      <footer className="era-plum-curtain" ref={curtainRef}>
        <div />

        <div className="era-plum-center">
          <span className="era-star" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M12 2C12 8.5 15.5 12 22 12C15.5 12 12 15.5 12 22C12 15.5 8.5 12 2 12C8.5 12 12 8.5 12 2Z" />
            </svg>
          </span>

          <a href="tel:+234655408648" className="era-plum-phone">
            +234 <span className="italic-paren">(655)</span> 408-648
          </a>

          <p className="era-plum-address">
            Private Concierge &amp; Reservations
            <br />
            Coastal Sanctuary • Mediterranean Shore
          </p>

          <button
            type="button"
            className="era-outline-box-btn"
            style={{ borderColor: "rgba(247,245,240,0.45)", marginTop: "0.5rem" }}
            onClick={() => onOpenBooking?.("Request Private Availability")}
          >
            Reserve Your Stay ↗
          </button>
        </div>

        <div className="era-plum-footer-bar">
          <div>
            Sôjour Sanctuary
            <br />
            ©2026 All Rights Reserved
          </div>

          <div className="era-plum-footer-links">
            <a href="#era-hero">Privacy Policy</a>
            <a href="#era-hero">Terms of Use</a>
          </div>

          <div>
            Somewhere Between
            <br />
            The Sea &amp; Serenity
          </div>
        </div>
      </footer>
    </section>
  );
}
