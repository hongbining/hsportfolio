"use client"

import * as React from "react"
import { MotionConfig, motion } from "framer-motion"

interface RevealProps {
  children: React.ReactNode
  className?: string
  /** Stagger delay in seconds. */
  delay?: number
}

/**
 * Fades and slides its children in once they enter the viewport.
 * Server and client always render the same props (no hydration mismatch).
 * `prefers-reduced-motion` is handled by MotionConfig: the 6px rise is skipped
 * and only the opacity fade remains, so content never stays hidden.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  // Deliberately understated: a soft fade with a 6px rise. No flashy motion.
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}
