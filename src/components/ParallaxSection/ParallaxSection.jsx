
import React, { useId, useRef, useEffect } from "react";
import "./ParallaxSection.css";
import { GiMicroscope } from "react-icons/gi";
import { RiLeafLine, RiLeafFill } from "react-icons/ri"; // Remix Icon
import { FaHandHoldingHeart } from "react-icons/fa6";
import { GiBubblingFlask } from "react-icons/gi";
import { div } from "framer-motion/client";
import CurvedArrow from "../CurvedArrow";


const skincareData =[
  {title:'Radical Transparency', icon:< GiMicroscope size={25}/>,para:"No black boxes, nothing to hide, we disclose our full formulas, so you will never have to guess what's in it and how much."},
  {title:'Clean, Beyond Reproach', icon:<RiLeafFill size={25}/>,para:"Truly clean with only verified ingredients; and free from over 1800 questionable ingredients. Because what you put on your skin matters."},
  {title:'Conscious & Responsible', icon:<FaHandHoldingHeart size={25}/>,para:"Peta Certified Vegan and Cruelty Free. Our products are always housed in responsible packaging and made sustainably."},
  {title:'Potent & Multi Tasking', icon:<GiBubblingFlask size={25}/>,para:"Our formulas are chock-a-block with actives, anti oxidants, skin restoring agents backed by dermal science that aim to deliver real results."},
]



export default function ParallaxSection() {


  const maskId = `wipe-${useId().replace(/:/g, "")}`;

  const sectionRef = useRef(null);
  const overlayRef = useRef(null);
  const content1Ref = useRef(null);
  const content2Ref = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const overlay = overlayRef.current;
    const content1 = content1Ref.current;
    const content2 = content2Ref.current;

    if (!section || !overlay) return;

    let animationFrame;

const handleScroll = () => {
  cancelAnimationFrame(animationFrame);

  animationFrame = requestAnimationFrame(() => {
    const sectionTop = section.getBoundingClientRect().top;

    // SVG parallax
    const offset = sectionTop * 0.2;
    overlay.style.transform = `translate3d(0, ${offset}px, 0)`;

    // Content1 parallax
    const content1Offset = sectionTop * 0.4;
    content1.style.transform = `translate3d(0, ${content1Offset}px, 0)`;

        // Content2 parallax
    const content2Offset = sectionTop * 0.6;
    content2.style.transform = `translate3d(0, ${content2Offset}px, 0)`;
  });
};

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, []);
  return (
   <section className="wipe-section" ref={sectionRef}>
   
   <div className="wipe-head-wrapper">
    <div className="wipe-head-content">
            <div className="wipe-head">
              <span>Radical transparency.</span>
      <span>Hide nothing.</span>
    </div>
    <div className="wipe-head-para">
        Unreservedly honest products that truly work, be kind to skin and the planet – no exceptions!
    </div>
    </div>
   </div>

   <div className="wipe-arrow-box">
    <CurvedArrow/>
   </div>


      {/* Layer 1: Background */}
      <div className="wipe-background">
{/*  <video
    src="/skincare-video.mp4"
    muted
    autoPlay
    loop
    playsInline
    className="oval-video"
  /> */}

        </div> 

      {/* Layer 2: Parallax white sheet with brush opening */}
      <svg
        ref={overlayRef}
        className="wipe-overlay"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1440"
            height="900"
            style={{ maskType: "luminance" }}
          >
            <rect
              width="1440"
              height="900"
              fill="white"
            />

            <g transform="rotate(-15 850 250)">
              <image
                href="/wipe-texture8.jpg"
                x="120"
                y="112.5"
                width="1200"
                height="675"
                preserveAspectRatio="none"
              />
            </g>
          </mask>
        </defs>

        <rect
          width="1440"
          height="900"
          fill="white"
          mask={`url(#${maskId})`}
        />
      </svg>


      <div className="wipe-content-wrapper"  >
        <div className="wipe-content">

            <div className="wipe-subContent-wrapper"
            ref={content1Ref}>
                <div className="wipe-subContent">
                           <div className={`wipe-card wipe-card0`} >
            <div className="wipe-card-img">{skincareData[0].icon}</div>
            <div className="wipe-card-title">{skincareData[0].title}</div>
            <div className="wipe-card-para">{skincareData[0].para}</div>
        </div>

             <div className={`wipe-card wipe-card1`} >
            <div className="wipe-card-img">{skincareData[1].icon}</div>
            <div className="wipe-card-title">{skincareData[1].title}</div>
            <div className="wipe-card-para">{skincareData[1].para}</div>
        </div>
                </div>

           
             <div className="wipe-img wipe-img1">
                    <img src="skincare-img1.png" alt="" />
                </div>
            </div>

             <div className="wipe-subContent-wrapper"
            
            ref={content2Ref}>
                <div className="wipe-subContent">
                         <div className={`wipe-card wipe-card2`} >
            <div className="wipe-card-img">{skincareData[2].icon}</div>
            <div className="wipe-card-title">{skincareData[2].title}</div>
            <div className="wipe-card-para">{skincareData[2].para}</div>
        </div>

             <div className={`wipe-card wipe-card3`} >
            <div className="wipe-card-img">{skincareData[3].icon}</div>
            <div className="wipe-card-title">{skincareData[3].title}</div>
            <div className="wipe-card-para">{skincareData[3].para}</div>
        </div>
                </div>

                     <div className="wipe-img wipe-img2">
                    <img src="skincare-img2.png" alt="" />
                </div>
           
            </div> 
  

     {/*    {skincareData.map((card,index)=>
           <div className={`wipe-card wipe-card${index}`}
           ref={index === 1 || index === 3 ? content1Ref : content2Ref}>
            <div className="wipe-card-img">{card.icon}</div>
            <div className="wipe-card-title">{card.title}</div>
            <div className="wipe-card-para">{card.para}</div>
        </div>)} */}

  
  

        </div>
  
      </div>

    </section>
  );
}
