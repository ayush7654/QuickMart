import React,{useState} from 'react'
import './MarketingSection.css'
import DropdownSelect from '../../DropdownSelect/DropdownSelect'


const countries = [
  { label: "India", value: "IN" },
  { label: "United States", value: "US" },
  { label: "United Kingdom", value: "UK" },
  { label: "Germany", value: "DE" },
  { label: "Japan", value: "JP" },
];

const languages = [
  { label: "English", value: "en" },
  { label: "Hindi", value: "hi" },
  { label: "Deutsch", value: "de" },
  { label: "Español", value: "hi" },
  { label: "日本語", value: "ja" },


];

export default function MarketingSection() {
  
    const [country, setCountry] = useState("IN");
  const [language, setLanguage] = useState("en");
  
  
    return (
    <div className='marketing_section'>
        <div className="market_head">
        <span className="profile_head">Marketing preferences</span>
        <span className="profile_text">Choose what we send you, and what you see first.</span>
        </div>

        <div className="market_input_box">
            <span className='market_subhead'>Product preference</span>
            <div className="market_input">
                <input type="checkbox" />
                Men
            </div>
             <div className="market_input">
                <input type="checkbox" />
                Women
            </div>
        </div>
           <div className="market_input_box">
            <span className='market_subhead'>Age group</span>
            <div className="market_input">
                <input type="checkbox" />
                Under 18 (Kids & Teens)
            </div>
             <div className="market_input">
                <input type="checkbox" />
               18+
            </div>
        </div>
        <div className="market_select">
            <label htmlFor="">Location</label>
          <DropdownSelect
           options={countries}
        value={country}
        onChange={setCountry}
        placeholder="Select country"
          />
        </div>
          <div className="market_select">
             <label htmlFor="">Language</label>
               <DropdownSelect
            options={languages}
        value={language}
        onChange={setLanguage}
        placeholder="Select language"
          />
        </div>
        <div className="emails-box">
            <span className='market_subhead'>Emails</span>
            <p>Choose what we send you.</p>
        </div>
        <div className="profile-button market_button">
            Update preferences
        </div>
    </div>
  )
}
