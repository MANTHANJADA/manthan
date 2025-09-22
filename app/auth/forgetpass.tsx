import api from "@/api";
// import SnackBar from "@/components/SnackBar";
import SelectCountry from "@/components/selectors/SelectCountry";
import SnackBar from "@/components/SnackBar";
import TextField from "@/components/TextField";
import { RootState } from "@/reduxtoolkit/store";
import { useNavigation } from "expo-router";
import { useLayoutEffect, useState } from "react";
import { ImageBackground, Text, TouchableOpacity, View } from "react-native";
import { Button, HelperText, TextInput } from "react-native-paper";
import { useSelector } from "react-redux";
import signInBg from '../../assets/images/signInBg.jpg';

export default function forgetPass() {

    const selectedCountry = useSelector((state: RootState) => state.selectCountry);

    const navigation = useNavigation();


    interface Error {
        phoneNumberErr: string,
        loginnewPasswordErr: string
    }

    const [error, setError] = useState<Error>({
        phoneNumberErr: '',
        loginnewPasswordErr: ''
    });

    // Snackbar states
    const [snackbarVisible, setSnackbarVisible] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarType, setSnackbarType] = useState(""); // "error" or "success"

    const showSnackbar = (message: string, type = "") => {
        setSnackbarMessage(message);
        setSnackbarType(type);
        setSnackbarVisible(true);
    };

    useLayoutEffect(() => {
        navigation.setOptions({ title: 'Sign In' });
    }, []);


    interface ErrorMsg {
        countryErr: string,
        phoneNumberErr: string,
        otpErr: string,
        newPasswordErr: string,
        confirmPasswordErr: string
    }

    const [errorMsg, setErrorMsg] = useState<ErrorMsg>({
        countryErr: '',
        phoneNumberErr: '',
        otpErr: '',
        newPasswordErr: '',
        confirmPasswordErr: ''
    });


    const [phoneNumber, setPhoneNumber] = useState("");
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [forgetPassContinueBtn, setForgetPassContinueBtn] = useState(false);
    const [showOtherForgetDetails, setShowOtherForgetDetails] = useState(false);


    const [showPassword, setShowPassword] = useState(false);
    const [confirmShowPassword, setConfirmShowPassword] = useState(false);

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
                isForget: true
            });

            if (res.data?.status_code == 200) {
                // setOtpNotSent(false);
                setForgetPassContinueBtn(true);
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
                isForget: true
            });

            console.log(res);

            if (res?.data?.status_code == 200) {
                setShowOtherForgetDetails(true);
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

    async function forgetPassword() {


        if (newPassword != confirmPassword) {
            // enqueueSnackbar("Password does not match.", { variant: "error" });
            setErrorMsg(old => ({
                ...old,
                newPasswordErr: "Password does not match."
            }))
            return false;
        }

        if (newPassword.trim().length < 8) {
            // enqueueSnackbar("Enter Atleast 8 character.", { variant: "error" });
            setErrorMsg(old => ({
                ...old,
                newPasswordErr: "Enter Atleast 8 character."
            }))
            return false;
        }

        const res = await api.post('/forgotpass.php', {
            mobileNo: "+" + selectedCountry.phonecode + phoneNumber,
            password: newPassword
        })

        console.log(res);

        if (res?.data?.status_code == 200) {
            // enqueueSnackbar("New Password Created Successfully.", { variant: "success" });
            showSnackbar("New Password Created Successfully.", "success");

        } else {
            // enqueueSnackbar(res?.data?.message, { variant: "error" });
            showSnackbar(res?.data?.message,  "error");
        }

    }

    return (
        <ImageBackground className="flex-1" source={signInBg} resizeMode="repeat">
            <View className="flex-1 justify-center items-center">
                <View className="justify-center items-center py-6 w-[95%] rounded-[1rem] bg-white">
                    <View className="w-full p-[1.5rem] justify-center items-center gap-8">
                        <View className="w-full gap-4">

                            <Text className="text-3xl text-center">FORGET PASSWORD</Text>

                            {
                                !showOtherForgetDetails && (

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
                                            forgetPassContinueBtn && (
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
                                                        CONTINUE
                                                    </Button>
                                                </View>
                                            )
                                        }

                                    </View>
                                )
                            }


                            {
                                showOtherForgetDetails && (

                                    <View className="gap-4">

                                        <TextField
                                            placeholder="Password"
                                            value={newPassword}
                                            onChangeText={setNewPassword}
                                            errorMsg={errorMsg.newPasswordErr}
                                            left="lock"
                                            right={showPassword ? 'eye-off' : 'eye'}
                                            secureTextEntry={!showPassword}
                                            showPassword={showPassword}
                                            onRightIconClick={() => setShowPassword(!showPassword)}
                                        />

                                        <TextField
                                            placeholder="Password"
                                            value={confirmPassword}
                                            onChangeText={setConfirmPassword}
                                            errorMsg={errorMsg.confirmPasswordErr}
                                            left="lock"
                                            right={confirmShowPassword ? 'eye-off' : 'eye'}
                                            secureTextEntry={!confirmShowPassword}
                                            showPassword={confirmShowPassword}
                                            onRightIconClick={() => setConfirmShowPassword(!confirmShowPassword)}
                                        />

                                        <Button className="mt-2" mode="contained" onPress={forgetPassword}>
                                            FORGET PASSWORD
                                        </Button>

                                    </View>
                                )
                            }


                            {/* <View className="w-full">

                                <TextField
                                    placeholder="Password"
                                    value={loginPassword}
                                    onChangeText={setLoginPassword}
                                    errorMsg={error.loginnewPasswordErr}
                                    left="lock"
                                    secureTextEntry={true}
                                />

                                <View className="w-full items-end mt-3">
                                    <Link href={'/auth/forgetpass'} className="w-ful">
                                        <Text className="w-full color-[#008cf0]">Forget Password?</Text>
                                    </Link>
                                </View>

                            </View> */}


                            {/* <Button className="mt-2" mode="contained" onPress={() => {
                                if (!phoneNumber) {
                                    showSnackbar("Please enter phone number", "error");
                                    return;
                                }
                                if (loginPassword.length < 8) {
                                    showSnackbar("Password must be at least 8 characters", "error");
                                    return;
                                }
                                showSnackbar("Logging in...", "success");
                            }}>
                                Sign In
                            </Button> */}

                            {/* <Button className="mt-2" mode="contained" onPress={signInFunc}>
                                Sign In
                            </Button> */}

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
