import React, { useState } from "react";
import { resolveAsset } from "../animation/gsap";
import "./SuitesExplorerSection.css";

const SUITES = [
  {
    id: "sea-view",
    title: "The Sea View Suite",
    bedrooms: "1 — 2",
    area: "145 — 178 M²",
    description:
      "Elevated directly above the coastline, featuring floor-to-ceiling limestone apertures, a private horizon terrace, and uninterrupted Mediterranean views.",
    views: [
      {
        label: "Overview",
        src: "/suites/sea-view-hero.png",
        fallbacks: ["/sea-view-hero.png"]
      },
      {
        label: "Bedroom",
        src: "/suites/sea-view-bedroom.png",
        fallbacks: ["/sea-view-bedroom.png"]
      },
      {
        label: "Bathroom",
        src: "/suites/sea-view-bathroom.png",
        fallbacks: ["/sea-view-bathroom.png"]
      },
      {
        label: "Terrace",
        src: "/suites/sea-view-terrace.png",
        fallbacks: ["/sea-view-terrace.png"]
      }
    ]
  },
  {
    id: "garden",
    title: "The Garden Suite",
    bedrooms: "2",
    area: "178 — 202 M²",
    description:
      "Private ground-level sanctuary with direct outdoor access to scented olive groves, shaded stone loggias, and a secluded plunge courtyard.",
    views: [
      {
        label: "Overview",
        src: "/suites/garden-terrace.png",
        fallbacks: ["/garden-terrace.png"]
      },
      {
        label: "Bedroom",
        src: "/suites/signature-bedroom.png",
        fallbacks: ["/signature-bedroom.png"]
      },
      {
        label: "Bathroom",
        src: "/suites/signature-bathroom.png",
        fallbacks: ["/signature-bathroom.png"]
      },
      {
        label: "Terrace",
        src: "/suites/garden-terrace.png",
        fallbacks: ["/garden-terrace.png"]
      }
    ]
  },
  {
    id: "signature",
    title: "The Signature Suite",
    bedrooms: "3",
    area: "210 — 244 M²",
    description:
      "Our most expansive duplex residence offering panoramic sunset solariums, sculpted travertine baths, and private indoor-outdoor entertaining salons.",
    views: [
      {
        label: "Overview",
        src: "/suites/signature-hero.png",
        fallbacks: ["/signature-hero.png"]
      },
      {
        label: "Bedroom",
        src: "/suites/signature-bedroom.png",
        fallbacks: ["/signature-bedroom.png"]
      },
      {
        label: "Bathroom",
        src: "/suites/signature-bathroom.png",
        fallbacks: ["/signature-bathroom.png"]
      },
      {
        label: "Terrace",
        src: "/suites/signature-terrace.png",
        fallbacks: ["/signature-terrace.png"]
      }
    ]
  }
];

export default function SuitesExplorerSection({ onOpenBooking }) {
  const [activeSuiteIdx, setActiveSuiteIdx] = useState(0);
  const [activeViewIdx, setActiveViewIdx] = useState(0);

  const currentSuite = SUITES[activeSuiteIdx];
  const currentView = currentSuite.views[activeViewIdx] || currentSuite.views[0];
  const currentImgProps = resolveAsset(currentView.src, currentView.fallbacks);

  const twilightImgProps = resolveAsset("/suites/signature-terrace.png", [
    "/suites/signature-terrace.png",
    "/signature-terrace.png"
  ]);

  const handleSelectSuite = (idx) => {
    setActiveSuiteIdx(idx);
    setActiveViewIdx(0);
  };

  return (
    <>
      <section className="era-suites-section" id="era-suites-explorer">
        {/* Top Suite Tabs */}
        <div className="era-suites-top-tabs" role="tablist" aria-label="Suite residences">
          {SUITES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={activeSuiteIdx === idx}
              className={`era-suite-selector-btn ${activeSuiteIdx === idx ? "is-active" : ""}`}
              onClick={() => handleSelectSuite(idx)}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* 3-Column ERA Residence Suite Layout */}
        <div className="era-suite-inspector">
          <div className="era-suite-stats">
            <div className="era-stat-block">
              <span>Bedrooms</span>
              <strong>{currentSuite.bedrooms}</strong>
            </div>
            <div className="era-stat-block">
              <span>Area Up To</span>
              <strong>{currentSuite.area}</strong>
            </div>
          </div>

          <div className="era-suite-main-frame">
            <img
              key={`${currentSuite.id}-${activeViewIdx}`}
              {...currentImgProps}
              alt={`${currentSuite.title} — ${currentView.label}`}
            />
            <div className="era-suite-room-pills">
              {currentSuite.views.map((v, vIdx) => (
                <button
                  key={v.label}
                  type="button"
                  className={`era-room-pill ${activeViewIdx === vIdx ? "is-active" : ""}`}
                  onClick={() => setActiveViewIdx(vIdx)}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <div className="era-suite-details">
            <span className="era-micro">02 — The Suites</span>
            <p>{currentSuite.description}</p>
            <button
              type="button"
              className="era-outline-box-btn"
              onClick={() => onOpenBooking?.(`Reserve — ${currentSuite.title}`)}
            >
              Explore {currentSuite.title} ↗
            </button>
          </div>
        </div>

        {/* Centered Editorial Range Statement (Exact ERA Frame 00:27) */}
        <div className="era-suites-statement">
          <p className="era-micro">
            A Place To Live — To
            <br />
            Return Year After Year
          </p>
          <h3>
            Suites range from 145 to 244 sq.m — offering spacious single-level and duplex layouts with generous terraces and rooftop solariums
          </h3>
        </div>
      </section>

      {/* Twilight Sanctuary Pool & Amenities (Exact ERA Frame 00:28) */}
      <section className="era-twilight-showcase">
        <img {...twilightImgProps} alt="SÔJOUR twilight pool and terrace" />
        <div className="era-twilight-amenities">
          <ul>
            <li>Private Sanctuary</li>
            <li>Infinity Pool</li>
            <li>Coastal Dining</li>
            <li>Spa &amp; Retreat</li>
            <li>Olive Landscaping</li>
          </ul>
        </div>
      </section>
    </>
  );
}
