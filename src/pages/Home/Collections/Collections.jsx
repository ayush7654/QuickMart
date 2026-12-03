import React from 'react'
import './Collections.css'
import StackingEffect from './StackingEffect/StackingEffect';
import FitnessCollection from './FitnessCollection/FitnessCollection';
import SolarCollection from './SolarCollection/SolarCollection';
import PetShopCollection from './PetShopCollection/PetShopCollection';
import SkincareCollection from '../../../components/SkincareCollection/SkincareCollection';
import { motion } from "framer-motion";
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
 
      <PetShopCollection productAnimation={containerVariants}/>

          <SkincareCollection/>

      

               {/*  <StackingEffect/> */}
             </div>
  )
}



