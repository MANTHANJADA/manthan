// import React from 'react';
// import { View, Text, FlatList, StyleSheet } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialIcons';

// const teams = [
//   { rank: 1, team: 'Serialcom Infotech', mat: 0, won: 0, lost: 0, drawn: 0, tied: 0, nrr: '0.000', pts: 0 },
//   { rank: 2, team: 'Golden Eagles', mat: 0, won: 0, lost: 0, drawn: 0, tied: 0, nrr: '0.000', pts: 0 },
//   { rank: 3, team: 'Royal Challangers', mat: 0, won: 0, lost: 0, drawn: 0, tied: 0, nrr: '0.000', pts: 0 },
//   { rank: 4, team: 'Chennai Super Kings', mat: 0, won: 0, lost: 0, drawn: 0, tied: 0, nrr: '0.000', pts: 0 },
// ];

// const App = () => {
//   const renderHeader = () => (
//     <View style={[styles.row, styles.header]}>
//       <Text style={styles.headerText}>RANK</Text>
//       <Text style={styles.headerText}>TEAM</Text>
//       <Text style={styles.headerText}>MAT</Text>
//       <Text style={styles.headerText}>WON</Text>
//       <Text style={styles.headerText}>LOST</Text>
//       <Text style={styles.headerText}>DRAWN</Text>
//       <Text style={styles.headerText}>TIED</Text>
//       <Text style={styles.headerText}>NRR</Text>
//       <Text style={styles.headerText}>PTS</Text>
//       <Text style={styles.headerText}>LAST 5</Text>
//     </View>
//   );

//   const renderItem = ({ item }) => (
//     <View style={styles.row}>
//       <Text style={styles.cell}>{item.rank}</Text>
//       <Text style={styles.cell}>{item.team}</Text>
//       <Text style={styles.cell}>{item.mat}</Text>
//       <Text style={styles.cell}>{item.won}</Text>
//       <Text style={styles.cell}>{item.lost}</Text>
//       <Text style={styles.cell}>{item.drawn}</Text>
//       <Text style={styles.cell}>{item.tied}</Text>
//       <Text style={styles.cell}>{item.nrr}</Text>
//       <Text style={styles.cell}>{item.pts}</Text>
//       <Icon name="keyboard-arrow-down" size={20} color="gray" />
//     </View>
//   );

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>GROUP A</Text>
//       {renderHeader()}
//       <FlatList
//         data={teams}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.rank.toString()}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     margin: 10,
//     paddingTop: 20,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     backgroundColor: '#0047AB',
//     color: 'white',
//     padding: 10,
//     textAlign: 'left',
//   },
//   row: {
//     flexDirection: 'row',
//     paddingVertical: 8,
//     alignItems: 'center',
//     borderBottomWidth: 0.5,
//     borderColor: '#ccc',
//   },
//   header: {
//     backgroundColor: '#e0e0e0',
//   },
//   headerText: {
//     fontWeight: 'bold',
//     fontSize: 12,
//     width: 60,
//     textAlign: 'center',
//   },
//   cell: {
//     fontSize: 12,
//     width: 60,
//     textAlign: 'center',
//   },
// });

// export default App;


import React from 'react';
import { View, Text, FlatList, ScrollView, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const teams = [
  { rank: 1, team: 'Serialcom Infotech', mat: 0, won: 0, lost: 0, drawn: 0, tied: 0, nrr: '0.000', pts: 0 ,LAST5:'W W W L L'},
  { rank: 2, team: 'Golden Eagles', mat: 0, won: 0, lost: 0, drawn: 0, tied: 0, nrr: '0.000', pts: 0 ,LAST5:'W W W L L'},
  { rank: 3, team: 'Royal Challangers', mat: 0, won: 0, lost: 0, drawn: 0, tied: 0, nrr: '0.000', pts: 0,LAST5:'W W W L L' },
  { rank: 4, team: 'Chennai Super Kings', mat: 0, won: 0, lost: 0, drawn: 0, tied: 0, nrr: '0.000', pts: 0 ,LAST5:'W W W L L'},

];
const teams2=[
    
    { rank: 1, team: ' Mumbai Indians', mat: 0, won: 0, lost: 0, drawn: 0, tied: 0, nrr: '0.000', pts: 0 ,LAST5:'W W W L L'},
    { rank: 2, team: 'Gujarat Titans', mat: 0, won: 0, lost: 0, drawn: 0, tied: 0, nrr: '0.000', pts: 0 ,LAST5:'W W W L L'},
    { rank: 3, team: 'Kolkata Knight Riders', mat: 0, won: 0, lost: 0, drawn: 0, tied: 0, nrr: '0.000', pts: 0,LAST5:'W W W L L' },
    { rank: 4, team: 'Punjab Kings', mat: 0, won: 0, lost: 0, drawn: 0, tied: 0, nrr: '0.000', pts: 0 ,LAST5:'W W W L L'},
];
const pointstable = () => {
  const renderHeader = () => (
    <View style={[styles.row, styles.header]}>
      <Text style={styles.headerText}>RANK</Text>
      <Text style={styles.headerText}>TEAM</Text>
      <Text style={styles.headerText}>MAT</Text>
      <Text style={styles.headerText}>WON</Text>
      <Text style={styles.headerText}>LOST</Text>
      <Text style={styles.headerText}>DRAWN</Text>
      <Text style={styles.headerText}>TIED</Text>
      <Text style={styles.headerText}>NRR</Text>
      <Text style={styles.headerText}>PTS</Text>
      <Text style={styles.headerText}>LAST 5</Text>
    </View>
  );

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.rank}</Text>
      <Text style={styles.cell}>{item.team}</Text>
      <Text style={styles.cell}>{item.mat}</Text>
      <Text style={styles.cell}>{item.won}</Text>
      <Text style={styles.cell}>{item.lost}</Text>
      <Text style={styles.cell}>{item.drawn}</Text>
      <Text style={styles.cell}>{item.tied}</Text>
      <Text style={styles.cell}>{item.nrr}</Text>
      <Text style={styles.cell}>{item.pts}</Text>
      <Text style={styles.cell}>{item.LAST5}</Text>

      
      <Icon name="keyboard-arrow-down" size={20} color="gray" />
    </View>

    
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>GROUP A</Text>
      <ScrollView horizontal>
        <View style={{
            marginBottom:50
        }}>
          {renderHeader()}
          <FlatList
            data={teams}
            renderItem={renderItem}
            keyExtractor={(item) => item.rank.toString()}
          />
        </View>
      </ScrollView>

<Text style={styles.title}>GROUP B</Text>
<ScrollView horizontal>
  <View>
    {renderHeader()}
    <FlatList
      data={teams2}
      renderItem={renderItem}
      keyExtractor={(item) => item.rank.toString()}
      />
  </View>
</ScrollView>
      </View>
  );
};
export default pointstable;

const styles = StyleSheet.create({
  container: {
    margin: 10,
    paddingTop: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    // backgroundColor: '#0047AB',
    color: 'BLACK',
    padding: 10,
    textAlign: 'left',
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 8,
    alignItems: "flex-start",
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
  },
  header: {
    backgroundColor: '#e0e0e0',
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 13,
    width: 80,
    textAlign: "center",
  },
  cell: {
    fontSize: 12,
    width: 80,
    // width: "7%",
    textAlign: 'center',
    fontWeight:'700'
  },

});

