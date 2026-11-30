import React, { useEffect, useRef } from "react";
import { gsap, resolveAsset } from "../animation/gsap";
import "./ConceptHorizontalSection.css";

const WAYPOINTS = [
  { name: "Dawn Cove", time: "05 Min" },
  { name: "Olive Groves", time: "10 Min" },
  { name: "Sôjour Sanctuary", time: "00 Min", center: true },
  { name: "Old Harbour", time: "18 Min" },
  { name: "Cape Horizon", time: "25 Min" }
];

export default function ConceptHorizontalSection() {
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const routePathRef = useRef(null);
  const botanicalRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = routePathRef.current;
      const pathLen = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: pathLen,
        strokeDashoffset: pathLen
      });

      // Horizontal 3-panel track scrubbed by vertical scroll
      gsap.to(trackRef.current, {
        xPercent: -66.6667, // 3 panels of 100vw -> shift 2 panels (-66.67%)
        ease: "none",
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top top",
          end: "+=260%",
          pin: true,
          scrub: 1
        }
      });

      // Draw coastal route SVG line as user enters Panel 3
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top+=130% top",
          end: "top+=250% top",
          scrub: 1
        }
      });

      // Subtle botanical parallax drift
      gsap.to(botanicalRef.current, {
        y: 60,
        rotation: 8,
        ease: "none",
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top bottom",
          end: "+=340%",
          scrub: true
        }
      });
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const gardenTerrace = resolveAsset("/suites/garden-terrace.png", [
    "/suites/garden-terrace.png",
    "/garden-terrace.png"
  ]);

  return (
    <section className="era-concept-stage" ref={stageRef}>
      {/* Subtle Botanical Branch Watermark */}
      <svg
        ref={botanicalRef}
        className="era-botanical-accent"
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10,10 C75,45 120,105 195,185 M65,45 C95,35 125,45 140,65 M95,85 C80,115 90,145 110,160 M135,120 C165,110 190,120 205,140"
          stroke="#C81D77"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="142" cy="66" r="14" fill="#C81D77" />
        <circle cx="112" cy="162" r="16" fill="#C81D77" />
        <circle cx="206" cy="142" r="12" fill="#C81D77" />
      </svg>

      <div className="era-concept-track" ref={trackRef}>
        {/* PANEL 1: THE CONCEPT MANIFESTO */}
        <article className="era-concept-panel">
          <div className="era-manifesto-box">
            <span className="era-micro">The Concept</span>
            <h2 className="era-manifesto-heading">
              Sôjour is an intimate coastal sanctuary of private suites, designed around privacy, wellbeing and timeless Mediterranean living
            </h2>
            <p className="era-manifesto-body">
              Inspired by the quiet rhythm of classic coastal estates, the lodge combines contemporary limestone architecture with warm natural textures, olive gardens, and unhurried hospitality.
            </p>
            <span className="era-star" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M12 2C12 8.5 15.5 12 22 12C15.5 12 12 15.5 12 22C12 15.5 8.5 12 2 12C8.5 12 12 8.5 12 2Z" />
              </svg>
            </span>
          </div>
        </article>

        {/* PANEL 2: NEW GOLDEN COAST + TALL TERRACE FRAME */}
        <article className="era-concept-panel">
          <div className="era-golden-grid">
            <div className="era-golden-stack">
              NEW
              <br />
              GOLDEN
              <br />
              COAST
            </div>

            <div className="era-golden-frame">
              <img {...gardenTerrace} alt="Sunlit private garden terrace at SÔJOUR" />
            </div>

            <div className="era-golden-side-note">
              <span className="era-micro">Mediterranean Shore</span>
              <p>
                Sheltered between terraced hills and open sea horizons, every suite opens directly to coastal light and salt air.
              </p>
            </div>
          </div>
        </article>

        {/* PANEL 3: THE COAST IS YOURS THIS YEAR + SCRUBBED SVG ROUTE */}
        <article className="era-concept-panel era-coast-panel">
          <div />
          <h3 className="era-coast-headline">
            THE COAST IS
            <span className="era-script-inline">yours</span>
            THIS YEAR
          </h3>

          <div className="era-route-wrap">
            <svg className="era-route-svg" viewBox="0 0 1100 110" preserveAspectRatio="none">
              <path
                d="M 40,65 C 180,25 280,95 450,55 C 610,18 760,92 1060,42"
                fill="none"
                stroke="rgba(28, 26, 27, 0.16)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <path
                ref={routePathRef}
                d="M 40,65 C 180,25 280,95 450,55 C 610,18 760,92 1060,42"
                fill="none"
                stroke="#1C1A1B"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <div className="era-route-stops">
              {WAYPOINTS.map((wp) => (
                <div className="era-route-stop" key={wp.name}>
                  {wp.center ? (
                    <span className="era-star" style={{ marginBottom: "0.25rem" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <path d="M12 2C12 8.5 15.5 12 22 12C15.5 12 12 15.5 12 22C12 15.5 8.5 12 2 12C8.5 12 12 8.5 12 2Z" />
                      </svg>
                    </span>
                  ) : (
                    <>
                      <strong>{wp.name}</strong>
                      <span>{wp.time}</span>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
