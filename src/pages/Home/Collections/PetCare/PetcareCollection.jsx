import React from 'react'
import { useState , useEffect, useRef } from "react";
import './PetcareCollection.css'
import lottie from "lottie-web";
import dogAnimation from "../../../../assets/Dog.json";
import AntiGravityFloat from './AntiGravityFloat/AntiGravityFloat';
import { motion ,useInView} from "framer-motion";
import CollectionProduct from '../CollectionProduct/CollectionProduct';

  const PetProducts=[
    {title:'Dry Dog Food',img1:'PetcareA6.jpg',img2:'PetcareA7.jpg',price:'15',brand:'Munchies'},

    {title:'Indoor Dog Bed',img1:'PetcareB3.jpg',img2:'PetcareB4.jpg',price:'26',brand:'Pupkits'},
    {title:'Lite Dog Harness',img1:'PetcareC5.jpg',img2:'PetcareC7.jpg',price:'30',brand:'Sunny Tails'},
        {title:'Proshell Dog Jacket',img1:'PetcareD1.jpg',img2:'PetcareD2.jpg',price:'89',brand:'Proshell'},
]


export default function PetcareCollection({productAnimation}) {

  const [hoveredIndex, setHoveredIndex] = useState(null);


const containerRef = useRef(null);

const textWrapperRef = useRef(null);

 const isInView = useInView(textWrapperRef, {
    amount: 0.4,
    once: true,
  });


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

  
<div className="petcare-content-wrapper" ref={textWrapperRef}>

    <div className="petcare-content petcare-left">
        <div className="pet-text pet-left-text">
   {["Happy", "pets", "make"].map((word, index) => (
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
    <div className="petcare-content petcare-right">
        <div className="pet-text pet-right-text">
           <div className='pet-textbox-wrapper'>
                  <div className="petcare-textbox">
                <span>Your Trusted</span>
                <span>in-home pet care</span>
                <span>companions!</span>
            </div>
            
            </div>
           

               {["a", "happy", "home"].map((word, index) => (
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
  </div>

        
 <div ref={containerRef} className='dog-animation' /> 


<div className="petcare-lower-wrapper">
  
   <AntiGravityFloat/> 



</div>

   <div className='collection-product-wrapper'>   
   <div  id='home-head-wrapper'>
    Pet Shop 
   <span id='home-head-tagline'>Quality care for your companions.</span>
    </div>
 
         <motion.div className='collection-Products-container'
          variants={productAnimation}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}>
     {PetProducts.map((product,index)=>
      <CollectionProduct 
          key={index}
          setHoveredIndex={setHoveredIndex}
          hoveredIndex={hoveredIndex}
          product={product}
          index={index}
          imgPath='PetCareImages'/>)}
    </motion.div>
    
    </div>
    </div>
  )
}
