

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";



 import "./Testing.css";
import SignUpForm from "../SignUpForm/SignUpForm";

import ScrollImageTransition from "../ScrollImageTransition/ScrollImageTransition";







export default function Testing(

) {

  const images = [
    "/gridImg4.jpg",
    "/gridImg7.jpg",
    "/gridImg6.jpg",
    "/gridImg5.jpg",
  ];



   const [activeImage, setActiveImage] = useState(0);

  return (
<div className="testing-div">


<div className="account-UI-wrapper">
<div className="account-left account-half">
  <SignUpForm/>
</div>

<div className="account-right account-half">


{/*  <img src="gridImg5.jpg" alt="" />    */}
{/*   <video
        className="account-video"
        src='/openingPackage.mp4'
        autoPlay
        muted
       
        playsInline
      />    */}
{/* <ExoFrameTransition slides={slides} /> */}

 <ScrollImageTransition images={images}/> 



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