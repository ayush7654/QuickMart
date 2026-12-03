
import React, { useState, useEffect } from 'react';

import { motion, useScroll, useTransform } from "framer-motion";
      // Lucide (Clean outline)
import { GiMicroscope } from "react-icons/gi";
import { FaSearch } from "react-icons/fa";
import { RiLeafLine, RiLeafFill } from "react-icons/ri"; // Remix Icon
import { FaHandHoldingHeart } from "react-icons/fa6";
import { GiBubblingFlask } from "react-icons/gi";

 import "./Testing.css";
import ParallaxSection from '../ParallaxSection/ParallaxSection';


export default function Testing() {






  return (
<div className="testing-div">
{/* <video
    src="/skincare-video.mp4"
    muted
    autoPlay
    loop
    playsInline
    className="oval-video"
  /> */}
{/* 
  <div className="oval-collection">

    <div className='oval-test'>


  <div className='oval-content'></div>
</div>
  </div> */}

<ParallaxSection/> 

{/* <div className="arrow-box">
   <svg viewBox="0 0 400 200" width="100%" height="100%" fill="none" style={{ transform: "rotate(45deg)" }}>

      <motion.path
        d="M 20 160 C 120 20, 260 20, 360 120"
        stroke="#000000"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      />

   
      <motion.path
        d="M 345 115 L 363 123 L 353 105"
        stroke="#000000"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ delay: 1.35, duration: 0.25 }}
      />
    </svg>
</div>
 */}

 </div>





  );

  




}


 {/*  <div className="site-label">
    <span>Patc</span>
    <span className='site-label-img'><img src="sampleSiteLogo9.png" alt="" /></span>
    <span>work</span>
  </div> */}


  {/*   <video 
              src="/skincare-video.mp" 
              muted 
              autoPlay 
              loop 
              playsInline
              className="hero-video"
            />   */}


             {/*  <img src="skincare-sample.jpg" alt="" /> */}