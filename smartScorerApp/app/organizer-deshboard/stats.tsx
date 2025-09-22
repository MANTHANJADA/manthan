import React from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';




const data=[
   { Toatalmatch: 0,Matches: 0,Inning:0,Run:0,Wickets:0,Extras:0,Four:0,Six:0,Fifty:0
    ,Century:0,Miaden:0,Dotballs:0,Catches:0,Stumpings:0,BoundaryPercentage:"0.0%",BoundaryFrequency:'0.00'
    ,DotballFrequency:'0.00',DotballPercentage:'0.00%',Status:'Live'}
]
const stats = () => {
  const record = data[0];

  // Convert object into array of { label, value }
  const statsArray = Object.entries(record).map(([label, value]) => ({
    label,
    value,
  }));

  const renderItem = ({ item }) => (
    <View>

    <View style={styles.header}>
      <Text style={styles.headerText}>{item.label}</Text>
    </View>
     <View>

      <Text style={styles.cell}>{item.value}</Text>
     </View>
    </View>
  );
  
//     const renderheader=()=>(
//         <View style={[styles.row, styles.header]}>
//       <Text style={styles.headerText}>toatalmatch</Text>
//       <Text style={styles.headerText}>matches</Text>
//       <Text style={styles.headerText}>inning</Text>
//       <Text style={styles.headerText}>run</Text>
//       <Text style={styles.headerText}>wickets</Text>
//       <Text style={styles.headerText}>extras</Text>
//       <Text style={styles.headerText}>four</Text>
//       <Text style={styles.headerText}>six</Text>
//       <Text style={styles.headerText}>fifty </Text>
//       <Text style={styles.headerText}>century </Text>
//       <Text style={styles.headerText}>miaden </Text>
//       <Text style={styles.headerText}>dotballs </Text>
//       <Text style={styles.headerText}>catches </Text>
//       <Text style={styles.headerText}>stumpings </Text>
//       <Text style={styles.headerText}>boundaryPercentage </Text>
//       <Text style={styles.headerText}>boundaryFrequency </Text>
//       <Text style={styles.headerText}>dotballFrequency </Text>
//       <Text style={styles.headerText}>dotballPercentage </Text>
//       <Text style={styles.headerText}>status </Text>
//  </View>
//     )


    // const renderItem=({item})=>(
    //   <View style={styles.row}>
    //   <Text style={styles.cell}>{item.toatalmatch}</Text>
    //   <Text style={styles.cell}>{item.matches}</Text>
    //   <Text style={styles.cell}>{item.inning}</Text>
    //   <Text style={styles.cell}>{item.run}</Text>
    //   <Text style={styles.cell}>{item.wickets}</Text>
    //   <Text style={styles.cell}>{item.extras}</Text>
    //   <Text style={styles.cell}>{item.four}</Text>
    //   <Text style={styles.cell}>{item.six}</Text>
    //   <Text style={styles.cell}>{item.fifty} </Text>
    //   <Text style={styles.cell}>{item.century} </Text>
    //   <Text style={styles.cell}>{item.miaden} </Text>
    //   <Text style={styles.cell}>{item.dotballs} </Text>
    //   <Text style={styles.cell}>{item.catches} </Text>
    //   <Text style={styles.cell}>{item.stumpings} </Text>
    //   <Text style={styles.cell}>{item.boundaryPercentage} </Text>
    //   <Text style={styles.cell}>{item.boundaryFrequency} </Text>
    //   <Text style={styles.cell}>{item.dotballFrequency} </Text>
    //   <Text style={styles.cell}>{item.dotballPercentage} </Text>
    //   <Text style={styles.cell}>{item.status} </Text>

    //   </View>
    // )


  return (
    <View style={styles.container}>
      <Text style={styles.overall}>Overall</Text>
       <ScrollView horizontal> 
      {/* <View> */}
        {/* {renderheader()} */}
        <FlatList
        data={statsArray}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        numColumns={3}
        columnWrapperStyle={styles.rows}
        contentContainerStyle={styles.list}

        />
      {/* </View> */}
         </ScrollView> 
        
    </View>
  )
}

export default stats;
const styles = StyleSheet.create({
    container: {
        // margin:10,
        padding:5,
        backgroundColor: 'white',
        flex:1

    },
    overall:{
        fontSize: 25,
        color: '#000',
        fontWeight:"bold",
        margin:10,

    },
    header: {
        // backgroundColor: '#e0e0e0',
        backgroundColor:"#f0f1f5",
        // backgroundColor:" #f0f1f4",
        height:35,
        // width:"30%"
      },
      row: {
        flexDirection: 'row',
        paddingVertical: 8,
        alignItems: "flex-start",
        borderBottomWidth: 0.5,
        borderColor: '#ccc',
      },
      headerText: {
        fontWeight: 'bold',
        fontSize: 10,
        // width: "30%",
color:" #66718c",
        textAlign: "left",
      
        padding:8,
        marginTop:3
      },
      cell: {
        fontSize: 12,
        width: 111,
        // width: "30%",
        textAlign: 'left',
        fontWeight:'700',
        height:25,
padding:5
      },
      rows: {
        justifyContent: 'space-between',
        marginBottom: 16,
      },
      list: {
        paddingBottom: 20,
      },
})
