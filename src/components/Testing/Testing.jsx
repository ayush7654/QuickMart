

import React from "react";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";



 import "./Testing.css";











export default function Testing() {


  const containerRef = useRef(null);

  const isInView = useInView(containerRef, {
    amount: 0.7,
    once: true,
  });

  const words = ["Happy", "pets", "make"];

  return (
<div className="testing-div">

   <div className="text-wrapper" ref={containerRef}>
      {words.map((word, index) => (
        <div className="text-mask" key={index}>
          <motion.span
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={
              isInView
                ? { clipPath: "inset(0 0% 0 0)" }
                : {}
            }
            transition={{
              duration: 1.2,
              delay: index * 0.2,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            {word}
          </motion.span>
        </div>
      ))}
    </div>

 </div>





  );

  




}


 {/*  <div className="site-label">
    <span>Patc</span>
    <span className='site-label-img'><img src="sampleSiteLogo9.png" alt="" /></span>
    <span>work</span>
  </div> */}








             {/* 
<div className="petsVideo-wrapper">
    <video
    src="/PetsVideo.webm"
    muted
    autoPlay
    loop
    playsInline
    className="oval-video"
  />   
</div> */}

{/* <CurvingLine/> */}