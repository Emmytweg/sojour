import React, { useEffect, useRef } from "react";
import { gsap, resolveAsset } from "../animation/gsap";
import "./ArchitectureMergeSection.css";

export default function ArchitectureMergeSection({ onOpenBooking }) {
  const stageRef = useRef(null);
  const stitchWrapRef = useRef(null);
  const leftHalfRef = useRef(null);
  const rightHalfRef = useRef(null);
  const scrimRef = useRef(null);
  const titleRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial staggered split state matching ERA Residence Frame 00:34
      gsap.set(leftHalfRef.current, { yPercent: 14 });
      gsap.set(rightHalfRef.current, { yPercent: -14 });
      gsap.set(titleRef.current, { y: 40, opacity: 0 });
      gsap.set(overlayRef.current, { y: 30, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top top",
          end: "+=240%",
          pin: true,
          scrub: 1
        }
      });

      tl
        // Step 1 (0 -> 0.8): Stitch the two offset vertical image halves into one seamless frame
        .to(leftHalfRef.current, { yPercent: 0, duration: 0.8, ease: "none" }, 0)
        .to(rightHalfRef.current, { yPercent: 0, duration: 0.8, ease: "none" }, 0)
        .to(stitchWrapRef.current, { gap: "0px", duration: 0.8, ease: "none" }, 0)

        // Step 2 (0.8 -> 1.6): Expand stitched frame to 100vw x 100vh full-bleed + reveal monumental ARCHITECTURE
        .to(
          stitchWrapRef.current,
          {
            width: "100vw",
            maxWidth: "100vw",
            height: "100vh",
            maxHeight: "100vh",
            duration: 0.8,
            ease: "none"
          },
          0.8
        )
        .to(scrimRef.current, { opacity: 1, duration: 0.6 }, 0.9)
        .to(titleRef.current, { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" }, 1.0)

        // Step 3 (1.7 -> 2.4): Reveal architectural copy & circular CTA over the full-bleed scene
        .to(overlayRef.current, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 1.7)
        .to({}, { duration: 0.4 }, 2.3);
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const archImg = resolveAsset("/suites/sojour-lodge-exterior.png", [
    "/suites/sojour-lodge-exterior.png",
    "/sojour-lodge-exterior.png"
  ]);

  return (
    <>
      <section className="era-arch-stage" ref={stageRef}>
        <div className="era-arch-stitch-wrap" ref={stitchWrapRef}>
          <div className="era-arch-half left" ref={leftHalfRef}>
            <img {...archImg} alt="SÔJOUR architectural facade left" />
          </div>
          <div className="era-arch-half right" ref={rightHalfRef}>
            <img {...archImg} alt="SÔJOUR architectural facade right" />
          </div>
          <div className="era-arch-dark-scrim" ref={scrimRef} />
        </div>

        <h2 className="era-arch-monumental" ref={titleRef}>
          ARCHITECTURE
        </h2>

        <div className="era-arch-editorial-overlay" ref={overlayRef}>
          <div className="era-arch-editorial-text">
            <h3>
              The architecture of Sôjour balances clean contemporary lines with Mediterranean warmth and texture
            </h3>
            <p>04 — The Retreat • Water, Wellbeing &amp; Open Air</p>
          </div>

          <button
            type="button"
            className="era-circle-cta on-dark"
            onClick={() => onOpenBooking?.("Book an Architectural Consultation")}
          >
            Book
            <br />A Call
          </button>
        </div>
      </section>

      {/* Ivory Retreat Milestone Band (Exact ERA Frame 00:38) */}
      <section className="era-milestone-band">
        <div className="era-milestone-stack">
          SEASONAL
          <br />
          SANCTUARY
          <br />
          2026
        </div>
        <div className="era-milestone-script">Retreat</div>
      </section>
    </>
  );
}
