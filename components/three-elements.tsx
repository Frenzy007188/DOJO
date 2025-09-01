"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment } from "@react-three/drei"
import { useState, useEffect, useRef } from "react"
import type { Mesh } from "three"

interface FloatingElementProps {
  position: [number, number, number]
  scatteredPosition: [number, number, number]
  rotation: [number, number, number]
  scale: number
  baseColor: string
  shape: "box" | "sphere" | "torus" | "cone" | "octahedron" | "dodecahedron" | "tetrahedron" | "infinity" | "dots"
  animationDelay: number
  stage: "start" | "scattered" | "home"
  section: "home" | "projects" | "team" | "we-are"
  index: number
  isSmall?: boolean
}

function FloatingElement({
  position,
  scatteredPosition,
  rotation,
  scale,
  baseColor,
  shape,
  animationDelay,
  stage,
  section,
  index,
  isSmall = false,
}: FloatingElementProps) {
  const meshRef = useRef<Mesh>(null)
  const [startAnimation, setStartAnimation] = useState(false)
  const [currentPosition, setCurrentPosition] = useState<[number, number, number]>([0, 0, 0])

  const getSectionColor = () => {
    switch (section) {
      case "projects":
        return "#22c55e" // Green
      case "team":
        return "#3b82f6" // Blue
      case "we-are":
        return "#ef4444" // Red
      default:
        return baseColor // Gray for home
    }
  }

  const getOrbitalDirection = () => {
    switch (section) {
      case "projects":
        return 1 // Clockwise
      case "team":
        return -1 // Counter-clockwise
      case "we-are":
        return 1 // Clockwise
      default:
        return -1 // Counter-clockwise for home
    }
  }

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime
      const direction = getOrbitalDirection()

      const orbitalRadius = 8 + index * 0.5 // Different orbital distances
      const orbitalSpeed = 0.3 + index * 0.05 // Different orbital speeds
      const orbitalAngle = time * orbitalSpeed * direction + (index * Math.PI * 2) / 15

      // Calculate circular position
      const orbitalX = Math.cos(orbitalAngle) * orbitalRadius
      const orbitalZ = Math.sin(orbitalAngle) * orbitalRadius
      const orbitalY = currentPosition[1] + Math.sin(time * 0.5 + index) * 0.3 // Slight vertical variation

      // Apply orbital motion
      meshRef.current.position.x = orbitalX
      meshRef.current.position.y = orbitalY
      meshRef.current.position.z = orbitalZ

      if (section === "projects") {
        // Fast technical rotation
        meshRef.current.rotation.x += 0.025 * direction
        meshRef.current.rotation.y += 0.035 * direction
        meshRef.current.rotation.z += 0.02 * direction
      } else if (section === "team") {
        // Synchronized harmonious rotation
        meshRef.current.rotation.x += 0.015 * direction
        meshRef.current.rotation.y += 0.025 * direction
        meshRef.current.rotation.z += 0.012 * direction
      } else if (section === "we-are") {
        // Dynamic expressive rotation
        meshRef.current.rotation.x += 0.03 * direction
        meshRef.current.rotation.y += 0.02 * direction
        meshRef.current.rotation.z += 0.025 * direction
      } else {
        // Smooth elegant rotation for home
        meshRef.current.rotation.x += 0.018 * direction
        meshRef.current.rotation.y += 0.022 * direction
        meshRef.current.rotation.z += 0.015 * direction
      }

      const scalePulse = 1 + Math.sin(time * 1.2 + orbitalAngle) * 0.08
      meshRef.current.scale.setScalar(scale * scalePulse)
    }
  })

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartAnimation(true)
    }, animationDelay)
    return () => clearTimeout(timer)
  }, [animationDelay])

  useEffect(() => {
    if (startAnimation) {
      if (stage === "start") {
        setCurrentPosition([0, 0, 0])
      } else if (stage === "scattered") {
        setCurrentPosition(scatteredPosition)
      } else if (stage === "home") {
        setCurrentPosition(position)
      }
    }
  }, [stage, startAnimation, position, scatteredPosition])

  const renderShape = () => {
    switch (shape) {
      case "box":
        return <boxGeometry args={isSmall ? [0.8, 0.8, 0.8] : [1.4, 1.4, 1.4]} />
      case "sphere":
        return <sphereGeometry args={isSmall ? [0.4, 16, 16] : [0.7, 32, 32]} />
      case "torus":
        return <torusGeometry args={isSmall ? [0.4, 0.2, 8, 50] : [0.7, 0.3, 16, 100]} />
      case "cone":
        return <coneGeometry args={isSmall ? [0.4, 0.8, 6] : [0.7, 1.4, 8]} />
      case "octahedron":
        return <octahedronGeometry args={isSmall ? [0.5] : [0.8]} />
      case "dodecahedron":
        return <dodecahedronGeometry args={isSmall ? [0.4] : [0.7]} />
      case "tetrahedron":
        return <tetrahedronGeometry args={isSmall ? [0.6] : [1.0]} />
      case "infinity":
        return <torusKnotGeometry args={[0.6, 0.2, 100, 16, 2, 3]} />
      case "dots":
        return <icosahedronGeometry args={[0.3, 1]} />
      default:
        return <boxGeometry args={isSmall ? [0.8, 0.8, 0.8] : [1.4, 1.4, 1.4]} />
    }
  }

  return (
    <mesh
      ref={meshRef}
      position={[currentPosition[0], currentPosition[1], currentPosition[2]]}
      scale={startAnimation ? scale : 0.1}
      style={{
        transition: "all 3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      }}
    >
      {renderShape()}
      <meshStandardMaterial
        color={getSectionColor()}
        metalness={shape === "infinity" ? 0.95 : shape === "dots" ? 0.7 : 0.9}
        roughness={shape === "infinity" ? 0.05 : shape === "dots" ? 0.3 : 0.1}
        emissive={section !== "home" ? getSectionColor() : "#000000"}
        emissiveIntensity={section !== "home" ? (shape === "infinity" ? 0.3 : 0.2) : 0}
        wireframe={shape === "dots"}
      />
    </mesh>
  )
}

interface ThreeElementsProps {
  stage: "start" | "scattered" | "home"
  section: "home" | "projects" | "team" | "we-are"
}

export default function ThreeElements({ stage, section }: ThreeElementsProps) {
  const getSectionEnvironment = () => {
    switch (section) {
      case "projects":
        return { preset: "city" as const, intensity: 0.7 }
      case "team":
        return { preset: "studio" as const, intensity: 0.5 }
      case "we-are":
        return { preset: "sunset" as const, intensity: 0.8 }
      default:
        return { preset: "studio" as const, intensity: 0.5 }
    }
  }

  const elements = [
    {
      shape: "octahedron" as const,
      color: "#666666",
      position: [-2, 1, 0] as [number, number, number],
      scatteredPosition: [-4, 3, -1] as [number, number, number],
      rotation: [0.5, 0.5, 0] as [number, number, number],
      scale: 1.0,
      delay: 0,
    },
    {
      shape: "infinity" as const,
      color: "#888888",
      position: [1, -1, 1] as [number, number, number],
      scatteredPosition: [3, -2, 2] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: 1.2,
      delay: 150,
    },
    {
      shape: "torus" as const,
      color: "#aaaaaa",
      position: [0, 2, -1] as [number, number, number],
      scatteredPosition: [-1, 4, -3] as [number, number, number],
      rotation: [1, 0, 0.5] as [number, number, number],
      scale: 0.9,
      delay: 300,
    },
    {
      shape: "dodecahedron" as const,
      color: "#999999",
      position: [-1, -2, 0] as [number, number, number],
      scatteredPosition: [-3, -4, 1] as [number, number, number],
      rotation: [0, 1, 0] as [number, number, number],
      scale: 1.1,
      delay: 450,
    },
    {
      shape: "infinity" as const,
      color: "#777777",
      position: [2, 0, -2] as [number, number, number],
      scatteredPosition: [4, 1, -4] as [number, number, number],
      rotation: [0.3, 0.8, 0.2] as [number, number, number],
      scale: 0.8,
      delay: 600,
    },
    {
      shape: "sphere" as const,
      color: "#bbbbbb",
      position: [-3, 0, 1] as [number, number, number],
      scatteredPosition: [-5, -1, 3] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: 0.7,
      delay: 750,
    },
    {
      shape: "cone" as const,
      color: "#cccccc",
      position: [1, 3, 1] as [number, number, number],
      scatteredPosition: [2, 5, 2] as [number, number, number],
      rotation: [0.8, 0.3, 1] as [number, number, number],
      scale: 0.8,
      delay: 900,
    },
    {
      shape: "box" as const,
      color: "#555555",
      position: [-2, -1, -1] as [number, number, number],
      scatteredPosition: [-4, -3, -2] as [number, number, number],
      rotation: [0.2, 0.7, 0.4] as [number, number, number],
      scale: 0.9,
      delay: 1050,
    },
    {
      shape: "dots" as const,
      color: "#999999",
      position: [3, 1, -1] as [number, number, number],
      scatteredPosition: [5, 2, -3] as [number, number, number],
      rotation: [0.6, 0.2, 0.8] as [number, number, number],
      scale: 0.6,
      delay: 1200,
      isSmall: true,
    },
    {
      shape: "dots" as const,
      color: "#777777",
      position: [-1, 3, 2] as [number, number, number],
      scatteredPosition: [-2, 5, 4] as [number, number, number],
      rotation: [0.4, 0.9, 0.1] as [number, number, number],
      scale: 0.5,
      delay: 1350,
      isSmall: true,
    },
    {
      shape: "tetrahedron" as const,
      color: "#aaaaaa",
      position: [0, -3, 1] as [number, number, number],
      scatteredPosition: [1, -5, 2] as [number, number, number],
      rotation: [0.7, 0.3, 0.6] as [number, number, number],
      scale: 1.0,
      delay: 1500,
    },
    {
      shape: "dots" as const,
      color: "#888888",
      position: [2, 2, -3] as [number, number, number],
      scatteredPosition: [4, 4, -5] as [number, number, number],
      rotation: [0.1, 0.5, 0.9] as [number, number, number],
      scale: 0.4,
      delay: 1650,
      isSmall: true,
    },
    {
      shape: "sphere" as const,
      color: "#cccccc",
      position: [-0.5, 1.5, 0.5] as [number, number, number],
      scatteredPosition: [-1, 3, 1] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      scale: 0.3,
      delay: 1800,
      isSmall: true,
    },
    {
      shape: "octahedron" as const,
      color: "#999999",
      position: [1.5, -0.5, -0.5] as [number, number, number],
      scatteredPosition: [3, -1, -1] as [number, number, number],
      rotation: [0.3, 0.3, 0.3] as [number, number, number],
      scale: 0.4,
      delay: 1950,
      isSmall: true,
    },
    {
      shape: "torus" as const,
      color: "#bbbbbb",
      position: [-1.5, -0.5, 1.5] as [number, number, number],
      scatteredPosition: [-3, -1, 3] as [number, number, number],
      rotation: [0.6, 0.1, 0.4] as [number, number, number],
      scale: 0.35,
      delay: 2100,
      isSmall: true,
    },
  ]

  const environment = getSectionEnvironment()

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-100 to-gray-300">
      <Canvas camera={{ position: [0, 0, 12], fov: 60 }}>
        <Environment preset={environment.preset} />
        <ambientLight intensity={environment.intensity} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />
        <spotLight position={[0, 10, 0]} intensity={0.3} angle={0.3} penumbra={1} />

        {elements.map((element, index) => (
          <FloatingElement
            key={index}
            position={element.position}
            scatteredPosition={element.scatteredPosition}
            rotation={element.rotation}
            scale={element.scale}
            baseColor={element.color}
            shape={element.shape}
            animationDelay={element.delay}
            stage={stage}
            section={section}
            index={index}
            isSmall={element.isSmall}
          />
        ))}

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={section === "projects" ? 1.5 : section === "we-are" ? 1.2 : 0.8}
        />
      </Canvas>
    </div>
  )
}
