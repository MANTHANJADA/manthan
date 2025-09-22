import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { IconButton, Menu } from 'react-native-paper';


const router = useRouter();
const new_auction=()=>{
    router.navigate('/organizer-deshboard/new_auction')
}
const join_auction=()=>{
    router.navigate('/organizer-deshboard/join_auction')
}


const my_auction=()=>{
    router.navigate('/organizer-deshboard/my_auction')
}


const CoinFlip=()=>{
    router.navigate('/organizer-deshboard/CoinFlip')
}


const deskboard = () => {
    const [visible, setVisible] = useState(false);
    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);
  return (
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
            <Text style={styles.title}>Deshboard</Text>

        </View>




            <TouchableOpacity style={styles.box} onPress={new_auction}>
                <View style={{flexDirection:"row" }} >
                  
<View style={styles.symbol}>
<Image source={require('../../assets/images/deshboard_new_auction.png')}/>
</View>
<View style={{
        width:"50%",

}}>
<Text style={styles.font}>New </Text>
<Text style={styles.font}>Auction</Text>
</View>
</View>
</TouchableOpacity>
            
            <TouchableOpacity style={styles.box} onPress={join_auction}>
                <View style={{flexDirection:"row" }}>
                  
<View style={styles.symbol}>
<Image source={require('../../assets/images/deshboard_join_auction.png')}/>
</View>
<View style={{
        width:"50%",

}}>
<Text style={styles.font}>Join </Text>
<Text style={styles.font}>Auction</Text>
</View>
</View>
</TouchableOpacity>


  <TouchableOpacity style={styles.box}  onPress={my_auction}>
                <View style={{flexDirection:"row" }}>
                  
<View style={styles.symbol}>
<Image source={require('../../assets/images/deshboard_my_auction.png')}/>
</View>
<View style={{
        width:"50%",

}}>
<Text style={styles.font}>My </Text>
<Text style={styles.font}>Auction</Text>
</View>
</View>
  </TouchableOpacity>

  <TouchableOpacity  onPress={CoinFlip} style={{width:"30%",height:40,backgroundColor:"black"}}></TouchableOpacity>

            {/* <Button title={} /> */}

    </View>
  )
}

export default deskboard;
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
        // justifyContent:"center",
        // alignItems: 'center',
        color:"#0089eb"

    },
    deshboard:{
        height: 120,
        width: "80%",
        justifyContent:"center",
        alignItems: 'center',
        // marginTop:10,
        // marginBottom:10
    },
    font:{
        fontSize: 18,
        // color: '#0089eb',
        marginLeft: 10
    },
    box:{
        width: "80%",
        justifyContent:"center",
        alignItems: 'center',
        height: 85,
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
        marginBottom:10,
        borderRadius:10
    },
    symbol:{
        width:"50%",
        justifyContent:"flex-end",
        alignItems:"center",
        marginRight:-20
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
})