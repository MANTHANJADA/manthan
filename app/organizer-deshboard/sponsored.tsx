import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Avatar, HelperText } from 'react-native-paper';
import * as ImagePicker from "expo-image-picker";

const router=useRouter()

const addCategory = () => {
    router.navigate("/organizer-deshboard/addCategory")
}
const team = () => {
    router.navigate("/organizer-deshboard/editteam")
}
const player = () => {
  router.navigate("/organizer-deshboard/player")
}

interface Props {
    setFormattedTime: (time: string) => void;
    errorMsg?: string;
    setErrorMsg?: (msg: string) => void;
  }
const sponsored = () => {

    const [profile, setProfile] = useState<any>({ data: null, uri: null });

    const [errorMsg, setErrorMsg] = useState<ErrorMsg>({
        profileErr: "",
   
       });
     
interface ErrorMsg {
    profileErr: string;
  }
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
}
  return (
    <ScrollView style={{
        flex: 1,
        backgroundColor: 'white',
        padding: 20
    
       }}>
            <View style={styles.container}>
                        <View style={{
                            flexDirection:"row",
                            justifyContent:"space-evenly",
                            padding:10,
                            width:"100%",
                     }}>
                           <Text onPress={team} style={{color:"#696969",fontSize:15}}>Team</Text>
                            <Text onPress={player} style={{color:"#696969",fontSize:15}}>Player</Text>
                            <Text onPress={addCategory} style={{color:"#696969",fontSize:15}}>Category</Text>
                            <Text  onPress={sponsored} style={{color:"#696969",fontSize:15}}>sponsored</Text>
    
                        </View>  

                        <View style={styles.deshboard}>
   
   <Text style={styles.title}>Add Sponsored</Text>
   </View>


   <View
          style={{
            width: "90%",
            padding: 10,
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
            borderRadius: 10,
            
      
          }}
        >
    <View style={styles.imgrowbox}>
        <View >

        <TouchableOpacity style={styles.imgborder}
     onPress={pickImage}>{profile?.uri ? 
      (
        <Avatar.Image size={98} source={{ uri: profile.uri }} />
      ) :    ( <Avatar.Icon size={30} icon="camera" style={{justifyContent:"center",alignContent:"center",alignItems:"center", position: 'absolute',
      bottom: 0,
      right: 0,}}/> )
      }

        </TouchableOpacity>
        </View>
        
        {errorMsg.profileErr !== "" && (
              <HelperText type="error" visible={errorMsg.profileErr !== ""}>
                {errorMsg.profileErr}
              </HelperText>
            )}

        <Text style={{
            fontSize: 17,
            // color: 'black',
            marginLeft:25,
            marginTop:5,
            marginBottom:20
        }}>Team Logo</Text>
    </View>


<View>
    <Text style={styles.displayname}>Surname</Text>
    <TextInput style={styles.textinput}/>

    <Text style={styles.displayname}> Name    </Text>
    <TextInput style={styles.textinput}/>

    <Text style={styles.displayname}>Father Name</Text>
    <TextInput style={styles.textinput}/>

    <Text style={styles.displayname}>Price</Text>
    <TextInput style={styles.textinput}/>

    <Text style={styles.displayname}>Firm </Text>
    <TextInput style={styles.textinput}/>

          </View>
          <View style={{ justifyContent:"space-evenly",flexDirection:"row"}}>

<TouchableOpacity style={styles.btn}>
<Text style={{ fontSize: 12, color: 'white',fontWeight:"500"}}>SAVE AND ADD NEW</Text>
</TouchableOpacity>

<TouchableOpacity style={{
width:"30%",
height:40,
backgroundColor:"#0089eb",
justifyContent:"center",
alignItems:"center",
borderRadius:20,
marginTop:10,
marginBottom:10

}}>
<Text style={{ fontSize: 12, color: 'white'}}>SUBMIT</Text>
</TouchableOpacity>
</View>


            </View>




                         </View>
                </ScrollView> 

  )
}

export default sponsored;

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        // Background:"white",
        backgroundColor:"white",
    },
    title:{
        fontSize: 30,
        fontWeight:"bold", 
       
        color:"#0089eb"

    },
    deshboard:{
        height: 50,
        width: "90%",
        justifyContent:"center",
        alignItems: 'center',
        marginBottom:10
    },
    imgrowbox:{
        width:"80%",
            height: 140,
            backgroundColor: 'white',
            borderRadius: 10,
            margin: 10,
            // justifyContent:"center",
            alignItems:"center",
      },
      imgborder:{
        borderWidth:1,
                borderRadius:"50%",
                width: 100,
                height: 100,
    
                marginLeft:25,
                borderStyle:"dashed",
                borderColor:"#1f97ed"
      },
      
  textinput: {
    width: "100%",
    borderRadius: 10,
    fontSize: 18,
    height: 50,
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
    marginBottom: 10,
    paddingHorizontal: 10,
    backgroundColor:"white"
  },

  displayname: {
    height: 30,
    fontWeight: 500,
    width: "80%",
    fontSize: 15,
  },
  btn:{
    width:"50%",
    height:40,
    backgroundColor:"#0089eb",
    justifyContent:"center",
    alignItems:"center",
    borderRadius:20,
    marginTop:10,
    marginBottom:10
  }, 
})
