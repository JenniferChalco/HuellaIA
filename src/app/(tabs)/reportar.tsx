import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { reporteSchema, ReporteFormValues } from '@/features/mascotas/schemas/reporte.schema';
import { useReportes } from '@/features/mascotas/hooks/useReportes';
import { ImagePickerBox } from '@/features/mascotas/components/ImagePickerBox';
import { colors, spacing } from '@/shared/theme/colors';

export default function ReportarScreen() {
  const { agregarReporte } = useReportes();
  const [tipo, setTipo] = useState<'perdido' | 'encontrado'>('perdido');
  const [especie, setEspecie] = useState<'perro' | 'gato' | 'otro'>('perro');

  const { control, handleSubmit, setValue, formState: { errors } } = useForm<ReporteFormValues>({
    resolver: zodResolver(reporteSchema),
    defaultValues: { tipo: 'perdido', especie: 'perro', fotoUri: '' },
  });

  const onSubmit = (data: ReporteFormValues) => {
    agregarReporte({ ...data, tipo, especie });
    router.replace('/(tabs)');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Nuevo Reporte</Text>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.tipoBtn, tipo === 'perdido' && styles.tipoPerdido]}
          onPress={() => { setTipo('perdido'); setValue('tipo', 'perdido'); }}
        >
          <Text style={styles.tipoText}>Perdido</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tipoBtn, tipo === 'encontrado' && styles.tipoEncontrado]}
          onPress={() => { setTipo('encontrado'); setValue('tipo', 'encontrado'); }}
        >
          <Text style={styles.tipoText}>Encontrado</Text>
        </TouchableOpacity>
      </View>

      <Controller
        control={control}
        name="fotoUri"
        render={({ field }) => (
          <ImagePickerBox
            imageUri={field.value}
            onImageSelected={(uri) => field.onChange(uri)}
          />
        )}
      />
      {errors.fotoUri && <Text style={styles.error}>{errors.fotoUri.message}</Text>}

      <Controller
        control={control}
        name="nombre"
        render={({ field }) => (
          <TextInput
            style={styles.input}
            placeholder="Nombre o Referencia (ej. Max)"
            placeholderTextColor={colors.textMuted}
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />
      {errors.nombre && <Text style={styles.error}>{errors.nombre.message}</Text>}

      <Controller
        control={control}
        name="color"
        render={({ field }) => (
          <TextInput
            style={styles.input}
            placeholder="Color / Pelaje (ej. Dorado)"
            placeholderTextColor={colors.textMuted}
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />
      {errors.color && <Text style={styles.error}>{errors.color.message}</Text>}

      <Controller
        control={control}
        name="zona"
        render={({ field }) => (
          <TextInput
            style={styles.input}
            placeholder="Zona (ej. El Vergel, Cuenca)"
            placeholderTextColor={colors.textMuted}
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />
      {errors.zona && <Text style={styles.error}>{errors.zona.message}</Text>}

      <Controller
        control={control}
        name="descripcion"
        render={({ field }) => (
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Descripción detallada (orejas, tamaño, collar...)"
            placeholderTextColor={colors.textMuted}
            multiline
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />
      {errors.descripcion && <Text style={styles.error}>{errors.descripcion.message}</Text>}

      <Controller
        control={control}
        name="contacto"
        render={({ field }) => (
          <TextInput
            style={styles.input}
            placeholder="Contacto (Teléfono / Email)"
            placeholderTextColor={colors.textMuted}
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />
      {errors.contacto && <Text style={styles.error}>{errors.contacto.message}</Text>}

      <TouchableOpacity style={styles.button} onPress={() => handleSubmit(onSubmit)()}>
        <Text style={styles.buttonText}>Publicar Reporte</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  title: { color: colors.text, fontSize: 22, fontWeight: 'bold', marginBottom: spacing.md },
  row: { flexDirection: 'row', marginBottom: spacing.sm },
  tipoBtn: { flex: 1, padding: spacing.sm, alignItems: 'center', backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 8, marginRight: spacing.xs },
  tipoPerdido: { backgroundColor: colors.danger },
  tipoEncontrado: { backgroundColor: colors.success },
  tipoText: { color: colors.text, fontWeight: 'bold' },
  input: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: spacing.sm, color: colors.text, marginBottom: spacing.sm },
  textarea: { height: 80, textAlignVertical: 'top' },
  error: { color: colors.danger, fontSize: 12, marginBottom: spacing.xs },
  button: { backgroundColor: colors.text, padding: spacing.md, borderRadius: 8, alignItems: 'center', marginTop: spacing.md },
  buttonText: { color: colors.primaryText, fontWeight: 'bold', fontSize: 16 },
});
