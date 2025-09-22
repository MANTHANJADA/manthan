import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Avatar, HelperText } from 'react-native-paper';

import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from '@react-native-picker/picker';
import dayjs from "dayjs";
import * as ImagePicker from "expo-image-picker";

interface Props {
    setFormattedTime: (time: string) => void;
    errorMsg?: string;
    setErrorMsg?: (msg: string) => void;
  }
  
  function TimePickerInput  ({ setFormattedTime, errorMsg ="", setErrorMsg }: Props)  {
    const [auctionTime, setAuctionTime] = useState("");
//   const [errorMsg, setErrorMsg] = useState({
//     profileErr: "",
//     dobErr: "",
//     timeErr: "",
//   });
    const [time, setTime] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);
  
    const formatTime = (date: Date) => {
      // Format time like "02:30 PM"
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    };
  
    const onChange = (event: any, selectedTime?: Date) => {
      if (event.type === "dismissed") {
        setShowPicker(false);
        return;
      }
  
      if (selectedTime) {
        setTime(selectedTime);
        setFormattedTime(formatTime(selectedTime));
        setErrorMsg && setErrorMsg("");
      }
  
      setShowPicker(false);
    };
  
    useEffect(() => {
      setFormattedTime(formatTime(time));
    }, []);
  
    return (
      <View>
        <TouchableOpacity onPress={() => setShowPicker(true)}>
          <TextInput
            placeholder="Select Time"
            style={{ backgroundColor: "#ffffff", width: "100%" }}
            editable={false}
            value={formatTime(time)}
          />
        </TouchableOpacity>
  
        {showPicker && (
          <DateTimePicker
            value={time}
            mode="time"
            is24Hour={false}
            display="default"
            onChange={onChange}
          />
        )}
  
        {errorMsg !== "" && (
          <HelperText type="error" visible={errorMsg !== ""}>
            {errorMsg}
          </HelperText>
        )}
      </View>
    );
  };
  
  
  
  function DatePickerInput({ setFormattedDOB, errorMsg }: Props) {
    const [date, setDate] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);
    // const [errorMsg, setErrorMsg] = useState("");
  
    const formatDate = (dateObj: any) => {
      return dateObj.toDateString(); // e.g., "Fri Sep 29 2000"
    };
  
    const customFormatDate = (dateObj: any) => {
      const options = {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
      };
      return dateObj.toLocaleDateString("en-GB", options); // "Fri, 29 Sep 2000"
    };
  
  
   
    const onChange = (event: any, selectedDate: any) => {
      setShowPicker(false);
      if (selectedDate) {
        setDate(selectedDate);
  
        const chosen = dayjs(selectedDate);
        const today = dayjs();
        const minDOB = today.subtract(125, "year");
  
        if (!chosen.isBefore(today, "day")) {
          // setErrorMsg("DOB must be before today");
          return;
        }
  
        if (!chosen.isAfter(minDOB, "day")) {
          // setErrorMsg("Age must not be greater than 125 years");
          return;
        }
  
        setDate(selectedDate);
        setFormattedDOB(formatDate(selectedDate));
        // setErrorMsg("");
  
      }
    };
  
    useEffect(() => {
      setFormattedDOB(formatDate(date));
    }, [date]);
    return (
  
      
      <View>
        <TouchableOpacity onPress={() => setShowPicker(true)}>
          <TextInput
            placeholder="DD/MM/YYYY"
            // left={<TextInput.Icon icon="calendar" />}
  
            style={{ backgroundColor: "#ffffff", width: "100%" }}
            editable={false}
            value={customFormatDate(date)}
            pointerEvents="none"
          />
        </TouchableOpacity>
  
        {showPicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onChange}
          />
        )}
  
        {errorMsg !== "" && (
          <HelperText type="error" visible={errorMsg !== ""}>
            {errorMsg}
          </HelperText>
        )}
      </View>
    );
  }
  
  
    interface Props {
      setFormattedDOB: any;
      errorMsg?: string;
    }
  




