import React ,{useState} from 'react'
import './SignUpForm.css'
import { div } from 'framer-motion/client';
import { useFirebase } from '../FirebaseContext/Firebase';
import { useNavigate } from "react-router-dom";
export default function SignUpForm() {

    const [mode, setMode] = useState("login");
      const [showPassword, setShowPassword] = useState(false);
const navigate = useNavigate();
      const {SignUpUser,SignInUser,formData, setFormData}= useFirebase();


 
  const SignUp = async () => {
  try {
    await SignUpUser(formData.email, formData.password, formData.name);
    setFormData({ name: "", email: "", password: "" });
    navigate("/profile");
  } catch (error) {
    console.error("Sign up failed:", error);
  }
};

const SignIn = async () => {
  try {
    await SignInUser(formData.email, formData.password);
    setFormData({ name: "", email: "", password: "" });
    navigate("/profile");
  } catch (error) {
    console.error("Sign in failed:", error);
  }
};





  const isLogin = mode === "login";

  const copy = isLogin
    ? {
        heading: "Welcome back",
        subtitle:
          "Sign in to access your saved resources, projects, and creative tools.",
        passwordPlaceholder: "Enter your password",
        submitText: "Log in",
        footerPrompt: "Don't have an account?",
        switchText: "Create account",
      }
    : {
        heading: "Create an account",
        subtitle:
          "Start exploring and utilizing all the resources that will help you elevate every design you make.",
        passwordPlaceholder: "Create a password",
        submitText: "Create account",
        footerPrompt: "Already have an account?",
        switchText: "Log in",
      };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Account creation submitted:", formData);
  };

const handleSwitch = (e) => {
  e.preventDefault();
  setMode((prev) => (prev === "signup" ? "login" : "signup"));
};

  return (
     <section className="form-column" aria-label="Create account form">
          <div className="form-inner">
            {/* Brand Mark */}
            <div className="brand-mark" aria-hidden="true">
              <svg
                width="24" 
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M13 2L5 13H12L11 22L19 11H12L13 2Z" fill="#F26A38" />
              </svg>
            </div>

            <h1 className="heading">{copy.heading}</h1> {/*  */}
            <p className="subtitle">
             {copy.subtitle}
            </p>

            <form className="signup-form" onSubmit={handleSubmit} noValidate>
           { !isLogin &&  (<div className="field-group">
                <label htmlFor="name" className="field-label">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="text-input"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>)}

              <div className="field-group">
                <label htmlFor="email" className="field-label">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="text-input"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="password" className="field-label">
                  Password
                </label>
                
                <div className="password-wrapper">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    className="text-input password-input"
                    placeholder={copy.passwordPlaceholder}
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Show password" : "Hide password"
                    }
                  >
                    {showPassword ? (
                      /* Open Eye Icon */
                  
                      <div className='password-eye'>
                        <img src="SVG_files/password_eye_open.svg" alt="" />
                      </div>
                    ) : (
                      /* Closed Eye / Eyelash Icon matching screenshot */
                  

                         <div className='password-eye'>
                        <img src="SVG_files/password_eye_closed.svg" alt="" />
                      </div>
                    )}
                  </button>
                </div>
              </div>

              {isLogin && 
              <div className='forgot-password-wrapper'>
                <div className='rememberMe'>
                    <input type="checkbox" checked={false}/>
                    Remember me
                </div>

                <div className='forgot-password'>Forgot password?</div>
                </div>}

              <button type="submit" className="submit-btn"
              onClick={mode==='login'?SignIn:SignUp}>
                {copy.submitText}
              </button>
            </form>

            <div className="divider">
              <span>OR</span>
            </div>

            {/* Social Login Buttons */}
            <div className="social-row">
              <button
                type="button"
                className="social-btn"
                aria-label="Continue with Google"
              >
                   <div className="button-icon">
                    <img src="SVG_files/Google_logo.svg" alt=""/>
                  
                </div>
              </button>

              <button
                type="button"
                className="social-btn"
                aria-label="Continue with Facebook"
              >
                <div className="button-icon">
                  
                    <img src="SVG_files/facebook_logo.svg" alt=""/>
                </div>
                
              </button>

              <button
                type="button"
                className="social-btn"
                aria-label="Continue with Apple"
              >
                <div className="button-icon">
                     <img src="SVG_files/Apple_logo_black.svg" alt="" />
                </div>
            
              </button>
            </div>

            <p className="footer-text">
              {copy.footerPrompt}{" "}
              <a href="#login" className="login-link"
                 onClick={handleSwitch}>
             
              {copy.switchText}
              </a>
            </p>
          </div>
        </section>
  )
}
