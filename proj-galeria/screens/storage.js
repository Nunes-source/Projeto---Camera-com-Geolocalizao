import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'photos';

export async function getPhotos() {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
}

export async function savePhoto(uri, location) {
  const photo = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    uri,
    location,
  };
  const photos = await getPhotos();
  await AsyncStorage.setItem(KEY, JSON.stringify([photo, ...photos]));
}