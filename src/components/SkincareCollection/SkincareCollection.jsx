import React from 'react'
import { GiMicroscope } from "react-icons/gi";
import { FaSearch } from "react-icons/fa";
import { RiLeafLine, RiLeafFill } from "react-icons/ri"; // Remix Icon
import { FaHandHoldingHeart } from "react-icons/fa6";
import { GiBubblingFlask } from "react-icons/gi";
import './SkincareCollection.css'

const skincareData =[
  {title:'Radical Transparency', icon:< GiMicroscope size={25}/>,para:"No black boxes, nothing to hide, we disclose our full formulas, so you will never have to guess what's in it and how much."},
  {title:'Clean, Beyond Reproach', icon:<RiLeafFill size={25}/>,para:"Truly clean with only verified ingredients; and free from over 1800 questionable ingredients. Because what you put on your skin matters."},
  {title:'Conscious & Responsible', icon:<FaHandHoldingHeart size={25}/>,para:"Peta Certified Vegan and Cruelty Free. Our products are always housed in responsible packaging and made sustainably."},
  {title:'Potent & Multi Tasking', icon:<GiBubblingFlask size={25}/>,para:"Our formulas are chock-a-block with actives, anti oxidants, skin restoring agents backed by dermal science that aim to deliver real results."},
]


export default function SkincareCollection() {
  return (
<div className="skincare-collection">
    <div className="skincare-left">
    <div className='skincare-head'>
      <span>Radical transparency.</span>
      <span>Hide nothing.</span>
      </div>

    

      <div className="skincare-features-wrapper">
        {skincareData.map((item,index)=> 
        <div className="skincare-feature">
         
            <div className='skincare-feature-img'>{item.icon}</div>
      
          
          <span>{item.title}</span>
          <span className='skincare-feature-para'>{item.para}</span>
        </div>)}
     
      </div>
    
    </div>

<div className="skincare-video-wrapper">


   <video 
              src="/skincare-video.mp4" 
              muted 
              autoPlay 
              loop 
              playsInline
              className="skincare-video"
            />  
   
</div> 


  </div>
  )
}
