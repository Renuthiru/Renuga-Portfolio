import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, OrbitControls, Sphere, Torus, MeshDistortMaterial } from '@react-three/drei'

function HeroMeshes() {
  return (
    <>
      <ambientLight intensity={1.6} />
      <directionalLight position={[2, 2, 2]} intensity={2.5} />
      <Float speed={2.2} rotationIntensity={1.8} floatIntensity={2}>
        <Sphere args={[1.15, 64, 64]} position={[-1, 0.3, 0]}>
          <MeshDistortMaterial color="#7c3aed" roughness={0.2} metalness={0.5} distort={0.4} speed={3} />
        </Sphere>
      </Float>
      <Float speed={1.3} rotationIntensity={1.5} floatIntensity={1.6}>
        <Torus args={[1.8, 0.18, 30, 120]} position={[1.2, -0.3, -1]}>
          <meshStandardMaterial color="#38bdf8" emissive="#1e3a8a" metalness={0.8} roughness={0.15} />
        </Torus>
      </Float>
    </>
  )
}

function SceneCanvas() {
  return (
    <div className="scene-wrap">
      <Canvas camera={{ position: [0, 0, 5], fov: 55 }} dpr={[1, 1.8]}>
        <Suspense fallback={null}>
          <HeroMeshes />
        </Suspense>
        <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.6} />
      </Canvas>
    </div>
  )
}

export default SceneCanvas
