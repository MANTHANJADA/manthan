// import { View, Text, StyleSheet, ScrollView, Button, TouchableOpacity } from 'react-native'
// import React, { useState } from 'react'
// import { Avatar, HelperText } from 'react-native-paper';
// import * as ImagePicker from "expo-image-picker";






// const LookingFor = () => {
    
//     interface Props {
//         setFormattedDOB: any;
//         errorMsg?: string;
//       }
//       interface Props {
//         setFormattedDOB: any;
//         errorMsg?: string;
//       }
      



//     const pickImage = async () => {
//         const [errorMsg, setErrorMsg] = useState<ErrorMsg>({
//             profileErr: "",
//           });
//           interface ErrorMsg {
//             profileErr: string;
//           }
//         const [profile, setProfile] = useState<any>({ data: null, uri: null });
    
//         const result = await ImagePicker.launchImageLibraryAsync({
//           mediaTypes: ImagePicker.MediaTypeOptions.Images,
//           base64: false,
//           quality: 1,
//         });
    
//         if (!result.canceled) {
//           const asset = result.assets[0];
//           const metadata = {
//             uri: asset.uri,
//             width: asset.width,
//             height: asset.height,
//             type: asset.type,
//             fileName: asset.fileName || "Unknown",
//             fileSize: asset.fileSize || "Unknown",
//           };
//           setProfile(metadata);
//         }
        
//       };
    


//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//         <View style={{
//             // flex:1,
//             width:"100%",
//             height:120,
          
//             padding:10,
//             // borderWidth:1

//         }}>
//             <Text  style={styles.toptext}>Find Services & Products for Your Cricket Tournament (All Locations)</Text>
//         <TouchableOpacity style={{
//             flexDirection:"row",
//             // justifyContent:"space-between",
//             alignItems:"center",
//             padding:10, 
//             // backgroundColor:"#f0f0f0",
//             width:"100%",
//             justifyContent:"flex-end",
//             margin:10,
//             gap:10
            
//         }}>
//             <Text style={styles.topbtn}>MY POST</Text>
//             <Text style={styles.topbtn}>POST</Text>
//         </TouchableOpacity>
//         </View>
//         <View style={{
//             marginTop:20,
//             width:"100%",
//             boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
//             padding:10,
//             height:200,
//             borderRadius:10

//         }}>
                       
//  <View
//  style={{
//    margin: 10,

//    justifyContent: "center",
//    alignItems: "center",
//  }}
// >
//  <TouchableOpacity onPress={pickImage}>
//    {profile?.uri ? (
//      <Avatar.Image size={100} source={{ uri: profile.uri }} />
//    ) : (
//      <Avatar.Icon size={100} icon="account" />
//    )}
//  </TouchableOpacity>

//  <TouchableOpacity onPress={pickImage}>
//    <Text
//      style={{
//        color: "white",
//        fontSize: 16,
//        fontWeight: "bold",
//        marginTop: 10,
//        // marginBottom: 10,
//        backgroundColor: "#0088EA",
//        width: "75%",
//        borderRadius: 20,
//        padding: 5
     
//      }}
//    >
//      Upload Profile Picture
//    </Text>
//  </TouchableOpacity>

//  {errorMsg.profileErr !== "" && (
//    <HelperText type="error" visible={errorMsg.profileErr !== ""}>
//      {errorMsg.profileErr}
//    </HelperText>
//  )}
// </View>


//         </View>
//      </ScrollView>
//   )
// }

// export default LookingFor;
// const styles = StyleSheet.create({
//     container: {
//       padding: 20,
//       alignItems: 'center',
//       backgroundColor:"white",
//       flex:1,
//       width:"100%",


//     },
//     toptext:{
//         fontSize: 15,
//         fontWeight: 'bold',

//     },
//     topbtn:{
//         color: "white",
//         fontSize: 10,
//         fontWeight: "bold",
//         marginTop: 10,
//         backgroundColor: "#0088EA",
//         width: "35%",
//         borderRadius: 20,
//         padding: 10,
//         textAlign: "center",
//     }
// })



