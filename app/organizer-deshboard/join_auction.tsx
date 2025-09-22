
import { View, Text, ScrollView, StyleSheet, TextInput, Image, Button, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { IconButton, Menu } from 'react-native-paper';

const join_auction = () => {
    const [visible, setVisible] = useState(false);
    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{
        backgroundColor:"white",
        width:"100%"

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
        <Text style={styles.title}>Create Auction</Text>

    </View>

    <View style={{
        gap:10,
        width:"100%",
        justifyContent:"center",
        alignItems:"center",
    }}>
    <TextInput
            style={styles.textinput}
         placeholder='Enter Code For Join Auction'
          />
          <View style={{alignItems:"center",justifyContent:"center"}}>

<Text style={{
    fontSize: 35,
    color: 'black',
    fontWeight: 'bold', 
}}> OR</Text>
</View>

<View style={styles.scanbtn}>

 <Image source={require('../../assets/images/Qrcode Icons.png')} style={{tintColor:"#0089eb"}} />
 <Text style={{color:"#0089eb"}}>SCAN A CODE</Text>

</View>

<TouchableOpacity style={{
    width:"55%",
    height:40,
    backgroundColor:"#0089eb",
    justifyContent:"center",
    alignItems:"center",
    borderRadius:30,
    marginTop:15

}}>
<Text style={{ fontSize: 15, color: 'white'}}>GO</Text>
{/* <Button title='GO' /> */}
</TouchableOpacity>
    </View>




    </View>


    </ScrollView>
  )
}

export default join_auction;


const styles = StyleSheet.create({
    container: {
        flex: 1,
        // justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor:"white",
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
    
  textinput: {
    width: 250,
    borderColor: "gray",
    borderRadius: 10,
    fontSize: 18,
    height: 50,
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
    marginBottom: 10,
    paddingHorizontal: 10,
    // justifyContent:"flex-start"
  },
  scanbtn:{
    borderWidth:1,
    borderColor:"#a6d5f7",
    padding: 10,
    width:"55%",
    height:40,
    borderRadius:10,
    marginTop:15,
    alignItems:"center",
    justifyContent:"center",
    flexDirection:"row",
    gap:10
  }
})