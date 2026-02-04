"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
}

export default function ScrollReveal({ children, delay = 0 }: Props) {
  return (
    <motion.div
      // 1. Start state: Invisible and 20 pixels lower
      initial={{ opacity: 0, y: 25 }}
      // 2. End state: Fully visible and in original position
      whileInView={{ opacity: 1, y: 0 }}
      // 3. Only animate once (don't re-fade every time you scroll up/down)
      viewport={{ once: true, margin: "-150px" }}
      // 4. Smooth aesthetic transition
      transition={{ 
        duration: 1.2, 
        delay: delay, 
        ease: [0.21, 0.47, 0.32, 0.98] // Professional "Cubic Bezier" easing
      }}
    >
      {children}
    </motion.div>
  );
}