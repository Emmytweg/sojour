import React, { useEffect, useRef } from "react";
import { gsap, resolveAsset } from "../animation/gsap";
import "./SpaceToBreatheDining.css";

export default function SpaceToBreatheDining({ onOpenBooking }) {
  const wrapperRef = useRef(null);
  const wipeRef = useRef(null);
  const domeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wipeRef.current,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: 1
        }
      });

      tl.fromTo(
        domeRef.current,
        {
          clipPath: "circle(0% at 50% 100%)",
          webkitClipPath: "circle(0% at 50% 100%)"
        },
        {
          clipPath: "circle(150% at 50% 100%)",
          webkitClipPath: "circle(150% at 50% 100%)",
          ease: "none",
          duration: 1
        },
        0
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const underlayImg = resolveAsset("/dining/dining-detail.png", [
    "/images/dining/dining-detail.png",
    "/images/dining-detail.png"
  ]);
  const plumImg = resolveAsset("/dining/dining-evening.png", [
    "/images/dining/dining-evening.png",
    "/images/dining-evening.png",
    "/dining-evening.png"
  ]);
  const rightFrameImg = resolveAsset("/dining/dining-terrace.png", [
    "/images/dining/dining-terrace.png",
    "/images/dining-terrace.png",
    "/dining-terrace.png"
  ]);
  const wideDiningImg = resolveAsset("/dining/dining-hero.png", [
    "/images/dining/dining-hero.png",
    "/images/dining-hero.png",
    "/dining-hero.png"
  ]);

  const miniCraft = [
    {
      label: "The Interior",
      img: resolveAsset("/dining/dining-interior.png", [
        "/images/dining/dining-interior.png",
        "/images/dining-interior.png",
        "/dining-interior.png"
      ])
    },
    {
      label: "Seasonal Table",
      img: resolveAsset("/dining/dining-cuisine-01.png", [
        "/images/dining/dining-cuisine-01.png",
        "/images/dining-cuisine-01.png",
        "/dining-cuisine-01.png"
      ])
    },
    {
      label: "Coastal Harvest",
      img: resolveAsset("/dining/dining-cuisine-02.png", [
        "/images/dining/dining-cuisine-02.png",
        "/images/dining-cuisine-02.png",
        "/dining-cuisine-02.png"
      ])
    },
    {
      label: "At The Hearth",
      img: resolveAsset("/dining/dining-chef.png", [
        "/images/dining/dining-chef.png",
        "/images/dining-chef.png",
        "/dining-chef.png"
      ])
    }
  ];

  return (
    <div ref={wrapperRef}>
      {/* Scene 5A: Rising Ivory (#F6F4EF) Dome Wipe — "THE SPACE TO Savor" */}
      <section className="era-space-wipe" ref={wipeRef}>
        <div className="era-space-wipe-underlay">
          <img {...underlayImg} alt="Mediterranean dining table detail" />
        </div>

        <div className="era-space-dome" ref={domeRef}>
          <h2 className="era-space-stack">
            THE
            <br />
            SPACE
            <br />
            TO
            <span className="era-script-word">Savor</span>
          </h2>
        </div>
      </section>

      {/* Scene 5B: Asymmetric Dining & Living Collage (Exact ERA Frames 00:31–00:33) */}
      <section className="era-dining-collage" id="era-dining">
        <div className="era-dining-intro-row">
          <div>
            <span className="era-micro">03 — Dining &amp; Hospitality</span>
            <h3>At the table, time softens.</h3>
          </div>
          <p>
            The pleasures of the Mediterranean begin with attention: to season, to texture, and to the company across the table. Come as you are — stay for the conversation.
          </p>
        </div>

        {/* Row 1: Deep Plum Block + Circular Action Ring + Tall Terrace Frame */}
        <div className="era-collage-row-1">
          <div className="era-plum-card">
            <div className="era-plum-card-img">
              <img {...plumImg} alt="Candlelit evening dining at SÔJOUR" />
            </div>
            <div className="era-plum-card-list">
              CURATED EXPERIENCES AVAILABLE:
              <br />
              — PRIVATE CANDLELIT TERRACE DINING
              <br />
              — COASTAL HARVEST &amp; SOMMELIER TASTING
              <br />
              — IN-SUITE SUNSET APERITIVO
            </div>
          </div>

          <div className="era-collage-center-cta">
            <button
              type="button"
              className="era-circle-cta"
              onClick={() => onOpenBooking?.("Reserve Private Dining")}
            >
              Reserve
              <br />
              A Table
            </button>
          </div>

          <div className="era-collage-right-frame">
            <img {...rightFrameImg} alt="Sunlit dining terrace overlooking the sea" />
          </div>
        </div>

        {/* Row 2: Wide Dining Salon + 4-Card Culinary Detail Grid */}
        <div className="era-collage-row-2">
          <div className="era-wide-dining-frame">
            <img {...wideDiningImg} alt="SÔJOUR main dining room" />
          </div>

          <div className="era-culinary-mini-grid">
            {miniCraft.map((item) => (
              <div className="era-culinary-mini-card" key={item.label}>
                <div className="thumb">
                  <img {...item.img} alt={item.label} />
                </div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
