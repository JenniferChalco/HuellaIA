import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { useReportes } from '@/features/mascotas/hooks/useReportes';
import { consultarAsistenteGemini } from '@/shared/services/geminiAsistenteService';
import { AsistenteChat } from '@/features/mascotas/components/AsistenteChat';
import { SugerenciasCuenca } from '@/features/mascotas/components/SugerenciasCuenca';
import { MensajeAsistente } from '@/features/mascotas/types/mascota.types';
import { colors, spacing } from '@/shared/theme/colors';

export default function AsistenteScreen() {
  const { todosReportes } = useReportes();
  const [input, setInput] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mensajes, setMensajes] = useState<MensajeAsistente[]>([
    {
      id: 'init',
      rol: 'asistente',
      texto: '¡Hola! Soy tu asistente IA de HuellaIA Cuenca. Pregúntame sobre mascotas perdidas en sectores como El Vergel, Centro Histórico o Yanuncay, o consulta consejos.',
      timestamp: new Date().toISOString(),
    },
  ]);

  const enviarPregunta = async (textoEnviar?: string) => {
    const q = (textoEnviar || input).trim();
    if (!q || cargando) return;

    const userMsg: MensajeAsistente = {
      id: Date.now().toString(),
      rol: 'usuario',
      texto: q,
      timestamp: new Date().toISOString(),
    };

    setMensajes((prev) => [...prev, userMsg]);
    if (!textoEnviar) setInput('');
    setCargando(true);

    try {
      const respuesta = await consultarAsistenteGemini(q, todosReportes);
      const botMsg: MensajeAsistente = {
        id: (Date.now() + 1).toString(),
        rol: 'asistente',
        texto: respuesta,
        timestamp: new Date().toISOString(),
      };
      setMensajes((prev) => [...prev, botMsg]);
    } finally {
      setCargando(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.title}>💬 Asistente IA Cuenca</Text>

      <SugerenciasCuenca onSeleccionar={(t) => enviarPregunta(t)} />

      <View style={styles.chatArea}>
        <AsistenteChat mensajes={mensajes} />
      </View>

      {cargando && (
        <View style={styles.loadingRow}>
          <ActivityIndicator size="small" color={colors.text} />
          <Text style={styles.loadingText}>Consultando Gemini IA...</Text>
        </View>
      )}

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Ej: ¿Hay mascotas en El Vergel?"
          placeholderTextColor={colors.textMuted}
          value={input}
          onChangeText={setInput}
          onSubmitEditing={() => enviarPregunta()}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={() => enviarPregunta()} disabled={cargando}>
          <Text style={styles.sendText}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.md, paddingTop: spacing.lg, paddingBottom: spacing.md },
  title: { color: colors.text, fontSize: 22, fontWeight: 'bold', marginBottom: spacing.xs },
  chatArea: { flex: 1, marginBottom: spacing.xs },
  loadingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xs },
  loadingText: { color: colors.textMuted, fontSize: 12, marginLeft: spacing.xs },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: spacing.sm, color: colors.text, marginRight: spacing.xs },
  sendBtn: { backgroundColor: colors.text, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: 8 },
  sendText: { color: colors.primaryText, fontWeight: 'bold', fontSize: 14 },
});
