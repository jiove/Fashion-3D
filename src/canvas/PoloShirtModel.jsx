import { useGLTF } from '@react-three/drei';
import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import useConfiguratorStore from '../store/configuratorStore';
import { DynamicTextureManager } from '../utils/textureManager';

export function PoloShirtModel() {
  const { nodes, materials } = useGLTF('/models/PoloShirtWithButtons.glb');
  const meshRef = useRef();
  const textureManager = useMemo(() => new DynamicTextureManager(), []);
  
  const {
    baseColor,
    frontLogo,
    backLogo,
    frontText,
    backText,
    collarColor,
    buttonsColor,
    fabricTexture,
    textColor,
    fontSize,
    fontFamily,
    currentSide
  } = useConfiguratorStore();

  // Debug UV map
  useEffect(() => {
    if (!nodes) return;
    
    console.log('Model nodes:', nodes);
    console.log('Model materials:', materials);
    
    // Check UV attributes
    Object.keys(nodes).forEach(nodeName => {
      const node = nodes[nodeName];
      if (node.geometry && node.geometry.attributes) {
        if (node.geometry.attributes.uv) {
          console.log(`Node ${nodeName} has UV map`);
        } else {
          console.warn(`Node ${nodeName} missing UV map!`);
        }
      }
    });
  }, [nodes, materials]);

  // Handle base color and fabric texture
  useEffect(() => {
    if (!meshRef.current) return;
    
    meshRef.current.traverse((child) => {
      if (!child.isMesh) return;
      
      // Clone material to avoid conflicts
      if (!child.userData.materialCloned) {
        child.material = child.material.clone();
        child.userData.materialCloned = true;
      }
      
      // Apply to main body
      const isMainBody = child.name.toLowerCase().includes('shirt') || 
                        child.name.toLowerCase().includes('body') ||
                        child.name.toLowerCase().includes('polo') ||
                        child === meshRef.current.children[0]; // First mesh is usually main body
      
      if (isMainBody) {
        child.material.color = new THREE.Color(baseColor);
        
        // Apply fabric texture if present
        if (fabricTexture) {
          const textureLoader = new THREE.TextureLoader();
          textureLoader.load(fabricTexture, (texture) => {
            texture.flipY = false; // Critical for GLB
            texture.encoding = THREE.sRGBEncoding;
            texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
            texture.repeat.set(2, 2);
            child.material.map = texture;
            child.material.needsUpdate = true;
          });
        } else {
          // Clear texture if none selected
          if (child.material.map) {
            child.material.map = null;
            child.material.needsUpdate = true;
          }
        }
      }
      
      // Handle collar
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
  }, [baseColor, collarColor, buttonsColor, fabricTexture]);

  // Handle front decals (logo and text)
  useEffect(() => {
    if (!meshRef.current) return;
    
    const applyFrontDecals = async () => {
      const frontCanvas = textureManager.createCanvasTexture('front', 1024, 1024);
      
      // Clear canvas first
      textureManager.clearCanvas(frontCanvas);
      
      // Apply base color to canvas
      textureManager.setCanvasBackground(frontCanvas, baseColor);
      
      // Add logo if present
      if (frontLogo) {
        await textureManager.applyLogoToCanvas(
          frontCanvas,
          frontLogo,
          { x: 0.5, y: 0.4 },
          0.3
        );
      }
      
      // Add text if present
      if (frontText) {
        textureManager.addTextToCanvas(frontCanvas, frontText, {
          fontSize: fontSize,
          fontFamily: fontFamily,
          color: textColor,
          position: { x: 0.5, y: 0.65 },
          strokeColor: '#000000',
          strokeWidth: 2
        });
      }
      
      // Apply texture to mesh
      meshRef.current.traverse((child) => {
        if (child.isMesh) {
          const isMainBody = child.name.toLowerCase().includes('shirt') || 
                            child.name.toLowerCase().includes('body') ||
                            child.name.toLowerCase().includes('polo') ||
                            child === meshRef.current.children[0];
          
          if (isMainBody && currentSide === 'front') {
            // Only apply if we're viewing front
            if (!fabricTexture) {
              // Only use canvas texture if no fabric texture
              child.material.map = frontCanvas.texture;
              child.material.needsUpdate = true;
            }
          }
        }
      });
    };
    
    if (currentSide === 'front' && (frontLogo || frontText)) {
      applyFrontDecals();
    }
  }, [frontLogo, frontText, textColor, fontSize, fontFamily, currentSide, baseColor, fabricTexture, textureManager]);

  // Handle back decals
  useEffect(() => {
    if (!meshRef.current || currentSide !== 'back') return;
    
    const applyBackDecals = async () => {
      const backCanvas = textureManager.createCanvasTexture('back', 1024, 1024);
      
      // Clear canvas first
      textureManager.clearCanvas(backCanvas);
      
      // Apply base color to canvas
      textureManager.setCanvasBackground(backCanvas, baseColor);
      
      // Add logo if present
      if (backLogo) {
        await textureManager.applyLogoToCanvas(
          backCanvas,
          backLogo,
          { x: 0.5, y: 0.4 },
          0.3
        );
      }
      
      // Add text if present
      if (backText) {
        textureManager.addTextToCanvas(backCanvas, backText, {
          fontSize: fontSize,
          fontFamily: fontFamily,
          color: textColor,
          position: { x: 0.5, y: 0.65 },
          strokeColor: '#000000',
          strokeWidth: 2
        });
      }
      
      // Apply texture to mesh
      meshRef.current.traverse((child) => {
        if (child.isMesh) {
          const isMainBody = child.name.toLowerCase().includes('shirt') || 
                            child.name.toLowerCase().includes('body') ||
                            child.name.toLowerCase().includes('polo') ||
                            child === meshRef.current.children[0];
          
          if (isMainBody) {
            if (!fabricTexture) {
              child.material.map = backCanvas.texture;
              child.material.needsUpdate = true;
            }
          }
        }
      });
    };
    
    if (backLogo || backText) {
      applyBackDecals();
    }
  }, [backLogo, backText, textColor, fontSize, fontFamily, currentSide, baseColor, fabricTexture, textureManager]);

  // Cleanup
  useEffect(() => {
    return () => {
      textureManager.dispose();
    };
  }, [textureManager]);

  // Rotate model based on current side
  useEffect(() => {
    if (meshRef.current) {
      const targetRotation = currentSide === 'back' ? Math.PI : 0;
      meshRef.current.rotation.y = targetRotation;
    }
  }, [currentSide]);

  // Render the model
  const renderMesh = () => {
    if (!nodes || Object.keys(nodes).length === 0) {
      console.warn('No nodes found in GLB model');
      return (
        <mesh>
          <boxGeometry args={[1, 1.5, 0.3]} />
          <meshStandardMaterial color={baseColor} />
        </mesh>
      );
    }

    // Try to find the main mesh
    const mainNode = Object.values(nodes).find(node => 
      node.geometry && (
        node.name.toLowerCase().includes('shirt') ||
        node.name.toLowerCase().includes('body') ||
        node.name.toLowerCase().includes('polo')
      )
    ) || Object.values(nodes).find(node => node.geometry);

    if (!mainNode) {
      console.warn('No suitable mesh found in model');
      return (
        <mesh>
          <boxGeometry args={[1, 1.5, 0.3]} />
          <meshStandardMaterial color={baseColor} />
        </mesh>
      );
    }

    return (
      <mesh
        geometry={mainNode.geometry}
        material={materials[Object.keys(materials)[0]] || new THREE.MeshStandardMaterial()}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={baseColor}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
    );
  };

  return (
    <group ref={meshRef} dispose={null}>
      {renderMesh()}
      
      {/* Additional meshes if present */}
      {Object.entries(nodes).map(([key, node]) => {
        if (!node.geometry || key === Object.keys(nodes)[0]) return null;
        
        const isCollar = node.name.toLowerCase().includes('collar');
        const isButton = node.name.toLowerCase().includes('button');
        
        return (
          <mesh
            key={key}
            geometry={node.geometry}
            material={materials[node.material?.name] || materials[Object.keys(materials)[0]]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color={isCollar ? collarColor : isButton ? buttonsColor : baseColor}
              roughness={isButton ? 0.2 : 0.8}
              metalness={isButton ? 0.8 : 0.1}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// Preload the model
useGLTF.preload('/models/PoloShirtWithButtons.glb');