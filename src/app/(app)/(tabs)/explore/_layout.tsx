import { Stack } from 'expo-router';

export default function ExploreTabLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Explore' }} />
      <Stack.Screen name="about" options={{ title: 'About the Barangay' }} />
      <Stack.Screen name="officials" options={{ title: 'Officials and Contacts' }} />
      <Stack.Screen name="facilities/index" options={{ title: 'Facilities Directory' }} />
      <Stack.Screen name="facilities/[id]" options={{ title: 'Facility Details' }} />
      <Stack.Screen name="map" options={{ title: 'Maps and Navigation' }} />
      <Stack.Screen name="channels" options={{ title: 'Official Online Channels' }} />
    </Stack>
  );
}
