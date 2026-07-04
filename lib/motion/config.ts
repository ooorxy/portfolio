export const motionEase = [0.22, 1, 0.36, 1] as const

export const motionViewport = {
  once: true,
  margin: "-80px",
} as const

export const fadeUpHidden = {
  opacity: 0,
  y: 24,
} as const

export const fadeUpVisible = {
  opacity: 1,
  y: 0,
} as const

export const fadeInTransition = {
  duration: 0.5,
  ease: motionEase,
} as const

export const staggerItemTransition = {
  duration: 0.45,
  ease: motionEase,
} as const
