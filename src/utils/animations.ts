// Animation constants for consistent timing across the app
export const ANIMATION_CONFIG = {
  // Sidebar animations
  sidebar: {
    spring: {
      type: "spring" as const,
      stiffness: 400,
      damping: 25,
      mass: 0.8
    },
    content: {
      duration: 0.2,
      ease: "easeInOut" as const
    }
  },
  
  // General UI animations
  ui: {
    fast: { duration: 0.15 },
    normal: { duration: 0.3 },
    slow: { duration: 0.5 }
  },
  
  // Page transitions
  page: {
    duration: 0.4,
    ease: "easeInOut" as const
  }
} as const

// Common animation variants
export const fadeInOut = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 }
}

export const slideInOut = {
  initial: { x: -20, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -20, opacity: 0 }
}