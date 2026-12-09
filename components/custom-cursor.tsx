'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const spring = { stiffness: 420, damping: 32, mass: 0.4 }
  const sx = useSpring(x, spring)
  const sy = useSpring(y, spring)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const update = () => {
      const on = finePointer.matches && !reduceMotion.matches
      setEnabled(on)
      document.documentElement.classList.toggle('custom-cursor-active', on)
    }

    update()
    finePointer.addEventListener('change', update)
    reduceMotion.addEventListener('change', update)
    return () => {
      finePointer.removeEventListener('change', update)
      reduceMotion.removeEventListener('change', update)
      document.documentElement.classList.remove('custom-cursor-active')
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    const interactiveSelector = 'a, button, [data-cursor="view"], img'

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      setHovering(Boolean(target.closest(interactiveSelector)))
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
    }
  }, [enabled, visible, x, y])

  if (!enabled) return null

  const size = hovering ? 64 : 14

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full bg-cherry text-cream"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{ width: size, height: size, opacity: visible ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 360, damping: 28, mass: 0.35 }}
    >
      <motion.span
        className="font-sans text-[10px] uppercase tracking-[0.18em]"
        animate={{ opacity: hovering ? 1 : 0, scale: hovering ? 1 : 0.6 }}
        transition={{ duration: 0.18 }}
      >
        view
      </motion.span>
    </motion.div>
  )
}
