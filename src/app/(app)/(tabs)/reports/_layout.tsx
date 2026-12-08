import { Stack } from 'expo-router';

export default function ReportsTabLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'My Reports' }} />
      <Stack.Screen name="create" options={{ title: 'Submit a Report' }} />
      <Stack.Screen name="[id]" options={{ title: 'Report Details' }} />
    </Stack>
  );
}
