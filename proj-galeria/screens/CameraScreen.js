import { useRef, useState } from 'react';
import { View, Text, Pressable, Linking, Platform, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import { SafeAreaView } from 'react-native-safe-area-context';
import { savePhoto } from './storage';

// Retorna null se não for possível obter a localização
async function getLocation() {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return null;

    // Desiste após 10 segundos para o app não ficar travado
    const timeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Tempo esgotado')), 10000)
    );
    const position = await Promise.race([
      Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }),
      timeout,
    ]);
    const { latitude, longitude } = position.coords;
    let address = '';

    if (Platform.OS !== 'web') {
      try {
        const [place] = await Location.reverseGeocodeAsync({ latitude, longitude });
        if (place) {
          address = [place.street, place.district, place.city, place.region]
            .filter(Boolean)
            .join(', ');
        }
      } catch (error) {
        console.log(error);
      }
    }

    return { latitude, longitude, address };
  } catch (error) {
    console.log(error);
    return null;
  }
}

export default function CameraScreen({ onOpenGallery }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const cameraRef = useRef(null);

  function toggleCamera() {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  }

  async function takePhoto() {
    try {
      setSaving(true);
      setMessage('');
      const result = await cameraRef.current.takePictureAsync({ quality: 0.5 });
      setMessage('Obtendo localização...');
      const location = await getLocation();
      await savePhoto(result.uri, location);
      setMessage(location ? 'Foto salva com localização!' : 'Foto salva sem localização.');
    } catch (error) {
      console.log(error);
      setMessage('Não foi possível salvar a foto.');
    } finally {
      setSaving(false);
    }
  }

  function renderCamera() {
    if (!permission) {
      return <Text style={styles.info}>Carregando...</Text>;
    }

    if (!permission.granted) {
      const blocked = !permission.canAskAgain && Platform.OS !== 'web';
      return (
        <View style={styles.center}>
          <Text style={styles.info}>Precisamos da permissão para usar a câmera.</Text>
          <Pressable
            style={styles.button}
            onPress={blocked ? () => Linking.openSettings() : requestPermission}
          >
            <Text style={styles.buttonText}>
              {blocked ? 'Abrir configurações' : 'Permitir câmera'}
            </Text>
          </Pressable>
        </View>
      );
    }

    return (
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={facing}
        onCameraReady={() => setReady(true)}
      />
    );
  }

  const disabled = !permission?.granted || !ready || saving;

  return (
    <SafeAreaView style={styles.container}>
      {renderCamera()}
      <Text style={styles.info}>{message}</Text>
      <Pressable
        style={[styles.button, disabled && styles.disabled]}
        onPress={toggleCamera}
        disabled={disabled}
      >
        <Text style={styles.buttonText}>Virar câmera</Text>
      </Pressable>
      <Pressable
        style={[styles.button, disabled && styles.disabled]}
        onPress={takePhoto}
        disabled={disabled}
      >
        <Text style={styles.buttonText}>{saving ? 'Salvando...' : 'Tirar foto'}</Text>
      </Pressable>
      <Pressable
        style={[styles.button, saving && styles.disabled]}
        onPress={onOpenGallery}
        disabled={saving}
      >
        <Text style={styles.buttonText}>Ver galeria</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  center: { flex: 1, justifyContent: 'center', gap: 8 },
  camera: { flex: 1 },
  info: { textAlign: 'center' },
  button: { backgroundColor: '#1a73e8', padding: 14, borderRadius: 8 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  disabled: { opacity: 0.5 },
});