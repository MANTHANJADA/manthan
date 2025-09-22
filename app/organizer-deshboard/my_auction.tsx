import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React, { useState } from 'react'
import { IconButton, Menu } from 'react-native-paper';
import { useRouter } from 'expo-router';
import Svg, { Defs, ClipPath, Rect, Path } from 'react-native-svg';

const auctionData = [
    {
      id: 1,
      title: 'kprpl',
      date: '12/08/2025',
      time: '12:00 PM',
      points: '1000000',
      bidIncrease: '100000',
      baseBid: '100000',
      teamCount: '12/Team',
    },
    {
      id: 2,
      title: 'super league',
      date: '13/08/2025',
      time: '3:00 PM',
      points: '800000',
      bidIncrease: '50000',
      baseBid: '50000',
      teamCount: '10/Team',
    },
    {
        id: 3,
        title: 'super league',
        date: '13/08/2025',
        time: '3:00 PM',
        points: '800000',
        bidIncrease: '50000',
        baseBid: '50000',
        teamCount: '10/Team',
      },
      {
        id: 4,
        title: 'super league',
        date: '13/08/2025',
        time: '3:00 PM',
        points: '800000',
        bidIncrease: '50000',
        baseBid: '50000',
        teamCount: '10/Team',
      },
  ];
  
  
const router=useRouter()
const editteam = () => {
    router.navigate("/organizer-deshboard/editteam")
}
const editauction = () => {
    router.navigate("/organizer-deshboard/editauction")
}
const my_auction = () => {

    const [visible, setVisible] = useState(false);
    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);

    const router=useRouter();
    const new_auction=()=>{
        router.navigate('/organizer-deshboard/new_auction')
    }
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{
        backgroundColor:"white",
        width:"100%",
        // marginBottom:10

    }}>   
  <View style={styles.container}>
    <View style={styles.deshboard}>
        <TouchableOpacity style={styles.addbtn} onPress={new_auction}>
            <Text style={{color:"white",fontSize:17}}> + ADD</Text>
        </TouchableOpacity>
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
        <Text style={styles.title}>My Auction</Text>

    </View>

{auctionData.map((item) => (

    <View style={styles.boxcontainer}>
    <View style={styles.box} >
        <View style={{ flexDirection:"row",width:"100%"}}>

        <View style={{ position:"absolute", top: 10, left: 10,  }}>
        <Image source={require('../../assets/images/my_auction_pic.png')}  style={styles.image} />

        </View>
        <View style={{marginTop:10,marginLeft:100}}>

            <Text style={{ fontSize: 20, fontWeight:"bold", }}>kprpl</Text>
            <View style={styles.datetime}>
            <Text style={{ fontSize: 13, color:"#000",  marginTop:7, marginLeft:-10}}>DD/MM/YYYY</Text>
            <Text style={{ fontSize: 13, color:"#000", marginTop:7, marginLeft:10 }}>12:00 PM</Text>
            </View>
        </View>
        </View>

        <View style={styles.row2}>
            <Text style={{ fontWeight:"400"}}>Points : 1000000</Text>
            <Text  style={{ fontWeight:"400"}}>Bid increase : 100000</Text>
        </View>

        <View style={styles.row3}>
            <Text style={{ fontWeight:"400"}} >Base Bid : 100000</Text>
            <Text  style={{ fontWeight:"400"}}>12/Team</Text>
        </View>

        <View style={styles.row4}>
            <TouchableOpacity onPress={editteam}>

        <Image source={require('../../assets/images/auction_team_card_1.png')} style={styles.rowimg} />
            </TouchableOpacity>
        <Image source={require('../../assets/images/auction_player_2.png')}  style={styles.rowimg}/>
        <Image source={require('../../assets/images/auction_info_3.png')}  style={styles.rowimg}/>
        <TouchableOpacity onPress={editauction}>
        <Image source={require('../../assets/images/auction_edit_4.png')}  style={styles.rowimg}/>
        </TouchableOpacity>

        <Image source={require('../../assets/images/auction_trash_5.png')}  style={styles.rowimg}/>


        </View>
        

    </View>


    </View>
))}

   </View>

    

</ScrollView>    

  )
}

export default my_auction;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        marginBottom:15
    },
    title:{
        fontSize: 30,
        fontWeight:"bold", 
        color:"#0089eb",
    },  
    insidemenu1:{
        height: 40,
        width: "80%",
        backgroundColor: '#0089eb',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius:10,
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
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
        marginBottom:10
    },
    
    deshboard:{
        height: 120,
        width: "90%",
        justifyContent:"center",
        alignItems: 'center',
        marginBottom:20
    },
    addbtn:{
        height: 40,
        width: "35%",
        backgroundColor: "#0089eb",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 10,
        marginTop: 50,
        marginLeft: 150
    },
    box:{
        height: 165,
        width:270,
        backgroundColor: 'white',
        borderRadius:10,
        marginTop:20,
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
    },
    image:{
        width: 70,
  height: 70,
  resizeMode: 'contain',
  borderRadius: 50,
           

      },
      boxcontainer:{
        justifyContent:"center",
        alignItems:"center",
      
        // marginTop:5
      },
      datetime:{
        flexDirection:"row",
                 justifyContent:"space-between",
                  alignItems:"center",
                   position:"absolute",
                   top: 10,                
                   left: 10,
                   marginTop:8
      },
      row2:{
        flexDirection:"row",
        justifyContent:"space-evenly",
        width:"100%",
        marginTop:55,
        
      },
      row3:{
        flexDirection:"row",
        width:"100%",
        gap:25,
        marginTop:5,
        marginLeft:16.5
      },
      row4:{
        flexDirection:"row",
        width:"100%",
        justifyContent:"space-evenly",
        marginTop:7
      },
      rowimg:{
        width:22,
        height:22
      }
})



