import { useEffect, useRef } from "react";
import "./ScrollCreamJar.css";

export function ScrollCreamJar() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frameId = null;

    const updateProgress = () => {
      const rect = container.getBoundingClientRect();
      const scrollableDistance = container.offsetHeight - window.innerHeight;

      if (scrollableDistance <= 0) return;

      const rawProgress = -rect.top / scrollableDistance;
      const clampedProgress = Math.min(Math.max(rawProgress, 0), 1);
      const lidProgress = Math.min(clampedProgress / 0.65, 1);

      container.style.setProperty("--lid-progress", lidProgress.toFixed(4));
    };

    const handleScroll = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="jar-scroll-track">
      <div className="jar-sticky-stage">
        <svg viewBox="0 0 320 320" className="jar-svg" fill="none">
          {/* Ground contact shadow outline */}
          <ellipse
            cx="160"
            cy="272"
            
            rx="92"
            ry="14"
            stroke="#16181d"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Jar base */}
          <g className="jar-base">
            {/* Main jar body */}
            <path
              d="M 74 146 C 74 134, 246 134, 246 146 L 246 248 C 246 260, 234 268, 218 268 L 102 268 C 86 268, 74 260, 74 248 Z"
              fill="#ffffff00"
              stroke="#16181d"
              strokeWidth="2"
            />

            {/* Thick base foot line */}
            <path
              d="M 76 244 C 115 253, 205 253, 244 244"
              stroke="#16181d"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Label band outline */}
            <rect
              x="92"
              y="174"
              width="136"
              height="52"
              rx="6"
              fill="#ffffff00"
              stroke="#16181d"
              strokeWidth="1.5"
            />
            <line
              x1="126"
              y1="192"
              x2="194"
              y2="192"
              stroke="#16181d"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="138"
              y1="204"
              x2="182"
              y2="204"
              stroke="#16181d"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <line
              x1="146"
              y1="214"
              x2="174"
              y2="214"
              stroke="#16181d"
              strokeWidth="1"
              strokeLinecap="round"
            />

       
       

            {/* Neck & screw threads revealed as lid lifts */}
            <ellipse
              cx="160"
              cy="138"
              rx="76"
              ry="14"
              fill="#ffffff00"
              stroke="#16181d"
              strokeWidth="1.8"
            />
            <path
              d="M 88 134 C 125 143, 195 143, 232 134"
              stroke="#16181d"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M 90 141 C 126 150, 194 150, 230 141"
              stroke="#16181d"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* Dark interior with white pointy cream peak */}
            <g className="jar-cream">
              {/* Dark recessed well */}
              <ellipse
                cx="160"
                cy="134"
                rx="66"
                ry="12"
                fill="#16181d00"
                stroke="#16181d"
                strokeWidth="1.5"
              />

              {/* White cream mound & pointed tip */}
              <path
                d="M 114 136 C 124 125, 144 123, 162 126 C 172 121, 180 112, 184 103 C 188 112, 196 122, 206 135 C 184 141, 136 141, 114 136 Z"
                fill="#ffffff00"
                stroke="#16181d"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* Inner fold line on the cream peak */}
              <path
                d="M 162 126 C 170 124, 178 127, 186 135"
                stroke="#16181d"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Lid group animated by --lid-progress */}
          <g className="jar-lid">
            {/* Inner skirt of lid */}
            <path
              d="M 72 104 C 72 115, 248 115, 248 104 L 248 124 C 248 135, 72 135, 72 124 Z"
              fill="#ffffff00"
              stroke="#16181d"
              strokeWidth="1.8"
            />

            {/* Trim ring line */}
            <path
              d="M 72 121 C 115 130, 205 130, 248 121"
              stroke="#16181d"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Main lid body */}
            <path
              d="M 68 84 C 68 72, 252 72, 252 84 L 252 106 C 252 117, 68 117, 68 106 Z"
              fill="#ffffff00"
              stroke="#16181d"
              strokeWidth="2"
            />

            {/* Top bevel surface of lid */}
            <ellipse
              cx="160"
              cy="83"
              rx="92"
              ry="15"
              fill="#ffffff00"
              stroke="#16181d"
              strokeWidth="1.8"
            />

            {/* Top highlight arc */}
            <path
              d="M 96 79 C 130 72, 190 72, 224 79"
              stroke="#16181d"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}