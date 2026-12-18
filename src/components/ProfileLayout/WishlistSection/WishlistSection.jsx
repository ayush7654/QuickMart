import React from 'react'
import './WishlistSection.css'
export default function WishlistSection() {
  return (
    <div className='wishlist_section'>
      <span className='profile_head'>Wishlist</span>
      <span className='profile_text'>The pieces you’ve saved, kept on this device.</span>
      <span>Nothing saved yet. Tap the bookmark on anything you like and it’ll wait here.</span>
      <span className='profile-button'>Shop new in</span>
    </div>
  )
}
