import React, { useEffect, useRef, useState } from "react";
import "./CurvingTextStrip.css";

const RIBBON_PATH =
  "M -80 280 C 90 230, 210 155, 380 150 C 560 145, 700 225, 860 245 C 950 256, 1030 230, 1120 205";

export default function CurvingTextStrip({
  text = "Simple, nutrient-rich pet food designed for everyday vitality.",
  repeats = 6,
  durationSeconds = 24,
  revealDurationMs = 4000,
  textDelayMs = 2000,
}) {
  const wrapperRef = useRef(null);
  const pathRef = useRef(null);
  const [pathLength, setPathLength] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  const repeatedText = Array.from({ length: repeats }, () => text).join("   ");

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || isVisible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.8 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const timer = window.setTimeout(() => {
      setIsRevealed(true);
    }, textDelayMs);

    return () => window.clearTimeout(timer);
  }, [isVisible, textDelayMs]);

  const bandStyle = {
    strokeDasharray: pathLength || undefined,
    strokeDashoffset: pathLength ? (isVisible ? 0 : pathLength) : undefined,
    transition: `stroke-dashoffset ${revealDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
  };

  return (
    <div
      ref={wrapperRef}
      className={`curving-strip-wrapper ${isVisible ? "is-visible" : ""}`}
      aria-hidden="true"
    >
      <svg
        className="curving-strip-svg"
        viewBox="0 0 1040 400"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <path ref={pathRef} id="green-ribbon-path" d={RIBBON_PATH} />
        </defs>

        <use
          href="#green-ribbon-path"
          className="curving-strip-band"
          style={bandStyle}
        />

        <text
          className={`curving-strip-text ${isRevealed ? "is-ready" : ""}`}
          dy="0.35em"
        >
          <textPath
            href="#green-ribbon-path"
            startOffset="-50%"
            method="align"
            spacing="auto"
          >
            {repeatedText}
            {isRevealed && (
              <animate
                attributeName="startOffset"
                from="-50%"
                to="0%"
                dur={`${durationSeconds}s`}
                repeatCount="indefinite"
              />
            )}
          </textPath>
        </text>
      </svg>
    </div>
  );
}