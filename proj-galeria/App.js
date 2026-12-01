import { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CameraScreen from './screens/CameraScreen';
import GalleryScreen from './screens/GalleryScreen';

export default function App() {
  const [screen, setScreen] = useState('camera');

  return (
    <SafeAreaProvider>
      {screen === 'camera' ? (
        <CameraScreen onOpenGallery={() => setScreen('gallery')} />
      ) : (
        <GalleryScreen onBack={() => setScreen('camera')} />
      )}
    </SafeAreaProvider>
  );
}