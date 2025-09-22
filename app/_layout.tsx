// import { store } from "@/reduxtoolkit/store";
// import theme from "@/theme";
// import { Stack } from "expo-router";
// import { Provider as PaperProvider } from "react-native-paper";
// import { Provider } from "react-redux";
// import '../global.css';

// export default function RootLayout() {
//   return (
//     <Provider store={store}>
//       <PaperProvider theme={theme}>
//         <Stack />
//       </PaperProvider>
//     </Provider>
//   );
// }




// import Navbar from '@/components/Navbar';
// import { store } from '@/reduxtoolkit/store';
// import theme from '@/theme';
// import { Stack } from 'expo-router';
// import { StatusBar } from 'expo-status-bar';
// import { PaperProvider } from 'react-native-paper';
// import { Provider } from 'react-redux';
// import '../global.css';

// export default function RootLayout() {
//   return (
//     <Provider store={store}>
//       <PaperProvider theme={theme}>
//         <Stack>
//           {/* Use custom header only for index */}
//           <Stack.Screen
//             name="index"
//             options={{
//               header: () => <Navbar />,
//             }}
//           />

//           <Stack.Screen
//             name="(tabs)"
//             options={{
//               header: () => <Navbar />,
//             }}
//           />

//           {/* No header for other screens */}
//           <Stack.Screen name="profile" options={{ headerShown: false }} />
//         </Stack>
//         <StatusBar style="auto" />
//       </PaperProvider>
//     </Provider>
//   );
// }













// import Navbar from '@/components/Navbar';
// import { store } from '@/reduxtoolkit/store';
// import theme from '@/theme';
// import { Stack } from 'expo-router';
// import { StatusBar } from 'expo-status-bar';
// import { PaperProvider } from 'react-native-paper';
// import { Provider } from 'react-redux';
// import '../global.css';

// export default function RootLayout() {
//   return (
//     <Provider store={store}>
//       <PaperProvider theme={theme}>
//         <Stack>
//           {/* Tabs group */}
//           <Stack.Screen
//             name="(tabs)"
//             options={{ header: () => <Navbar /> }}
//           />
//           {/* Stack screen */}

//           <Stack.Screen
//             name="details"
//             options={{ title: 'Details', headerShown: false }}
//           />
//         </Stack>
//         <StatusBar style="auto" />
//       </PaperProvider>
//     </Provider>
//   );
// }













// import CustomDrawerContent from '@/components/CustomDrawerContent';
// import { store } from '@/reduxtoolkit/store';
// import theme from '@/theme';
// import { Drawer } from 'expo-router/drawer';
// import { StatusBar } from 'expo-status-bar';
// import { PaperProvider } from 'react-native-paper';
// import { Provider as ReduxProvider } from 'react-redux';

// export default function RootLayout() {
//   return (
//     <ReduxProvider store={store}>
//       <PaperProvider theme={theme}>
//         <Drawer drawerContent={(props) => <CustomDrawerContent {...props} />}>
//           <Drawer.Screen
//             name="(drawer)"
//             options={{ drawerItemStyle: { display: 'none' } }}
//           />
//         </Drawer>
//         <StatusBar style="auto" />
//       </PaperProvider>
//     </ReduxProvider>
//   );
// }



import CustomDrawerContent from '@/components/CustomDrawerContent';
import { store } from '@/reduxtoolkit/store';
import theme from '@/theme';
import { Drawer } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';
import { Text, TouchableOpacity } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { Provider as ReduxProvider } from 'react-redux';
import '../global.css';

export default function RootLayout() {
  return (
    
    <ReduxProvider store={store}>
      <PaperProvider theme={theme}>
        <Drawer
          drawerContent={(props) => <CustomDrawerContent {...props} />}
          screenOptions={{
            swipeEnabled: false, // disable swipe to open drawer globally
          }}
        >
          <Drawer.Screen name="(drawer)"
            options={{ headerShown: false }}
          />
          <Drawer.Screen name="auth"
            options={{ headerShown: false }}
          />
          {/* <Drawer.Screen name="live-score"
            options={{ headerShown: false }}
          /> */}
        </Drawer>

       
       
        <StatusBar style="auto" />
      </PaperProvider>
    </ReduxProvider>
  );
}
