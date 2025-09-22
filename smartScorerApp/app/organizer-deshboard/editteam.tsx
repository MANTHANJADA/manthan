import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { Background } from '@react-navigation/elements';
import { IconButton } from 'react-native-paper';
// import InsideEditTeam from './InsideEditTeam';
import { useRouter } from 'expo-router';
const router=useRouter()

const InsideEditTeam = () => {
    router.navigate("/organizer-deshboard/InsideEditTeam")
}
const createTeam = () => {
    router.navigate("/organizer-deshboard/createTeam")
}

const addCategory = () => {
    router.navigate("/organizer-deshboard/addCategory")
}
const sponsored = () => {
    router.navigate("/organizer-deshboard/sponsored")
}
const player = () => {
    router.navigate("/organizer-deshboard/player")
}
const teamdata=[
    {
        id: 1,
        name: "Bhanu Capital",
        sName:'Bhanu',
        sKey: 'A',
        img: require('../../assets/images/grounds.png'),

    },
    {
        id: 2,
        name: 'Team Alpha',
        sName: 'Alpha',
        sKey: 'B',
        img: require('../../assets/images/grounds.png')
      },
      {
        id: 3,
        name: 'Delta Squad',
        sName: 'Delta',
        sKey: 'C',
        img: require('../../assets/images/grounds.png')
      },
]
const editteam = () => {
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
                        marginBottom:15,
                 }}>
                        <Text  style={{color:"#696969",fontSize:15}}>Team</Text>
                        <Text onPress={player} style={{color:"#696969",fontSize:15}}>Player</Text>
                        <Text onPress={addCategory} style={{color:"#696969",fontSize:15}}>Category</Text>
                        <Text  onPress={sponsored} style={{color:"#696969",fontSize:15}}>sponsored</Text>

                    </View>

                 <View style={{flexDirection:"row",justifyContent:"flex-end",marginBottom:15}}>
                        <TouchableOpacity style={styles.btn}><Text style={{color:'white'}}>PDF</Text></TouchableOpacity>
                        <TouchableOpacity  style={styles.btn}><IconButton
  icon="format-list-bulleted"
  size={22}
//   onPress={openMenu}
  iconColor='white'
/>
</TouchableOpacity>
                       < TouchableOpacity  style={styles.btn} onPress={createTeam}><Text style={{color:'white'}}>+ADD</Text></TouchableOpacity>
                 </View>

                 {teamdata.map((team)=>(
                    
                 
                 <View key={team.id}style={styles.imgbox}>
                        <Image source={team.img} style={styles.img}/>
                        <Text style={{fontSize:15, fontWeight:400}}>{team.name}</Text>

                        <View style={{
                            flexDirection:"row",
                            justifyContent:"space-between",
                            padding:10,
                            gap:8
                        }}>
                            <Text style={styles.font}>S-NAME : {team.sName}</Text>
                            <Text style={styles.font}>S-KEY : {team.sKey}</Text>
                            <Text style={{
                                fontSize:20,
                                fontWeight:"bold"
                            }}> | </Text>
                            <TouchableOpacity onPress={InsideEditTeam}>
                            <Image source={require('../../assets/images/auction_edit_4.png')}  style={styles.rowimg}/>
                            </TouchableOpacity>
        <Image source={require('../../assets/images/auction_trash_5.png')}  style={styles.rowimg}/>
                        </View>
                 </View>
                 ))}

               



        </View>
   </ScrollView>
  )
}

export default editteam;
const styles = StyleSheet.create({
    container: {
        // flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        // Background:"white",
        backgroundColor:"white",


    },
    btn:{
        backgroundColor:"#0089eb",
        padding:10,
        borderRadius:10,
        width:70,
        height:40,
        justifyContent:"center",
        alignItems:"center",
        margin:10,
    },
    imgbox:{
        width:"90%",
        height:140,
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
        padding:10,
        borderRadius:10,
        // justifyContent:"center",
        alignItems:"center",
        marginBottom:15
    },
    img:{
        // width:70,
        width:"30%",
        height:70,  
        marginBottom:5
    },
    rowimg:{
        width:20,
        height:20
      },
      font:{
        fontSize:15,
        // color:"#0089eb",

      }
})