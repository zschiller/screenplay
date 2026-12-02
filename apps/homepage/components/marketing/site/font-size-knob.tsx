"use client"

import { useEffect } from "react"
import { useKnob } from "@screenplay.space/knobs"

/**
 * Exposes a "Base font size" knob in the artboard's Knobs popover. The page's
 * type scale is all `rem`-based (Tailwind), so setting the root `font-size`
 * scales every heading, paragraph and label proportionally — the same lever a
 * browser's own font-size setting pulls. Renders nothing. Outside a screenplay
 * canvas `useKnob` returns the default (16px, the browser default), so the page
 * looks untouched.
 */
export function FontSizeKnob() {
  const size = useKnob({
    id: "base-font-size",
    type: "slider",
    label: "Base font size",
    description: "Scales the whole page's type",
    min: 12,
    max: 24,
    step: 1,
    default: 16,
  })

  useEffect(() => {
    const root = document.documentElement
    root.style.fontSize = `${size}px`
    return () => {
      root.style.fontSize = ""
    }
  }, [size])

  return null
}
