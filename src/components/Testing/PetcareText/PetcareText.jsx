import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const revealItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function PetcareText({ scrollRootRef }) {
  const containerRef = useRef(null);

  // Triggers once 70% of containerRef is visible inside the viewport (or scrollRootRef)
  const isInView = useInView(containerRef, {
    amount: 0.7,
    once: true,
    ...(scrollRootRef ? { root: scrollRootRef } : {}),
  });

  return (
    <motion.div
      ref={containerRef}
      className="petcare-content-wrapper"
      variants={container}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="petcare-content petcare-left">
        <div className="pet-text pet-left-text">
          <motion.span variants={revealItem} style={{ display: "inline-block" }}>
            Happy
          </motion.span>{" "}
          <motion.span variants={revealItem} style={{ display: "inline-block" }}>
            pets
          </motion.span>{" "}
          <motion.span variants={revealItem} style={{ display: "inline-block" }}>
            make
          </motion.span>
        </div>
      </div>

      <div className="petcare-content petcare-right">
        <div className="pet-text pet-right-text">
          <div className="pet-textbox-wrapper">
            <motion.div className="petcare-textbox" variants={revealItem}>
              <span>Your Trusted</span>{" "}
              <span>in-home pet care</span>{" "}
              <span>companions!</span>
            </motion.div>
            <motion.div variants={revealItem}>a</motion.div>
          </div>
          <motion.span variants={revealItem} style={{ display: "inline-block" }}>
            happy
          </motion.span>{" "}
          <motion.span variants={revealItem} style={{ display: "inline-block" }}>
            home.
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}