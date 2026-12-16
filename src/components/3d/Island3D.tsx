import React, { useRef, useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

const Island3D = ({ lazy = true }) => {
  const { scene, camera } = useThree()
  const mountRef = useRef(null)

  useEffect(() => {
    if (lazy) {
      // Scene is set up by Three.js provider, just add subtle elements here
    }
    
    // Cleanup on unmount
    return () => {
      // No active intervals/timeouts to clean up
    }
  }, [lazy, scene, camera])

  return (
    <mesh ref={mountRef} className="w-full h-full">
      {/* Ocean floor */}
      <mesh.position.y>-1.5</mesh.position.y>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial 
        color="#89CFF0" 
        opacity={0.6} 
        transparent 
        depthTest={false}
      />
      
      {/* Island silhouette - simplified shape */}
      <group position={[0, 0, 0]}>
        <polygonGeometry 
          args={[[0, 0], [10, 0], [15, 8], [5, 12], [-5, 12], [-15, 8], [-10, 0]]}
        />
        <meshStandardMaterial color="#203C35" />
      </group>
      
      {/* Palm tree simplifaction */}
      <group position={[-8, 2, 0]}>
        <cylinderGeometry args={[0.5, 1, 8, 12]} />
        <meshStandardMaterial color="#2E7D32" />
        <group>
          <sphereGeometry args={[1, 12, 12]} />
          <meshStandardMaterial color="#4CAF50" />
        </group>
      </group>
      
      {/* Sun */}
      <group position={[20, 15, 20]}>
        <mesh>
          <sphereGeometry args={[2, 32, 32]} />
          <meshBasicMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity {0.5} />
        </mesh>
      </group>
    </mesh>
  )
}

export default Island3D