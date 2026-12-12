
import React from "react";
import { aspectRatio, motion } from "framer-motion";
import "./ImageEntrance.css";

const containerVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.3,
      delay: 0.3,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.5, // Delay between line 1 and line 2
      delayChildren: 1,    // Initial delay before line 1 starts
    },
  },
};

const lineVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const images = [
  {
    src: "img25.jpg",
    initialX: 20, initialY: 25,
    x: 2, y: 23, /* 2 , 23 */
    width: 140, aspectRatio: 5 / 6,
    delay: 0.2,
  },
  {
    src: "img2.jpg",
    initialX: 30, initialY: 35,
    x: 25, y:20,   /* x: 32, y:14, */
    width: 120, aspectRatio: 5 / 4,
    delay: 0.5,
  },
  {
    src: "img21.jpg",
    initialX: 43, initialY: 25,
    x: 37, y: 5,  /* x: 37, y: 5, */
    width: 165, aspectRatio: 1 / 1,
    delay: 0.8,
  },
  {
    src: "img23.jpg",
    initialX: 60, initialY: 15,
    x: 65, y: 15,  /*  x: 65, y: 5, */
    width: 140, aspectRatio:4 / 4.5,
    delay: 0.35,
  },
  {
    src: "img14.jpg",
    initialX: 62, initialY: 37,
     x: 82, y: 35,   /* x: 82, y: 35, */
    width: 170, aspectRatio: 4 / 4.5,
    delay: 0.9,
  },
  {
    src: "img19.jpg",
    initialX: 60, initialY: 55,
   x: 70, y: 75, /* x: 75, y: 75, */
    width: 220, aspectRatio: 6 / 4,
    delay: 0.7,
  },
  {
    src: "img28.jpg",
    initialX: 52, initialY: 68,
    x: 50, y: 85,  /*  x: 57, y: 88, */
    width: 120, aspectRatio: 5 / 4,
    delay: 1.1,
  },
  {
    src: "img15.jpg",
    initialX: 38, initialY: 55,
   x: 32, y: 68, /*  x: 30, y: 68, */
    width: 100, aspectRatio: 5 / 4,
    delay: 0.6,
  },
  {
    src: "img26.jpg",
    initialX: 25, initialY: 55,
   x: 20, y: 70, /* x: 20, y: 70, */
    width: 150, aspectRatio: 1 / 1,
    delay: 1.3,
  },
  {
    src: "img10.jpg",
    initialX: 20, initialY: 45,
     x: 15, y: 45, /* x: 8, y: 45, */
    width: 80, aspectRatio: 5 / 4,
    delay: 1.4,
  },
    {
    src: "img24.jpg",
    initialX: 80, initialY: 15,
   x: 90, y: 10, /*  x: 90, y: 10,*/
    width: 90, aspectRatio: 4 / 3,
    delay: 1.4,
  },

    {
    src: "img16.jpg",
    initialX: 83, initialY: 50,
    x: 95, y: 70,  /* x: 95, y: 60,  */
    width: 105, aspectRatio: 4 / 4.5,
    delay: 1.4,
  },
];



const ImageEntrance = () => {
  return (
    <section className="image-entrance">

      {/* Scattered Images */}
      <div className="image-entrance-images">

       
{images.map((item, index) => {

  // Calculate movement from initial to final position
  const startX = item.initialX - item.x;
  const startY = item.initialY - item.y;

  return (
    <motion.div
      key={index}
      className="entrance-image"

   style={{
  left: `${item.x}%`,
  top: `${item.y}%`,
  width: `${item.width}px`,
  aspectRatio: item.aspectRatio,
}}

      initial={{
        opacity: 0,
        scale: 0.25,
        x: `${startX}vw`,
        y: `${startY}vh`,
      }}

      animate={{
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
      }}

      transition={{
        duration: 6,
        delay: item.delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
     <img src={`StoreUI/${item.src}`} alt="" /> 
      <span className="img-text">{index}</span>
      
    </motion.div>
  );
})}


      </div>

      {/* Central Text */}
   <motion.div
  className="entrance-content"
  variants={containerVariants}
  initial="hidden"
  animate="visible"
>
  <h1>
    <motion.span variants={lineVariants} style={{ display: "block" }}>
     One <span className="grey">stop.</span>
    </motion.span>
    <motion.span variants={lineVariants} style={{ display: "block" }}>
     Endless <span className="grey">choices.</span>
    </motion.span>
  </h1>
</motion.div>

    </section>
  );
};

export default ImageEntrance;
