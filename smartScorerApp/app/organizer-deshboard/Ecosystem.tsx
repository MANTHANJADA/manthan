import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

const HomeScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.card}>
        <Image source={require('../../assets/images/academy.png')} style={styles.icon} />
        <Text style={styles.label}>Academies</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Image source={require('../../assets/images/grounds.png')} style={styles.icon} />
        <Text style={styles.label}>Ground</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Image source={require('../../assets/images/scorers.png')} style={styles.icon} />
        <Text style={styles.label}>Scorer</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Image source={require('../../assets/images/umpires.png')} style={styles.icon} />
        <Text style={styles.label}>Umpires</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Image source={require('../../assets/images/commentators.png')} style={styles.icon} />
        <Text style={styles.label}>Commentator</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Image source={require('../../assets/images/vendors.png')} style={styles.icon} />
        <Text style={styles.label}>T-Shirt Vendors</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Image source={require('../../assets/images/streamers.png')} style={styles.icon} />
        <Text style={styles.label}>Streamers</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.card}>
        <Image source={require('../../assets/images/trophyVendor.png')} style={styles.icon} />
        <Text style={styles.label}>Trophy Vendors</Text>
      </TouchableOpacity>
     
      <TouchableOpacity style={styles.card}>
        <Image source={require('../../assets/images/batManufacturers.png')} style={styles.icon} />
        <Text style={styles.label}>Bat Manufacturers</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Image source={require('../../assets/images/trainer.png')} style={styles.icon} />
        <Text style={styles.label}>Physio & Fitness Trainer</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.card}>
        <Image source={require('../../assets/images/coaching.png')} style={styles.icon} />
        <Text style={styles.label}>Personal Coaching</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Image source={require('../../assets/images/cricketNets.png')} style={styles.icon} />
        <Text style={styles.label}>Box Cricket & Nets</Text>
      </TouchableOpacity>

    </ScrollView>
  );
};
export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  card: {
    width: '90%',
    // borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    alignItems: 'center',
    padding: 20,
    marginBottom: 20,
    backgroundColor: '#fff',
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",

    height:170,

  },
  icon: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
    marginBottom: 10,
    marginTop:10
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    // marginTop:5
  },
});
