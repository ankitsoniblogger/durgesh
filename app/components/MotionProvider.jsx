"use client";

import { MotionConfig } from "framer-motion";

// Turns off slide-in movement for visitors who ask their device for less motion.
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
