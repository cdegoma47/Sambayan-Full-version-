import { Stack } from 'expo-router';

export default function ServicesTabLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Services' }} />
      <Stack.Screen name="documents/index" options={{ title: 'Document Catalog' }} />
      <Stack.Screen name="documents/[slug]" options={{ title: 'Document Details' }} />
      <Stack.Screen name="documents/request" options={{ title: 'Request Document' }} />
      <Stack.Screen name="documents/my-requests" options={{ title: 'My Document Requests' }} />
      <Stack.Screen name="documents/track/[id]" options={{ title: 'Track Document Request' }} />
      <Stack.Screen name="documents/verify-qr" options={{ title: 'Verify Document QR' }} />
      <Stack.Screen name="assistance/index" options={{ title: 'Community Assistance' }} />
      <Stack.Screen name="assistance/[slug]" options={{ title: 'Assistance Program Details' }} />
    </Stack>
  );
}
