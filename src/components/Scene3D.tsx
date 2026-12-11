import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField() {
  const ref = useRef<THREE.Points>(null!)
  const positions = useMemo(() => {
    const n = 1800
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const r = 3.5 + Math.random() * 5.5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])
  useFrame((state, delta) => {
    ref.current.rotation.y += delta * 0.03
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, state.pointer.y * 0.25, 0.04)
    ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, state.pointer.x * 0.12, 0.04)
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.028} color="#00F3FF" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function Core() {
  const a = useRef<THREE.Mesh>(null!)
  const b = useRef<THREE.Mesh>(null!)
  useFrame((state, delta) => {
    a.current.rotation.x += delta * 0.15
    a.current.rotation.y += delta * 0.22
    b.current.rotation.x -= delta * 0.1
    b.current.rotation.y -= delta * 0.14
    a.current.position.x = THREE.MathUtils.lerp(a.current.position.x, state.pointer.x * 0.7, 0.04)
    a.current.position.y = THREE.MathUtils.lerp(a.current.position.y, state.pointer.y * 0.45, 0.04)
  })
  return (
    <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.9}>
      <mesh ref={a}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial wireframe color="#00F3FF" transparent opacity={0.45} />
      </mesh>
      <mesh ref={b}>
        <icosahedronGeometry args={[2.5, 0]} />
        <meshBasicMaterial wireframe color="#FF00FF" transparent opacity={0.16} />
      </mesh>
    </Float>
  )
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0" data-testid="hero-3d-canvas">
      <Canvas camera={{ position: [0, 0, 6], fov: 55 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <fog attach="fog" args={['#050505', 6, 14]} />
        <ParticleField />
        <Core />
      </Canvas>
    </div>
  )
}
