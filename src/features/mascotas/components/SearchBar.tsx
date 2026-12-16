import React from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '@/shared/theme/colors';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
  totalResultados: number;
}

export function SearchBar({ value, onChangeText, onClear, totalResultados }: SearchBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.input}
          placeholder="Buscar por nombre, zona o color..."
          placeholderTextColor={colors.textMuted}
          value={value}
          onChangeText={onChangeText}
          autoCapitalize="none"
        />
        {value.length > 0 && (
          <TouchableOpacity style={styles.clearBtn} onPress={onClear}>
            <Text style={styles.clearText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.counterRow}>
        <Text style={styles.counterText}>
          {totalResultados === 1
            ? '1 reporte encontrado'
            : `${totalResultados} reportes encontrados`}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: spacing.sm,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: spacing.xs,
  },
  input: {
    flex: 1,
    height: 40,
    color: colors.text,
    fontSize: 14,
  },
  clearBtn: {
    padding: spacing.xs,
  },
  clearText: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: 'bold',
  },
  counterRow: {
    marginTop: 4,
    paddingHorizontal: 2,
  },
  counterText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
});
