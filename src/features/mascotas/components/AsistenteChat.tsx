import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { MensajeAsistente } from '../types/mascota.types';
import { colors, spacing } from '@/shared/theme/colors';

interface AsistenteChatProps {
  mensajes: MensajeAsistente[];
}

export function AsistenteChat({ mensajes }: AsistenteChatProps) {
  return (
    <FlatList
      data={mensajes}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => {
        const esUsuario = item.rol === 'usuario';
        return (
          <View style={[styles.bubbleWrapper, esUsuario ? styles.userWrapper : styles.botWrapper]}>
            <View style={[styles.bubble, esUsuario ? styles.userBubble : styles.botBubble]}>
              <Text style={styles.rolText}>{esUsuario ? 'Tú' : '🤖 Asistente HuellaIA'}</Text>
              <Text style={styles.mensajeText}>{item.texto}</Text>
            </View>
          </View>
        );
      }}
      contentContainerStyle={styles.listContent}
    />
  );
}

const styles = StyleSheet.create({
  listContent: { paddingVertical: spacing.sm },
  bubbleWrapper: { marginBottom: spacing.sm, flexDirection: 'row' },
  userWrapper: { justifyContent: 'flex-end' },
  botWrapper: { justifyContent: 'flex-start' },
  bubble: { maxWidth: '85%', borderRadius: 12, padding: spacing.sm },
  userBubble: { backgroundColor: colors.border, borderBottomRightRadius: 2 },
  botBubble: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderBottomLeftRadius: 2 },
  rolText: { color: colors.textMuted, fontSize: 10, fontWeight: 'bold', marginBottom: 2 },
  mensajeText: { color: colors.text, fontSize: 13, lineHeight: 18 },
});
