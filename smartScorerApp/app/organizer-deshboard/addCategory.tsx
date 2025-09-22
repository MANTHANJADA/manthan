import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
const router=useRouter()
const team = () => {
    router.navigate("/organizer-deshboard/editteam")
}
// const router=useRouter()
const sponsored = () => {
    router.navigate("/organizer-deshboard/sponsored")
}
const player = () => {
  router.navigate("/organizer-deshboard/player")
}
const addCategory = () => {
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
                            // flex:1
                            width:"100%",
                            // marginBottom:5,
                     }}>
                            <Text onPress={team} style={{color:"#696969",fontSize:15}}>Team</Text>
                            <Text onPress={player} style={{color:"#696969",fontSize:15}}>Player</Text>
                            <Text onPress={addCategory} style={{color:"#696969",fontSize:15}}>Category</Text>
                            <Text  onPress={sponsored} style={{color:"#696969",fontSize:15}}>sponsored</Text>
    
                        </View>


                        <View style={styles.deshboard}>
   
   <Text style={styles.title}>Add Category</Text>
   </View>

   <View
     style={{
       width: "90%",
       padding: 10,
       boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
       borderRadius: 10,
       marginBottom:5
       
 
     }}
   >

<View>

<View style={{
    marginTop:15
}}>

<Text style={styles.displayname} >Category Name</Text>
</View>
<TextInput style={styles.textinput}/>

<Text style={styles.displayname}>Max Players (Per Team)   </Text>
<TextInput style={styles.textinput}/>

<Text style={styles.displayname}>Min Players (Per Team)</Text>
<TextInput style={styles.textinput}/>

<Text style={styles.displayname}>Base Bid  </Text>
<TextInput style={styles.textinput}/>

<Text style={styles.displayname}>Increment  </Text>
<TextInput style={styles.textinput}/>

<Text style={styles.displayname}>Highest Bid (Per Player)  </Text>
<TextInput style={styles.textinput}/>

<Text style={styles.displayname}>Category Color  </Text>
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
<Text style={{ fontSize: 12, color: 'white',fontWeight:"500"}}>SUBMIT</Text>
</TouchableOpacity>
</View>


       </View>

                        </View>
                    </ScrollView>

  )
}

export default addCategory;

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
        height: 35,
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
         deshboard:{
        height: 50,
        width: "90%",
        justifyContent:"center",
        alignItems: 'center',
        marginBottom:10
    },

})