import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
// import { ScrollView } from 'react-native-reanimated/lib/typescript/Animated';

const sponser = () => {
  return (
<ScrollView style={styles.container}
 showsVerticalScrollIndicator={false}
 >
      <View>
     <Text style={styles.text}>OFFICIAL SPONSERS</Text>
     </View>

     
<View style={styles.rowborder}>
     <Image source={require('../../assets/images/titlesponser.png')}
       style={styles.image}

    resizeMode='contain'
    />  
    <View  style={styles.sponsernamebox}>

    <Text 
    style={styles.sponsername}
   
    >TITLE SPONSERS</Text>
    </View>
     </View>

     <View style={styles.rowborder}>
     <Image source={require('../../assets/images/titlesponser.png')}
       style={styles.image}

    resizeMode='contain'
    /> 
    <View  style={styles.sponsernamebox}>

    <Text 
    style={styles.sponsername}
   
    >CO-SPONSER</Text>
    </View>
     </View>
    
<View style={styles.rowborder}>
     <Image source={require('../../assets/images/titlesponser.png')}
       style={styles.image}

    resizeMode='contain'
    /> 
    <View  style={styles.sponsernamebox}>

    <Text 
    style={styles.sponsername}
   
    >ACCOCIATED PARTNER</Text>
    </View>
     </View> 

    
<View style={styles.rowborder}>
     <Image source={require('../../assets/images/titlesponser.png')}
       style={styles.image}

    resizeMode='contain'
    /> 
    <View  style={styles.sponsernamebox}>

    <Text 
    style={styles.sponsername}
   
    >SUPORTING PARTNER</Text>
    </View>
     </View>

     <View style={styles.rowborder}>
     <Image source={require('../../assets/images/titlesponser.png')}
       style={styles.image}

    resizeMode='contain'
    /> 
    <View  style={styles.sponsernamebox}>

    <Text 
    style={styles.sponsername}
   
    >HOSPITALITY SPONSER</Text>
    </View>
     </View>

     <View style={styles.rowborder}>
     <Image source={require('../../assets/images/titlesponser.png')}
       style={styles.image}

    resizeMode='contain'
    /> 
    <View  style={styles.sponsernamebox}>

    <Text 
    style={styles.sponsername}
   
    >WICKET SPONSER</Text>
    </View>
     </View>
     
<View style={styles.rowborder}>
     <Image source={require('../../assets/images/titlesponser.png')}
       style={styles.image}

    resizeMode='contain'
    /> 
    <View  style={styles.sponsernamebox}>

    <Text 
    style={styles.sponsername}
   
    >4 & 6 SPONSERS</Text>
    </View>
     </View>
    </ScrollView>
  )
}

export default sponser;

const styles = StyleSheet.create({
    container: {
        width:"100%",
        backgroundColor:"#ffffff",
      
    },
    text:{
        width:"100%",
        fontSize: 25,
        color: '#333',
        // padding: 10,
        marginTop: 20,
        fontWeight:"bold",
        marginBottom:30,
        marginLeft:45
      
    },
   
    rowborder:{
        borderWidth:1,
    borderColor: '#bd9e66',
    padding: 10,
    // margin: 10, 
    borderRadius:10,
    alignItems:"center",
    width:"95%",
    marginBottom:25,
    justifyContent:"center",
    marginLeft:10,
    marginRight:10

    },
    image:{
      width: "100%",
      height: 115,
    },
    sponsername:{
      fontSize: 12,
      color: '#bd9e66',
      backgroundColor:"black",
    
    // marginRight:37,
    // alignContent:"center"
    textAlign: "center", 
    },
    sponsernamebox:{
      position: 'absolute',
      borderWidth:1,
      borderColor: '#bd9e66',
      backgroundColor:"black",
      borderRadius:10,
      // alignItems:"flex-end",
      padding:3,
      height:22,
      width:"60%",
      marginTop:140,
      alignContent:"center",
      
      justifyContent:"center",
    }
})