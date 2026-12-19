import React from 'react'
import './RepairSection.css'



export default function RepairSection() {


  return (
    <div className='repair_section'>
      <span className="profile_head">Request a repair</span>
      <span className="profile_text">Damaged kit? We’ll fix it.</span>
      <div className="repair_box">
        <span className='repair_subhead'>Free Repairs</span>
        <span className='repair_text'>Repairs are available for select brands that support them. Check your item's brand or product details to confirm eligibility before submitting a request.</span>
      <span className="profile_link">Request a repair</span>
      </div>
    </div>
  )
}
