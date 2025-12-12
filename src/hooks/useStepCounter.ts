import { useState, useEffect } from 'react';
import { Motion } from '@capacitor/motion';

const STEP_THRESHOLD = 1.2; // Adjust this value based on testing
const STEP_DELAY = 500; // Time in ms to wait between steps

export const useStepCounter = () => {
  const [steps, setSteps] = useState(0);
  const [isCounting, setIsCounting] = useState(false);

  useEffect(() => {
    let lastStepTime = 0;
    let lastAcceleration: { x: number; y: number; z: number; } | null = null;

    const startTracking = async () => {
        try {
            await Motion.addListener('accel', (event) => {
                const now = Date.now();
                if (now - lastStepTime < STEP_DELAY) {
                    return;
                }

                const { x, y, z } = event.acceleration;
                const accelerationMagnitude = Math.sqrt(x * x + y * y + z * z);

                if (lastAcceleration) {
                    const delta = Math.abs(accelerationMagnitude - Math.sqrt(lastAcceleration.x * lastAcceleration.x + lastAcceleration.y * lastAcceleration.y + lastAcceleration.z * lastAcceleration.z));
                    if (delta > STEP_THRESHOLD) {
                        setSteps(prevSteps => prevSteps + 1);
                        lastStepTime = now;
                    }
                }

                lastAcceleration = { x, y, z };
            });
        } catch(e) {
            console.error('Error starting motion listener', e);
        }
    };

    if (isCounting) {
      startTracking();
    } 

    return () => {
      Motion.removeAllListeners();
    };
  }, [isCounting]);

  return { steps, isCounting, setIsCounting };
};
