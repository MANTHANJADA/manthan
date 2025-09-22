// // import { View, Text } from 'react-native'
// // import React from 'react'
// // import Mybutton from '@/components/mybutton'
// // import { useRouter } from 'expo-router'

// // const index = () => {
// //     const router = useRouter()
// //         const onContinue=()=>{
// //             router.navigate('/login')
// //         }
// //     return (
// //     <View style={{flex:1,
// //     justifyContent:"center",
// //     alignItems:"center",
// //     backgroundColor:"black"
// //     }}>
      
// //         <Mybutton title={"Continue"} onPress={onContinue}/>

// //     </View>
// //   )
// // }

// // export default index;

// // import { View, Text, TouchableOpacity } from 'react-native'
// // import React, { useEffect } from 'react'
// // import{useFonts, Poppins_700Bold_Italic, Poppins_200ExtraLight_Italic} from "@expo-google-fonts/poppins"
// // import * as SplashScreen from 'expo-splash-screen';
// // import login from './login';
// // import { useRouter } from 'expo-router';
// // SplashScreen.preventAutoHideAsync();



// // const home = () => {
// //     // const[loaded,error]= useFonts({
// //     //     Poppins_700Bold_Italic
// //     // })
// //     // console.log(loaded);
    
// //     // useEffect(()=>{
// //     //     if(loaded){
// //     //         SplashScreen.hideAsync();
// //     //     }
// //     // },[loaded])
    
// //   return (
// //     <View style={{
// //         flex: 1,
// //         justifyContent: "center",
// //         alignItems: "center",
// //         backgroundColor: "black",

// //     }}>
// //       <Text style={{
// //         color: "yellow",
// //         fontSize: 30,
// //         fontWeight:500,
// //         fontFamily:"Poppins_700Bold_Italic",
// //       }}>welcome</Text>

  
// //     </View>
// //   )
// // }

// // export default home;

// import { Text, StyleSheet, View, SafeAreaView } from 'react-native';
// import { BlurView } from 'expo-blur';
// import React from 'react';
// import{style} from './style.js';


// export default function App() {
//   const text = 'Hello, my container is blurring contents underneath!';
//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.background}>
//         {[...Array(20).keys()].map(i => (
//           <View
//             key={`box-${i}`}
//             style={[styles.box, i % 2 === 1 ? styles.boxOdd : styles.boxEven]}
//           />
//         ))}
//       </View>
//       <BlurView intensity={100} style={styles.blurContainer}>
//         <Text style={styles.text}>{text}</Text>
//       </BlurView>
//       <BlurView intensity={80} tint="light" style={styles.blurContainer}>
//         <Text style={styles.text}>{text}</Text>
//       </BlurView>
//       <BlurView intensity={90} tint="dark" style={styles.blurContainer}>
//         <Text style={[styles.text, { color: '#fff' }]}>{text}</Text>
//       </BlurView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   blurContainer: {
//     flex: 1,
//     padding: 20,
//     margin: 16,
//     textAlign: 'center',
//     justifyContent: 'center',
//     overflow: 'hidden',
//     borderRadius: 20,
//   },
//   background: {
//     flex: 1,
//     flexWrap: 'wrap',
//     ...StyleSheet.absoluteFill,
//   },
//   box: {
//     width: '25%',
//     height: '20%',
//   },
//   boxEven: {
//     backgroundColor: 'orangered',
//   },
//   boxOdd: {
//     backgroundColor: 'gold',
//   },
//   text: {
//     fontSize: 24,
//     fontWeight: '600',
//   },
// });




import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
// import { Icon } from 'react-native-paper';
// import { useRouter } from 'next/router'

const page = () => {
    const router = useRouter();
    
const gameselect = () => {
    router.navigate('/organizer-deshboard/gameselect/Page');
  };
  return (
    <ImageBackground source={require('../../assets/images/organizerdeshboardbg.png')} 
    style={styles.background} resizeMode="cover">

    <SafeAreaView style={styles.safeContainer}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* Title */}
        <Text style={styles.titleBlue}>ORGANIZER DASHBOARD </Text>
        {/* <Text style={styles.titleDark}>ORGANIZER DASHBOARD</Text> */}


        {/* Dashboard Buttons */}
        <TouchableOpacity style={styles.button} onPress={gameselect}>
          <Icon name="add" size={20} color="#fff" />
          <Text style={styles.buttonText} > Create Match</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Icon name="add" size={20} color="#fff" />
          <Text style={styles.buttonText}> Create Tournament</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Icon name="grid-view" size={20} color="#fff" />
          <Text style={styles.buttonText}> View Match</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Icon name="grid-view" size={20} color="#fff" />
          <Text style={styles.buttonText}> View Tournament</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
    </ImageBackground>
  );
}
export default page;


const styles = StyleSheet.create({
    safeContainer: {
      flex: 1,
    //   backgroundColor: '#f8f9fa',

    },
    background: {
        flex: 1,
      },
    container: {
      padding: 20,
      justifyContent:"center",
      alignItems: 'center',
      marginTop:"35%",
    },
   
    title: {
      fontSize: 26,
      fontWeight: 'bold',
      marginBottom: 20,
    },
    titleBlue: {
      fontSize: 26,

      color: '#0091D5',
      fontWeight: 'bold',
      marginBottom: 20,

    },
    titleDark: {
      color: '#333',
      
    },
    button: {
      flexDirection: 'row',
      backgroundColor: '#0077c2',
      paddingVertical: 14,
      paddingHorizontal: 30,
      borderRadius: 12,
      marginVertical: 10,
      width: '100%',
      alignItems: 'center',
    },
    buttonText: {
      color: '#fff',
      fontSize: 18,
      textAlign:'center',
     
    },
  });
