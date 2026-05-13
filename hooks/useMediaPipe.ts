import { useEffect, useRef, useState } from 'react';

export const useMediaPipe = () => {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const initializeMediaPipe = async () => {
      try {
        // Load MediaPipe libraries dynamically
        const vision = await import('@mediapipe/tasks-vision');
        const camera = await import('@mediapipe/camera_utils');

        setIsReady(true);
      } catch (err) {
        setError(err as Error);
      }
    };

    initializeMediaPipe();
  }, []);

  return { isReady, error, videoRef, canvasRef };
};