import React from 'react'
import './Collections.css'
import StackingEffect from './StackingEffect/StackingEffect';
import FitnessCollection from './FitnessCollection/FitnessCollection';
import SolarCollection from './SolarCollection/SolarCollection';

import SkincareCollection from './SkincareCollection/SkincareCollection';

import { motion } from "framer-motion";
import PetcareCollection from './PetCare/PetcareCollection';
export default function Collections() {


const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};


  return (
     <div className="collections-wrapper" >

           <div id='home-head-wrapper'>
            Exclusive Collections
            <span id='home-head-tagline'>Curated excellence, limited reach. </span>
            
             </div> 
   
     

     <FitnessCollection productAnimation={containerVariants} />
 
   {/*   <SolarCollection productAnimation={containerVariants}/>  */}
 
      

       <SkincareCollection productAnimation={containerVariants}/> 

       <PetcareCollection productAnimation={containerVariants}/>

          

      

               {/*  <StackingEffect/> */}
             </div>
  )
}



