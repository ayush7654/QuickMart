import React, { useState } from "react";
import "./Account.css";
import SignUpForm from "../SignUpForm/SignUpForm";
import AccountUI from "./AccountUI/AccountUI";
const TESTIMONIALS = [
  {
    tags: ["Endless Variety"],
    quote:
      "Millions of products across every category",
    author: "Sara Bright",
    role: "Freelancer Designer",
    background:'account-stock5.jpg'
  },
  {
    tags: ["Best Prices"],
    quote:
      "Unbeatable deals and everyday value",
    author: "Marcus Chen",
    role: "Lead Product Designer",
    background:'storeImg3.jpg'
  },
  {
    tags: ["Fast Delivery"],
    quote:
      "Quick, reliable shipping right to your door.",
    author: "Elena Rostova",
    role: "Creative Director",
    background:'storeImg4.jpg'
  },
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

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  const currentTestimonial = TESTIMONIALS[activeIndex];

  return (
    <main className="signup-page">
      <div className="signup-container">
        {/* Left Column: Form */}
       <SignUpForm/>

        {/* Right Column: Warm Gradient Testimonial Card + Cutout Nav Buttons */}
        <aside className="showcase-column" aria-label="Customer testimonial">
          <div className="showcase-card"  style={{backgroundImage:`url(${TESTIMONIALS[activeIndex].background})`}} >

      {/*     <AccountUI/>
 */}
            <div className="showcase-content">
              <div className="tag-row">
                {currentTestimonial.tags.map((tag) => (
                  <span key={tag} className="pill-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="quote-glass">
                <blockquote className="quote-text">
                  {currentTestimonial.quote}
                </blockquote>
              </div>

              <div className="author-block">
                <div className="author-name">{currentTestimonial.author}</div>
                <div className="author-role">{currentTestimonial.role}</div>
              </div>
            </div>
          </div>

          {/* Bottom-right navigation arrows */}
          <div className="nav-controls">
            <button
              type="button"
              className="nav-btn"
              onClick={handlePrev}
              aria-label="Previous testimonial"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              className="nav-btn"
              onClick={handleNext}
              aria-label="Next testimonial"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}