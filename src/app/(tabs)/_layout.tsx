import { Tabs } from 'expo-router';
import { colors } from '@/shared/theme/colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: 'bold',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Explorar',
        }}
      />
      <Tabs.Screen
        name="reportar"
        options={{
          title: 'Reportar',
        }}
      />
      <Tabs.Screen
        name="buscar"
        options={{
          title: 'Buscar IA',
        }}
      />
      <Tabs.Screen
        name="asistente"
        options={{
          title: 'Asistente IA',
        }}
      />
    </Tabs>
  );
}
