import React from 'react'
import './AccountDetails.css'
export default function AccountDetails() {


   const  userInfo = {
        name:'Ayush',
        email:'1ayushshrivastava@gmail.com',
        Contact:'813937192',
        Gender:'Male'    }

  return (
    <div className='accountDetails'>
        <div className="details_head">
            <span className='profile_head'>Account Details</span>
            <span className='profile_text'>Edit your details and preferences to keep your account up to date.</span>
        </div>
      
      <div className="details_wrapper">

        <div className="details_box info_box1">
         <div className="details_subhead edit_info">Personal Information
            <span className='details_link'>Edit</span>
         </div>
         {Object.entries(userInfo).map(([key, value]) => (
        <div key={key} className='details_userInfo'>
          <span className='userInfo_head'>{key}</span>
          <span>{value}</span>
        </div>
      ))}

      <div className="userInfo_note">
        Your personal details are kept private and only used to manage your account and orders. Changes here will apply to future orders.
      </div>
        </div>

       
         <div className="details_box info_box2">
              <div className="details_subhead">Patchwork Membership</div>
              <div className="details_info_text">Joining the Patchwork community unlocks access to a host of exclusive benefits, elite services and special events that no other club can offer.</div>
              <div className="details_link">Become a member</div>
         </div>

         <div className="details_box info_box3">
            <div className="details_subhead">Password</div>
            <div className="details_info_text">Click the button below and a link will be sent to your current email address to reset your password</div>
            <div className="details_link">Change Password</div>
         </div>
        
      </div>

    </div>
  )
}
