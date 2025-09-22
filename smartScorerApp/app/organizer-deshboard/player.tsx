import { Picker } from '@react-native-picker/picker'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { Avatar, HelperText } from 'react-native-paper'
import * as ImagePicker from "expo-image-picker";

interface Props {
  setFormattedTime: (time: string) => void;
  errorMsg?: string;
  setErrorMsg?: (msg: string) => void;
}
const router=useRouter()
const team = () => {
    router.navigate("/organizer-deshboard/editteam")
}
const addCategory = () => {
    router.navigate("/organizer-deshboard/addCategory")
}
const sponsored = () => {
    router.navigate("/organizer-deshboard/sponsored")
}

const add_player = () => {
  router.navigate("/organizer-deshboard/add_player")
}

const edit_player = () => {
  router.navigate("/organizer-deshboard/edit_player")
}
const playerdata=[
  {
    id:1,
    type:'All Rounder',
    soldteam:'avadh riders',
    battype:'Right Hand Batsman',
    balltype:'Right-arm Leg Break',
    age:'20',
    city:'Surat',
    form_no:'1',
    jersey_no:'18'
  },
   {
    id:2,
    type:'All Rounder',
    soldteam:'avadh riders',
    battype:'Right Hand Batsman',
    balltype:'Right-arm Leg Break',
    age:'20',
    city:'Surat',
    form_no:'2',
    jersey_no:'45'
  },
  {
    id:3,
    type:'All Rounder',
    soldteam:'avadh riders',
    battype:'Right Hand Batsman',
    balltype:'Right-arm Leg Break',
    age:'20',
    city:'Surat',
    form_no:'3',
    jersey_no:'85'
  }
]
const player = () => {
    const [status, setstatus] = useState("");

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
                            marginBottom:20
                     }}>
                           <Text onPress={team} style={{color:"#696969",fontSize:15}}>Team</Text>
                            <Text onPress={player} style={{color:"#696969",fontSize:15}}>Player</Text>
                            <Text onPress={addCategory} style={{color:"#696969",fontSize:15}}>Category</Text>
                            <Text  onPress={sponsored} style={{color:"#696969",fontSize:15}}>sponsored</Text>
    
                        </View>  

 <View style={{gap:10}}>

                            <View style={{
                                flexDirection:"row",
                                height:50,
                                gap:10,
                            }}>
                                <View>
                                    <TextInput placeholder='PL No./Name/Mob.No.' style={styles.row1}/>
                                </View>
                                <View style={styles.row1_1}>
            <Picker
              selectedValue={status}
              onValueChange={(itemValue) => setstatus(itemValue)}
            >
            <Picker.Item label="Status " value="Status " />
              <Picker.Item label="All " value="All " />
              <Picker.Item label="Available" value="Available" />
              <Picker.Item label="Sold" value="Sold" />
              <Picker.Item label="Freezed" value="Freezed" />
              <Picker.Item label="Unsold" value="Unsold" />
              <Picker.Item label="Owners" value="Owners" />

            </Picker>
          </View>
                            </View>

                            {/* <View style={{ height:50}}> */}
                            <View style={styles.row1_1}>
            <Picker
              selectedValue={status}
              onValueChange={(itemValue) => setstatus(itemValue)}
            >
            <Picker.Item label="Category(All) " value="Category(All)  " />
        

            </Picker>
          </View>

          <View style={{
                 flexDirection:"row",
                 height:50,
                //  gap:10,
                justifyContent:"space-between"
                  }}>
                    <View style={styles.row1_1}>
                    <Picker
                      
                      selectedValue={status}
                      onValueChange={(itemValue) => setstatus(itemValue)}
                      >
            <Picker.Item label="Order By " value="Order By" />
            <Picker.Item label="Player Number" value="Player Number  " />
            <Picker.Item label="Player Name " value="Player Name  " />
        
            </Picker>   
              </View>
              <TouchableOpacity style={styles.row3btn}>
                <Text style={{
                  fontSize:12,
                  color:"white",
                  fontWeight:"500"
                }}>IMPORT PLAYERS</Text>

              </TouchableOpacity>

          </View>


    <View style={{ flexDirection:"row", justifyContent:"space-between" }}>
      <TouchableOpacity style={styles.row4btn}><Text style={{ fontSize:12, color:"white", fontWeight:"500" }}>PDF</Text></TouchableOpacity>
      <TouchableOpacity style={styles.row4btn}><Text style={{ fontSize:12, color:"white",fontWeight:"500" }}>EXCEL</Text></TouchableOpacity>
      <TouchableOpacity style={styles.row4btn} onPress={add_player}><Text style={{ fontSize:12, color:"white", fontWeight:"500" }}>+ ADD</Text></TouchableOpacity>
    </View>



</View>


<View style={{borderWidth:1,height:0,width:250,marginTop:10,marginBottom:20}}></View>

