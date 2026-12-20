"use client";

import { motion, MotionConfig } from "framer-motion";

export default function Reveal({ children, delay = 0, className = "" }) {
  return (
    // reducedMotion="user" skips the movement for people who prefer less motion,
    // without making the server and browser render different HTML.
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}