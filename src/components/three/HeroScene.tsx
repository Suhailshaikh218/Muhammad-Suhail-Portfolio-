'use client'

import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Sphere, MeshDistortMaterial, Stars, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

// Animated glowing sphere
function GlowingSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  const { pointer } = useThree()

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle rotation
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
      
      // React to mouse
      meshRef.current.position.x = THREE.MathUtils.lerp(
        meshRef.current.position.x,
        pointer.x * 0.5,
        0.05
      )
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        pointer.y * 0.5,
        0.05
      )
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={2}>
        <MeshDistortMaterial
          color="#667eea"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          emissive="#764ba2"
          emissiveIntensity={0.3}
        />
      </Sphere>
    </Float>
  )
}

// Floating particles
function Particles({ count = 200 }) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const time = Math.random() * 100
      const factor = 20 + Math.random() * 100
      const speed = 0.01 + Math.random() / 200
      const x = Math.random() * 2000 - 1000
      const y = Math.random() * 2000 - 1000
      const z = Math.random() * 2000 - 1000
      
      temp.push({ time, factor, speed, x, y, z })
    }
    return temp
  }, [count])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame(() => {
    if (!mesh.current) return
    
    particles.forEach((particle, index) => {
      particle.time += particle.speed
      const scale = Math.cos(particle.time) + 1
      
      dummy.position.set(
        particle.x * 0.05,
        particle.y * 0.05,
        particle.z * 0.05
      )
      dummy.scale.set(scale * 0.1, scale * 0.1, scale * 0.1)
      dummy.updateMatrix()
      
      mesh.current!.setMatrixAt(index, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null!, null!, count]}>
      <sphereGeometry args={[0.02, 8, 8]} />
      <meshBasicMaterial 
        color="#764ba2" 
        transparent 
        opacity={0.6}
      />
    </instancedMesh>
  )
}

// Orbiting rings
function OrbitRing({ radius, speed, color, thickness = 0.02 }: {
  radius: number
  speed: number
  color: string
  thickness?: number
}) {
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed) * 0.3
      ringRef.current.rotation.y = state.clock.elapsedTime * speed
    }
  })

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[radius, thickness, 16, 100]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        transparent
        opacity={0.6}
      />
    </mesh>
  )
}

// Main scene
function Scene() {
  return (
    <>
      {/* Ambient and point lights */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#667eea" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#764ba2" />
      
      {/* Stars background */}
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
      
      {/* Main sphere */}
      <GlowingSphere />
      
      {/* Orbiting rings */}
      <OrbitRing radius={3} speed={0.5} color="#667eea" />
      <OrbitRing radius={3.5} speed={0.3} color="#764ba2" />
      <OrbitRing radius={4} speed={0.4} color="#667eea" />
      
      {/* Floating particles */}
      <Particles count={150} />
    </>
  )
}

// Fallback for mobile or devices with low performance
function FallbackScene() {
  return (
    <div className="absolute inset-0 bg-gradient-radial from-primary-900/20 via-transparent to-transparent" />
  )
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Suspense fallback={<FallbackScene />}>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 60 }}
          dpr={[1, 2]}
          gl={{ 
            antialias: true, 
            alpha: true,
            powerPreference: 'high-performance'
          }}
          style={{ background: 'transparent' }}
        >
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  )
}
