import * as ImagePicker from 'expo-image-picker';
import { Alert, Platform } from 'react-native';

export function useCameraAndGallery() {
  const tomarFotoCamara = async (): Promise<{ uri: string; base64: string } | null> => {
    try {
      if (Platform.OS !== 'web') {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permiso denegado', 'Se necesita acceso a la cámara para capturar fotos.');
          return null;
        }
      }

      const res = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
        base64: true,
      });

      if (!res.canceled && res.assets && res.assets[0]?.uri) {
        return { uri: res.assets[0].uri, base64: res.assets[0].base64 || '' };
      }
    } catch (err) {
      console.warn('Error al capturar cámara:', err);
      Alert.alert('Error', 'No se pudo abrir la cámara.');
    }
    return null;
  };

  const seleccionarGaleria = async (): Promise<{ uri: string; base64: string } | null> => {
    try {
      if (Platform.OS !== 'web') {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permiso denegado', 'Se necesita acceso a la galería.');
          return null;
        }
      }

      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.7,
        base64: true,
      });

      if (!res.canceled && res.assets && res.assets[0]?.uri) {
        return { uri: res.assets[0].uri, base64: res.assets[0].base64 || '' };
      }
    } catch (err) {
      console.warn('Error al acceder a galería:', err);
      Alert.alert('Error', 'No se pudo abrir la galería.');
    }
    return null;
  };

  return { tomarFotoCamara, seleccionarGaleria };
}
