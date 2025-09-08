import { CanvasModel } from './canvas/CanvasModel';
import { PlayfulConfiguratorUI } from './components/PlayfulConfiguratorUI';
import './App.css';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', background: 'linear-gradient(to bottom right, #f3f4f6, #e5e7eb)', overflow: 'hidden' }}>
      {/* 3D Canvas */}
      <div style={{ width: '100%', height: '100%' }}>
        <CanvasModel />
      </div>
      
      {/* Configurator UI Panel */}
      <div style={{
        position: 'fixed',
        right: 0,
        top: 0,
        height: '100%',
        width: '320px',
        backgroundColor: 'white',
        boxShadow: '-4px 0 20px rgba(0,0,0,0.1)',
        overflowY: 'auto',
        zIndex: 50
      }}>
        <PlayfulConfiguratorUI />
      </div>
      
      {/* Header */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        padding: '24px',
        zIndex: 10
      }}>
        <h1 style={{
          fontSize: '30px',
          fontWeight: 'bold',
          color: '#1f2937',
          marginBottom: '8px'
        }}>
          Polo Shirt 3D Configurator
        </h1>
        <p style={{
          color: '#6b7280',
          fontSize: '16px'
        }}>
          Customize your perfect polo shirt
        </p>
      </div>
    </div>
  );
}

export default App;
