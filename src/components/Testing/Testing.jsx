

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";



 import "./Testing.css";
import DropdownSelect from "../DropdownSelect/DropdownSelect";



const countries = [
  { label: "India", value: "IN" },
  { label: "United States", value: "US" },
  { label: "United Kingdom", value: "UK" },
  { label: "Germany", value: "DE" },
  { label: "Japan", value: "JP" },
];







export default function Testing(

) {

  const [country, setCountry] = useState("IN");


  return (
<div className="testing-div">



  <DropdownSelect
        options={countries}
        value={country}
        onChange={setCountry}
        placeholder="Select country"
      />

 </div>





  );

  




}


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