{playerdata.map((player)=>(

  <View style={{width:"100%"}}>

  <View style={styles.box}>

  <View style={{ width:"30%", height:150, alignItems:"center", marginTop:15}}>
                <TouchableOpacity  onPress={pickImage} style={styles.img}>
{profile?.uri ? 
      (
        <Avatar.Image size={70} source={{ uri: profile.uri }} />
        ) 
      :    ( <Avatar.Icon size={1} icon="" style={{justifyContent:"center",alignContent:"center",alignItems:"center", position: 'absolute',
      bottom: 0,
      right: 0,}}/> )
      }
        <View style={styles.formnum}>
<Text style={{ color:"white",fontSize:10}}>{player.form_no}</Text>

        </View>
      <View style={styles.playernum}>
<Text style={{ color:"white",fontSize:10}}>{player.jersey_no}</Text>
                </View>
                </TouchableOpacity>
               
                {errorMsg.profileErr !== "" && (
              <HelperText type="error" visible={errorMsg.profileErr !== ""}>
                {errorMsg.profileErr}
              </HelperText>
            )}

                 <View style={{flexDirection:"row",gap:10,marginTop:15,}}>
                 <TouchableOpacity onPress={edit_player} style={{    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",borderRadius:"50%",width:30,height:30,justifyContent:"center",alignItems:"center"}}>
                            <Image source={require('../../assets/images/auction_edit_4.png')}  style={styles.rowimg}/>
               </TouchableOpacity>
               <TouchableOpacity style={{    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",borderRadius:"50%",width:30,height:30,justifyContent:"center",alignItems:"center"}}>
                              <Image source={require('../../assets/images/auction_trash_5.png')}  style={styles.rowimg}/>
                  </TouchableOpacity>
                 </View>


                  </View>


                              <View style={{ width:"90%", height:150, alignItems:"flex-start",marginLeft:10}}>
              <View style={{  backgroundColor:"#198f0e", padding:5, width:"74%", height:30}}>

              <Text style={{color:"white",fontWeight:"600", marginLeft:3}}>KETAN SAVJIBHAI PALDIYA</Text>
              </View>
              <View style={{marginLeft:5,marginTop:5}}>
                
              <Text style={{fontWeight:"500"}}>{player.type}</Text>
              <Text style={{fontWeight:"500"}}>Sold to <Text  style={{color:"#198f0e"}}>{player.soldteam}</Text></Text>
              <Text style={{fontWeight:"500"}}>{player.battype} </Text>
              <Text style={{fontWeight:"500"}}>{player.balltype}</Text>
              <Text style={{fontWeight:"500"}}>{player.age}</Text>
              <Text style={{fontWeight:"500"}}>{player.city}</Text>
              </View>

                 </View>
                 
                 </View>

</View>
      ))}

                        </View>  
                </ScrollView>
  )
}

export default player;



const styles = StyleSheet.create({
    container: {
    //   flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "white",
      // padding: 20,
      width:"100%"
    },
    row1:{
        width:100,

        borderRadius: 10,
        fontSize: 18,
        height: 50,
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
        marginBottom: 10,
        paddingHorizontal: 10,
        backgroundColor:"white",
        padding:5
    },
    row1_1:{
        width:150,

        borderRadius: 10,
        fontSize: 18,
        height: 50,
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
        marginBottom: 5,
        paddingHorizontal: 10,
        backgroundColor:"white",
        // padding:5
    },
    row3btn:{
      width:"40%",
      height:40,
      backgroundColor:"#0089eb",
      justifyContent:"center",
      alignItems:"center",
      borderRadius:10,
      marginTop:10,
      marginBottom:10
    },
    row4btn:{
      width:"25%",
      height:40,
      backgroundColor:"#0089eb",
      justifyContent:"center",
      alignItems:"center",
      borderRadius:10,
      marginTop:10,
      marginBottom:10
    },
    box:{
      width:"100%",
      height:150,
      boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
      borderRadius:10,
      flexDirection:"row",
      marginBottom:15
    },
    rowimg:{
      width:20,
      height:20
    },
    img:{
      width:70,
      height:70,
      borderWidth:1,
      borderRadius:"50%",   
      borderColor:"#198f0e"
    },
    formnum:{
      width:15,
      height:15,
      borderRadius:"50%",         
      // borderWidth:1,
      position:"absolute",
      top: 0,
      left: 0,
      backgroundColor:"#198f0e",
      // alignContent:"center",
      justifyContent:"center",
      alignItems:"center"
    },
    playernum:{
      width:15,
      height:15,
      borderRadius:"50%",         
      // borderWidth:1,
      position:"absolute",
      bottom: 0,
      right: 0,
      backgroundColor:"#198f0e",
      justifyContent:"center",
      alignItems:"center"
    }
})