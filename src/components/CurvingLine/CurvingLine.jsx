import React, { useEffect, useRef, useState } from 'react';
import './CurvingLine.css';

export default function CurvingLine({
  pathD = "M 20,100 C 120,10 220,190 340,100 C 460,10 560,190 680,100",
  viewBox = "0 0 700 200",
  strokeColor = "#6366f1",
  strokeWidth = 4,
  duration = 3.5,
  className = "",
}) {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [pathLength, setPathLength] = useState(0);

  // Measure the exact length of the SVG path on mount/change
  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, [pathD]);

  // Trigger animation when the component enters the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 } // Starts when 25% of the component is visible
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`curving-line-wrapper ${className}`}>
      <svg
        viewBox={viewBox}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="curving-line-svg"
        aria-hidden="true"
      >
        {/* Optional subtle background track */}
        <path
          d={pathD}
          stroke={strokeColor}
          strokeOpacity="0.15"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Animated tracing path */}
        <path
          ref={pathRef}
          d={pathD}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className={inView && pathLength > 0 ? 'is-tracing' : ''}
          style={{
            '--path-length': pathLength,
            '--duration': `${duration}s`,
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength,
          }}
        />
      </svg>
    </div>
  );
}