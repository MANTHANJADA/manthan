// app/(auth)/_layout.tsx

// import { Stack } from 'expo-router';

// export default function AuthLayout() {
//   return (
//     <Stack>
//       <Stack.Screen
//         name="sign-in"
//         // options={{ headerShown: true, title: 'Sign In' }}
//         options={{
//           headerShown: true,
//           headerBackButtonMenuEnabled: true,
//         }}
//       />
//     </Stack>
//   );
// }


// import { router, Stack } from 'expo-router';
// import { Text, TouchableOpacity } from 'react-native';

// export default function SignInScreen() {
//   return (
//     <Stack>
//       <Stack.Screen
//         options={{
//           headerLeft: () => (
//             <TouchableOpacity onPress={() => router.back()}>
//               <Text>← Back</Text>
//             </TouchableOpacity>
//           ),
//         }}
//       />
//     </Stack>

//   );
// }





// import { Ionicons } from '@expo/vector-icons';
// import { Stack, useRouter } from 'expo-router';
// import { Pressable } from 'react-native';

// export default function AuthLayout() {
//   const router = useRouter();

//   return (
//     <Stack>
//       <Stack.Screen
//         name="sign-in"
//         options={{
//           headerShown: true,
//           title: 'Sign In',
//           headerLeft: () => (
//             <Pressable onPress={() => router.back()} style={{ paddingHorizontal: 10 }}>
//               <Ionicons name="arrow-back" size={24} />
//             </Pressable>
//           ),
//         }}
//       />

//     </Stack>
//   );
// }





import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { Pressable } from 'react-native';

export default function AuthLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerLeft: () => (
          <Pressable onPress={() => router.back()} style={{ paddingHorizontal: 10 }}>
            <Ionicons name="arrow-back" size={24} color="black" />
          </Pressable>
        ),
      }}
    >
      <Stack.Screen name="sign-in" options={{ title: 'Sign In' }} />
      {/* Other screens */}
    </Stack>

  );
}
