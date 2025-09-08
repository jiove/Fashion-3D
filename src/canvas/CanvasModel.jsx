import { Canvas } from '@react-three/fiber';
import { Environment, Center, OrbitControls } from '@react-three/drei';
import { PoloShirtModelV4 } from './PoloShirtModelV4';
import { CameraRig } from './CameraRig';
import { Suspense } from 'react';

function Loader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
      <div className="text-white text-xl">Loading 3D Model...</div>
    </div>
  );
}

export function CanvasModel() {
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ position: [0, 0, 2.5], fov: 25 }}
        gl={{ 
          preserveDrawingBuffer: true,
          antialias: true,
        }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={2048}
          shadow-camera-far={50}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
        />
        
        <spotLight
          position={[-5, 5, 5]}
          intensity={0.5}
          angle={0.5}
          penumbra={0.5}
        />

        <Environment preset="city" />
        
        <Suspense fallback={null}>
          <CameraRig>
            <Center>
              <PoloShirtModelV4 />
            </Center>
          </CameraRig>
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          enableRotate={false}
          minDistance={1.5}
          maxDistance={5}
          rotateSpeed={0}
          enableDamping={false}
          mouseButtons={{
            LEFT: null,    // Disabled - we'll handle with model rotation
            MIDDLE: 1,     // ZOOM
            RIGHT: null    // Disabled
          }}
        />
      </Canvas>
      
      <Suspense fallback={<Loader />}>
        {null}
      </Suspense>
    </div>
  );
}