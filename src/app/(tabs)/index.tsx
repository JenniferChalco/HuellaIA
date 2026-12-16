import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useReportes } from '@/features/mascotas/hooks/useReportes';
import { ReporteCard } from '@/features/mascotas/components/ReporteCard';
import { SearchBar } from '@/features/mascotas/components/SearchBar';
import { colors, spacing } from '@/shared/theme/colors';

export default function ExplorarScreen() {
  const { reportes, filtro, setFiltro, busqueda, setBusqueda, limpiarBusqueda, marcarResuelto, cargando } = useReportes();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🐾 HuellaIA Cuenca</Text>
      
      <SearchBar
        value={busqueda}
        onChangeText={setBusqueda}
        onClear={limpiarBusqueda}
        totalResultados={reportes.length}
      />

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

      {cargando ? (
        <ActivityIndicator size="large" color={colors.text} style={styles.loader} />
      ) : (
        <FlatList
          data={reportes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ReporteCard reporte={item} onToggleResuelto={marcarResuelto} />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={styles.emptyTitle}>Sin coincidencias</Text>
              <Text style={styles.emptyText}>
                {busqueda
                  ? `No se encontraron reportes para "${busqueda}". Intenta con otro nombre, sector o color.`
                  : 'No hay reportes registrados en este momento.'}
              </Text>
            </View>
          }
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.md, paddingTop: spacing.lg },
  title: { color: colors.text, fontSize: 22, fontWeight: 'bold', marginBottom: spacing.sm },
  filtrosRow: { flexDirection: 'row', marginBottom: spacing.md },
  filtroBtn: { flex: 1, paddingVertical: spacing.sm, alignItems: 'center', backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, marginRight: spacing.xs, borderRadius: 8 },
  filtroBtnActive: { backgroundColor: colors.border },
  filtroText: { color: colors.textMuted, fontSize: 12, fontWeight: 'bold' },
  filtroTextActive: { color: colors.text },
  list: { paddingBottom: spacing.xl },
  loader: { marginTop: spacing.xl },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', padding: spacing.xl, marginTop: spacing.lg },
  emptyIcon: { fontSize: 40, marginBottom: spacing.sm },
  emptyTitle: { color: colors.text, fontSize: 16, fontWeight: 'bold', marginBottom: spacing.xs },
  emptyText: { color: colors.textMuted, fontSize: 13, textAlign: 'center' },
});
