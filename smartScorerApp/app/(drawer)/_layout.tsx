import Navbar from '@/components/Navbar';
import { Stack } from 'expo-router';

export default function DrawerLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ header: () => <Navbar /> }}
      />
      <Stack.Screen
        name="details"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}

// import { Drawer } from 'expo-router/drawer';

// export default function DrawerLayout() {
//   return <Drawer />;
// }
