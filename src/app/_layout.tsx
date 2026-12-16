import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { colors } from '@/shared/theme/colors';
import { ReportesProvider } from '@/features/mascotas/context/ReportesContext';

export default function RootLayout() {
  return (
    <ReportesProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: colors.background },
        }}
      />
    </ReportesProvider>
  );
}