import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
  } from "react-native";
  import React, { useState } from "react";
  import { Avatar, HelperText } from "react-native-paper";
  import * as ImagePicker from "expo-image-picker";
  
  interface ErrorMsg {
    profileErr: string;
  }
  
  const LookingFor = () => {
    const [errorMsg, setErrorMsg] = useState<ErrorMsg>({
      profileErr: "",
    });
    const [profile, setProfile] = useState<any>({ data: null, uri: null });
  
    const pickImage = async () => {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        base64: false,
        quality: 1,
      });
  
      if (!result.canceled) {
        const asset = result.assets[0];
        const metadata = {
          uri: asset.uri,
          width: asset.width,
          height: asset.height,
          type: asset.type,
          fileName: asset.fileName || "Unknown",
          fileSize: asset.fileSize || "Unknown",
        };
        setProfile(metadata);
      }
    };
  
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.toptext}>
            Find Services & Products for Your Cricket Tournament (All Locations)
          </Text>
          <View style={styles.topButtons}>

          <TouchableOpacity>
            <Text style={styles.topbtn}>MY POST</Text>
          </TouchableOpacity>
          <TouchableOpacity>

            <Text style={styles.topbtn}>POST</Text>
          </TouchableOpacity>

          </View>
        </View>
  
        <View style={styles.profileContainer}>
          <View style={styles.avatarSection}>
            <TouchableOpacity onPress={pickImage}>
              {profile?.uri ? (
                <Avatar.Image size={50} source={{ uri: profile.uri }} />
              ) : (
                <Avatar.Icon size={50} icon="account" />
              )}
            </TouchableOpacity>
  
          
  
            {errorMsg.profileErr !== "" && (
              <HelperText type="error" visible={errorMsg.profileErr !== ""}>
                {errorMsg.profileErr}
              </HelperText>
            )}
             <Image source={require('../../assets/images/forlook1st.png')} style={{
                width: 30,
                height: 30,

             }} />
          </View>
             <Text style={{
                fontSize: 13,
                color: '#000000',
                fontWeight: '500',
                margin:10
      }}>BOSS is an  is looking for a teams for their tournament in GB sport Surat, katargam. The tournament is going to be of 20 over(s) starting 22/04/2025 (Tuesday) and it will be played only on weekdays</Text>
  
  <View style={{
    flexDirection: 'row',
    justifyContent: 'space-between',
    
    marginTop:10,

  }}>

  <Text style={{
    fontSize: 13,
    color: '#000000',
    fontWeight: '500',
    margin:10
  }}>24 Days ago</Text>
  <TouchableOpacity>

  <Text style={styles.secondbtn}>CONTACT US</Text>
  </TouchableOpacity>
  </View>
    
        </View>



        <View style={styles.profileContainer}>
          <View style={styles.avatarSection}>
            <TouchableOpacity onPress={pickImage}>
              {profile?.uri ? (
                <Avatar.Image size={50} source={{ uri: profile.uri }} />
              ) : (
                <Avatar.Icon size={50} icon="account" />
              )}
            </TouchableOpacity>
  
          
  
            {errorMsg.profileErr !== "" && (
              <HelperText type="error" visible={errorMsg.profileErr !== ""}>
                {errorMsg.profileErr}
              </HelperText>
            )}
             <Image source={require('../../assets/images/forlook1st.png')} style={{
                width: 30,
                height: 30,

             }} />
          </View>
             <Text style={{
                fontSize: 13,
                color: '#000000',
                fontWeight: '500',
                margin:10
      }}>BOSS is an  is looking for a teams for their tournament in GB sport Surat, katargam. The tournament is going to be of 20 over(s) starting 22/04/2025 (Tuesday) and it will be played only on weekdays</Text>
  
  <View style={{
    flexDirection: 'row',
    justifyContent: 'space-between',
    
    marginTop:10,

  }}>

  <Text style={{
    fontSize: 13,
    color: '#000000',
    fontWeight: '500',
    margin:10
  }}>24 Days ago</Text>
  <TouchableOpacity>

  <Text style={styles.secondbtn}>CONTACT US</Text>
  </TouchableOpacity>
  </View>
    
        </View>








      </ScrollView>
    );
  };
  
  export default LookingFor;
  
  const styles = StyleSheet.create({
    container: {
      padding: 20,
      alignItems: "center",
      backgroundColor: "white",
      width: "100%",
    },
    toptext: {
      fontSize: 15,
      fontWeight: "bold",
    },
    topbtn: {
      color: "white",
      fontSize: 10,
      fontWeight: "bold",
      marginTop: 10,
      backgroundColor: "#0088EA",
      width: 80,
      borderRadius: 20,
      padding: 12,
      textAlign: "center",
      height:35,
      

    },
    topButtons: {
      flexDirection: "row",
      alignItems: "center",
      padding: 10,
      width: "100%",
      justifyContent: "flex-end",
      margin: 10,
      gap: 10,
      
    },
    header: {
      width: "100%",
      height: 120,
      padding: 10,
    },
    profileContainer: {
      marginTop: 20,
      width: "100%",
      padding: 10,
      height: 220,
      borderRadius: 10,
      boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
    
    },
    avatarSection: {
      margin: 10,
    //   justifyContent: "center",
    //   alignItems: "center",
    flexDirection:"row",
    justifyContent:"space-between"
    },
    secondbtn:{
        color: "white",
        fontSize: 10,
        fontWeight: "bold",
        // marginTop: 10,
        backgroundColor: "#0088EA",
        // width: "35%",
        borderRadius: 20,
        padding: 10,
        textAlign: "center",
    }
  });
  