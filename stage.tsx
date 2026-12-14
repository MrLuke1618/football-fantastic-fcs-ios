import '@fontsource/chakra-petch/500.css';
import '@fontsource/chakra-petch/600.css';
import '@fontsource/chakra-petch/700.css';
import '@fontsource/chakra-petch/700-italic.css';
import './index.css';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { initGamepadBridge } from './utils/gamepadBridge';
import { TouchGuideBridge } from './utils/touchGuide';

const StageTouchOverlay: React.FC = () => {
  const [guideMode, setGuideMode] = useState<boolean>(() =>
    Boolean((window as unknown as { __iosGuideMode?: boolean }).__iosGuideMode),
  );

  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (ev.data && ev.data.type === 'IOS_GUIDE_MODE') {
        setGuideMode(Boolean(ev.data.active));
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <TouchGuideBridge
      guideMode={guideMode}
      onToggleGuideMode={() => {
        setGuideMode((prev) => {
          const next = !prev;
          window.parent?.postMessage({ type: 'IOS_GUIDE_MODE_SYNC', active: next }, '*');
          return next;
        });
      }}
    />
  );
};

initGamepadBridge();

const touchHost = document.getElementById('stage-touch-root');
if (touchHost) {
  createRoot(touchHost).render(<StageTouchOverlay />);
}

void import('./browserGame.js');
