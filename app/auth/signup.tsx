// import SnackBar from "@/components/SnackBar";
import api from "@/api";
import DatePickerInput from "@/components/DatePickerInput";
import SelectCity from "@/components/selectors/SelectCity";
import SelectCountry from "@/components/selectors/SelectCountry";
import SnackBar from "@/components/SnackBar";
import TextField from "@/components/TextField";
import { RootState } from "@/reduxtoolkit/store";
import dayjs from 'dayjs';
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from "expo-router";
import { useEffect, useLayoutEffect, useState } from "react";
import { ImageBackground, Text, TouchableOpacity, View } from "react-native";
import { Avatar, Button, HelperText, TextInput } from "react-native-paper";
import { useSelector } from "react-redux";
import signInBg from '../../assets/images/signInBg.jpg';

export default function signIn() {

    const selectedCountry = useSelector((state: RootState) => state.selectCountry);
    const city = useSelector((state: RootState) => state.selectCity);

    const navigation = useNavigation();

    // const uploadProfile = async () => {
    //     const formData = new FormData();

    //     if (profile?.data) {
    //         formData.append("profile", {
    //             uri: profile.data.uri,
    //             name: profile.data.name,
    //             type: profile.data.type,
    //         });
    //     }

    //     // Just to test:
    //     console.log("Uploading", formData);

    //     // Now you can use fetch or axios to POST formData
    // };

    // const pickImage = async () => {
    //     const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    //     if (!permission.granted) {
    //         alert('Permission is required to access media library.');
    //         return;
    //     }

    //     const result = await ImagePicker.launchImageLibraryAsync({
    //         mediaTypes: ImagePicker.MediaTypeOptions.Images,
    //         quality: 1,
    //         allowsEditing: true,
    //         aspect: [1, 1],
    //     });

    //     if (!result.canceled) {
    //         const asset = result.assets[0];

    //         const imageData = {
    //             uri: asset.uri,
    //             name: asset.fileName || 'profile.jpg',
    //             type: asset.type || 'image/jpeg',
    //         };

    //         setProfile({
    //             data: imageData,
    //             url: asset.uri,
    //         });
    //     }
    // };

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
                fileName: asset.fileName || 'Unknown',
                fileSize: asset.fileSize || 'Unknown',
            };

            setProfile(metadata);
            console.log('Image metadata:', metadata);
        }
    };

    interface Error {
        phoneNumberErr: string,
        loginPasswordErr: string
    }

    const [error, setError] = useState<Error>({
        phoneNumberErr: '',
        loginPasswordErr: ''
    });

    // Snackbar states
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarType, setSnackbarType] = useState(""); // "error" or "success"

    const showSnackbar = (message: string, type = "") => {
        setSnackbarMessage(message);
        setSnackbarType(type);
        setSnackbarVisible(true);
        console.log('called');
    };

    useLayoutEffect(() => {
        navigation.setOptions({ title: 'Sign Up' });
    }, []);


    interface ErrorMsg {
        profileErr: string,
        countryErr: string,
        phoneNumberErr: string,
        otpErr: string,
        passwordErr: string,
        nameErr: string,
        emailErr: string,
        cityErr: string,
        formattedDOBErr: string,
    }

    const [errorMsg, setErrorMsg] = useState<ErrorMsg>({
        profileErr: '',
        countryErr: '',
        phoneNumberErr: '',
        otpErr: '',
        passwordErr: '',
        nameErr: '',
        emailErr: '',
        cityErr: '',
        formattedDOBErr: '',
    });



    const [date, setDate] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);
    const [formattedDOB, setFormattedDOB] = useState("");

    const [phoneNumber, setPhoneNumber] = useState("");
    const [otp, setOtp] = useState('');

    const [profile, setProfile] = useState<any>({ data: null, url: null });
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    // const [city, setCity] = useState(null);
    const [DOB, setDOB] = useState(dayjs().add(2, "years"));
    const [showOtpAndSignBtn, setShowOtpAndSignBtn] = useState(false);
    const [showOtherDetails, setShowOtherDetails] = useState(false);


    const [showPassword, setShowPassword] = useState(false);


    useEffect(() => {
        console.log(profile);
    }, [profile])

    // const handleChange = (event: any, selectedDate: any) => {
    //     // setShowPicker(Platform.OS === "ios");

    //     if (selectedDate) {
    //         const chosenDate = dayjs(selectedDate);

    //         const today = dayjs();
    //         const minDate = today.subtract(125, "year");

    //         // Validation
    //         if (
    //             !chosenDate.isBefore(today, "day") ||
    //             !chosenDate.isAfter(minDate, "day")
    //         ) {
    //             setErrorMsg("Enter valid date of birth");
    //             return;
    //         }

    //         setDate(selectedDate);
    //         setFormattedDOB(chosenDate.format("DD/MM/YYYY"));
    //         setErrorMsg(""); // Clear any errors
    //     }
    // };


    async function sendOTP() {

        if (!selectedCountry?.id) {
            // enqueueSnackbar("Please select country", { variant: "error" });
            setErrorMsg(old => ({
                ...old,
                countryErr: "Please select country."
            }))
            return false;
        }

        if (!phoneNumber) {
            // enqueueSnackbar("Please enter phone number", { variant: "error" });
            setErrorMsg(old => ({
                ...old,
                phoneNumberErr: "Please enter phone number."
            }))
            return false;
        }

        if (phoneNumber.length < 10 || phoneNumber.length >= 11) {
            // enqueueSnackbar("Phone number should be 10 digits long.", {
            //     variant: "error",
            // });
            setErrorMsg(old => ({
                ...old,
                phoneNumberErr: "Phone number should be 10 digits long."
            }))
            return false;
        }

        try {

            const res = await api.post("/signUp.php", {
                country: selectedCountry.name,
                mobileNumber: "+" + selectedCountry.phonecode + phoneNumber,
                isForget: false
            });

            if (res.data?.status_code == 200) {
                // setOtpNotSent(false);
                setShowOtpAndSignBtn(true);
                // enqueueSnackbar("OTP Sent to " + phoneNumber, { variant: "success" });
                showSnackbar("OTP Sent to " + phoneNumber, "success");
                return true;

            } else {
                // enqueueSnackbar("Something went wrong, OTP not sent.", {
                //     variant: "error",
                // });
                showSnackbar(res?.data?.message, "error");

                return false;
            }

        } catch (error) {
            // enqueueSnackbar("Something went wrong, OTP not sent.", {
            //     variant: "error",
            // });
            showSnackbar("Something went wrong, OTP not sent.", "error");
            console.error(error);
            return false;
        }
    }

    async function verifyOTP() {

        if (!otp || otp.length < 4) {
            // enqueueSnackbar("Please enter full OTP first", { variant: "error" });
            setErrorMsg(old => ({
                ...old,
                otpErr: "Please enter full OTP first."
            }))
            return;
        }

        try {
            const res = await api.post("/verifyOtp.php", {
                mobileNo: "+" + selectedCountry.phonecode + phoneNumber,
                userOtp: otp,
                isForget: false
            });

            console.log(res);

            if (res?.data?.status_code == 200) {
                setShowOtherDetails(true);
                // setShowOtherDetails(true);
                // localStorage.setItem("token", res?.data?.token);
                // }

                // if (res.data?.status_code == 200 && res.data?.situation != "update") {
                //     console.log(res);

                //     if (res?.data?.userData) {
                //         res?.data?.userData?.city &&
                //             setCity({ name: res.data.userData.city, id: Math.random() });
                //         res?.data?.userData?.userName && setName(res.data.userData.userName);
                //         res?.data?.userData?.profile &&
                //             setProfile({ data: res.data.userData.profile });
                //     }
                //     // setModalStepNo(2);
                //     return;
                // } else if (
                //     res.data?.status_code == 200 &&
                //     res.data?.situation == "update"
                // ) {
                //     setUser((old) => {
                //         return { ...old, refresh: (old.refresh += 1) };
                //     });

                //     // router.back();
                //     // setTimeout(() => {
                //     //   router.push("/dashboard/cricket/matches/my-matches");
                //     // }, 0);
            } else {
                // enqueueSnackbar("OTP is not valid", {
                //     variant: "error",
                // });
                showSnackbar("OTP is not valid.", "error");
            }

        } catch (error) {
            // enqueueSnackbar("Something went wrong, OTP not verified.", {
            //     variant: "error",
            // });
            showSnackbar("Something went wrong, OTP not verified.", "error");
            console.error(error);
        }
    }

    async function submitUserDetails() {

        if (password.length < 8) {
            // enqueueSnackbar("Please enter atleast 8 characters in password.", { variant: "error" });
            setErrorMsg(old => ({
                ...old,
                passwordErr: "Please enter atleast 8 characters in password."
            }))
            return;
        }

        if (name?.trim() == "") {
            // enqueueSnackbar("Please enter your name", { variant: "error" });
            setErrorMsg(old => ({
                ...old,
                nameErr: "Please enter your name."
            }))
            return;
        }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            // enqueueSnackbar("Please enter valid email", { variant: "error" });
            setErrorMsg(old => ({
                ...old,
                nameErr: "Please enter valid email."
            }))
            return;
        }

        if (!city || city.name == "") {
            // enqueueSnackbar("Please select city nearby you", { variant: "error" });
            setErrorMsg(old => ({
                ...old,
                cityErr: "Please select city nearby you."
            }))
            return;
        }

        // if (
        //     !DOB.isBefore(dayjs(), "day") ||
        //     !DOB.isAfter(dayjs().add(-125, "years"), "year")
        // ) {
        //     // enqueueSnackbar("Enter valid date of birth", { variant: "error" });
        //     return;
        // }


        const chosen = dayjs(formattedDOB);
        const today = dayjs();
        const minDOB = today.subtract(125, 'year');

        if (!chosen.isBefore(today, 'day')) {
            // setErrorMsg("DOB must be before today");
            setErrorMsg(old => ({
                ...old,
                formattedDOBErr: "Please select city nearby you."
            }))
            return;
        }

        if (!chosen.isAfter(minDOB, 'day')) {
            // setErrorMsg("Age must not be greater than 125 years");
            setErrorMsg(old => ({
                ...old,
                formattedDOBErr: "Age must not be greater than 125 years."
            }))
            return;
        }

        try {
            const formData = new FormData();
            // profile?.url && formData.append("profile", profile?.url);
            profile?.uri && formData.append("profile", profile);
            formData.append(
                "mobileNumber",
                "+" + selectedCountry.phonecode + phoneNumber
            );
            formData.append("password", password);
            formData.append("name", name);
            formData.append("email", email);
            formData.append(
                "address",
                JSON.stringify({
                    country: {
                        name: selectedCountry.name,
                        code: selectedCountry.iso2,
                        phoneCode: selectedCountry.phonecode,
                    },
                    city: { name: city.name },
                })
            );

            formattedDOB && formData.append("dob", formattedDOB);
            console.log(formData);

            const res = await api.post("/userInfo.php", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            console.log(res);

            if (res.data?.status_code == 200) {
                // setUser((old) => {
                //     return { ...old, refresh: (old.refresh += 1) };
                // });
                showSnackbar(res?.data?.message, "success");
                return;
            } else {
                showSnackbar(res?.data?.message, "error");
            }

            // enqueueSnackbar("Error while submitting, please try again", {
            //     variant: "error",
            // });

        } catch (error) {
            console.error(error);
            showSnackbar('Something went wrong. please try again.', "error");
            // enqueueSnackbar("Error while submitting, please try again", {
            //     variant: "error",
            // });
        }
    }

    return (
        <ImageBackground className="flex-1" source={signInBg} resizeMode="repeat">
            <View className="flex-1 justify-center items-center">
                <View className="justify-center items-center w-[95%] rounded-[1rem] bg-white">
                    <View className="w-full p-[1.5rem] justify-center items-center gap-8">
                        <View className="w-full gap-4">

                            <Text className="text-3xl text-center">WELCOME</Text>

                            <View className="items-center">
                                <TouchableOpacity onPress={pickImage}>
                                    {profile?.uri ? (
                                        <Avatar.Image size={100} source={{ uri: profile.uri }} />
                                    ) : (
                                        <Avatar.Icon size={100} icon="account" />
                                    )}
                                </TouchableOpacity>

                                {/* <TouchableOpacity className="mt-4" onPress={uploadProfile}> */}
                                <TouchableOpacity className="mt-4" onPress={pickImage}>
                                    <Text style={{ color: '#0088EA' }}>Upload Profile Picture</Text>
                                </TouchableOpacity>

                                {
                                    errorMsg.profileErr !== '' &&
                                    (
                                        <HelperText type="error" visible={errorMsg.profileErr !== ''}>
                                            {errorMsg.profileErr}
                                        </HelperText>
                                    )
                                }

                            </View>

                            {
                                !showOtherDetails && (
                                    <View className="gap-4">

                                        <SelectCountry
                                            errorMsg={errorMsg.countryErr}
                                        />

                                        <View className="w-full rounded-lg bg-white">

                                            <View className="w-full flex-row">
                                                <TextInput
                                                    placeholder="Phone Number"
                                                    value={phoneNumber}
                                                    mode="flat"
                                                    keyboardType="phone-pad"
                                                    style={{ flex: 1, backgroundColor: 'transparent' }}
                                                    onChangeText={text => setPhoneNumber(text)}
                                                    left={
                                                        <TextInput.Icon
                                                            icon={() => (
                                                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                                    {/* <Text style={{ fontSize: 16, fontWeight: 'bold' }}>+91</Text> */}
                                                                    <Text style={{ fontSize: 16, fontWeight: 'bold' }}>+{selectedCountry?.phonecode}</Text>
                                                                </View>
                                                            )}
                                                        />
                                                    }
                                                />
                                                {/* <TouchableOpacity onPress={handleSendOtp}> */}
                                                <TouchableOpacity onPress={sendOTP} className="justify-center">
                                                    <Text style={{ color: '#1E90FF', fontWeight: 'bold', paddingHorizontal: 10 }}>
                                                        Send OTP
                                                    </Text>
                                                </TouchableOpacity>

                                            </View>


                                            {
                                                errorMsg.phoneNumberErr !== '' &&
                                                (
                                                    <HelperText type="error" visible={errorMsg.phoneNumberErr !== ''}>
                                                        {errorMsg.phoneNumberErr}
                                                    </HelperText>
                                                )
                                            }
                                        </View>

                                        {
                                            showOtpAndSignBtn && (
                                                <View className="gap-4">
                                                    <TextField
                                                        placeholder="Enter OTP"
                                                        value={otp}
                                                        onChangeText={setOtp}
                                                        errorMsg={errorMsg.otpErr}
                                                        keyboardType="phone-pad"
                                                    // left="lock"
                                                    />

                                                    {/* <Button className="mt-2" mode="contained" onPress={signInFunc}> */}
                                                    <Button className="mt-2" mode="contained" onPress={verifyOTP}>
                                                        Sign Up
                                                    </Button>
                                                </View>
                                            )
                                        }

                                    </View>
                                )
                            }

                            {
                                showOtherDetails && (
                                    <View className="gap-4">

                                        <TextField
                                            placeholder="Password"
                                            value={password}
                                            onChangeText={setPassword}
                                            errorMsg={errorMsg.passwordErr}
                                            left="lock"
                                            right={showPassword ? 'eye-off' : 'eye'}
                                            secureTextEntry={!showPassword}
                                            showPassword={showPassword}
                                            onRightIconClick={() => setShowPassword(!showPassword)}
                                        />

                                        <TextField
                                            placeholder="Your Name"
                                            value={name}
                                            onChangeText={setName}
                                            errorMsg={errorMsg.nameErr}
                                            left="account-circle"
                                        // secureTextEntry={false}
                                        />

                                        <TextField
                                            placeholder="Your Email"
                                            value={email}
                                            onChangeText={setEmail}
                                            errorMsg={errorMsg.emailErr}
                                            left="email"
                                        // secureTextEntry={true}
                                        />

                                        <SelectCity
                                            errorMsg={errorMsg.cityErr}
                                        />

                                        <DatePickerInput
                                            setFormattedDOB={setFormattedDOB}
                                            errorMsg={errorMsg.formattedDOBErr}
                                        />

                                        {/* <Button className="mt-2" mode="contained" onPress={signInFunc}> */}
                                        <Button className="mt-2" mode="contained" onPress={submitUserDetails}>
                                            NEXT
                                        </Button>

                                    </View>
                                )
                            }

                        </View>
                    </View>
                </View>
            </View>

            {/* 🔔 Snackbar component here */}

            {/* <Snackbar
                visible={snackbarVisible}
                onDismiss={() => setSnackbarVisible(false)}
                duration={3000}
                style={{ backgroundColor: snackbarType === "error" ? "red" : "green" }}
            >
                {snackbarMessage}
            </Snackbar> */}

            <SnackBar
                snackbarVisible={snackbarVisible}
                setSnackbarVisible={setSnackbarVisible}
                snackbarType={snackbarType}
                snackbarMessage={snackbarMessage}
            />

        </ImageBackground>
    );
}
