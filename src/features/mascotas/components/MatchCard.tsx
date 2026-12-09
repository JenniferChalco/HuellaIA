import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ResultadoCoincidencia, ReporteMascota } from '../types/mascota.types';
import { colors, spacing } from '@/shared/theme/colors';

interface MatchCardProps {
  coincidencia: ResultadoCoincidencia;
  reporte?: ReporteMascota;
}

export function MatchCard({ coincidencia, reporte }: MatchCardProps) {
  const porcentaje = coincidencia.similitud;
  const colorSimilitud =
    porcentaje > 75 ? colors.success : porcentaje > 50 ? colors.warning : colors.danger;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.nombre}>{reporte ? reporte.nombre : 'Reporte #' + coincidencia.reporteId}</Text>
        <View style={[styles.badge, { backgroundColor: colorSimilitud }]}>
          <Text style={styles.badgeText}>{porcentaje}% Similitud</Text>
        </View>
      </View>

      {reporte && (
        <Text style={styles.zona}>
          📍 {reporte.zona} ({reporte.tipo.toUpperCase()})
        </Text>
      )}

      <Text style={styles.motivo}>{coincidencia.motivo}</Text>
      {reporte && <Text style={styles.contacto}>Contacto: {reporte.contacto}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  nombre: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: 'bold',
  },
  zona: {
    color: colors.textMuted,
    fontSize: 13,
    marginBottom: spacing.xs,
  },
  motivo: {
    color: colors.text,
    fontSize: 14,
    marginBottom: spacing.xs,
  },
  contacto: {
    color: colors.accent,
    fontSize: 12,
    marginTop: spacing.xs,
  },
});
