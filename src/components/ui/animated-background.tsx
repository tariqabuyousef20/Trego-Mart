'use client'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'

export default function AnimatedBackground() {
    const [isClient, setIsClient] = useState(false)
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

    useEffect(() => {
        setIsClient(true)

        // Check if user prefers reduced motion
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
        setPrefersReducedMotion(mediaQuery.matches)

        const handleChange = (e: MediaQueryListEvent) => {
            setPrefersReducedMotion(e.matches)
        }

        mediaQuery.addEventListener('change', handleChange)
        return () => mediaQuery.removeEventListener('change', handleChange)
    }, [])

    // Don't render on server to avoid hydration issues
    if (!isClient) {
        return <div className="fixed inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 -z-10" />
    }

    // If user prefers reduced motion, show static background
    if (prefersReducedMotion) {
        return <div className="fixed inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 -z-10" />
    }

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden">
            {/* Base gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50" />

            {/* Lightweight floating elements - optimized for performance */}
            <motion.div
                className="absolute top-20 left-10 w-32 h-32 bg-blue-200/20 rounded-full blur-xl"
                animate={{
                    y: [0, -20, 0],
                    x: [0, 10, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                style={{
                    willChange: 'transform',
                }}
            />

            <motion.div
                className="absolute top-40 right-20 w-24 h-24 bg-indigo-200/20 rounded-full blur-xl"
                animate={{
                    y: [0, 15, 0],
                    x: [0, -15, 0],
                    scale: [1, 0.9, 1],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                }}
                style={{
                    willChange: 'transform',
                }}
            />

            <motion.div
                className="absolute bottom-32 left-1/4 w-40 h-40 bg-purple-200/15 rounded-full blur-xl"
                animate={{
                    y: [0, -25, 0],
                    x: [0, 20, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                }}
                style={{
                    willChange: 'transform',
                }}
            />

            <motion.div
                className="absolute bottom-20 right-1/3 w-28 h-28 bg-cyan-200/20 rounded-full blur-xl"
                animate={{
                    y: [0, 20, 0],
                    x: [0, -10, 0],
                    scale: [1, 0.8, 1],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 3,
                }}
                style={{
                    willChange: 'transform',
                }}
            />

            {/* Subtle moving dots - minimal count for performance */}
            {Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-blue-400/20 rounded-full"
                    style={{
                        left: `${25 + i * 25}%`,
                        top: `${35 + i * 20}%`,
                        willChange: 'transform, opacity',
                    }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.2, 0.8, 0.2],
                    }}
                    transition={{
                        duration: 4 + i,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.5,
                    }}
                />
            ))}

            {/* Subtle grid pattern - CSS only for performance */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
                    backgroundSize: '50px 50px',
                }}
            />
        </div>
    )
}
