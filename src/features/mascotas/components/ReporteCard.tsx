import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { ReporteMascota } from '../types/mascota.types';
import { colors, spacing } from '@/shared/theme/colors';

interface ReporteCardProps {
  reporte: ReporteMascota;
  onToggleResuelto: (id: string) => void;
}

export function ReporteCard({ reporte, onToggleResuelto }: ReporteCardProps) {
  const esPerdido = reporte.tipo === 'perdido';

  return (
    <View style={[styles.card, reporte.resuelto && styles.cardResuelto]}>
      <Image source={{ uri: reporte.fotoUri }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.nombre}>{reporte.nombre}</Text>
          <View
            style={[
              styles.badge,
              { backgroundColor: reporte.resuelto ? colors.border : esPerdido ? colors.danger : colors.success },
            ]}
          >
            <Text style={styles.badgeText}>
              {reporte.resuelto ? 'Resuelto' : esPerdido ? 'Perdido' : 'Encontrado'}
            </Text>
          </View>
        </View>

        <Text style={styles.zona}>📍 {reporte.zona}</Text>
        <Text style={styles.descripcion} numberOfLines={2}>
          {reporte.descripcion}
        </Text>

        <View style={styles.footerRow}>
          <Text style={styles.contacto}>📞 {reporte.contacto}</Text>
          <TouchableOpacity
            style={styles.resolveButton}
            onPress={() => onToggleResuelto(reporte.id)}
          >
            <Text style={styles.resolveButtonText}>
              {reporte.resuelto ? 'Reabrir' : 'Resolver'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  cardResuelto: {
    opacity: 0.6,
  },
  image: {
    width: '100%',
    height: 160,
  },
  content: {
    padding: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  nombre: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    color: colors.text,
    fontSize: 11,
    fontWeight: 'bold',
  },
  zona: {
    color: colors.textMuted,
    fontSize: 13,
    marginBottom: spacing.xs,
  },
  descripcion: {
    color: colors.text,
    fontSize: 14,
    marginBottom: spacing.sm,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  contacto: {
    color: colors.accent,
    fontSize: 13,
  },
  resolveButton: {
    backgroundColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 6,
  },
  resolveButtonText: {
    color: colors.text,
    fontSize: 12,
  },
});
