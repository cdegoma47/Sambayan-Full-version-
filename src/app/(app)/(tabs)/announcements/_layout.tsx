import { Stack } from 'expo-router';

export default function AnnouncementsTabLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Announcements' }} />
      <Stack.Screen name="[id]" options={{ title: 'Announcement Details' }} />
    </Stack>
  );
}
