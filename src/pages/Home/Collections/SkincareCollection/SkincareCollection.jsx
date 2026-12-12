
import React, { useState , useId, useRef, useEffect } from "react";
import "./SkincareCollection.css";
import { GiMicroscope } from "react-icons/gi";
import { RiLeafLine, RiLeafFill } from "react-icons/ri"; // Remix Icon
import { FaHandHoldingHeart } from "react-icons/fa6";
import { GiBubblingFlask } from "react-icons/gi";
import { div } from "framer-motion/client";
import CurvedArrow from "../../../../components/CurvedArrow";
import { motion} from 'framer-motion';
import CollectionProduct from "../CollectionProduct/CollectionProduct";
import { ScrollCreamJar } from "../../../../components/ScrollCreamJar/ScrollCreamJar";
import { Feature } from "framer-motion";

const skincareData =[
  {title:'Radical Transparency', icon:< GiMicroscope size={25}/>,para:"No black boxes, nothing to hide, we disclose our full formulas, so you will never have to guess what's in it and how much."},
  {title:'Clean, Beyond Reproach', icon:<RiLeafFill size={25}/>,para:"Truly clean with only verified ingredients; and free from over 1800 questionable ingredients. Because what you put on your skin matters."},
  {title:'Conscious & Responsible', icon:<FaHandHoldingHeart size={25}/>,para:"Peta Certified Vegan and Cruelty Free. Our products are always housed in responsible packaging and made sustainably."},
  {title:'Potent & Multi Tasking', icon:<GiBubblingFlask size={25}/>,para:"Our formulas are chock-a-block with actives, anti oxidants, skin restoring agents backed by dermal science that aim to deliver real results."},
]


  const SkincareProducts=[
    {title:'Nourishing Face Oil',img1:'skincareA1.jpg',img2:'skincareA2.jpg',price:'98',brand:'Aevi'},

    {title:'Shea Body Butter',img1:'skincareB1.jpg',img2:'skincareB2.jpg',price:'70',brand:'Sheacare'},
    {title:'Touch Me Cream',img1:'skincareC1.jpg',img2:'skincareC2.jpg',price:'29',brand:'Koba'},
        {title:'The Ordinary Niacinamide',img1:'skincareE1.jpg',img2:'skincareE2.jpg',price:'19',brand:'The Ordinary'},
]



export default function SkincareCollection({productAnimation}) {

const [hoveredIndex, setHoveredIndex] = useState(null);

  const maskId = `wipe-${useId().replace(/:/g, "")}`;

  const sectionRef = useRef(null);
  const overlayRef = useRef(null);


  useEffect(() => {
    const section = sectionRef.current;
    const overlay = overlayRef.current;


    if (!section || !overlay) return;

    let animationFrame;

const handleScroll = () => {
  cancelAnimationFrame(animationFrame);

  animationFrame = requestAnimationFrame(() => {
    const sectionTop = section.getBoundingClientRect().top;

    // SVG parallax
    const offset = sectionTop * 0.2;
    overlay.style.transform = `translate3d(0, ${offset}px, 0)`;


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
    <div className="skincare-collection-wrapper">
   <div className="skincare-section" ref={sectionRef}>

    
   
{/*   <div className="wipe-figure-wrapper">
    <ScrollCreamJar/>
   </div>  */} 
   <div className="skincare-head-wrapper">
    <div className="skincare-head-content">
            <div className="skincare-head">
              <span>Radical transparency.</span>
      <span>Hide nothing.</span>
    </div>
    <div className="skincare-head-para">
        Unreservedly honest products that truly work, be kind to skin <br /> and the planet – no exceptions!
    </div>
    </div>
   </div>

   <div className="skincare-arrow-box">
    <CurvedArrow/>
   </div>


      {/* Layer 1: Background */}
      <div className="skincare-background">
 <video
    src="HomeCollections/SkincareImages/skincare-video.mp4"
    muted
    autoPlay
    loop
    playsInline
    className="skincare-video"
  />  
 
        </div> 

      {/* Layer 2: Parallax white sheet with brush opening */}
      <svg
        ref={overlayRef}
        className="skincare-overlay"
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

            <g transform="rotate 0 500 250)">
              <image
                href="HomeCollections/SkincareImages/glass-texture.jpg"
                x="0"
                y="0"
                width="100%"
                height="100%"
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


   
     <div className="skincare-content-wrapper">
              {skincareData.map((card,index)=>
           <div className={`skincare-card`} key={index}
          >
            <div className="skincare-card-img">{card.icon}</div>
            <div className="skincare-card-title">{card.title}</div>
            <div className="skincare-card-para">{card.para}</div>
        </div>)}
        </div>
    </div>


<div className='collection-product-wrapper'>   
   <div  id='home-head-wrapper'>
    Skin Care
   <span id='home-head-tagline'>The daily essentials for healthy skin.</span>
    </div>
 
        <motion.div className='collection-Products-container'
          variants={productAnimation}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}>
     {SkincareProducts.map((product,index)=>
      <CollectionProduct 
          key={index}
          setHoveredIndex={setHoveredIndex}
          hoveredIndex={hoveredIndex}
          product={product}
          index={index}
          imgPath='SkincareImages'/>)}
    </motion.div> 
    
    </div>


    </div>
  );
}
