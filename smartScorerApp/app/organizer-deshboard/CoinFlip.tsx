
import React, { useRef, useState } from 'react';
import { Animated, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CoinFlip = ({ goToSelectPlayer }) => {
  const [side, setSide] = useState('TAIL');
  const spinValue = useRef(new Animated.Value(0)).current;

  const flipCoin = () => {
    Animated.sequence([
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(spinValue, {
        toValue: 0,
        duration: 0,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setSide(Math.random() > 0.5 ? 'HEAD' : 'TAIL');
    });
  };

  const rotateY = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '1800deg'],
  });
  return (
<ScrollView showsVerticalScrollIndicator={false} style={{
        backgroundColor:"white",
        width:"100%",
        marginBottom:10
    }}>
<View style={styles.container}>

        <View style={styles.deshboard}>
        <Text style={styles.title}>Start Innings</Text>
        </View>

        <View style={{flexDirection:"row",width:"100%",justifyContent:"center",alignItems:"center",}}>
        <View style={{
          width:"32%",
          height:120,
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
          borderRadius:10

        }}>
          <View style={{width:"100%",height:120,justifyContent:"center",alignItems:"center"}}>

<Image source={require('../../assets/images/team_A 1 (2).png')} style={{}}/>
<View style={{}}>

<Text>TEAM A</Text>
</View>
          </View>
      
        </View>

        <View style={{width:"15%",justifyContent:"center",alignItems:"center",marginLeft:10,marginRight:10}}>

        <Image source={require('../../assets/images/vs-icon.658101d2 1.png')} style={{width:"100%",height:37}}/>
        </View>

        <View style={{
          width:"32%",
          height:120,
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
          borderRadius:10

        }}>
          <View style={{width:"100%",height:120,justifyContent:"center",alignItems:"center"}}>

<Image source={require('../../assets/images/team_A 1 (2).png')} style={{}}/>
<View style={{}}>

<Text>TEAM B</Text>
</View>
          </View>
        
        </View>


        </View>

        <Text  style={{fontSize:20,fontWeight:"600",marginTop:15,marginBottom:15}}>Click on Coin for Toss</Text>


        <Animated.View style={[styles.coin, { transform: [{ rotateY }] }]} >
        <TouchableOpacity style={styles.segmentsContainer} onPress={flipCoin}>
          {Array.from({ length: 12 }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.segment,
                {
                  transform: [
                    { rotate: `${i * 30}deg` },
                    { translateY: -50 },
                  ],
                },
              ]}
            />
          ))}
        </TouchableOpacity>
        <Text style={styles.coinText} onPress={flipCoin}>{side}</Text>
      </Animated.View>

      <Text  style={{fontSize:20,fontWeight:"600",marginTop:15,marginBottom:15}}>Who won the toss?</Text>



      <View style={{flexDirection:"row",width:"100%",justifyContent:"center",alignItems:"center",gap:15}}>
      <View style={{
          width:"32%",
          height:120,
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
          borderRadius:10

        }}>
          <View style={{width:"100%",height:120,justifyContent:"center",alignItems:"center"}}>

<Image source={require('../../assets/images/team_A 1 (2).png')} style={{}}/>
<View style={{}}>

<Text>TEAM A</Text>
</View>
          </View>
       
        </View>
     
<View style={{
          width:"32%",
          height:120,
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
          borderRadius:10

        }}>
          <View style={{width:"100%",height:120,justifyContent:"center",alignItems:"center"}}>

<Image source={require('../../assets/images/team_A 1 (2).png')} style={{}}/>
<View style={{}}>

<Text>TEAM A</Text>
</View>
          </View>
         
        </View>

        </View>

        <Text  style={{fontSize:20,fontWeight:"600",marginTop:15,marginBottom:15}}>Winner of the toss elected to?</Text>


            
      <View style={{flexDirection:"row",width:"100%",justifyContent:"center",alignItems:"center",gap:15}}>
        <View style={{
          width:"32%",
          height:120,
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
          borderRadius:10

        }}>
          <View style={{width:"100%",height:120,justifyContent:"center",alignItems:"center"}}>

<Image source={require('../../assets/images/bat_toss.png')} style={{marginTop:5}}/>
<View style={{marginTop:5}}>

<Text>BAT</Text>
</View>
          </View>

        </View>

       

        <View style={{
          width:"32%",
          height:120,
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
          borderRadius:10

        }}>
          <View style={{width:"100%",height:110,justifyContent:"center",alignItems:"center",marginBottom:10}}>

<Image source={require('../../assets/images/ball_toss.png')} style={{marginTop:15}}/>
<View style={{marginTop:5}}>

<Text>BOWL</Text>
</View>
          </View>
   
        </View>


        </View>

        <TouchableOpacity style={styles.button} onPress={goToSelectPlayer}>
  <Text style={styles.buttonText}>Submit</Text>
</TouchableOpacity>



        </View>
        </ScrollView>
  )
}


///////////////////////////////////////////////////////////////////////////////////////////////







