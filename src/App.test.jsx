import { useState, useEffect } from 'react';
import { CanvasModel } from './canvas/CanvasModel';
import { ConfiguratorUI } from './components/ConfiguratorUI';
import './App.css';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Check if components are loading
    console.log('App mounted');
    setIsLoaded(true);
  }, []);

  return (
    <div className="w-full h-screen relative bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
      {/* Debug info */}
      {!isLoaded && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xl">
          Loading...
        </div>
      )}
      
      {/* 3D Canvas */}
      <div className="w-full h-full">
        <CanvasModel />
      </div>
      
      {/* Configurator UI - Panel on the right */}
      <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl overflow-y-auto z-50">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Configurator</h2>
          <ConfiguratorUI />
        </div>
      </div>
      
      {/* Header */}
      <div className="absolute top-0 left-0 p-6 z-10">
        <h1 className="text-3xl font-bold text-gray-800 drop-shadow-lg">
          Polo Shirt 3D Configurator
        </h1>
        <p className="text-gray-600 mt-2">
          Customize your perfect polo shirt
        </p>
      </div>
    </div>
  );
}

export default App;