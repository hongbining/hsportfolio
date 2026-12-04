"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface RevealProps {
  children: React.ReactNode
  className?: string
  /** Stagger delay in seconds. */
  delay?: number
}

/**
 * Fades and slides its children in once they enter the viewport.
 * Content is visible in the server HTML, so it never depends on JS loading.
 * After hydration, only elements still below the viewport are hidden and then
 * revealed on scroll; anything already on screen is left untouched (no flash).
 * `prefers-reduced-motion`: nothing is ever hidden and no transition runs.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Anchor entry: the browser scrolls to the hash after this runs, so the target would fade in.
    if (window.location.hash) return
    // Already on screen (or scrolled past) at hydration: hiding it now would flash.
    if (el.getBoundingClientRect().top < window.innerHeight) return

    el.dataset.reveal = "hidden"
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.style.transitionDelay = `${delay}s`
        el.dataset.reveal = "shown"
        observer.disconnect()
      },
      { rootMargin: "0px 0px -60px 0px" },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  // Deliberately understated: a soft fade with a 6px rise. No flashy motion.
  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none",
        "data-[reveal=hidden]:translate-y-1.5 data-[reveal=hidden]:opacity-0",
        // Print/PDF must show everything at once, so no transition from the hidden state.
        "print:transition-none print:data-[reveal=hidden]:translate-y-0 print:data-[reveal=hidden]:opacity-100",
        className,
      )}
    >
      {children}
    </div>
  )
}
