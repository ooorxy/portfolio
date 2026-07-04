"use client"

import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion"

import {
  motionEase,
  motionViewport,
  staggerItemTransition,
} from "@/lib/motion/config"
import { cn } from "@/lib/utils"

interface StaggerChildrenProps extends HTMLMotionProps<"div"> {
  stagger?: number
  delayChildren?: number
}

function StaggerChildren({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0,
  ...props
}: StaggerChildrenProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={motionViewport}
      variants={{
        hidden: {},
        visible: {
          transition: reducedMotion
            ? { staggerChildren: 0 }
            : { staggerChildren: stagger, delayChildren },
        },
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

interface StaggerItemProps extends HTMLMotionProps<"div"> {
  index?: number
}

function StaggerItem({
  children,
  className,
  index = 0,
  ...props
}: StaggerItemProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      custom={index}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            ...staggerItemTransition,
            delay: reducedMotion ? 0 : index * 0.02,
          },
        },
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

interface HeroStaggerProps extends HTMLMotionProps<"div"> {
  stagger?: number
}

function HeroStagger({
  children,
  className,
  stagger = 0.1,
  ...props
}: HeroStaggerProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={reducedMotion ? "visible" : "hidden"}
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: reducedMotion
            ? { staggerChildren: 0 }
            : { staggerChildren: stagger },
        },
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

function HeroStaggerItem({
  children,
  className,
  ...props
}: HTMLMotionProps<"div">) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.55,
            ease: motionEase,
          },
        },
      }}
      initial={reducedMotion ? "visible" : undefined}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export { HeroStagger, HeroStaggerItem, StaggerChildren, StaggerItem }
