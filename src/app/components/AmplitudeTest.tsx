// src/app/components/AmplitudeTest.tsx
'use client';
import { useState } from 'react';
import * as amplitude from '@amplitude/analytics-browser';
import { sendTestEvent } from '../lib/amplitude';

export default function AmplitudeTest() {
  const [lastEventTime, setLastEventTime] = useState<string | null>(null);

  const handleTestEvent = () => {
    try {
      sendTestEvent();
      setLastEventTime(new Date().toLocaleTimeString());
    } catch (error) {
      console.error('Failed to send test event:', error);
      alert('Failed to send test event! Check console for details.');
    }
  };

  return (
    <div className="fixed bottom-4 right-4 flex flex-col gap-2">
      <button 
        onClick={handleTestEvent}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Test Amplitude Event
      </button>
      {lastEventTime && (
        <div className="text-sm text-gray-600">
          Last event sent: {lastEventTime}
        </div>
      )}
    </div>
  );
}