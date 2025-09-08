import { useGLTF } from '@react-three/drei';
import { useEffect, useRef, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import useConfiguratorStore from '../store/configuratorStore';
import { TextureManagerV3 } from '../utils/textureManagerV3';

export function PoloShirtModelV4() {
  const { nodes, materials } = useGLTF('/models/PoloShirtWithButtons.glb');
  const meshRef = useRef();
  const textureManager = useMemo(() => new TextureManagerV3(), []);
  const textureRef = useRef(null);
  const materialRef = useRef(null);
  
  // Mouse drag rotation state
  const [isDragging, setIsDragging] = useState(false);
  const [rotation, setRotation] = useState(0);
  const dragStart = useRef({ x: 0 });
  const rotationStart = useRef(0);
  const { size } = useThree();
  
  const {
    baseColor,
    frontLogo,
    backLogo,
    frontLogos,
    backLogos,
    frontText,
    backText,
    collarColor,
    buttonsColor,
    textColor,
    fontSize,
    fontFamily,
    currentSide,
    frontLogoPosition,
    frontLogoScale,
    backLogoPosition,
    backLogoScale,
    frontTextPosition,
    frontTextScale,
    backTextPosition,
    backTextScale
  } = useConfiguratorStore();

  // Handle mouse events for rotation
  useEffect(() => {
    const handleMouseDown = (e) => {
      if (e.button === 0) { // Left click only
        setIsDragging(true);
        dragStart.current = { x: e.clientX };
        rotationStart.current = rotation;
      }
    };

    const handleMouseMove = (e) => {
      if (isDragging) {
        const deltaX = e.clientX - dragStart.current.x;
        const rotationSpeed = 0.01;
        setRotation(rotationStart.current + deltaX * rotationSpeed);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseleave', handleMouseUp);

    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseleave', handleMouseUp);
    };
  }, [isDragging, rotation]);

  // Apply rotation to mesh
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = rotation;
    }
  });

  // Initialize texture manager
  useEffect(() => {
    const texture = textureManager.initialize();
    if (texture) {
      textureRef.current = texture;
    }
    
    return () => {
      textureManager.dispose();
    };
  }, [textureManager]);

  // Update base color
  useEffect(() => {
    if (textureManager && textureRef.current) {
      textureManager.setBaseColor(baseColor);
    }
  }, [baseColor, textureManager]);

  // Update front logo
  useEffect(() => {
    if (!textureManager || !textureRef.current) return;
    
    if (frontLogo) {
      textureManager.setFrontLogo(frontLogo);
    } else {
      textureManager.setFrontLogo(null);
    }
  }, [frontLogo, textureManager]);

  // Update back logo
  useEffect(() => {
    if (!textureManager || !textureRef.current) return;
    
    if (backLogo) {
      textureManager.setBackLogo(backLogo);
    } else {
      textureManager.setBackLogo(null);
    }
  }, [backLogo, textureManager]);

  // Update front logo position (separate effect)
  useEffect(() => {
    if (!textureManager || !textureRef.current || !frontLogo) return;
    textureManager.updateFrontLogoPosition(frontLogoPosition);
  }, [frontLogoPosition, textureManager, frontLogo]);

  // Update front logo scale (separate effect)
  useEffect(() => {
    if (!textureManager || !textureRef.current || !frontLogo) return;
    textureManager.updateFrontLogoScale(frontLogoScale);
  }, [frontLogoScale, textureManager, frontLogo]);

  // Update back logo position (separate effect)
  useEffect(() => {
    if (!textureManager || !textureRef.current || !backLogo) return;
    textureManager.updateBackLogoPosition(backLogoPosition);
  }, [backLogoPosition, textureManager, backLogo]);

  // Update back logo scale (separate effect)
  useEffect(() => {
    if (!textureManager || !textureRef.current || !backLogo) return;
    textureManager.updateBackLogoScale(backLogoScale);
  }, [backLogoScale, textureManager, backLogo]);

  // Update front text
  useEffect(() => {
    if (!textureManager || !textureRef.current) return;
    textureManager.setFrontText(frontText);
  }, [frontText, textureManager]);

  // Update back text
  useEffect(() => {
    if (!textureManager || !textureRef.current) return;
    textureManager.setBackText(backText);
  }, [backText, textureManager]);

  // Update front text position
  useEffect(() => {
    if (!textureManager || !textureRef.current || !frontText) return;
    textureManager.updateFrontTextPosition(frontTextPosition);
  }, [frontTextPosition, textureManager, frontText]);

  // Update front text scale
  useEffect(() => {
    if (!textureManager || !textureRef.current || !frontText) return;
    textureManager.updateFrontTextScale(frontTextScale);
  }, [frontTextScale, textureManager, frontText]);

  // Update back text position
  useEffect(() => {
    if (!textureManager || !textureRef.current || !backText) return;
    textureManager.updateBackTextPosition(backTextPosition);
  }, [backTextPosition, textureManager, backText]);

  // Update back text scale
  useEffect(() => {
    if (!textureManager || !textureRef.current || !backText) return;
    textureManager.updateBackTextScale(backTextScale);
  }, [backTextScale, textureManager, backText]);

  // Update text properties
  useEffect(() => {
    if (!textureManager || !textureRef.current) return;
    textureManager.updateTextProperties(textColor, fontSize, fontFamily);
  }, [textColor, fontSize, fontFamily, textureManager]);

  // Update collar color
  useEffect(() => {
    if (!textureManager || !textureRef.current) return;
    textureManager.setCollarColor(collarColor);
  }, [collarColor, textureManager]);

  // Update buttons color
  useEffect(() => {
    if (!textureManager || !textureRef.current) return;
    textureManager.setButtonsColor(buttonsColor);
  }, [buttonsColor, textureManager]);
  
  // Update multiple front logos
  useEffect(() => {
    if (!textureManager || !textureRef.current) return;
    textureManager.setFrontLogos(frontLogos);
  }, [frontLogos, textureManager]);
  
  // Update multiple back logos
  useEffect(() => {
    if (!textureManager || !textureRef.current) return;
    textureManager.setBackLogos(backLogos);
  }, [backLogos, textureManager]);

  // Apply texture to model
  useEffect(() => {
    if (!meshRef.current || !textureRef.current) return;
    
    meshRef.current.traverse((child) => {
      if (!child.isMesh) return;
      
      // Apply the same texture to all meshes since we're handling colors via UV
      if (!materialRef.current) {
        // Create new material once
        materialRef.current = new THREE.MeshStandardMaterial({
          map: textureRef.current,
          roughness: 0.7,
          metalness: 0.0,
          side: THREE.DoubleSide
        });
      } else {
        // Update existing material
        materialRef.current.map = textureRef.current;
        materialRef.current.needsUpdate = true;
      }
      
      child.material = materialRef.current;
    });
  }, [textureRef.current]);

  // Rotate model based on view button
  useEffect(() => {
    if (currentSide === 'back') {
      setRotation(Math.PI);
    } else {
      setRotation(0);
    }
  }, [currentSide]);

  // Render mesh
  if (!nodes || Object.keys(nodes).length === 0) {
    return (
      <mesh>
        <boxGeometry args={[1, 1.5, 0.3]} />
        <meshStandardMaterial color="#007ACC" />
      </mesh>
    );
  }

  // Find main mesh
  const mainNode = Object.values(nodes).find(node => 
    node.geometry && (
      node.name.toLowerCase().includes('shirt') ||
      node.name.toLowerCase().includes('body') ||
      node.name.toLowerCase().includes('polo')
    )
  ) || Object.values(nodes).find(node => node.geometry);

  if (!mainNode) {
    return null;
  }

  return (
    <group ref={meshRef} dispose={null}>
      <mesh
        geometry={mainNode.geometry}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={textureRef.current}
          roughness={0.7}
          metalness={0.0}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

// Preload model
useGLTF.preload('/models/PoloShirtWithButtons.glb');