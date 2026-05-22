import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* index.tsx defaults to the root of this folder (Sign In) */}
      <Stack.Screen name="index" />
      <Stack.Screen name="signup" />
    </Stack>
  );
}