const SelectPlayer = () => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} style={{
      backgroundColor:"white",
      width:"100%",
      marginBottom:10
  }}>
<View style={styles.container}>

      <View style={styles.deshboard}>
      <Text style={styles.title}>Start Innings</Text>
      </View>

      <View style={{flexDirection:"row",width:"100%",justifyContent:"center",alignItems:"center",}}>
      <View style={{
        width:"32%",
        height:120,
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
        borderRadius:10

      }}>
        <View style={{width:"100%",height:120,justifyContent:"center",alignItems:"center"}}>

<Image source={require('../../assets/images/team_A 1 (2).png')} style={{}}/>
<View style={{}}>

<Text>TEAM A</Text>
</View>
        </View>
    
      </View>

      <View style={{width:"15%",justifyContent:"center",alignItems:"center",marginLeft:10,marginRight:10}}>

      <Image source={require('../../assets/images/vs-icon.658101d2 1.png')} style={{width:"100%",height:37}}/>
      </View>

      <View style={{
        width:"32%",
        height:120,
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
        borderRadius:10

      }}>
        <View style={{width:"100%",height:120,justifyContent:"center",alignItems:"center"}}>

<Image source={require('../../assets/images/team_A 1 (2).png')} style={{}}/>
<View style={{}}>

<Text>TEAM B</Text>
</View>
        </View>
      
      </View>


      </View>
      <Text  style={{fontSize:20,fontWeight:"600",marginTop:15}}>Batting</Text>
      <Text  style={{fontSize:20,fontWeight:"600",marginBottom:15}}>(TEAM_NAME)</Text>


               
      <View style={{flexDirection:"row",width:"100%",justifyContent:"center",alignItems:"center",gap:15}}>
        <View style={{
          width:"32%",
          height:120,
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
          borderRadius:10

        }}>
          <View style={{width:"100%",height:120,justifyContent:"center",alignItems:"center"}}>

<Image source={require('../../assets/images/striker_batsman.png')} style={{marginTop:5}}/>
<View style={{marginTop:5}}>

<Text>Select Striker</Text>
</View>
          </View>

        </View>

       

        <View style={{
          width:"32%",
          height:120,
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
          borderRadius:10

        }}>
          <View style={{width:"100%",height:110,justifyContent:"center",alignItems:"center",marginBottom:10}}>

<Image source={require('../../assets/images/non-striker.png')} style={{marginTop:15}}/>
<View style={{marginTop:5}}>

<Text style={{marginTop:7}}>Select Non-Striker</Text>
</View>
          </View>
   
        </View>

        </View>

        <Text  style={{fontSize:20,fontWeight:"600",marginTop:15}}>Bowling</Text>
      <Text  style={{fontSize:20,fontWeight:"600",marginBottom:15}}>(TEAM_NAME)</Text>

      <View style={{width:"100%",justifyContent:"center",alignItems:"center"}}>
        <View style={{
          width:"32%",
          height:120,
          boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
          borderRadius:10

        }}>
          <View style={{width:"100%",height:120,justifyContent:"center",alignItems:"center"}}>

<Image source={require('../../assets/images/bowler_select.png')} style={{marginTop:5}}/>
<View style={{marginTop:5}}>

<Text>Select Bowler</Text>
</View>
          </View>

        </View>
        </View>

        <TouchableOpacity style={styles.button} >
  <Text style={styles.buttonText}>Lets Play</Text>
</TouchableOpacity>



      </View>
    </ScrollView>
  );
};


////////////////////////////////////////////////////////////////////////////////////////////

const Main = () => {
  const [currentScreen, setCurrentScreen] = useState('coin');

  return (
    <View style={{ flex: 1 }}>
      {currentScreen === 'coin' ? (
        <CoinFlip goToSelectPlayer={() => setCurrentScreen('select')} />
      ) : (
        <SelectPlayer />
      )}
    </View>
  );
};

export default Main;

//////////////////////////////////////////////////////////////////////////////////////////////

const styles = StyleSheet.create({
  container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor:"white",
      // width:"100%",
  },
  deshboard:{
      height:80,
      width: "100%",
      justifyContent:"center",
      alignItems: 'center',
      // marginTop:10,
     
  },
  title:{
      fontSize: 30,
      fontWeight:"bold", 
     
      color:"#949494"

  },
  coin: {
    width: 110,
    height: 110,
    borderRadius: 75,
    backgroundColor: '#fabb7d',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  segmentsContainer: {
    position: 'absolute',
    width: 110,
    height: 110,
    justifyContent: 'center',
    alignItems: 'center',
  },
  segment: {
    position: 'absolute',
    width: 18,
    height: 10,
    backgroundColor: '#f5e6c9',
    borderRadius: 2,
    // borderEndEndRadius:5
  },
  coinText: {
    color: '#f5e6c9',
    fontSize: 30,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,  
    alignItems: 'center',
    marginTop:15,
    width:"50%",
    justifyContent:"center",
    // marginLeft:35
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
})
