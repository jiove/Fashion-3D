import { useGLTF } from '@react-three/drei';
import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import useConfiguratorStore from '../store/configuratorStore';
import { TextureManagerV3 } from '../utils/textureManagerV3';

export function PoloShirtModelV4() {
  const { nodes, materials } = useGLTF('/models/PoloShirtWithButtons.glb');
  const meshRef = useRef();
  const textureManager = useMemo(() => new TextureManagerV3(), []);
  const textureRef = useRef(null);
  const materialRef = useRef(null);
  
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
      
      // Main body - apply dynamic texture
      const isMainBody = child.name.toLowerCase().includes('shirt') || 
                        child.name.toLowerCase().includes('body') ||
                        child.name.toLowerCase().includes('polo') ||
                        child === meshRef.current.children[0];
      
      if (isMainBody) {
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
      }
      
      // Collar - separate color
      if (child.name.toLowerCase().includes('collar')) {
        if (!child.userData.originalMaterial) {
          child.userData.originalMaterial = child.material.clone();
        }
        child.material = child.userData.originalMaterial;
        child.material.color = new THREE.Color(collarColor);
      }
      
      // Buttons - separate color
      if (child.name.toLowerCase().includes('button')) {
        if (!child.userData.originalMaterial) {
          child.userData.originalMaterial = new THREE.MeshStandardMaterial({
            color: buttonsColor,
            roughness: 0.3,
            metalness: 0.7
          });
        }
        child.material = child.userData.originalMaterial;
        child.material.color = new THREE.Color(buttonsColor);
      }
    });
  }, [textureRef.current, collarColor, buttonsColor]);

  // Rotate model based on view
  useEffect(() => {
    if (meshRef.current) {
      const targetRotation = currentSide === 'back' ? Math.PI : 0;
      meshRef.current.rotation.y = targetRotation;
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
        />
      </mesh>
      
      {/* Additional meshes for collar, buttons, etc. */}
      {Object.entries(nodes).map(([key, node]) => {
        if (!node.geometry || node === mainNode) return null;
        
        const isCollar = node.name.toLowerCase().includes('collar');
        const isButton = node.name.toLowerCase().includes('button');
        
        if (!isCollar && !isButton) return null;
        
        return (
          <mesh
            key={key}
            geometry={node.geometry}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color={isCollar ? collarColor : isButton ? buttonsColor : '#FFFFFF'}
              roughness={isButton ? 0.3 : 0.7}
              metalness={isButton ? 0.7 : 0.0}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// Preload model
useGLTF.preload('/models/PoloShirtWithButtons.glb');