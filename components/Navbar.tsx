import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
// import { Drawer } from 'react-native-drawer-layout';
import { Avatar, Icon, IconButton } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
// import navbarLogo from '../assets/'
import api from "@/api";
import { setUser } from "@/reduxtoolkit/features/user/userSlice";
import { AppDispatch, RootState } from "@/reduxtoolkit/store";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Link } from "expo-router";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Navbar() {

    const dispatch = useDispatch<AppDispatch>();

    const user = useSelector((state: RootState) => state.user);

    const [open, setOpen] = useState(false);

    const [isLoggedIn, setIsLoggedIn] = useState<string | boolean | null>();

    //   const [user, setUser] = useState<any>({ loading: true });


    const navigation = useNavigation();

    const openDrawer = () => {
        navigation.dispatch(DrawerActions.openDrawer());
    };


    useEffect(() => {
        const checkLoginStatus = async () => {
            const userToken = await AsyncStorage.getItem('token');

            setIsLoggedIn(userToken);
            // if (!userToken) {
            //     // If no token, redirect to sign-in
            //     // router.push('/auth/signin')
            //     console.log('22 not');
            //     // return;
            // } else {
            //     console.log('line no 25', userToken);

            // }

            // console.log('line no 26', userToken);
        };

        checkLoginStatus();

        const checkSession = async () => {
            try {
                const res = await api.get("/check_session.php", {
                    withCredentials: true,
                });

                if (res.data.status_code === "200") {
                    // setUser((old :any) => {
                    //     return {
                    //         ...old,
                    //         loading: false,
                    //         isLoggedIn: true,
                    //         ...res.data.user,
                    //     };
                    // });
                    dispatch(
                        setUser({
                            loading: false,
                            isLoggedIn: true,
                            ...res.data.user,
                        })
                    )
                } else {
                    throw Error("Failed to validate session");
                }
            } catch (error) {
                setUser({ loading: false, isLoggedIn: false, refresh: 0 });
            } finally {
                setUser((old: any) => {
                    return { ...old, loading: false };
                });
            }
        };

        checkSession();

    }, []);

    return (

        <SafeAreaView className="bg-white shadow-xl pt-4 px-4 pb-2">

            {/* <DrawerDesign /> */}

            {/* <Drawer
                open={open}
                onOpen={() => setOpen(true)}
                onClose={() => setOpen(false)}
                renderDrawerContent={() => {
                    return <Text>Drawer content</Text>;
                }}
            >
                <TouchableOpacity onPress={() => setOpen((prevOpen) => !prevOpen)} style={{ flexGrow: 1, marginTop: 250 }}>
                    <Text>
                        {`${open ? 'Close' : 'Open'} drawer`}
                    </Text>
                </TouchableOpacity>
            </Drawer> */}

            <View className="flex-row items-center justify-between">

                <View className="flex-row items-center gap-3">
                    <Avatar.Image size={30} source={require('../assets/images/navbarLogo.png')} />
                    <Text className="text-2xl font-semibold color-[#0088EA]">SMARTSCORER</Text>
                </View>

                <View className="flex-row items-center gap-3">
                    <IconButton
                        icon="magnify"
                        iconColor="#0088EA"
                        size={25}
                        style={{ margin: 0 }}
                        onPress={() => console.log('Pressed')}
                    />

                    {
                        !isLoggedIn ? (
                            <TouchableOpacity>
                                <Link href="/auth/signin">
                                    <Icon
                                        source="account-circle"
                                        color="#0088EA"
                                        size={38}
                                    />
                                </Link>
                            </TouchableOpacity>
                        ) : (
                            <TouchableOpacity onPress={openDrawer}>
                                <Avatar.Image size={32} source={{ uri: user?.userProfile }} />
                            </TouchableOpacity>
                        )
                    }

                    {/* <TouchableOpacity onPress={() => setOpen((prevOpen) => !prevOpen)}> */}

                </View>

            </View>
        </SafeAreaView>
    )
}