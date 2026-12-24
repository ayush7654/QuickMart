
import React, { useState, useRef } from "react";
import "./ScrollImageTransition.css";


const SITE_CREDITS = [
  'Browse millions of products.',
'Stay ahead with latest trends.',
'Find the best prices.',
'Buy from hottest brands.'
]



export default function ScrollImageTransition({ images = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(null);
  const [direction, setDirection] = useState("next");

  const isAnimating = useRef(false);

  const changeImage = (dir) => {
    if (isAnimating.current || images.length < 2) return;

    isAnimating.current = true;

    const newIndex =
      (activeIndex + (dir === "next" ? 1 : -1) + images.length) %
      images.length;

    setDirection(dir);
    setNextIndex(newIndex);
  };

  const finishTransition = () => {
    if (nextIndex === null) return;

    setActiveIndex(nextIndex);
    setNextIndex(null);
    isAnimating.current = false;
  };

  const handleWheel = (e) => {
    if (Math.abs(e.deltaY) < 20) return;

    e.preventDefault();

    changeImage(e.deltaY > 0 ? "next" : "prev");
  };

  if (!images.length) return null;

  return (
    <div className="scroll-transition-wrapper">

      <div
        className="scroll-transition-stage"
      
      >
        {/* Current image */}
        <div
          className={`scroll-transition-image current-image ${
            nextIndex !== null ? `exit-${direction}` : ""
          }`}
        >
          <img src={images[activeIndex]} alt="Current image" />
        </div>

        {/* Incoming image */}
        {nextIndex !== null && (
          <div
            className={`scroll-transition-image incoming-image enter-${direction}`}
            onAnimationEnd={finishTransition}
          >
            <img src={images[nextIndex]} alt="Next image" />
          </div>
        )}

      </div>

    <div className="ScrollImage_content">
      {SITE_CREDITS[activeIndex]}
    </div>

      {/* Navigation */}
      <div className="scroll-transition-controls">

        <button
          className="transition-prev"
          onClick={() => changeImage("prev")}
          disabled={images.length < 2 || nextIndex !== null}
          aria-label="Previous image"
        >
          ↑
        </button>

        <span className="transition-counter">
          {String(activeIndex + 1).padStart(2, "0")}
          <span> / </span>
          {String(images.length).padStart(2, "0")}
        </span>

        <button
          className="transition-next"
          onClick={() => changeImage("next")}
          disabled={images.length < 2 || nextIndex !== null}
          aria-label="Next image"
        >
          ↓
        </button>

      </div>

    </div>
  );
}
