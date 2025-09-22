import api from "@/api";
// import SnackBar from "@/components/SnackBar";
import SnackBar from "@/components/SnackBar";
import TextField from "@/components/TextField";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link, router, useNavigation } from "expo-router";
import { useEffect, useLayoutEffect, useState } from "react";
import { ImageBackground, Text, View } from "react-native";
import { Button } from "react-native-paper";
import signInBg from '../../assets/images/signInBg.jpg';

export default function signIn() {
    const navigation = useNavigation();

    const [phoneNumber, setPhoneNumber] = useState("");
    const [loginPassword, setLoginPassword] = useState("");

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
    };

    useLayoutEffect(() => {
        navigation.setOptions({ title: 'Sign In' });
    }, []);

    useEffect(() => {
        const checkLoginStatus = async () => {
            const userToken = await AsyncStorage.getItem('token');
            if (userToken) {
                console.log('line no 53', userToken);
                router.push('/')
            }
        };
        checkLoginStatus();
    }, []);

    async function signInFunc() {

        setError({
            phoneNumberErr: '',
            loginPasswordErr: ''
        })

        if (!phoneNumber) {
            // enqueueSnackbar("Please enter phone number", { variant: "error" });
            setError(old => ({
                ...old,
                phoneNumberErr: 'Please enter phone number.'
            }))
            return false;
        }

        if (phoneNumber.length < 10 || phoneNumber.length >= 11) {
            // enqueueSnackbar("Phone number should be 10 digits long.", {
            //     variant: "error",
            // });
            setError(old => ({
                ...old,
                phoneNumberErr: 'Phone number should be 10 digits long.'
            }))
            return false;
        }

        if (loginPassword.length < 8) {
            // enqueueSnackbar("Please enter atleast 8 characters in password.", { variant: "error" });
            setError(old => ({
                ...old,
                loginPasswordErr: 'Please enter atleast 8 characters in password.'
            }))
            return;
        }

        try {
            const res = await api.post("/signIn.php", {
                mobileNo: phoneNumber,
                password: loginPassword,
            });

            console.log(res);

            if (res?.data?.status_code == 200) {
                showSnackbar("Login successfully.", "success");
                await AsyncStorage.setItem('token', res?.data?.token);
                console.log(res?.data?.token);
                router.push('/(drawer)/(tabs)');

                // localStorage.setItem("token", res?.data?.token);
                // setShowOtherDetails(true);
                // router.back();
                // setUser((old) => {
                //     return { ...old, refresh: (old.refresh += 1) };
                // });
            } else {
                showSnackbar(res?.data?.message, "error");
            }

        } catch (error) {
            showSnackbar("Something went wrong, OTP not verified.", "error");
            console.error(error);
        }
    }

    return (
        <ImageBackground className="flex-1" source={signInBg} resizeMode="repeat">
            <View className="flex-1 justify-center items-center">
                <View className="justify-center items-center h-[60%] w-[95%] rounded-[1rem] bg-white">
                    <View className="w-full p-[1.5rem] justify-center items-center gap-8">
                        <View className="w-full gap-4">

                            <Text className="text-3xl text-center">SIGN IN</Text>

                            <TextField
                                placeholder={"Phone Number"}
                                value={phoneNumber}
                                onChangeText={setPhoneNumber}
                                errorMsg={error.phoneNumberErr}
                                left={'phone'}
                                right=''
                                keyboardType="number-pad"
                            // secureTextEntry={false}
                            />

                            <View className="w-full">

                                <TextField
                                    placeholder="Password"
                                    value={loginPassword}
                                    onChangeText={setLoginPassword}
                                    errorMsg={error.loginPasswordErr}
                                    left="lock"
                                    secureTextEntry={true}
                                />

                                <View className="w-full items-end mt-3">
                                    <Link href={'/auth/forgetpass'} className="w-ful">
                                        <Text className="w-full color-[#008cf0]">Forget Password?</Text>
                                    </Link>
                                </View>

                            </View>


                            <View className="w-full items-end mt-3 flex-row justify-center gap-2">
                                <Text>Don't have account?</Text>
                                <Link href={'/auth/signup'}>
                                    <Text className="w-full color-[#008cf0]">Sign Up</Text>
                                </Link>
                            </View>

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

                            <Button className="mt-2" mode="contained" onPress={signInFunc}>
                                Sign In
                            </Button>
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
