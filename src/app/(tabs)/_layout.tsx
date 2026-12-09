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
        },
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Explorar',
          tabBarIcon: () => null,
        }}
      />
      <Tabs.Screen
        name="reportar"
        options={{
          title: 'Reportar',
          tabBarIcon: () => null,
        }}
      />
      <Tabs.Screen
        name="buscar"
        options={{
          title: 'Buscar IA',
          tabBarIcon: () => null,
        }}
      />
    </Tabs>
  );
}
