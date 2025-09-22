// import React from 'react';
// import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

// const complete_auction = () => {
//   const auction_data=[
//     {
//        id:1,
//        name:"demo test ",
//        date:"22-03-2025",
//        time:"12:00 PM",
//        points:" 10000000",
//        team:"12/Team",
//        city:"surat",
//        img:require('../../assets/images/my_auction_pic.png')
//     }, 
//     {
//        id:2,
//        name:"hensolution",
//        date:"22-03-2025",
//        time:"08:30 PM",
//        points:" 10000000",
//        team:"12/Team",
//        city:"surat",
//        img:require('../../assets/images/upauction_hen.png')

//     },
//      {
//        id:3,
//        name:"BPPL-2025  ",
//        date:"29-03-2025",
//        time:"08:00 PM",
//        points:" 10000000",
//        team:"14/Team",
//        city:"surat",
//        img:require('../../assets/images/upauction_hen.png')

//     },
//   ]
//   return (
//     <ScrollView showsVerticalScrollIndicator={false} style={{
//         backgroundColor:"white",
//         width:"100%",
//         // marginBottom:10

//     }}>   
//   <View style={styles.container}>

// {auction_data.map((data)=>(

//   <View style={styles.box} >
//         <View style={{ flexDirection:"row",width:"100%",}}>

//         <View style={{margin:10,width:"20%"}}>
//         <Image source={data.img}  style={styles.image} />
//         </View>

//         <View style={{  flexDirection: "row",
//       flex: 1,
//       justifyContent: "space-between",
//       alignItems: "flex-start",
//       padding: 10,
//       marginRight: 10,gap:15}}>
//         <View style={{ flexShrink: 1 }}>
//         <Text style={{ fontSize: 16, fontWeight:"bold", }}>{data.name}</Text>
//         <Text style={{ fontSize: 14, fontWeight:"500", marginTop:10,justifyContent:"flex-end"}}>{data.city}</Text>
//         </View>
//         <View style={{ alignItems: "flex-end" }}>
//         <Text style={{ fontSize: 13, fontWeight:"400",marginTop:5 }}>{data.date}</Text>
//         <Text style={{ fontSize: 13, fontWeight:"500", marginTop:10,color:"#66bfff"}}>{data.time}</Text>
//         </View>  
//         </View>
    

//         </View>


//         <View style={{ flexDirection:"row",width:"100%",justifyContent:"space-between"}}>
//         <View style={{marginLeft:10,marginRight:10}}><Text style={{fontSize: 14, fontWeight:"500"}}>Point : {data.points}</Text></View>
//         <View style={{marginLeft:10,marginRight:10}}><Text style={{fontSize: 14, fontWeight:"500"}}>{data.team}</Text></View>
//         </View>




//         </View> 
//       ))}
        


//   </View>
//   </ScrollView>
//   )
// }

// export default complete_auction;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         alignItems: 'center',
//         marginBottom:15,
//         width:"100%"
//         // width:250
//     },
//     box:{
//         height: 120,
//         width:"90%",
//         backgroundColor: 'white',
//         borderRadius:10,
//         marginTop:20,
//         boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
        
//     },
//     image:{
//         width: 70,
//   height: 70,
//   resizeMode: 'contain',
//   borderRadius: 50,
           

//       },
//     //   boxcontainer:{
//     //     justifyContent:"center",
//     //     alignItems:"center",
      
//     //     // marginTop:5
//     //   },
// })
    

import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then((response) => response.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Error loading data.</Text>
      </View>
    );
  }

  return (
    <View style={{ padding: 50 }}>
      <Text>{data.title}</Text>
      <Text>{data.body}</Text>
    </View>
  );
};

export default App;

  