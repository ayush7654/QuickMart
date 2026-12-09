import React from 'react'
import { useEffect, useRef } from "react";
import './PetCare.css'
import lottie from "lottie-web";
import dogAnimation from "../../assets/Dog.json";
import AntiGravityFloat from '../AntiGravityFloat/AntiGravityFloat';

export default function PetCare() {


const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const anim = lottie.loadAnimation({
      container: containerRef.current,
      renderer: "svg",
      loop: true,
      autoplay: true,
      animationData: dogAnimation,
    });

    return () => anim.destroy();
  }, []);

  return (
    <div className='petcare-collection-wrapper'>    {/* 227, 53, 41 */}

  
  <div className="petcare-content-wrapper">
    <div className="petcare-content petcare-left">
        <div className="pet-text pet-left-text">
            <span>Happy</span>
            <span>pets</span>
            <span> make</span>
        </div>
        
    </div>
    <div className="petcare-content petcare-right">
        <div className="pet-text pet-right-text">
            <div className='pet-textbox-wrapper'>
                  <div className="petcare-textbox">
                <span>Your Trusted</span>
                <span>in-home pet care</span>
                <span>companions!</span>
            </div>
            <div>a</div>
            </div>
            <span>happy</span>
            <span> home.</span>

          
        </div>
    </div>
  </div>

        
 <div ref={containerRef} className='dog-animation' /> 


<div className="petcare-lower-wrapper">
  
   <AntiGravityFloat/> 



</div>


    </div>
  )
}
