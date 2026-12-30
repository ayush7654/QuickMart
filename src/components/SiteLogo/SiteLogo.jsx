
import { motion, useScroll, useTransform } from "framer-motion";
import { useLocation } from "react-router-dom";
import './SiteLogo.css'
import { Link } from "react-router-dom";
import { span } from 'framer-motion/client';
export default function SiteLogo() {

  const { scrollY } = useScroll();
  const innerHeight = window.innerHeight;

  const location = useLocation();
  const onHomePage = ['/'].includes(location.pathname);
  


  

    const y = useTransform(
    scrollY,
    [0, innerHeight],
    onHomePage ? ["0vh", "-40vh"] : ["-40vh", "-40vh"]
  );

  const scale = useTransform(
    scrollY,
    [0, innerHeight],
    onHomePage ? [1, 0.35] : [0.35, 0.35]
  );

  
  


  return (
    <div className="site-logo-wrapper1">
      <motion.div
        className="site-logo-animation1"
        style={{ y, scale }}
      >
      <Link to='/' className="scaling-logo" >
        <img src="impuls-logo.svg" alt="" />
      </Link>
      </motion.div>
    </div>
  );
}


