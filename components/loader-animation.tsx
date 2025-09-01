"use client"

import { useState, useEffect } from "react"

interface LoaderAnimationProps {
  onComplete?: () => void
}

export default function LoaderAnimation({ onComplete }: LoaderAnimationProps) {
  const [progress, setProgress] = useState(0)
  const [showNumbers, setShowNumbers] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Start showing numbers after a brief delay
    const showTimer = setTimeout(() => {
      setShowNumbers(true)
    }, 500)

    // Animate progress from 0 to 100
    const progressTimer = setTimeout(() => {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setTimeout(() => {
              setFadeOut(true)
              setTimeout(() => {
                onComplete?.()
              }, 800)
            }, 1000)
            return 100
          }
          return prev + 1
        })
      }, 30)
    }, 800)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(progressTimer)
    }
  }, [onComplete])

  return (
    <div
      className={`min-h-screen bg-black flex items-center justify-center relative overflow-hidden p-4 transition-opacity duration-800 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Dotted Circle */}
      <div className="relative">
        <div
          className="w-64 h-64 sm:w-80 sm:h-80 rounded-full border-2 border-dotted border-white/30"
          style={{
            borderStyle: "dotted",
            borderWidth: "2px",
          }}
        />

        {/* Center Text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <div className="text-white text-sm sm:text-lg font-light tracking-wider">Changer Capital</div>
            <div className="text-white text-lg sm:text-xl font-medium tracking-wider mt-1">dojo</div>
          </div>
        </div>
      </div>

      {showNumbers && (
        <>
          {/* Left Number - moves clockwise around circle to left position */}
          <div
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-xs sm:text-sm font-light transition-all duration-1500 ease-out"
            style={{
              transform: `translate(-50%, -50%) translate(${
                progress >= 100
                  ? "calc(-8rem - 8px)" // Final position: touching left side of circle
                  : `calc(${Math.cos(((270 + (progress / 100) * 90) * Math.PI) / 180) * 8}rem), calc(${Math.sin(((270 + (progress / 100) * 90) * Math.PI) / 180) * 8}rem)` // Clockwise from top (270°) to left (0°/360°)
              }) rotate(${progress >= 100 ? 0 : 270 + (progress / 100) * 90}deg)`,
              opacity: progress >= 100 ? 1 : 0.3 + (progress / 100) * 0.7,
            }}
          >
            {progress}%
          </div>

          {/* Right Number - moves anti-clockwise around circle to right position */}
          <div
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-xs sm:text-sm font-light transition-all duration-1500 ease-out"
            style={{
              transform: `translate(-50%, -50%) translate(${
                progress >= 100
                  ? "calc(8rem + 8px)" // Final position: touching right side of circle
                  : `calc(${Math.cos(((270 - (progress / 100) * 90) * Math.PI) / 180) * 8}rem), calc(${Math.sin(((270 - (progress / 100) * 90) * Math.PI) / 180) * 8}rem)` // Anti-clockwise from top (270°) to right (180°)
              }) rotate(${progress >= 100 ? 0 : 270 - (progress / 100) * 90}deg)`,
              opacity: progress >= 100 ? 1 : 0.3 + (progress / 100) * 0.7,
            }}
          >
            {progress}%
          </div>
        </>
      )}
    </div>
  )
}
