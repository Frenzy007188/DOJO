"use client"

import { useState } from "react"
import LoaderAnimation from "@/components/loader-animation"
import ThreeElements from "@/components/three-elements"
import HomeInterface from "@/components/home-interface"

export default function Home() {
  const [animationStage, setAnimationStage] = useState<"loader" | "start" | "scattered" | "home">("loader")
  const [currentSection, setCurrentSection] = useState<"home" | "projects" | "team" | "we-are">("home")

  const handleLoaderComplete = () => {
    setAnimationStage("start")
    setTimeout(() => {
      setAnimationStage("scattered")
      setTimeout(() => {
        setAnimationStage("home")
      }, 3000)
    }, 2000)
  }

  const handleNavigate = (section: string) => {
    if (section === "projects" || section === "team" || section === "we-are" || section === "home") {
      setCurrentSection(section as "home" | "projects" | "team" | "we-are")
    } else if (section === "next") {
      const sections: ("home" | "projects" | "team" | "we-are")[] = ["home", "projects", "team", "we-are"]
      const currentIndex = sections.indexOf(currentSection)
      const nextIndex = (currentIndex + 1) % sections.length
      setCurrentSection(sections[nextIndex])
    } else if (section === "prev") {
      const sections: ("home" | "projects" | "team" | "we-are")[] = ["home", "projects", "team", "we-are"]
      const currentIndex = sections.indexOf(currentSection)
      const prevIndex = currentIndex === 0 ? sections.length - 1 : currentIndex - 1
      setCurrentSection(sections[prevIndex])
    }
  }

  return (
    <div className="min-h-screen bg-black">
      {animationStage === "loader" && <LoaderAnimation onComplete={handleLoaderComplete} />}

      {(animationStage === "start" || animationStage === "scattered" || animationStage === "home") && (
        <>
          <ThreeElements stage={animationStage} section={currentSection} />
          {animationStage === "home" && <HomeInterface currentSection={currentSection} onNavigate={handleNavigate} />}
        </>
      )}
    </div>
  )
}
