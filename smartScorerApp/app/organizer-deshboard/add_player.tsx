import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native'
import React, { useState } from 'react'
import { Avatar, HelperText } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from "expo-image-picker";

const add_player = () => {

    const [profile, setProfile] = useState<any>({ data: null, uri: null });
    const [errorMsg, setErrorMsg] = useState<ErrorMsg>({
      profileErr: "",
      // dobErr: "",
    //   timeErr: "",
     });
     const [type, settype] = useState("");
    

   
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
 
};

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{
        backgroundColor:"white",
        width:"100%",
        marginBottom:10
    }}>
<View style={styles.container}>

<View style={styles.deshboard}>
   
        <Text style={styles.title}>Add Player </Text>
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
        <View style={{
            flexDirection:"row",
            gap:50
        }}>

        <TouchableOpacity style={styles.imgborder}
     onPress={pickImage}>{profile?.uri ? 
      (
        <Avatar.Image size={98} source={{ uri: profile.uri }} />
      ) :    ( <Avatar.Icon size={30} icon="camera" style={{justifyContent:"center",alignContent:"center",alignItems:"center", position: 'absolute',
      bottom: 0,
      right: 0,}}/> )
      }

        </TouchableOpacity>
        
        {errorMsg.profileErr !== "" && (
            <HelperText type="error" visible={errorMsg.profileErr !== ""}>
                {errorMsg.profileErr}
              </HelperText>
            )}


            </View>
        <Text style={{
            fontSize: 17,
            color: 'black',
            marginLeft:40,
            marginTop:5,
            marginBottom:20
        }}>Add Logo</Text>
    </View>

    <View>
    <Text style={styles.displayname}>Surname</Text>
    <TextInput style={styles.textinput}/>

    <Text style={styles.displayname}> Name    </Text>
    <TextInput style={styles.textinput}/>

    <Text style={styles.displayname}>Father Name</Text>
    <TextInput style={styles.textinput}/>
    
    <Text style={styles.displayname}>Age</Text>
    <TextInput style={styles.textinput}/>
    
    <Text style={styles.displayname}>Mobile No</Text>
    <TextInput style={styles.textinput}/>

    <Text style={styles.displayname}>Specification 1</Text>
    <View style={styles.textinput}>

            <Picker
              selectedValue={type}
              onValueChange={(itemValue) => settype(itemValue)}
            >
              <Picker.Item label="  Select type" value="Select type" />
              <Picker.Item label="All Rounder" value="All Rounder" />
              <Picker.Item label="Batsman" value="Batsman" />
              <Picker.Item label="Bowler" value="Bowler" />
              <Picker.Item label="Wicket Keeper" value="Wicket Keeper" />

            </Picker>
          </View>

          <Text style={styles.displayname}>Specification 2</Text>
    <View style={styles.textinput}>

            <Picker
              selectedValue={type}
              onValueChange={(itemValue) => settype(itemValue)}
            >
              <Picker.Item label="  Select type" value="Select type" />
              <Picker.Item label="Right Hand" value="Right Hand" />
              <Picker.Item label="Left Hand" value="Left Hand" />
              <Picker.Item label="Right Hand Batsman" value="Right Hand Batsman" />
              <Picker.Item label="Left Hand Batsman" value="Left Hand Batsman" />
              <Picker.Item label="Right Hand Middle Order" value="Right Hand Middle Order" />
              <Picker.Item label="Left Hand Middle Order" value="Left Hand Middle Order" />
              <Picker.Item label="Other" value="Other" />

            </Picker>
          </View>

          <Text style={styles.displayname}>Specification 3</Text>
    <View style={styles.textinput}>

            <Picker
              selectedValue={type}
              onValueChange={(itemValue) => settype(itemValue)}
            >
              <Picker.Item label="  Select type" value="Select type" />
              <Picker.Item label="Right Arm Fast" value="Right Arm Fast" />
              <Picker.Item label="Right Arm Medium" value="Right Arm Medium" />
              <Picker.Item label="Left Arm Fast" value="Left Arm Fast" />
              <Picker.Item label="Left Arm Mediumn" value="Left Arm Medium" />
              <Picker.Item label="Off-Break" value="Off-Break" />
              <Picker.Item label="Leg-Break" value="Leg-Break" />
              <Picker.Item label="Leg Arm Orthodox" value="Leg Arm Orthodox" />
              <Picker.Item label="Leg Arm Chinaman" value="Leg Arm Chinaman" />
              <Picker.Item label="Other" value="Other" />

            </Picker>
          </View>

              <Text style={styles.displayname}>Village</Text>
             <TextInput style={styles.textinput}/>
             <Text style={styles.displayname}>T-shirt Size</Text>
             <TextInput style={styles.textinput}/>
             <Text style={styles.displayname}>Jersey Name</Text>
             <TextInput style={styles.textinput}/>
             <Text style={styles.displayname}>Jersey Number</Text>
             <TextInput style={styles.textinput}/>
             <Text style={styles.displayname}>Trouser Size</Text>
             <TextInput style={styles.textinput}/>
             <Text style={styles.displayname}>Detail</Text>
             <TextInput style={styles.textinput}/>
             <Text style={styles.displayname}>Base Value</Text>
             <TextInput style={styles.textinput}/>


     </View>

     <Text style={{fontSize:11,fontWeight:"bold"}}>(If different from Minimum Base or Category Base Value)</Text>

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
                <Text style={{ fontSize: 12, color: 'white',fontWeight:"500"}}>SUBMIT</Text>
                </TouchableOpacity>
                </View>



  </View>

  
  </View>
  </ScrollView>
  )
}

export default add_player;


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor:"white",
    },
    deshboard:{
        height:100,
        width: "100%",
        justifyContent:"center",
        alignItems: 'center',
        // marginTop:10,
       
    },
    title:{
        fontSize: 30,
        fontWeight:"bold", 
       
        color:"#0089eb"

    },

          imgrowbox:{
            width:"80%",
                height: 140,
                backgroundColor: 'white',
                borderRadius: 10,
                margin: 10,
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