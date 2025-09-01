"use client"

import Image from "next/image"

interface HomeInterfaceProps {
  currentSection: "home" | "projects" | "team" | "we-are"
  onNavigate?: (section: string) => void
}

export default function HomeInterface({ currentSection, onNavigate }: HomeInterfaceProps) {
  const getSectionContent = () => {
    switch (currentSection) {
      case "projects":
        return {
          description: "View | Projects | ↓",
        }
      case "team":
        return {
          description: "View | Team | ↓",
        }
      case "we-are":
        return {
          description: "View | We Are | ↓",
        }
      default:
        return {
          description: "Swipe To Next Contents",
        }
    }
  }

  const sections = ["home", "we-are", "projects", "team"]
  const currentIndex = sections.indexOf(currentSection)

  const getNavItemPosition = (index: number) => {
    const offset = index - currentIndex
    return {
      transform: `translateX(${offset * 120}px)`,
      opacity: Math.abs(offset) > 1 ? 0 : 1,
      scale: offset === 0 ? 1.1 : 0.9,
      color: offset === 0 ? "#000000" : "#666666",
      fontWeight: offset === 0 ? "700" : "400",
    }
  }

  const getSectionLabel = (section: string) => {
    switch (section) {
      case "home":
        return "Home"
      case "we-are":
        return "We Are"
      case "projects":
        return "Projects"
      case "team":
        return "Team"
      default:
        return section
    }
  }

  const content = getSectionContent()

  return (
    <div className="fixed inset-0 z-10 flex flex-col justify-between p-4 sm:p-6 text-black">
      <div className="flex justify-center items-start">
        <div className="bg-white/80 backdrop-blur-md rounded-full px-6 sm:px-8 py-3 flex items-center gap-4 shadow-lg border border-white/20 w-full max-w-xs sm:max-w-sm">
          <Image src="/images/dojo-logo-new.png" alt="DOJO" width={65} height={45} className="object-contain" />
          <div className="flex-1" />
          <button className="p-2 hover:bg-white/20 rounded-full transition-all">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center text-center">
        <div className="mb-8">
          <Image
            src="/images/dojo-logo-new.png"
            alt="DOJO"
            width={280}
            height={110}
            className="object-contain drop-shadow-2xl sm:w-[350px] sm:h-[140px]"
            style={{
              filter: `drop-shadow(0 25px 50px rgba(0,0,0,0.4)) ${
                currentSection === "projects"
                  ? "hue-rotate(90deg) saturate(1.5) brightness(1.2)"
                  : currentSection === "team"
                    ? "hue-rotate(240deg) saturate(1.5) brightness(1.2)"
                    : currentSection === "we-are"
                      ? "hue-rotate(0deg) saturate(1.5) brightness(1.2)"
                      : "saturate(1) brightness(1)"
              }`,
            }}
          />
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => onNavigate?.("prev")}
            className="bg-white/80 backdrop-blur-md rounded-full px-6 py-3 flex items-center gap-2 text-sm font-medium hover:bg-white/90 transition-all hover:scale-105 shadow-lg border border-white/20"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6" />
            </svg>
            Prev
          </button>

          <button
            onClick={() => onNavigate?.("next")}
            className="bg-white/80 backdrop-blur-md rounded-full px-6 py-3 flex items-center gap-2 text-sm font-medium hover:bg-white/90 transition-all hover:scale-105 shadow-lg border border-white/20"
          >
            Next
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9,18 15,12 9,6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-4 sm:gap-0">
        <div className="bg-white/90 backdrop-blur-md rounded-full px-8 py-4 border border-white/30 shadow-xl">
          <div className="relative flex justify-center items-center w-32 h-8 overflow-hidden">
            {sections.map((section, index) => {
              const style = getNavItemPosition(index)
              return (
                <button
                  key={section}
                  onClick={() => onNavigate?.(section)}
                  className="absolute text-base font-medium transition-all duration-700 ease-out hover:scale-110 whitespace-nowrap"
                  style={{
                    transform: `${style.transform} scale(${style.scale})`,
                    opacity: style.opacity,
                    color: style.color,
                    fontWeight: style.fontWeight,
                  }}
                >
                  {getSectionLabel(section)}
                </button>
              )
            })}
          </div>
        </div>

        <div className="text-xs sm:text-sm text-white/60 bg-black/20 backdrop-blur-md rounded-full px-4 py-2 border border-white/10">
          {content.description}
        </div>
      </div>
    </div>
  )
}
