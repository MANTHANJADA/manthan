import { View, Text, ScrollView, StyleSheet, TouchableOpacity,TextInput } from 'react-native'
import React, { useState } from 'react'
import { Avatar, HelperText, IconButton, Menu } from 'react-native-paper';
import * as ImagePicker from "expo-image-picker";
import { Picker } from '@react-native-picker/picker';



interface Props {
    setFormattedTime: (time: string) => void;
    errorMsg?: string;
    setErrorMsg?: (msg: string) => void;
  }
  
const InsideEditTeam = () => {
    const [keyword, setkeyword] = useState("");

    const [visible, setVisible] = useState(false);
    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);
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

  };
  return (
  
    <ScrollView showsVerticalScrollIndicator={false} style={{
            backgroundColor:"white",
            width:"100%",
            marginBottom:10
        }}>
 <View style={styles.container}>

 <View style={styles.deshboard}>
        <View style={{
         height: 50,     
         width: "100%",     
        }}>
            
            <Menu
visible={visible}
onDismiss={closeMenu}
anchor={
<IconButton
  icon="menu"
  size={30}
  onPress={openMenu}
  iconColor='#0089eb'
/>
}
contentStyle={{
padding: 0,
margin: 0,
borderRadius: 10,
backgroundColor: 'transparent'   }}
>
<View style={{
    height: 220,
    width: 230,
    backgroundColor: 'white',
    borderRadius:10,
    alignItems:"center",
    justifyContent:"center",
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",

    // flex:1

}}>
    <View style={styles.insidemenu1}>

<Menu.Item title="DESHBOARD"   titleStyle={{ color: 'white' }}
/>
    </View>

    <View style={styles.insidemenu}>
<Menu.Item title="TODAY AUCTION" />
    </View> 

    <View style={styles.insidemenu}>
<Menu.Item title="UPCOMING AUCTION" />
    </View> 

    <View style={styles.insidemenu}>
<Menu.Item title="COMPLETED AUCTION" />
    </View> 

</View>
</Menu>

</View>
        <Text style={styles.title}>Edit Team</Text>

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
    <Text style={styles.displayname}>Team Name</Text>
    <TextInput style={styles.textinput}/>

    <Text style={styles.displayname}>Team Short Name    </Text>
    <TextInput style={styles.textinput}/>

    <Text style={styles.displayname}>Team Keyword</Text>
    <View style={styles.textinput}>
            <Picker
              selectedValue={keyword}
              onValueChange={(itemValue) => setkeyword(itemValue)}
            >
              <Picker.Item label="  Select keyword" value="Select keyword" />
              <Picker.Item label="A" value="A" />
              <Picker.Item label="B" value="B" />
              <Picker.Item label="C" value="C" />
              <Picker.Item label="D" value="D" />

            </Picker>
          </View>
          </View>
   
<View style={{ 
    justifyContent:"center",
    alignItems:"center"
}}>

          <TouchableOpacity style={styles.btn}>
<Text style={{ fontSize: 15, color: 'white'}}>SUBMIT</Text>
</TouchableOpacity>
    </View>


            </View>

 </View>
    </ScrollView> 
  )
  }


export default InsideEditTeam;


const styles = StyleSheet.create({
    container: {
        flex: 1,
        // justifyContent: 'center',
        alignItems: 'center',
        backgroundColor:"white",
    },
    title:{
        fontSize: 30,
        fontWeight:"bold", 
       
        color:"#0089eb"

    },
    
    insidemenu1:{
        height: 40,
        width: "80%",
        backgroundColor: '#0089eb',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius:10,
        // marginLeft:15,
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
        marginBottom:10,
        marginTop:10
    },
    insidemenu:{
        height: 40,
        width: "80%",
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius:10,
        // marginLeft:15,
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
        marginBottom:10

    },
    
    deshboard:{
        height: 120,
        width: "90%",
        justifyContent:"center",
        alignItems: 'center',
        // marginTop:10,
        // marginBottom:10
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
    width:"70%",
    height:45,
    backgroundColor:"#0089eb",
    justifyContent:"center",
    alignItems:"center",
    borderRadius:30,
    marginTop:15,
    marginBottom:5
  }

})