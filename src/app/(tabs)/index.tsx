import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useReportes } from '@/features/mascotas/hooks/useReportes';
import { ReporteCard } from '@/features/mascotas/components/ReporteCard';
import { colors, spacing } from '@/shared/theme/colors';

export default function ExplorarScreen() {
  const { reportes, filtro, setFiltro, marcarResuelto } = useReportes();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🐾 HuellaIA Cuenca</Text>
      <View style={styles.filtrosRow}>
        {(['todos', 'perdido', 'encontrado'] as const).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filtroBtn, filtro === f && styles.filtroBtnActive]}
            onPress={() => setFiltro(f)}
          >
            <Text style={[styles.filtroText, filtro === f && styles.filtroTextActive]}>
              {f.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={reportes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ReporteCard reporte={item} onToggleResuelto={marcarResuelto} />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: spacing.md,
  },
  filtrosRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  filtroBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.xs,
    borderRadius: 8,
  },
  filtroBtnActive: {
    backgroundColor: colors.border,
  },
  filtroText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: 'bold',
  },
  filtroTextActive: {
    color: colors.text,
  },
  list: {
    paddingBottom: spacing.xl,
  },
});
