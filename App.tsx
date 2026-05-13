import React from 'react';
import { useMediaPipe } from './hooks/useMediaPipe';

const App: React.FC = () => {
  const { isReady, error, videoRef, canvasRef } = useMediaPipe();

  return (
    <div className="app">
      <header>
        <h1>TEMPO STRIKE</h1>
      </header>
      <main>
        {error && <p className="error">Error: {error.message}</p>}
        {!isReady && <p>Loading MediaPipe...</p>}
        <div className="game-container">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            style={{ display: 'none' }}
          />
          <canvas ref={canvasRef} />
        </div>
      </main>
    </div>
  );
};

export default App;