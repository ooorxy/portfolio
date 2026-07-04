"use client"

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion"

import {
  fadeInTransition,
  fadeUpVisible,
  motionViewport,
} from "@/lib/motion/config"
import { cn } from "@/lib/utils"

interface FadeInProps extends HTMLMotionProps<"div"> {
  delay?: number
  amount?: number
}

function FadeIn({
  children,
  className,
  delay = 0,
  amount = 24,
  ...props
}: FadeInProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: amount }}
      whileInView={fadeUpVisible}
      viewport={motionViewport}
      transition={{ ...fadeInTransition, delay }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export { FadeIn }
