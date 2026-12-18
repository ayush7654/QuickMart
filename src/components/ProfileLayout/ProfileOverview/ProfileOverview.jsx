import React from 'react'
import './ProfileOverview.css'
export default function ProfileOverview() {
  return (
    <div className='profile_overview'>
        <div className="overview_upper">
            <span className='profile_head'>Order History</span>
            <span className='profile_text'>Track, return or ask about a repair on anything you’ve ordered.</span>
            <span>You have not placed any orders yet.</span>
            <span className='profile-button'>Start Shopping</span>
        </div>

          <div className="overview_lower">
            <span className='ov_lower_head'>Can’t see your order here?</span>
            <span className='profile_text'>If your order was placed in the last few weeks, it may not show up here yet. In the meantime, if you need help with an order you can do the following:</span>
            <span className='profile_text'>For order details, please refer to your order confirmation email</span>
            <span className='details_link'>Return an item</span>
            <span className='details_link'>Contact customer service</span>
            <span className='details_link'>Help Centre</span>
        </div>
    </div>
  )
}
