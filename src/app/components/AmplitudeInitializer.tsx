// src/app/components/AmplitudeInitializer.tsx
'use client';

import { useEffect } from 'react';
import { initializeAmplitude } from '../lib/amplitude';

const AmplitudeInitializer = () => {
  useEffect(() => {
    initializeAmplitude();
  }, []); // Runs once on component mount

  return null; // This component does not render any UI
};

export default AmplitudeInitializer;
