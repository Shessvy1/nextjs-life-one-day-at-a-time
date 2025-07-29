'use client';

import * as amplitude from '@amplitude/analytics-browser';
import { Experiment } from '@amplitude/experiment-js-client';

// ✅ Global experiment instance (initialized once)
const experiment = Experiment.initialize('b5ab80c8af8bdf7c621cd2b0d75301e5', {
  fetchOnStart: true,
});

export const initializeAmplitude = () => {
  try {
    if (typeof window !== 'undefined') {
      window.amplitude = amplitude;
      console.log('🔍 Amplitude Debug: Function Called');

      amplitude.init('b5ab80c8af8bdf7c621cd2b0d75301e5', {
        autocapture: true,
        logLevel:
          process.env.NODE_ENV === 'development'
            ? amplitude.Types.LogLevel.Debug
            : amplitude.Types.LogLevel.None,
      });

  

      amplitude.track('Home Page Hit', {
        environment: process.env.NODE_ENV,
        timestamp: new Date().toISOString(),
      });

      console.log('🔍 Amplitude Debug: Initialization successful');
      console.log('🔍 Amplitude Debug: Test event "Home Page Hit" sent');
    }
  } catch (error) {
    console.error('❌ Amplitude Init Error:', error);
  }
};

export const sendTestEvent = () => {
  try {
    amplitude.track('TEST_EVENT', {
      timestamp: new Date().toISOString(),
    });
    console.log('🔍 Amplitude Debug: Test event sent successfully');
  } catch (error) {
    console.error('❌ Amplitude Test Event Error:', error);
  }
};

export const getBlogLayoutFlag = async () => {
  try {
    if (process.env.NODE_ENV === 'development') {
      localStorage.clear();
      console.warn('🧹 Cleared localStorage in dev mode');
    }

    await experiment.start();

    const variant = experiment.variant('blog_post_layout');
    console.log('🎛 Full Variant Object:', variant);

    const value = variant?.payload || variant?.value;

    console.log('🎛 Cleaned Flag Payload:', value);

    if (!value || typeof value !== 'object' || Object.keys(value).length === 0) {
      console.warn('⚠️ No valid layout flag found, using fallback layout');
      return {
        layout: 'carousel',
        titlePosition: 'above',
        gradient: false,
        showDescription: true,
        cardCount: 3,
      };
    }

    return {
      layout: value.layout?.toLowerCase?.() ?? 'carousel',
      titlePosition: value.titlePosition?.toLowerCase?.() ?? 'above',
      gradient: !!value.gradient,
      showDescription: !!value.showDescription,
      cardCount: Number(value.cardCount ?? 3),
    };
  } catch (err) {
    console.error('❌ Experiment fetch error:', err);
    return {
      layout: 'carousel',
      titlePosition: 'above',
      gradient: false,
      showDescription: true,
      cardCount: 3,
    };
  }
};

// ✅ Explicit exports
export { amplitude, experiment };
