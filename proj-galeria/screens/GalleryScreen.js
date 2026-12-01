import { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, Pressable, Linking, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getPhotos } from './storage';

function openMap({ latitude, longitude }) {
  const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
  Linking.openURL(url).catch(console.log);
}

export default function GalleryScreen({ onBack }) {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    getPhotos().then(setPhotos).catch(console.log);
  }, []);

  function renderPhoto({ item }) {
    const { location } = item;

    return (
      <View style={styles.card}>
        <Image source={{ uri: item.uri }} style={styles.image} />
        <Text style={styles.text}>{new Date(item.createdAt).toLocaleString('pt-BR')}</Text>
        {location ? (
          <>
            <Text style={styles.text}>
              {location.address ||
                `${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}`}
            </Text>
            <Pressable onPress={() => openMap(location)}>
              <Text style={styles.link}>Abrir no Google Maps</Text>
            </Pressable>
          </>
        ) : (
          <Text style={styles.text}>Sem localização</Text>
        )}
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Pressable style={styles.button} onPress={onBack}>
        <Text style={styles.buttonText}>Voltar para a câmera</Text>
      </Pressable>
      <FlatList
        data={photos}
        keyExtractor={(item) => item.id}
        numColumns={2}
        ListEmptyComponent={<Text style={styles.empty}>Nenhuma foto ainda.</Text>}
        renderItem={renderPhoto}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 8 },
  button: { backgroundColor: '#1a73e8', padding: 14, borderRadius: 8, margin: 8 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
  card: { width: '50%', padding: 8 },
  image: { width: '100%', aspectRatio: 1, borderRadius: 8 },
  text: { fontSize: 12, textAlign: 'center', marginTop: 4 },
  link: { color: '#1a73e8', fontSize: 12, textAlign: 'center', marginTop: 6, fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 32 },
});