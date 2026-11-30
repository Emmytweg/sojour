import React, { useEffect, useRef } from "react";
import { gsap, resolveAsset } from "../animation/gsap";
import "./RealLifeSection.css";

const GIANT_TITLE = "REAL-LIFE";

export default function RealLifeSection() {
  const wrapperRef = useRef(null);
  const wipeRef = useRef(null);
  const domeRef = useRef(null);
  const panoRef = useRef(null);
  const panoImgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = gsap.utils.toArray(".reallife-char", domeRef.current);
      gsap.set(chars, {
        yPercent: 110,
        rotateY: -35,
        opacity: 0
      });

      // Rising Powder-Blue Circle Wipe + 3D Character Twist Reveal
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wipeRef.current,
          start: "top top",
          end: "+=145%",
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
      ).to(
        chars,
        {
          yPercent: 0,
          rotateY: 0,
          opacity: 1,
          stagger: 0.04,
          duration: 0.55,
          ease: "power3.out"
        },
        0.35
      );

      // Full-bleed Sunlit Limestone Architecture Vertical Parallax
      gsap.fromTo(
        panoImgRef.current,
        { yPercent: -10 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: panoRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const lodgeImg = resolveAsset("/suites/sojour-lodge-exterior.png", [
    "/suites/sojour-lodge-exterior.png",
    "/sojour-lodge-exterior.png"
  ]);

  return (
    <div ref={wrapperRef}>
      {/* Scene 2A: Rising Powder-Blue (#C6D8E4) Circular Dome Wipe */}
      <section className="era-reallife-wipe" ref={wipeRef}>
        <div className="era-reallife-underlay">
          <img {...lodgeImg} alt="SÔJOUR coastal sanctuary" />
        </div>

        <div className="era-reallife-dome" ref={domeRef}>
          {/* Curved Arc Header matching "THREE REASONS TO CHOOSE ERA" */}
          <svg className="era-arc-svg" viewBox="0 0 700 150" aria-hidden="true">
            <defs>
              <path id="eraReasonArc" d="M 60,145 A 290,290 0 0,1 640,145" />
            </defs>
            <text
              fill="currentColor"
              fontSize="13.5"
              fontWeight="500"
              letterSpacing="5.5"
              fontFamily="Cormorant Garamond, Georgia, serif"
            >
              <textPath href="#eraReasonArc" startOffset="50%" textAnchor="middle">
                THREE REASONS TO CHOOSE SÔJOUR
              </textPath>
            </text>
          </svg>

          <p className="era-reallife-sub">
            A Place To Live — To
            <br />
            Return Year After Year
          </p>

          <h2 className="era-reallife-giant" aria-label={GIANT_TITLE}>
            {GIANT_TITLE.split("").map((ch, i) => (
              <span key={i} className="era-char-mask">
                <span className="era-char-inner reallife-char">{ch}</span>
              </span>
            ))}
          </h2>
        </div>
      </section>

      {/* Scene 2B: Full-Bleed Sunlit Limestone Architecture */}
      <section className="era-lodge-panorama" ref={panoRef}>
        <img ref={panoImgRef} {...lodgeImg} alt="SÔJOUR limestone facade and pool" />
        <div className="era-lodge-panorama-caption">
          <span className="era-micro">01 — The Lodge</span>
          <p>Architecture in quiet conversation with the Mediterranean shore.</p>
        </div>
      </section>
    </div>
  );
}
