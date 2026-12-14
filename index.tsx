import '@fontsource/chakra-petch/500.css';
import '@fontsource/chakra-petch/600.css';
import '@fontsource/chakra-petch/700.css';
import '@fontsource/chakra-petch/700-italic.css';
import './index.css';
import { Capacitor } from '@capacitor/core';
import { StatusBar } from '@capacitor/status-bar';
import { createRoot } from 'react-dom/client';
import App from './App';
import { initNativeStorage } from './utils/nativeStorage';
import { initGamepadBridge } from './utils/gamepadBridge';
import { ControllerHudOverlay } from './utils/ControllerHudOverlay';

async function bootstrap(): Promise<void> {
  await initNativeStorage();
  initGamepadBridge();
  if (Capacitor.isNativePlatform()) {
    void StatusBar.hide().catch(() => {});
  }

  const root = createRoot(document.getElementById('root')!);
  root.render(
    <div className="ios-safe-root">
      <App />
      <ControllerHudOverlay />
    </div>,
  );
}

void bootstrap();
