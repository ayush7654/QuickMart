import React, { useEffect, useRef, useState } from "react";
import "./CurvingTextStrip.css";

const RIBBON_PATH =
  "M -80 280 C 90 230, 210 155, 380 150 C 560 145, 700 225, 860 245 C 950 256, 1030 230, 1120 205";

export default function CurvingTextStrip({
  text = "Simple, nutrient-rich pet food designed for everyday vitality.",
  repeats = 6,
  durationSeconds = 24,
  revealDurationMs = 2200,
  textDelayMs = 400,
  ribbonThickness = 64,
}) {
  const wrapperRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  const repeatedText = Array.from({ length: repeats }, () => text).join("   ");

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
      { threshold: 0.6 }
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

  // Expand mask strokeWidth from 0 to full band height (+ padding so edges aren't clipped)
  const maskStrokeWidth = isVisible ? ribbonThickness + 16 : 0;

  const maskBandStyle = {
    strokeWidth: maskStrokeWidth,
    transition: `stroke-width ${revealDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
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
          <path id="green-ribbon-path" d={RIBBON_PATH} />

          <mask
            id="ribbon-center-expand-mask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1040"
            height="400"
          >
            {/* Black hides; white reveals outward from the center line of the path */}
            <rect x="0" y="0" width="1040" height="400" fill="black" />
            <use
              href="#green-ribbon-path"
              fill="none"
              stroke="white"
              strokeLinecap="butt"
              style={maskBandStyle}
            />
          </mask>
        </defs>

        <g mask="url(#ribbon-center-expand-mask)">
          <use
            href="#green-ribbon-path"
            className="curving-strip-band"
            style={{ strokeWidth: ribbonThickness }}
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
        </g>
      </svg>
    </div>
  );
}