const editauction = () => {
    const [sportstype, setsportstype] = useState("");

    const [dob, setDOB] = useState("");

    const [visible, setVisible] = useState(false);
    const [type, settype] = useState("");
    const [profile, setProfile] = useState<any>({ data: null, uri: null });
    const [errorMsg, setErrorMsg] = useState<ErrorMsg>({
      profileErr: "",
      // dobErr: "",
      timeErr: "",
     });
     const [auctionTime, setAuctionTime] = useState("");
    

   
interface ErrorMsg {
  profileErr: string;
}
    
    const pickImage = async () => {
      
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        base64: false,
        quality: 1,
      });
     

  if (!result.canceled) {
    const asset = result.assets[0];
    const metadata = {
      uri: asset.uri,
      width: asset.width,
      height: asset.height,
      type: asset.type,
      fileName: asset.fileName || "Unknown",
      fileSize: asset.fileSize || "Unknown",
    };
    setProfile(metadata);
  }
 
};

  return (
    <ScrollView showsVerticalScrollIndicator={false}
    style={{
        flex: 1,
        backgroundColor: 'white',
        padding: 20
    
       }}>
            <View style={styles.container}>

            <View style={styles.deshboard}>
   
   <Text style={styles.title}>Edit Auction</Text>
   </View>


   <View
          style={{
            width: "100%",
            padding: 10,
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
            borderRadius: 10,
          }}  >
   <View style={styles.imgrowbox}>
        <View style={{
            flexDirection:"row",
            gap:-70
        }}>

        <TouchableOpacity style={styles.imgborder}
     onPress={pickImage}>{profile?.uri ? 
      (
        <Avatar.Image size={98} source={{ uri: profile.uri }} />
      ) :    ( <Avatar.Icon size={30} icon="camera" style={{justifyContent:"center",alignContent:"center",alignItems:"center", position: 'absolute',
      bottom: 0,
      right: 0,}}/> )
      }

        </TouchableOpacity>
        </View>
        
        {errorMsg.profileErr !== "" && (
              <HelperText type="error" visible={errorMsg.profileErr !== ""}>
                {errorMsg.profileErr}
              </HelperText>
            )}

        <Text style={{
            fontSize: 17,
            color: 'black',
            marginLeft:40,
            marginTop:5,
            marginBottom:20
        }}>Add Logo</Text>
    </View>

    
<View 
 style={{
            // width: "100%",
            borderColor: "black",
            padding: 10,
            // boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
            borderRadius: 10,
          width:270
          }}
        >

<Text style={styles.displayname}>Sports Type</Text>
<View style={styles.textinput}>
            <Picker
              selectedValue={sportstype}
              onValueChange={(itemValue) => setsportstype(itemValue)}
            >
              <Picker.Item label="  Select Sport" value="Select Sport" />
              <Picker.Item label="cricket" value="cricket" />
              <Picker.Item label="Football" value="Football" />
              <Picker.Item label="Volleyball" value="Volleyball" />
              <Picker.Item label="Kabbadi" value="Kabbadi" />
              <Picker.Item label="Kho Kho" value="Kho Kho" />

            </Picker>
          </View>
          <Text style={styles.displayname}>Season</Text>
          <View style={styles.textinput}>
            <Picker
              selectedValue={sportstype}
              onValueChange={(itemValue) => setsportstype(itemValue)}
            >
              <Picker.Item label="1 " value="1 " />
              <Picker.Item label="2" value="2" />
              <Picker.Item label="3" value="3" />
              <Picker.Item label="4" value="4" />
         

            </Picker>
          </View>
           
<Text style={styles.displayname}>Auction Name </Text>
<TextInput
            style={styles.textinput}
         
          />



           <Text style={styles.displayname}>Auction Date</Text>
          <View style={styles.textinput}>
            <DatePickerInput
            
              setFormattedDOB={setDOB}
              errorMsg={""}
            />
           

          </View>
        
          <Text style={styles.displayname}>Auction Time</Text>
          <View style={styles.textinput}>

          <TimePickerInput
  setFormattedTime={setAuctionTime}
  setErrorMsg={(msg) => setErrorMsg((prev) => ({ ...prev, timeErr: msg }))}
/>

</View>
<Text style={styles.displayname}>Points Per Team</Text>
<View style={{
  flexDirection: 'row',
}}>
<TextInput style={{
  width: '60%',
  height: 50,
  borderColor: "gray",
    borderRadius: 10,
    fontSize: 18,
    // height: 50,
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
    marginBottom: 10,
    paddingHorizontal: 10,

}}/>
<View style={styles.points}><Text style={{marginTop:15,padding:2}}>RUPEES</Text></View>
<View style={styles.points}><Text style={{marginTop:15,padding:3}}>POINTS</Text></View>
    
</View>
       
<Text style={styles.displayname}>Base Bid</Text>
          <TextInput
            style={styles.textinput}
          />
<Text style={styles.displayname}>Bid Increase by</Text>
          <TextInput
            style={styles.textinput}
          />

<Text style={styles.displayname}>Player Per Team</Text>
          <TextInput
            style={styles.textinput}
          />
    <Text style={{
      fontSize: 12,
      color: 'gray',
      left:200
    }}>(Min Limit)</Text>

<Text style={styles.displayname}>Player Per Team</Text>
          <TextInput
            style={styles.textinput}
          />
    <Text style={{
      fontSize: 12,
      color: 'gray',
      left:200
    }}>(Max Limit)</Text>


<TouchableOpacity style={styles.button}>
  <Text style={styles.buttonText}>Submit</Text>
</TouchableOpacity>

</View>
</View>



            </View>
            </ScrollView>
  )
}

export default editauction;

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        // Background:"white",
        backgroundColor:"white",
    },
    title:{
        fontSize: 30,
        fontWeight:"bold", 
       
        color:"#0089eb"

    },
    deshboard:{
        height: 50,
        width: "90%",
        justifyContent:"center",
        alignItems: 'center',
        marginBottom:10
    },
    
  textinput: {
    width: "100%",
    // borderColor: "gray", 
    borderRadius: 10,
    fontSize: 18,
    height: 50,
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  
  displayname: {
    height: 30,
    fontWeight: 500,
    width: "80%",
    fontSize: 15,
    
  },

  imgrowbox:{
    width:"80%",
        height: 140,
        backgroundColor: 'white',
        borderRadius: 10,
        margin: 10,
  },
  imgborder:{
    borderWidth:1,
            borderRadius:"50%",
            width: 100,
            height: 100,

            marginLeft:25,
            borderStyle:"dashed",
            borderColor:"#1f97ed"
  },
  cameraimg:{
    borderRadius:"50%",
    width: 35,
    height: 35,
  
    borderStyle:"dashed",
    backgroundColor:"#b3dfff",
    margin: 67,
    padding:8
  },
  points:{
    width: "20%",
    height: 50,
    borderRadius:10,
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
    color: "black",

  },
  
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,  
    alignItems: 'center',
    marginTop:15,
    width:"70%",
    justifyContent:"center",
    marginLeft:35
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
})