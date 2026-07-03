"use client"

import * as React from "react"
import { motion, useReducedMotion } from "framer-motion"

interface RevealProps {
  children: React.ReactNode
  className?: string
  /** Stagger delay in seconds. */
  delay?: number
}

/**
 * Fades and slides its children in once they enter the viewport.
 * Respects `prefers-reduced-motion`: `initial={false}` keeps the server and the
 * first client render identical (no inline opacity/transform), so there is no
 * hydration mismatch, and the entrance animation is skipped entirely.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion()

  // Deliberately understated: a soft fade with a 6px rise. No flashy motion.
  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.5,
        delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  )
}
