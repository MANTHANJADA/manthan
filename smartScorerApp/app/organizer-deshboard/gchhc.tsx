import SelectCountry from "@/components/selectors/SelectCountry";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { FlatList, ScrollView } from "react-native-gesture-handler";

import dayjs from "dayjs";
import { useEffect } from "react";

import { HelperText } from "react-native-paper";
import SelectCity from "@/components/selectors/SelectCity";
import * as ImagePicker from "expo-image-picker";
import { Avatar, Button } from "react-native-paper";

// export default function DatePickerInput({ setFormattedDOB, showPicker, setShowPicker }) {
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

const editprofile = () => {
  const [gender, setGender] = useState("");

  const [dob, setDOB] = useState("");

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
      base64: false, // set to true if you need base64
      quality: 1,
    });

    if (!result.canceled) {
      const asset = result.assets[0]; // newer versions of expo-image-picker return assets

      const metadata = {
        uri: asset.uri,
        width: asset.width,
        height: asset.height,
        type: asset.type,
        fileName: asset.fileName || "Unknown",
        fileSize: asset.fileSize || "Unknown",
      };

      setProfile(metadata);
      console.log("Image metadata:", metadata);
    }
  };

  interface Props {
    setFormattedDOB: any;
    errorMsg?: string;
  }
  const [profile, setProfile] = useState<any>({ data: null, url: null });

  return (
    <ScrollView
      style={
        {
          // borderWidth: 1,
        //   width:"100%"
        }
      }
      showsVerticalScrollIndicator={false}
    >
     <View style={styles.container}>
     <View >
        <View
          style={{
            width: "100%",
            borderColor: "black",
            padding: 10,
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
            borderRadius: 10,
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
              // placeholder="Select your date of birth"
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
          {/* <TextInput style={styles.textinput}

    //  onChangeText={(e)=>setValue1(e)}
     onChangeText={(e)=>console.log(e)}
/>   */}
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
            <TouchableOpacity onPress={pickImage}>
              {profile?.uri ? (
                <Avatar.Image size={100} source={{ uri: profile.uri }} />
              ) : (
                <Avatar.Icon size={100} icon="account" />
              )}
            </TouchableOpacity>

            {/* <TouchableOpacity className="mt-4" onPress={uploadProfile}> */}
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
                {/* {" "} */}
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
            width: "250",
            borderColor: "black",
            alignItems:"center",
            justifyContent:"center",
            padding: 10,
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.2)",
            borderRadius: 10,
            marginTop : 10
          }}
        >
          <Text style={{fontSize : 24}}>information</Text>
        </View>
      </View>
     </View>
    </ScrollView>

  
  );
};
export default editprofile;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    width:"100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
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
});

        // <View>
        //   <View style={styles.optionRow}>
        //     {renderCheckbox("Right Handed", handedness === "right", () =>
        //       setHandedness("right")
        //     )}
        //     <Text style={styles.orText}>OR</Text>
        //     {renderCheckbox("Left Handed", handedness === "left", () =>
        //       setHandedness("left")
        //     )}
        //   </View>

       
        //   <View style={styles.optionRow}>
        //     {renderCheckbox("Right Footed", footedness === "right", () =>
        //       setFootedness("right")
        //     )}
        //     <Text style={styles.orText}>OR</Text>
        //     {renderCheckbox("Left Footed", footedness === "left", () =>
        //       setFootedness("left")
        //     )}
        //   </View>
        //   </View>

        