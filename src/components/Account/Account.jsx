import React, { useState } from "react";
import "./Account.css";
import SignUpForm from "../SignUpForm/SignUpForm";
import CrossfadeSlider from "../CrossfadeSlider/CrossfadeSlider";
import AccountUI from "./AccountUI/AccountUI";


  const images = [
    "/gridImg4.jpg",
    "/gridImg5.jpg",
    "/gridImg1.jpg",
    "/gridImg12.jpg",


  ];

export default function Account() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);



  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Account creation submitted:", formData);
  };

  


  

  return (
    <main className="signup-page">
  <div className="account-UI-wrapper">
<div className="account-left account-half">
  <SignUpForm/>
</div>

<div className="account-right account-half">


<CrossfadeSlider images={images}/>

<div className="account-right-content">
  

  

  <span>Anything you want. <br />Right at your door.</span>
</div>

   <div className="account-logo"> <img src="sampleSiteLogo9.png" alt="" /> </div>
</div>
</div> 

    </main>
  );
}