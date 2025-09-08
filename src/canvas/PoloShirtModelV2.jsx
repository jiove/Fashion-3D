import { useGLTF } from '@react-three/drei';
import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import useConfiguratorStore from '../store/configuratorStore';
import { ImprovedTextureManager } from '../utils/improvedTextureManager';

export function PoloShirtModelV2() {
  const { nodes, materials } = useGLTF('/models/PoloShirtWithButtons.glb');
  const meshRef = useRef();
  const textureManager = useMemo(() => new ImprovedTextureManager(), []);
  const textureRef = useRef(null);
  
  const {
    baseColor,
    frontLogo,
    backLogo,
    frontText,
    backText,
    sleeveText,
    collarColor,
    buttonsColor,
    fabricTexture,
    textColor,
    fontSize,
    fontFamily,
    currentSide
  } = useConfiguratorStore();

  // Initialize texture manager
  useEffect(() => {
    if (!textureRef.current) {
      textureRef.current = textureManager.initialize();
      
      // Debug: Show UV regions initially
      if (process.env.NODE_ENV === 'development') {
        // textureManager.showUVDebug(); // Uncomment to see UV regions
      }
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

  // Handle front logo
  useEffect(() => {
    if (textureManager && frontLogo) {
      textureManager.addLogo(frontLogo, 'front', { x: 0.5, y: 0.4 }, 0.3)
        .catch(err => console.error('Error loading front logo:', err));
    }
  }, [frontLogo, textureManager]);

  // Handle back logo
  useEffect(() => {
    if (textureManager && backLogo) {
      textureManager.addLogo(backLogo, 'back', { x: 0.5, y: 0.4 }, 0.3)
        .catch(err => console.error('Error loading back logo:', err));
    }
  }, [backLogo, textureManager]);

  // Handle front text
  useEffect(() => {
    if (textureManager && frontText) {
      textureManager.addText(frontText, 'front', {
        position: { x: 0.5, y: 0.65 },
        fontSize: fontSize,
        fontFamily: fontFamily,
        color: textColor,
        strokeColor: '#ffffff',
        strokeWidth: 2
      });
    }
  }, [frontText, fontSize, fontFamily, textColor, textureManager]);

  // Handle back text
  useEffect(() => {
    if (textureManager && backText) {
      textureManager.addText(backText, 'back', {
        position: { x: 0.5, y: 0.65 },
        fontSize: fontSize,
        fontFamily: fontFamily,
        color: textColor,
        strokeColor: '#ffffff',
        strokeWidth: 2
      });
    }
  }, [backText, fontSize, fontFamily, textColor, textureManager]);

  // Handle sleeve text
  useEffect(() => {
    if (textureManager && sleeveText) {
      // Add to right sleeve
      textureManager.addText(sleeveText, 'rightSleeve', {
        position: { x: 0.5, y: 0.5 },
        fontSize: 24,
        fontFamily: fontFamily,
        color: textColor
      });
    }
  }, [sleeveText, fontFamily, textColor, textureManager]);

  // Handle fabric texture
  useEffect(() => {
    if (textureManager && fabricTexture) {
      textureManager.applyPattern(fabricTexture)
        .catch(err => console.error('Error loading fabric texture:', err));
    }
  }, [fabricTexture, textureManager]);

  // Apply texture to model
  useEffect(() => {
    if (!meshRef.current || !textureRef.current) return;
    
    meshRef.current.traverse((child) => {
      if (!child.isMesh) return;
      
      // Clone material to avoid conflicts
      if (!child.userData.materialCloned) {
        child.material = child.material.clone();
        child.userData.materialCloned = true;
      }
      
      const isMainBody = child.name.toLowerCase().includes('shirt') || 
                        child.name.toLowerCase().includes('body') ||
                        child.name.toLowerCase().includes('polo') ||
                        child === meshRef.current.children[0];
      
      if (isMainBody) {
        // Apply the dynamic texture
        child.material.map = textureRef.current;
        child.material.needsUpdate = true;
        
        // Set material properties
        child.material.roughness = 0.8;
        child.material.metalness = 0.1;
      }
      
      // Handle collar separately if it's a different mesh
      if (child.name.toLowerCase().includes('collar')) {
        child.material.color = new THREE.Color(collarColor);
      }
      
      // Handle buttons
      if (child.name.toLowerCase().includes('button')) {
        child.material.color = new THREE.Color(buttonsColor);
        child.material.metalness = 0.8;
        child.material.roughness = 0.2;
      }
    });
  }, [textureRef.current, collarColor, buttonsColor]);

  // Rotate model based on view side
  useEffect(() => {
    if (meshRef.current) {
      const targetRotation = currentSide === 'back' ? Math.PI : 0;
      meshRef.current.rotation.y = targetRotation;
    }
  }, [currentSide]);

  // Debug UV attributes
  useEffect(() => {
    if (!nodes) return;
    
    console.log('=== UV Debug Info ===');
    Object.keys(nodes).forEach(nodeName => {
      const node = nodes[nodeName];
      if (node.geometry && node.geometry.attributes) {
        const hasUV = !!node.geometry.attributes.uv;
        const hasUV2 = !!node.geometry.attributes.uv2;
        console.log(`Node: ${nodeName}`);
        console.log(`  - UV: ${hasUV ? 'Yes' : 'No'}`);
        console.log(`  - UV2: ${hasUV2 ? 'Yes' : 'No'}`);
        
        if (hasUV) {
          const uvArray = node.geometry.attributes.uv.array;
          console.log(`  - UV count: ${uvArray.length / 2}`);
        }
      }
    });
  }, [nodes]);

  // Render the model
  const renderMesh = () => {
    if (!nodes || Object.keys(nodes).length === 0) {
      console.warn('No nodes found in GLB model');
      return null;
    }

    // Find the main mesh
    const mainNode = Object.values(nodes).find(node => 
      node.geometry && (
        node.name.toLowerCase().includes('shirt') ||
        node.name.toLowerCase().includes('body') ||
        node.name.toLowerCase().includes('polo')
      )
    ) || Object.values(nodes).find(node => node.geometry);

    if (!mainNode) {
      console.warn('No suitable mesh found in model');
      return null;
    }

    return (
      <>
        <mesh
          geometry={mainNode.geometry}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={textureRef.current}
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
        
        {/* Render additional meshes */}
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
                color={isCollar ? collarColor : isButton ? buttonsColor : '#ffffff'}
                roughness={isButton ? 0.2 : 0.8}
                metalness={isButton ? 0.8 : 0.1}
              />
            </mesh>
          );
        })}
      </>
    );
  };

  return (
    <group ref={meshRef} dispose={null}>
      {renderMesh()}
    </group>
  );
}

// Preload the model
useGLTF.preload('/models/PoloShirtWithButtons.glb');