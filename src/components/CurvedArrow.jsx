import React from 'react'
import { motion } from "framer-motion";
export default function CurvedArrow() {
  return (
    <svg viewBox="0 0 400 200" width="100%" height="100%" fill="none" style={{ transform: "rotate(45deg)" }}>
      {/* Main curved line */}
      <motion.path
d="M 40 190 C 90 10, 320 10, 360 185"
        stroke="#000000"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Separate arrowhead that pops in right as the line finishes */}
      <motion.path
       d="M 347 173 L 360 185 L 366 168"
        stroke="#000000"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ delay: 1.35, duration: 0.25 }}
      />
    </svg>
  )
}
