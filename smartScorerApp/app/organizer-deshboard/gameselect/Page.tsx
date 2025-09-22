import React from "react";
import {
  SafeAreaView,
  ScrollView,
  ScrollViewComponent,
  StyleSheet,
  Text,
  View,
} from "react-native";
// import Icon from 'react-native-vector-icons/MaterialIcons';
import { ImageBackground } from "react-native";
import { black } from "react-native-paper/lib/typescript/styles/themes/v2/colors";
import { Image } from "react-native";
// import { useRouter } from 'next/router';

const gameselect = () => {
  return (
    <ImageBackground
      source={require("../../../assets/images/organizerdeshboardbg.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeContainer}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Select sport </Text>

          <View>
            <View
              style={{
                flexDirection: "row",
                gap: 8,
                justifyContent: "center",
                alignItems:"center",
                marginBottom : 10
              }}
            >
              {/* style={styles.row1} */}
              {/* <View
              style={{
                flexDirection: "row",
                gap: 10,
                marginLeft: 0,
                borderRadius: 10,
              }}
            > */}
              <Image
                style={{
                  marginLeft: 10,
                  width: "46%",
                  height: 100,
                  borderRadius: 10,
                  // marginRight: 10,
                }}
                source={require("../../../assets/images/cricket.png")}
              />
              <Image
                style={{
                  marginLeft: 0,
                  width: "46%",
                  height: 100,
                  borderRadius: 10,
                  marginRight: 10,
                }}
                source={require("../../../assets/images/football.png")}
              />
              {/* </View> */}

              {/* 
<View   style={styles.row2}>
<Image 
  source={require('../../../assets/images/kabaddi.png')} />
<Image 
  source={require('../../../assets/images/volleyball.png')} />
</View> */}
            </View>
            <View
              style={{
                flexDirection: "row",
                gap: 8,
                justifyContent: "center",
                alignItems:"center",
                marginBottom : 10
              }}
            >
              {/* style={styles.row1} */}
              {/* <View
              style={{
                flexDirection: "row",
                gap: 10,
                marginLeft: 0,
                borderRadius: 10,
              }}
            > */}
              <Image
                style={{
                  marginLeft: 10,
                  width: "46%",
                  height: 100,
                  borderRadius: 10,
                  // marginRight: 10,
                }}
                source={require("../../../assets/images/kabaddi.png")}
              />
              <Image
                style={{
                  // marginLeft: -1,
                  marginLeft: 0,
                  width: "46%",
                  height: 100,
                  borderRadius: 10,
                  marginRight: 10,
                }}
                source={require("../../../assets/images/volleyball.png")}
              />
              {/* </View> */}

              {/* 
<View   style={styles.row2}>
<Image 
  source={require('../../../assets/images/kabaddi.png')} />
<Image 
  source={require('../../../assets/images/volleyball.png')} />
</View> */}
            </View>
            <View
              style={{
                flexDirection: "row",
                gap: 6,
                justifyContent: "center",
                marginBottom: 10,
              }}
            >
                   <Image
                style={{
                  marginLeft: 0,
                  width: "48%",
                  height: 100,
                  borderRadius: 10,
                  marginRight: 10,
                }}
                source={require("../../../assets/images/khokho.png")}
              />
            </  View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

export default gameselect;
const styles = StyleSheet.create({
  safeContainer: {
    backgroundColor: "#f8f9fa",
    display: "flex",
    // boxSizing:
    // borderColor:"black",
    width: "auto",
    justifyContent: "center",
    alignItems: "center",
    top: "20%",
  },
  background: {
    flex: 1,
  },
  container: {
    // padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  row1: {
    flexDirection: "row",

    gap: 10,
    // flexWrap:'wrap',
    // justifyContent:"space-between",
    width: 160,
    height: 10,
    marginBottom: 16,
    borderRadius: 10,
    // flexGrow:1,
    // width:15,
    // height:5,
  },
  // row2:{
  //   flexDirection: 'row',
  //   gap:10,
  //   flexGrow:1,
  //   width:"100%",
  //   height:50,
  //   marginTop:10,
  // }
});
