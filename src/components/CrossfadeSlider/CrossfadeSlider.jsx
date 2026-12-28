import { Children, useEffect, useLayoutEffect, useRef, useState } from "react";
import "./CrossfadeSlider.css";
import CarouselNav from "../CarouselNav/CarouselNav";
import { signInWithEmailAndPassword } from 'firebase/auth';

const AUTOPLAY_DELAY = 4000; // ms each slide rests after its fade
const FADE_DURATION = 1400; // ms

// Each <span> is one line, so move the words between spans to change the break
const SITE_FEATURES = [
  <>
    <span>Everything you need,</span>
    <span>thoughtfully gathered</span>
    <span>in one place.</span>
  </>,
  <>
    <span>Exceptional value</span>
    <span>on the things you</span>
    <span>reach for every day.</span>
  </>,
  <>
    <span>The names you trust,</span>
    <span>alongside discoveries</span>
    <span>you have yet to make.</span>
  </>,
  <>



  
    <span>Refine living signInWithEmailAndPassword</span>
{/*     <span>to something new,</span>
    <span>for every you.</span> */}
  </>,
];

// Text reveal timing (ms)
const TEXT_DELAY = 200;
const TEXT_DURATION = 1600; // higher is slower
const LINE_STAGGER = 50; // wait between one line and the next
const WORD_STAGGER = 50; // wait between words in a line

// Words rise one after another, and each line starts a little after the one above
function RevealText({ text }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animations = [...ref.current.querySelectorAll("[data-word]")].map((word) =>
      word.animate([{ transform: "translateY(130%)" }, { transform: "translateY(0)" }], {
        duration: TEXT_DURATION,
        delay:
          TEXT_DELAY +
          Number(word.dataset.line) * LINE_STAGGER +
          Number(word.dataset.index) * WORD_STAGGER,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      })
    );
    return () => animations.forEach((a) => a.cancel());
  }, []);

  return (
    <h2 ref={ref} className="fade__title">
      {Children.map(text.props.children, (line, lineIndex) => (
        <span className="fade__line">
          {line.props.children.split(" ").map((word, wordIndex) => (
            <span key={wordIndex}>
              <span className="fade__word-mask">
                <span data-word data-line={lineIndex} data-index={wordIndex} className="fade__word">
                  {word}
                </span>
              </span>{" "}
            </span>
          ))}
        </span>
      ))}
    </h2>
  );
}

export default function CrossfadeSlider({ images, texts = SITE_FEATURES, height = "100vh" }) {
  const [{ current, previous }, setSlide] = useState({ current: 0, previous: null });

  // Preload so a fade never reveals a half-loaded image
  useEffect(() => {
    images.forEach((src) => {
      new Image().src = src;
    });
  }, [images]);

  useEffect(() => {
    if (current >= images.length - 1) return; // stop at the last slide
    const timer = setTimeout(
      () => setSlide({ current: (current + 1) % images.length, previous: current }),
      FADE_DURATION + AUTOPLAY_DELAY
    );
    return () => clearTimeout(timer);
  }, [current, images.length]);

  return (
    <div
      role="region"
      aria-label="Image slider"
      className="fade"
      style={{ height, "--fade-duration": `${FADE_DURATION}ms` }}
    >
      {[previous, current]
        .filter((i) => i !== null)
        .map((i) => (
          <img
            key={i}
            src={images[i]}
            alt=""
            className={`fade__image${i === current && previous !== null ? " fade__image--in" : ""}`}
          />
        ))}
      <div className="fade__tint" />
      <div className="fade__content">
        <RevealText key={current} text={texts[current % texts.length]} />
    
      </div>
    </div>
  );
}