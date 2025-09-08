import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import useConfiguratorStore from '../store/configuratorStore';

export function CameraRig({ children }) {
  const group = useRef();
  const currentSide = useConfiguratorStore((state) => state.currentSide);

  useFrame((state, delta) => {
    if (!group.current) return;
    
    // Simple lerp for smooth movement
    const lerpFactor = 1 - Math.pow(0.001, delta);
    
    // Set model rotation based on mouse
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y / 10,
      lerpFactor * 0.25
    );
    
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      -state.pointer.x / 5,
      lerpFactor * 0.25
    );
  });

  return <group ref={group}>{children}</group>;
}