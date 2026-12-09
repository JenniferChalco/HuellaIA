import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useReportes } from '@/features/mascotas/hooks/useReportes';
import { ImagePickerBox } from '@/features/mascotas/components/ImagePickerBox';
import { MatchCard } from '@/features/mascotas/components/MatchCard';
import { colors, spacing } from '@/shared/theme/colors';

export default function BuscarIAScreen() {
  const { todosReportes, analizarFoto, cargandoIA, ultimoAnalisis } = useReportes();
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string>('');

  const handleImageSelected = (uri: string, base64: string) => {
    setImageUri(uri);
    setImageBase64(base64);
  };

  const handleAnalizar = async () => {
    if (!imageBase64) {
      Alert.alert('Atención', 'Por favor selecciona una foto primero.');
      return;
    }
    await analizarFoto(imageBase64);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>🧠 Búsqueda Visual IA</Text>
      <Text style={styles.subtitle}>Sube la foto de la mascota para analizar rasgos y buscar coincidencias.</Text>

      <ImagePickerBox imageUri={imageUri} onImageSelected={handleImageSelected} />

      <TouchableOpacity
        style={[styles.button, cargandoIA && styles.buttonDisabled]}
        onPress={handleAnalizar}
        disabled={cargandoIA}
      >
        {cargandoIA ? (
          <ActivityIndicator color={colors.primaryText} />
        ) : (
          <Text style={styles.buttonText}>Analizar con Gemini IA</Text>
        )}
      </TouchableOpacity>

      {ultimoAnalisis && (
        <View style={styles.resultadoContainer}>
          <Text style={styles.seccionTitulo}>Rasgos Detectados:</Text>
          <View style={styles.rasgosRow}>
            {ultimoAnalisis.rasgos.map((rasgo, idx) => (
              <View key={idx} style={styles.rasgoBadge}>
                <Text style={styles.rasgoText}>{rasgo}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.seccionTitulo}>Coincidencias en Reportes:</Text>
          {ultimoAnalisis.coincidencias.map((coincidencia) => {
            const reporteEncontrado = todosReportes.find((r) => r.id === coincidencia.reporteId);
            return (
              <MatchCard
                key={coincidencia.reporteId}
                coincidencia={coincidencia}
                reporte={reporteEncontrado}
              />
            );
          })}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  title: { color: colors.text, fontSize: 22, fontWeight: 'bold', marginBottom: spacing.xs },
  subtitle: { color: colors.textMuted, fontSize: 13, marginBottom: spacing.md },
  button: { backgroundColor: colors.text, padding: spacing.md, borderRadius: 8, alignItems: 'center', marginVertical: spacing.md },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: colors.primaryText, fontWeight: 'bold', fontSize: 16 },
  resultadoContainer: { marginTop: spacing.md },
  seccionTitulo: { color: colors.text, fontSize: 16, fontWeight: 'bold', marginBottom: spacing.sm, marginTop: spacing.sm },
  rasgosRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.md },
  rasgoBadge: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: 6, marginRight: spacing.xs, marginBottom: spacing.xs },
  rasgoText: { color: colors.accent, fontSize: 12 },
});
