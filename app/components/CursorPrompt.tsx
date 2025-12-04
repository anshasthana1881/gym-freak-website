'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

/**
 * CursorPrompt Component
 * 
 * A floating navigation card that follows the cursor with smooth animations.
 * 
 * @param enabled - Enable/disable the component (default: true)
 * @param links - Custom navigation links array (optional)
 * 
 * Usage in app/layout.tsx:
 * ```tsx
 * import CursorPrompt from './components/CursorPrompt'
 * 
 * export default function RootLayout({ children }) {
 *   return (
 *     <html lang="en">
 *       <body>
 *         <CursorPrompt />
 *         {children}
 *       </body>
 *     </html>
 *   )
 * }
 * ```
 * 
 * Custom links example:
 * ```tsx
 * <CursorPrompt 
 *   enabled={true}
 *   links={[
 *     { label: 'Home', href: '/' },
 *     { label: 'Services', href: '/services' },
 *     { label: 'Pricing', href: '/pricing' }
 *   ]}
 * />
 * ```
 */

interface NavLink {
  label: string
  href: string
}

interface CursorPromptProps {
  enabled?: boolean
  links?: NavLink[]
}

const defaultLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Login', href: '/login' },
  { label: 'Register', href: '#register' },
]

export default function CursorPrompt({ enabled = true, links = defaultLinks }: CursorPromptProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  // Smooth cursor following with spring physics
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  
  const springConfig = { damping: 25, stiffness: 200 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

  // Check if device is mobile/touch
  useEffect(() => {
    const checkMobile = () => {
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
      const isSmallScreen = window.innerWidth < 640
      setIsMobile(isTouchDevice || isSmallScreen)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Track cursor movement
  useEffect(() => {
    if (!enabled || isMobile) return

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [enabled, isMobile, cursorX, cursorY])

  // Don't render on mobile or if disabled
  if (!enabled || isMobile) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          ref={cardRef}
          className="fixed top-0 left-0 pointer-events-none z-50"
          style={{
            x: x,
            y: y,
            translateX: '-50%',
            translateY: '-100%',
            marginTop: '-12px',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <div className="bg-gray-900/90 backdrop-blur-md border border-gray-700/50 rounded-lg shadow-lg px-4 py-3 min-w-[180px]">
            {/* Hint text */}
            <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wide">
              Quick Navigation
            </p>
            
            {/* Navigation links */}
            <nav className="flex flex-col gap-1">
              {links.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="px-3 py-2 text-sm text-gray-300 rounded-md transition-all duration-200 hover:bg-red-500/20 hover:text-red-400 pointer-events-auto"
                  onClick={() => setIsVisible(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

