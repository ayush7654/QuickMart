

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";



 import "./Testing.css";
import SignUpForm from "../SignUpForm/SignUpForm";

import ScrollImageTransition from "../ScrollImageTransition/ScrollImageTransition";
import SlantedSlider from "../SlantedSlider/SlantedSlider";
import CrossfadeSlider from "../CrossfadeSlider/CrossfadeSlider";






export default function Testing(

) {

  const images = [
    "/gridImg4.jpg",
    "/gridImg5.jpg",
    "/gridImg1.jpg",
    "/gridImg12.jpg",


  ];

const SITE_FEATURES = [
 'Discover a wider, sharper selection.',
    'Best-in-class prices, every day.',
    'Curated labels, all in one place.',
    'Stay ahead with latest trends.'
];




   const [activeImage, setActiveImage] = useState(0);

  return (
<div className="testing-div">




<div className="account-UI-wrapper">
<div className="account-left account-half">
  <SignUpForm/>
</div>

<div className="account-right account-half">

{/*  <SlantedSlider images={images}/>   */}

{/* <img src="gridImg12.jpg" alt="" /> */}

<CrossfadeSlider images={images}/>

<div className="account-right-content">
  

  

  <span>Anything you want. <br />Right at your door.</span>
</div>

   <div className="account-logo"> <img src="sampleSiteLogo9.png" alt="" /> </div>
</div>
</div> 


      
        


 </div>





  );

  



}

 {/*  */}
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