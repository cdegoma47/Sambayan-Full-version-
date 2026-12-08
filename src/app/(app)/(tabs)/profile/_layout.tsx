import { Stack } from 'expo-router';

export default function ProfileTabLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Profile' }} />
      <Stack.Screen name="edit" options={{ title: 'Edit Profile' }} />
      <Stack.Screen name="digital-id" options={{ title: 'Digital Barangay ID' }} />
      <Stack.Screen name="document-records" options={{ title: 'Document Records' }} />
      <Stack.Screen name="report-records" options={{ title: 'Report Records' }} />
      <Stack.Screen name="notifications" options={{ title: 'Notifications' }} />
      <Stack.Screen name="security" options={{ title: 'Security' }} />
      <Stack.Screen name="support" options={{ title: 'Help and Support' }} />
      <Stack.Screen name="about" options={{ title: 'About' }} />
      <Stack.Screen name="developers-corner" options={{ title: "Developer's Corner" }} />
    </Stack>
  );
}
