"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, Stars } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function Orb() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * .12;
      mesh.current.rotation.y += delta * .2;
      mesh.current.position.y = Math.sin(state.clock.elapsedTime * .7) * .12;
    }
  });
  return <Float speed={1.4} rotationIntensity={.35} floatIntensity={.6}>
    <mesh ref={mesh} scale={1.65}>
      <icosahedronGeometry args={[1, 18]} />
      <MeshDistortMaterial color="#7770ff" emissive="#1d8fb9" emissiveIntensity={.55} roughness={.18} metalness={.72} distort={.34} speed={1.7} />
    </mesh>
  </Float>;
}
export default function Scene() {
  const [still,setStill] = useState(false);
  useEffect(()=>{ setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches); },[]);
  return <div aria-hidden="true" className="absolute inset-0 -z-0 opacity-90">
    <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 1.6]}>
      <ambientLight intensity={1.1} />
      <pointLight position={[4, 3, 4]} intensity={35} color="#70e1ff" />
      <pointLight position={[-4, -2, 2]} intensity={22} color="#927cff" />
      <Stars radius={70} depth={40} count={1100} factor={3} saturation={0} fade speed={.5} />
      <Orb />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={!still} autoRotateSpeed={.45} />
    </Canvas>
  </div>;
}
