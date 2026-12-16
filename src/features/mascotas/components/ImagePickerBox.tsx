import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useCameraAndGallery } from '../hooks/useCameraAndGallery';
import { colors, spacing } from '@/shared/theme/colors';

interface ImagePickerBoxProps {
  imageUri: string | null;
  onImageSelected: (uri: string, base64: string) => void;
  onClear?: () => void;
}

export function ImagePickerBox({ imageUri, onImageSelected, onClear }: ImagePickerBoxProps) {
  const { tomarFotoCamara, seleccionarGaleria } = useCameraAndGallery();

  const handleCamara = async () => {
    const res = await tomarFotoCamara();
    if (res) onImageSelected(res.uri, res.base64);
  };

  const handleGaleria = async () => {
    const res = await seleccionarGaleria();
    if (res) onImageSelected(res.uri, res.base64);
  };

  return (
    <View style={styles.container}>
      {imageUri ? (
        <View style={styles.imageWrapper}>
          <Image source={{ uri: imageUri }} style={styles.image} />
          <View style={styles.imageOverlay}>
            <TouchableOpacity style={styles.changeBtn} onPress={handleCamara}>
              <Text style={styles.btnText}>📷 Cámara</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.changeBtn} onPress={handleGaleria}>
              <Text style={styles.btnText}>🖼️ Galería</Text>
            </TouchableOpacity>
            {onClear && (
              <TouchableOpacity style={styles.removeBtn} onPress={onClear}>
                <Text style={styles.btnText}>✕ Cambiar</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ) : (
        <View style={styles.actionsContainer}>
          <Text style={styles.titleText}>Adjuntar o capturar foto de la mascota</Text>
          <View style={styles.buttonsRow}>
            <TouchableOpacity style={styles.actionBtn} onPress={handleCamara}>
              <Text style={styles.icon}>📷</Text>
              <Text style={styles.actionText}>Cámara en Vivo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} onPress={handleGaleria}>
              <Text style={styles.icon}>🖼️</Text>
              <Text style={styles.actionText}>Subir Galería</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', marginVertical: spacing.sm },
  imageWrapper: { width: '100%', height: 200, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: colors.border },
  image: { width: '100%', height: '100%' },
  imageOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(9, 9, 11, 0.85)', flexDirection: 'row', justifyContent: 'space-around', padding: spacing.xs },
  changeBtn: { paddingHorizontal: spacing.sm, paddingVertical: 4, backgroundColor: colors.card, borderRadius: 6, borderWidth: 1, borderColor: colors.border },
  removeBtn: { paddingHorizontal: spacing.sm, paddingVertical: 4, backgroundColor: colors.danger, borderRadius: 6 },
  btnText: { color: colors.text, fontSize: 12, fontWeight: 'bold' },
  actionsContainer: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: spacing.md, alignItems: 'center' },
  titleText: { color: colors.textMuted, fontSize: 13, marginBottom: spacing.sm },
  buttonsRow: { flexDirection: 'row', width: '100%', justifyContent: 'space-between' },
  actionBtn: { flex: 1, backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: spacing.sm, alignItems: 'center', marginHorizontal: spacing.xs },
  icon: { fontSize: 24, marginBottom: 4 },
  actionText: { color: colors.text, fontSize: 13, fontWeight: 'bold' },
});
