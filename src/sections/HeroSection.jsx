import React, { useEffect, useRef, useState } from "react";
import { gsap, ERA_EASE, ERA_REVEAL_EASE } from "../animation/gsap";
import "./HeroSection.css";

export default function HeroSection() {
  const sectionRef = useRef(null);
  const archRef = useRef(null);
  const mediaRef = useRef(null);
  const lockupRef = useRef(null);
  const videoRef = useRef(null);

  const [mood, setMood] = useState("day"); // "day" | "night"
  const [showNote, setShowNote] = useState(true);

  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.muted = true;
      vid.play().catch(() => {});
    }

    const ctx = gsap.context(() => {
      gsap.set(mediaRef.current, { scale: 1.16 });
      gsap.set(".hero-anim-item", { y: 28, opacity: 0 });

      const tl = gsap.timeline({ delay: 0.2 });

      // 1. Expand Mediterranean Arch from bottom center to full-bleed (Exact ERA Residence intro)
      tl.to(
        archRef.current,
        {
          clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)",
          webkitClipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)",
          duration: 1.65,
          ease: ERA_EASE
        },
        0.35
      )
        // 2. Settle video scale smoothly as arch opens
        .to(
          mediaRef.current,
          {
            scale: 1,
            duration: 1.9,
            ease: ERA_EASE
          },
          0.35
        )
        // 3. Stagger headline, script word, and flanking cues in
        .to(
          ".hero-anim-item",
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.1,
            ease: ERA_REVEAL_EASE
          },
          1.15
        );

      // Scroll parallax out of Hero
      gsap.to(mediaRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleExploreSuites = () => {
    const el = document.querySelector("#era-suites-explorer");
    if (!el) return;
    if (window.__sojourLenis) {
      window.__sojourLenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="era-hero" id="era-hero" ref={sectionRef}>
      {/* Frame 1 Preloader Layer: Deep Plum #280919 + Thin Rounded Frame + Faint Script */}
      <div className="era-preloader-bg">
        <div className="era-preloader-border" />
        <div className="era-preloader-script">Sôjour</div>
      </div>

      {/* Expanding Arch Portal containing sojour-arrival.mp4 */}
      <div className="era-hero-arch" ref={archRef}>
        <div
          className={`era-hero-media ${mood === "night" ? "is-night" : ""}`}
          ref={mediaRef}
        >
          <video
            ref={videoRef}
            poster="/suites/sojour-lodge-exterior.png"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src="/videos/sojour-arrival.mp4" type="video/mp4" />
            <source src="/sojour-arrival.mp4" type="video/mp4" />
          </video>
          <div className="era-hero-sky-tint" />
        </div>

        <div className="era-hero-overlay">
          {/* Top Monumental Lockup matching ERA RESIDENCE / Estepona */}
          <div className="era-hero-lockup" ref={lockupRef}>
            <h1 className="era-hero-main-title hero-anim-item">
              SÔJOUR
              <br />
              SANCTUARY
            </h1>
            <div className="era-hero-script-word hero-anim-item">Serenity</div>
          </div>

          {/* Flanking Bar: A PLACE — [ BY DAY  BY NIGHT ] — TO RETURN TO */}
          <div className="era-hero-flank-row hero-anim-item">
            <span className="era-hero-flank-left">A Place</span>

            <div className="era-day-night-toggle" role="group" aria-label="Atmosphere lighting">
              <button
                type="button"
                className={mood === "day" ? "is-active" : ""}
                onClick={() => setMood("day")}
              >
                By Day
              </button>
              <button
                type="button"
                className={mood === "night" ? "is-active" : ""}
                onClick={() => setMood("night")}
              >
                By Night
              </button>
            </div>

            <span className="era-hero-flank-right">To Return To</span>
          </div>

          {/* Bottom Center Action */}
          <div className="era-hero-bottom hero-anim-item">
            <button
              type="button"
              className="era-explore-btn"
              onClick={handleExploreSuites}
            >
              <span>View Available Suites</span>
              <span className="era-explore-icon" aria-hidden="true">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* Signature ERA Bottom-Right Editorial Card */}
        {showNote && (
          <aside className="era-floating-note hero-anim-item" aria-label="Sanctuary note">
            <div className="era-floating-note-script">Sôjour</div>
            <p>
              An intimate coastal retreat shaped by limestone, sea breeze, and unhurried days.
            </p>
            <div className="era-floating-note-actions">
              <button type="button" onClick={() => setShowNote(false)}>
                Enter
              </button>
              <button type="button" onClick={() => setShowNote(false)}>
                Close
              </button>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
