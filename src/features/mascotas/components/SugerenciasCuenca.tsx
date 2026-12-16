import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing } from '@/shared/theme/colors';

interface SugerenciasCuencaProps {
  onSeleccionar: (texto: string) => void;
}

const PREGUNTAS_RAPIDAS = [
  'Mascotas en El Vergel',
  'Mascotas en Centro Histórico',
  'Mascotas en Yanuncay',
  'Perros perdidos',
  '¿Qué hacer si encuentro un perro?',
];

export function SugerenciasCuenca({ onSeleccionar }: SugerenciasCuencaProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Sugerencias rápidas Cuenca:</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
        {PREGUNTAS_RAPIDAS.map((item, idx) => (
          <TouchableOpacity
            key={idx}
            style={styles.chip}
            onPress={() => onSeleccionar(item)}
          >
            <Text style={styles.chipText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: spacing.sm },
  label: { color: colors.textMuted, fontSize: 12, marginBottom: spacing.xs },
  scroll: { flexDirection: 'row' },
  chip: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: spacing.xs,
  },
  chipText: { color: colors.accent, fontSize: 12, fontWeight: '500' },
});
