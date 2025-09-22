import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

import dayjs from "dayjs";
import { useEffect } from "react";

import SelectCity from "@/components/selectors/SelectCity";
import SelectCountry from "@/components/selectors/SelectCountry";
import { Picker } from "@react-native-picker/picker";
import Icon from "@react-native-vector-icons/material-design-icons";
import * as ImagePicker from "expo-image-picker";
import { ScrollView } from "react-native-gesture-handler";
import { Avatar, Button, HelperText } from "react-native-paper";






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
          placeholder="Select DOB"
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

  const editProfile = () => {
    const [gender, setGender] = useState("");
    const [dob, setDOB] = useState("");
    const [profile, setProfile] = useState<any>({ data: null, uri: null });
    const [handedness, setHandedness] = useState("right");
    const [footedness, setFootedness] = useState("left");
    const [errorMsg, setErrorMsg] = useState<ErrorMsg>({
      countryErr: "",
      cityErr: "",
      profileErr: "",
    });
  
    interface ErrorMsg {
      countryErr: string;
      cityErr: string;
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


    const PhysicalAttributes = () => {

      const renderCheckbox = (label: string, isChecked: boolean, onPress: () => void) => {
        return(

          <TouchableOpacity style={styles.checkboxRow} onPress={onPress}>
          <View style={[styles.checkbox, isChecked && styles.checked]} />
          <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
          )
      };
      return (
        <View>
         <View style={styles.optionRow} >
             {renderCheckbox("Right Handed", handedness === "right", () =>
              setHandedness("right")
            )}
            <Text style={styles.orText}>OR</Text>
            {renderCheckbox("Left Handed", handedness === "left", () =>
              setHandedness("left")
            )}
          </View>

       
          <View style={styles.optionRow}>
            {renderCheckbox("Right Footed", footedness === "right", () =>
              setFootedness("right")
            )}
            <Text style={styles.orText}>OR</Text>
            {renderCheckbox("Left Footed", footedness === "left", () =>
              setFootedness("left")
            )}
          </View>
          </View>
      )
    }
    // interface Props {
    //   setFormattedDOB: any;
    //   errorMsg?: string;
    // }
    
  
    return (
       <ScrollView
     
      showsVerticalScrollIndicator={false}
    >
     <View style={styles.container}>
     <View >
        <View
          style={{
            // width: "100%",
            borderColor: "black",
            padding: 10,
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
            borderRadius: 10,
          width:270
          }}
        >
          {" "}
          <Text style={styles.basic}>basic information</Text>
          <Text style={styles.displayname}>Display Name</Text>
          <TextInput
            style={styles.textinput}
            //  onChangeText={(e)=>setValue(e)}
            onChangeText={(e) => console.log(e)}
          />
          <Text style={styles.displayname}>Full Name</Text>
          <TextInput
            placeholder="Enter Your Name"
            style={styles.textinput}
            //  onChangeText={(e)=>setValue1(e)}
            onChangeText={(e) => console.log(e)}
          />
          <Text style={styles.displayname}>Date Of Birth</Text>
          <View style={styles.textinput}>
            <DatePickerInput
              setFormattedDOB={setDOB}
              errorMsg={""}
            />
          </View>
         
          <Text style={styles.displayname}>Gender</Text>
          <View style={styles.textinput}>
            <Picker
              selectedValue={gender}
              onValueChange={(itemValue) => setGender(itemValue)}
            >
              <Picker.Item label="  Select Gender" value="Select Gender" />
              <Picker.Item label="Male" value="male" />
              <Picker.Item label="Female" value="female" />
            </Picker>
          </View>
        
          <Text style={styles.displayname}>Country</Text>
          <View style={styles.textinput}>
            <SelectCountry errorMsg={errorMsg.countryErr} />
          </View>
          <Text style={styles.displayname}>City</Text>
          <View style={styles.textinput}>
            <SelectCity errorMsg={errorMsg.cityErr} />
          </View>
          <View
            style={{
              margin: 10,

              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <TouchableOpacity onPress={pickImage} >
              {profile?.uri ? 
              (
                <Avatar.Image size={100} source={{ uri: profile.uri }} />
              ) :    ( <Avatar.Icon size={100} icon="account" /> )
              }
            </TouchableOpacity>

            <TouchableOpacity onPress={pickImage}>
              <Text
                style={{
                  color: "white",
                  fontSize: 16,
                  fontWeight: "bold",
                  marginTop: 10,
                  // marginBottom: 10,
                  backgroundColor: "#0088EA",
                  width: "75%",
                  borderRadius: 20,
                  padding: 5
                
                }}
              >
                Upload Profile Picture
              </Text>
            </TouchableOpacity>

            {errorMsg.profileErr !== "" && (
              <HelperText type="error" visible={errorMsg.profileErr !== ""}>
                {errorMsg.profileErr}
              </HelperText>
            )}
          </View>
        </View>

      
        <View
          style={{
            width: 270,
            borderColor: "black",
            alignItems:"center",
            justifyContent:"center",
            padding: 10,
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
            borderRadius: 10,
            marginTop : 10
          }}
        >
          <Text style={styles.basic}>Physical Attributes</Text>
          <View style={{
            flexDirection: 'row',
          }}>
            <Text style={styles.secondHW}>Height</Text>
            <TextInput placeholder=" " style={styles.secondtextinput}
                        onChangeText={(e) => console.log(e)}
                        ></TextInput>
            <Text style={styles.secondHW}>Weight</Text>
            <TextInput placeholder=" "style={styles.secondtextinput}      
                   onChangeText={(e) => console.log(e)}
></TextInput>
          </View>

            <View style={{
              flexDirection: 'row',
              marginTop:10,
              // marginLeft:20,
              // marginRight:20

            }}>

            <PhysicalAttributes
             handedness={handedness}
              setHandedness={setHandedness}
               footedness={footedness}
               setFootedness={setFootedness}
                  />
         </View>
       
        </View>

        <View
          style={{
            width: 270,
            borderColor: "black",
            alignItems:"center",
            justifyContent:"center",
            padding: 10,
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
            borderRadius: 10,
            marginTop : 10
          }}
          >
          <Text style={styles.basic}>Contact information</Text>

            
              <Text style={styles.thirdinput}>Phone Number  <Icon name="lock" size={20} color="#000" /><Text style={{
                fontSize: 10,
              }}>(Privet Number)</Text></Text> 
              <TextInput placeholder="+9100000 00000" style={styles.textinput}
                          onChangeText={(e) => console.log(e)} />

          <Text style={styles.thirdinput} >Email Address</Text>
          {/* <Button title="OTP"/> */}
          <View
           style ={{
          //    
          flexDirection:"row",
          justifyContent:"flex-start",
          gap:10

          }}
          >
          <TextInput
            placeholder="******@gmail.com"
           style={{
             width:'70%',
            borderColor: "gray",
            borderRadius: 10,
            fontSize: 18,
            height: 50,
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
            marginBottom: 10,
           
           }}
            onChangeText={(e) => console.log(e)}
            />


            <TouchableOpacity 
            style={{
              backgroundColor: "#0088EA",
              borderRadius: 10,
              height: 50,
              marginBottom: 10,
              width:60
              
            }}>
              <Text   style={{
                  color: "white",
                  fontSize: 16,
                  fontWeight: "bold",
                  marginTop: 8,
                  // marginBottom: 10,
                  backgroundColor: "#0088EA",
                  width: "75%",
                  borderRadius: 20,
                  padding: 8,
                  alignContent:"center",
                  justifyContent:"center",
                  marginLeft:7
                  
                
                }}>OTP</Text>
            </TouchableOpacity>
            </View>
            <Text   style={styles.thirdinput}>Add Public Phone Number</Text>
                <Text 
                style={{
                  fontSize: 8,
                  color: "#000000",
                  fontWeight:500,
                  marginBottom:10,
                  // marginRight:100,
                  width:"100%" 
                   }}>This number will be shown to everyone so they can contact you.</Text>
          
          <View
           style ={{
          //    
          flexDirection:"row",
          justifyContent:"flex-start",
          gap:10

          }}
          >
          <TextInput
            placeholder="+91 00000 00000"
           style={{
             width:'70%',
            borderColor: "gray",
            borderRadius: 10,
            fontSize: 18,
            height: 50,
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
            marginBottom: 10,
           
           }}
            onChangeText={(e) => console.log(e)}
            />


            <TouchableOpacity 
            style={{
              backgroundColor: "#0088EA",
              borderRadius: 10,
              height: 50,
              marginBottom: 10,
              width:60
              
            }}>
              <Text   style={{
                  color: "white",
                  fontSize: 16,
                  fontWeight: "bold",
                  marginTop: 8,
                  // marginBottom: 10,
                  backgroundColor: "#0088EA",
                  width: "75%",
                  borderRadius: 20,
                  padding: 8,
                  alignContent:"center",
                  justifyContent:"center",
                  marginLeft:7
                  
                
                }}>OTP</Text>
            </TouchableOpacity>

            </View>
            <Text style={styles.thirdinput} > Add Facebook Acount</Text>

            <View style={styles.inputWrapper}>
    <Icon name="facebook" size={30} color="#3b5998" style={styles.icon} />
    <TextInput
      style={styles.input}
      placeholder=" Username"
    />
  </View>

            <Text style={styles.thirdinput} > Add Instagram Acount</Text>
            <View style={styles.inputWrapper}>
    <Icon name="instagram" size={30} color="#C13584" style={styles.icon} />
    <TextInput
      style={styles.input}
      placeholder=" Username"
    />
  </View>

            <Text style={styles.thirdinput} > Add Twitter Acount</Text>
            <View style={styles.inputWrapper}>
    <Icon name="twitter" size={30} color="#1DA1F2" style={styles.icon} />
    <TextInput
      style={styles.input}
      placeholder=" Username"
    />
  </View>
<View style={{
  flexDirection:"row",
  gap:5,
justifyContent:"flex-end" ,
marginTop:10 // padding:10
  }}>
  <TouchableOpacity style={styles.lastbutton}>
      <Text style={styles.text}>Cancel</Text>
    </TouchableOpacity> 
    <TouchableOpacity style={{
      backgroundColor:"#007BFF",
      // borderWidth: 1,
      // borderColor: '#007BFF', // Bootstrap blue
      borderRadius: 25,       // rounded
      paddingVertical: 10,
      paddingHorizontal: 20,
   
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <Text 
      style={{
        fontWeight: '600',
        color:"white",
      }}>Save Changes</Text>
    </TouchableOpacity>
 </View>


        </View>


      </View>
     </View>
    </ScrollView>

    );
  };

  
  export default editProfile;
  

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
    width:"100%"
  },
  textinput: {
    width: "100%",
    borderColor: "gray",
    borderRadius: 10,
    fontSize: 18,
    height: 50,
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
    marginBottom: 10,
    paddingHorizontal: 10,
    // justifyContent:"flex-start"
  },
  basic: {
    width: "100%",
    height: 40,
    // paddingVertical:10,
    fontSize: 22,
    fontWeight: 700,
  },
  displayname: {
    height: 30,
    // paddingVertical:20,
    fontWeight: 500,
    width: "80%",
    fontSize: 15,
    
  },
  scrollView: {
    width: "80%",
    padding: 10,
    borderRadius: 10,
  },
  secondtextinput: {
    width: 50,
    height: 40,
    borderColor: "gray",
    // padding: 10,
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
    borderRadius: 10,
    marginTop: 20,
  },
  secondHW: {
    color: "black",
    fontSize: 16,
    fontWeight: "500",
    marginBottom:10
  },
  label: {
    fontSize: 14,
  },
  orText: {
    marginHorizontal: 8,
    fontWeight: "bold",
  },
  checked: {
    backgroundColor: "#007bff",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#007bff",
    marginRight: 5,
    borderRadius: 3,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 5,
  },

  optionRow: { flexDirection: "row", alignItems: "center", marginTop: 10 ,marginBottom:20},
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  subHeading: { marginTop: 20, fontWeight: "600" },
  heading: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  uploadButton: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    backgroundColor: "#0088EA",
    width: "75%",
    borderRadius: 20,
    padding: 10,
    textAlign: "center",
  },
  infoSection: {
    borderColor: "black",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
  thirdinput:
  {
    fontSize: 16,
    color: "#000000",
    fontWeight:500,
    marginBottom:10,
    // marginRight:100,
    width:"100%"
  },
  // icon: {
  //   marginRight: 10,
  // },
  inputWrapper: {
    position: 'relative',
    width: '100%',
    height: 40,
    justifyContent: 'center',
    
    marginBottom:10,


  },
  icon: {
    position: 'absolute',
    left: 5,
    zIndex: 1,
    marginRight:5
  },
  input: {
    // width: '100%',

    height: 50,
    paddingLeft: 45, // space for the icon
    // borderColor: '#ccc',
    // borderWidth: 1,
    borderRadius: 10,
    // backgroundColor: '#fff',
    boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
    fontSize:16,
    // marginBottom:10,
    
    
  },
  lastbutton: {
    borderWidth: 1,
    borderColor: '#007BFF', // Bootstrap blue
    borderRadius: 25,       // rounded
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'translate', // outlined
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#007BFF',
    fontWeight: '600',
  },
});


