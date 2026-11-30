import React, { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../animation/gsap";
import "./LeftRail.css";

export default function LeftRail({ isDarkInk }) {
  const sealRef = useRef(null);
  const fillRef = useRef(null);
  const [percent, setPercent] = useState("00");

  useEffect(() => {
    const rotTween = gsap.to(sealRef.current, {
      rotation: 360,
      duration: 22,
      repeat: -1,
      ease: "none"
    });

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const val = Math.min(100, Math.max(0, Math.round(self.progress * 100)));
        setPercent(String(val).padStart(2, "0"));
        if (fillRef.current) {
          gsap.set(fillRef.current, { scaleY: self.progress });
        }
      }
    });

    return () => {
      rotTween.kill();
      st.kill();
    };
  }, []);

  const scrollToTop = () => {
    if (window.__sojourLenis) {
      window.__sojourLenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <aside
      className={`era-left-rail ${isDarkInk ? "is-dark-ink" : ""}`}
      aria-label="Page scroll indicator"
    >
      <div
        className="era-seal-wrap"
        onClick={scrollToTop}
        title="SÔJOUR — Return to top"
      >
        <svg className="era-seal-svg" ref={sealRef} viewBox="0 0 100 100">
          <defs>
            <path
              id="eraSealCircle"
              d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
            />
          </defs>
          <text
            fill="currentColor"
            fontSize="7.4"
            letterSpacing="3.2"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            <textPath href="#eraSealCircle">
              SÔJOUR • SANCTUARY • SÔJOUR •
            </textPath>
          </text>
        </svg>
        <span className="era-seal-center" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M12 2C12 8.5 15.5 12 22 12C15.5 12 12 15.5 12 22C12 15.5 8.5 12 2 12C8.5 12 12 8.5 12 2Z" />
          </svg>
        </span>
      </div>

      <div className="era-rail-track">
        <div className="era-rail-line">
          <div className="era-rail-line-fill" ref={fillRef} />
        </div>
        <span className="era-rail-percent">{percent}</span>
      </div>

      <span className="era-rail-scroll-label">Scroll</span>
    </aside>
  );
}
