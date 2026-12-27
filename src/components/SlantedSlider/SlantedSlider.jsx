import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./SlantedSlider.css";
import CarouselNav from "../CarouselNav/CarouselNav";

// Values read from the site's inline styles in DevTools
const ROTATE = 7; // deg
const ZOOM = 0.8; // scale goes 1.8 -> 1
const SHIFT = 100 / 3; // % of width (435.667px on the recorded screen, assumed 1/3)
const LEAN = 0.25; // top corner leads the bottom by 25% of the width at the start

// Estimated from the timing of the recording
const DURATION = 1200;
const EASING = "cubic-bezier(0.16, 1, 0.3, 1)"; // exponential ease-out

// r is the distance left to travel: 1 = start, 0 = settled
const media = (r, side) =>
  `translate3d(${side * SHIFT * r}%, 0, 0) rotate(${side * ROTATE * r}deg) scale(${1 + ZOOM * r})`;

// The slanted edge is a skewed box. Its child gets the exact inverse,
// so the picture stays put while the edge moves across it.
const maskAt = (r, dir, angle) => `translateX(${dir * 100 * r}%) skewX(${-dir * angle * r}rad)`;
const revealAt = (r, dir, angle) => `skewX(${dir * angle * r}rad) translateX(${-dir * 100 * r}%)`;

const SITE_FEATURES = [
  "Browse millions of products.",
  "Get the best prices.",
  "Buy from hottest brands",
  "Stay ahead with latest trends .",
];

// Text reveal timing (ms), estimated from the first recording
const TEXT_DELAY = 200;
const LINE_STAGGER = 100;
const TEXT_DURATION = 900;

// Each line rises out of its own mask, one after another
function RevealText({ text }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = [...ref.current.querySelectorAll("[data-word]")];
    // Words sharing a vertical position are on the same line
    const tops = [...new Set(words.map((w) => w.parentNode.offsetTop))];
    const animations = words.map((word) =>
      word.animate([{ transform: "translateY(130%)" }, { transform: "translateY(0)" }], {
        duration: TEXT_DURATION,
        delay: TEXT_DELAY + tops.indexOf(word.parentNode.offsetTop) * LINE_STAGGER,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "backwards",
      })
    );
    return () => animations.forEach((a) => a.cancel());
  }, [text]);

  return (
    <h2
      ref={ref}
      className="slider__title"
    >
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span className="slider__word-mask">
            <span data-word className="slider__word">{word}</span>
          </span>{" "}
        </span>
      ))}
    </h2>
  );
}

const isVideo = (src) => /\.(mp4|webm|ogv|mov|m4v)([?#]|$)/i.test(src);

// A video is frozen during transitions and plays once its slide has landed
function SlideMedia({ src, playing, rewind }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return; // this slide is an image

    video.muted = true; // browsers only autoplay muted video
    if (!playing) {
      video.pause(); // holds the frame it is on
      if (rewind && video.currentTime > 0) video.currentTime = 0;
      return;
    }
    // Pause while the whole slider is scrolled out of view
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video.closest(".slider"));
    return () => observer.disconnect();
  }, [src, playing, rewind]);

  return isVideo(src) ? (
    <video ref={ref} src={src} muted loop playsInline preload="auto" className="slider__image" />
  ) : (
    <img src={src} alt="" draggable={false} className="slider__image" />
  );
}

export default function SlantedSlider({ images, texts = SITE_FEATURES, height = "100vh" }) {
  const [slide, setSlide] = useState({ current: 0, previous: null, dir: 1 });
  const nodes = useRef({});
  const busy = useRef(false);

  const go = (dir) => {
    if (busy.current || images.length < 2) return;
    busy.current = true;
    setSlide(({ current }) => ({
      current: (current + dir + images.length) % images.length,
      previous: current,
      dir,
    }));
  };

  useLayoutEffect(() => {
    const { current, previous, dir } = slide;
    if (previous === null) return;

    const incoming = nodes.current[current];
    const mask = incoming.querySelector(".slider__mask");
    const reveal = incoming.querySelector(".slider__reveal");
    const angle = Math.atan((LEAN * incoming.offsetWidth) / incoming.offsetHeight);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const options = { duration: reduced ? 1 : DURATION, easing: EASING, fill: "both" };

    const origin = dir === 1 ? "0% 100%" : "100% 100%";
    mask.style.transformOrigin = origin;
    reveal.style.transformOrigin = origin;

    const run = (el, from, to) => el.animate([{ transform: from }, { transform: to }], options);
    const animations = [
      run(mask, maskAt(1, dir, angle), maskAt(0, dir, angle)),
      run(reveal, revealAt(1, dir, angle), revealAt(0, dir, angle)),
      run(incoming.querySelector(".slider__media"), media(1, dir), media(0, dir)),
      run(nodes.current[previous].querySelector(".slider__media"), media(0, -dir), media(1, -dir)),
    ];
    // Hold on the first frame until the incoming image is decoded
    animations.forEach((a) => a.pause());

    let cancelled = false;
    const image = incoming.querySelector("img");
    Promise.resolve(image?.decode())
      .catch(() => {})
      .then(() => {
        if (cancelled) return;
        animations.forEach((a) => a.play());
        animations[0].onfinish = () => {
          busy.current = false;
          setSlide((s) => ({ ...s, previous: null }));
        };
      });

    return () => {
      cancelled = true;
      animations.forEach((a) => a.cancel());
    };
  }, [slide]);

  const { current, previous } = slide;
  // Mount only the current, outgoing and next slides.
  // Sorted so React never moves a playing video around in the DOM.
  const next = (current + 1) % images.length;
  const mounted = [...new Set([current, previous, next])]
    .filter((i) => i !== null)
    .sort((a, b) => a - b);

  return (
    <div
      role="region"
      aria-label="Image slider"
      tabIndex={0}
      onClick={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        go(e.clientX - box.left > box.width / 2 ? 1 : -1);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="slider"
      style={{ height }}
    >
      {mounted.map((i) => {
        const active = i === current || i === previous;
        const state = i === current ? " slider__slide--current" : active ? "" : " slider__slide--waiting";
        return (
        <div
          key={i}
          ref={(el) => (nodes.current[i] = el)}
          className={`slider__slide${state}`}
        >
          <div className="slider__mask">
            <div className="slider__reveal">
              <div className="slider__media">
           <SlideMedia
  src={images[i]}
   playing={active}   /* To pause video while transition - playing={i === current && previous === null} */
  rewind={!active}
/>
              </div>
              {/* Dark tint, under the text */}
              <div className="slider__tint" />
              {/* Inside the mask, so the slanted edge cuts the text too */}
              <div className="slider__content">
                {active && <RevealText text={texts[i % texts.length]} />}
                     <div className="slider_navigation">
                     <CarouselNav
                 list={images}
                  activeIndex={slide.current}
               
                />
              </div>
           
              </div>
         
            </div>
          </div>
        </div>
        );
      })}
    </div>
  );
}