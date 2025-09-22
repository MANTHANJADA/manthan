import BallIndicator from '@/components/BallIndicator';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Image, ImageBackground, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Drawer } from 'react-native-drawer-layout';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Icon, IconButton } from 'react-native-paper';
import SettingsDrawer from './SettingsDrawer';

export default function ScorerPage() {
    const sheetRef = useRef<BottomSheet>(null);

    const snapPoints = useMemo(() => ["50%"], []);

    const handleOpen = useCallback(() => {
        sheetRef.current?.snapToIndex(1); // 👈 opens to 50%
    }, []);

    const handleSheetChange = useCallback((index) => {
        console.log("Bottom sheet index:", index);
        if (index === -1) {
            console.log("Bottom sheet closed");
        }
    }, []);

    const { id } = useLocalSearchParams();


    const [filterOpen, setFilterOpen] = useState(false);














    


    return (
        <GestureHandlerRootView>

            <Drawer
                open={filterOpen}
                onOpen={() => setFilterOpen(true)}
                onClose={() => setFilterOpen(false)}
                drawerPosition="right"
                drawerStyle={{ width: '80%' }}
                renderDrawerContent={() => (
                    <SettingsDrawer />
                )}
            >

                <ImageBackground
                    className='flex-1'
                    source={require('../../assets/images/cricketStadiumBackground.png')}
                    resizeMode="cover"
                >
                    <View className='flex-1 bg-[#00000063] px-3 pt-3 pb-4 items-center justify-between'>

                        <View className='items-center relativ w-full'>
                            <Text className='uppercase text-white text-xl'>AS TITANS</Text>
                            <Text className='uppercase text-white text-2xl font-semibold'>VS</Text>
                            <Text className='uppercase text-white text-xl'>Avadh Riders</Text>

                            <View className='absolute right-0 gap-2' style={{ top: 0 }}>

                                <IconButton
                                    icon="cog"
                                    iconColor='#ffffff'
                                    style={{ backgroundColor: '#0088EA', margin: 0 }}
                                    size={20}
                                    onPress={() => setFilterOpen(true)}
                                />

                                <IconButton
                                    icon="camera"
                                    iconColor='#ffffff'
                                    style={{ backgroundColor: '#0088EA', margin: 0 }}
                                    size={20}
                                    onPress={() => console.log('Pressed')}
                                />

                            </View>
                        </View>

                        <View className='items-center'>
                            <Text className='text-white text-lg font-semibold'>(0.5/2)</Text>
                            <View className='flex-row'>
                                {/* <Text className='text-white font-extrabold bg-red-50'
                            style={{
                                fontSize: 80,
                                lineHeight: 50, // Match fontSize
                                paddingTop: 0,
                                paddingBottom: 0,
                                marginTop: 0,
                                marginBottom: 0,
                                textAlignVertical: 'center',
                            }}
                        >
                            0
                        </Text>
                        <Text className='text-white' style={{ fontSize: 80 }}>/</Text>
                        <Text className='text-white font-extrabold' style={{ fontSize: 80 }}>123</Text> */}
                                <Text className='text-white font-extrabold' style={{ fontSize: 80, fontFamily: 'AbrilFatface', marginTop: -18, marginBottom: -10 }}>123/0</Text>

                            </View>

                            <View className='items-center gap-2'>
                                <Text className='text-white'>AS TITANS require 6 runs in 7 balls</Text>
                                <Text className='text-white'>Run rate 0.00</Text>
                            </View>

                        </View>

                        <View className='w-full gap-2'>

                            <View
                                className='w-full gap-2 py-2 px-3 pl-2 rounded-md'
                                style={{
                                    backgroundColor: "rgba(200, 80, 192, 0.5)",
                                }}
                            >

                                <View className='flex-row items-center justify-between'>
                                    <View className='flex-row items-center gap-2'>
                                        <Icon
                                            source="chevron-right"
                                            color={'#ffffff'}
                                            size={25}
                                        />
                                        <Text className='text-white uppercase'>DHARMIK P. PALADIya</Text>
                                    </View>
                                    <View className='flex-row items-center gap-1'>
                                        <Text className='text-white text-lg'>12</Text>
                                        <Text className='text-white text-sm'>(5)</Text>
                                    </View>
                                </View>

                                <View className='flex-row items-center justify-between'>
                                    <View className='flex-row items-center gap-2'>
                                        <Icon
                                            source="chevron-right"
                                            color={'#717171'}
                                            size={25}
                                        />
                                        <Text className='text-white uppercase'>BHAGVAT R. PALADIYA</Text>
                                    </View>
                                    <View className='flex-row items-center gap-1'>
                                        <Text className='text-white text-lg'>0</Text>
                                        <Text className='text-white text-sm'>(0)</Text>
                                    </View>
                                </View>

                            </View>

                            <View
                                className='w-full gap-2 py-2 px-3 rounded-md'
                                style={{
                                    backgroundColor: "rgba(48, 207, 208, 0.4)",
                                }}
                            >

                                <View className='flex-row items-center justify-between'>
                                    <View className='flex-row items-center gap-2'>
                                        <Icon
                                            source="tennis-ball"
                                            color={'#ffffff'}
                                            size={25}
                                        />
                                        <Text className='text-white uppercase'>JAY B. HIRPARA</Text>
                                    </View>
                                    <View className='flex-row items-center gap-1'>
                                        <Text className='text-white text-lg'>0-0</Text>
                                        <Text className='text-white text-sm'>(0.5)</Text>
                                    </View>
                                </View>


                                <ScrollView horizontal showsHorizontalScrollIndicator={false}  >
                                    <View className='flex-row gap-2 items-center'>

                                        {/* {data?.partnership &&
                                    data?.partnership?.map((item, i) => {

                                        return (
                                            <BallIndicator
                                                key={i}
                                                ball={{
                                                    deliveryType: item?.deliveryType,
                                                    totalRuns: item?.runs,
                                                }}
                                                isLastBall={item?.lastBall}
                                                sizeStyle={{ height : 31, width : 31 }}
                                            />
                                        );
                                    })} */}

                                        <BallIndicator
                                            ball={{
                                                deliveryType: 'fair',
                                                totalRuns: 1,
                                            }}
                                            isLastBall={false}
                                            sizeStyle={{ height: 31, width: 31 }}
                                        />

                                        <BallIndicator
                                            ball={{
                                                deliveryType: 'fair',
                                                totalRuns: 1,
                                            }}
                                            isLastBall={false}
                                            sizeStyle={{ height: 31, width: 31 }}
                                        />

                                    </View>

                                </ScrollView>

                            </View>

                            <View
                                className='bg-white rounded-md'
                            >

                                <View
                                    className='w-full flex-row'
                                    style={{
                                        borderColor: '#99999999',
                                        borderBottomWidth: 1
                                    }}
                                >


                                    <TouchableOpacity
                                        className='h-24 flex-1 items-center justify-center'
                                        style={{
                                            borderColor: '#99999999',
                                            borderRightWidth: 1
                                        }}
                                    >
                                        <Text className='text-xl'>0</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        className='h-24 flex-1 items-center justify-center'
                                        style={{
                                            borderColor: '#99999999',
                                            borderRightWidth: 1
                                        }}
                                    >
                                        <Text className='text-xl'>1</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        className='h-24 flex-1 items-center justify-center'
                                        style={{
                                            borderColor: '#99999999',
                                            borderRightWidth: 1
                                        }}
                                    >
                                        <Text className='text-xl'>2</Text>
                                    </TouchableOpacity>

                                    <View className='h-24 flex-1 items-center justify-center'>

                                        <TouchableOpacity
                                            className='w-full flex-1 h-10 items-center justify-center'
                                            style={{
                                                borderColor: '#99999999',
                                                borderBottomWidth: 1
                                            }}
                                        >
                                            <Text className='text-xl font-semibold color-[#ff9900]'>UNDO</Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            className='flex-1 h-10 items-center justify-center'
                                        >
                                            <Text className='text-xl font-semibold color-[#ff0000]'>OUT</Text>
                                        </TouchableOpacity>

                                    </View>

                                </View>

                                <View
                                    className='w-full flex-row'
                                    style={{
                                        borderColor: '#99999999',
                                        borderBottomWidth: 1
                                    }}
                                >

                                    <TouchableOpacity
                                        className='h-24 flex-1 items-center justify-center'
                                        style={{
                                            borderColor: '#99999999',
                                            borderRightWidth: 1
                                        }}
                                    >
                                        <Text className='text-xl'>3</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        className='h-24 flex-1 items-center justify-center'
                                        style={{
                                            borderColor: '#99999999',
                                            borderRightWidth: 1
                                        }}
                                    >
                                        <Text className='text-xl'>4</Text>
                                        <Text className='text-xl'>FOUR</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        className='h-24 flex-1 items-center justify-center'
                                        style={{
                                            borderColor: '#99999999',
                                            borderRightWidth: 1
                                        }}
                                    >
                                        <Text className='text-xl'>6</Text>
                                        <Text className='text-xl'>SIX</Text>
                                    </TouchableOpacity>

                                    <View className='h-24 flex-1 items-center justify-center'>

                                        <TouchableOpacity
                                            className='w-full flex-1 h-10 items-center justify-center'
                                        >
                                            <Text className='text-xl'>5,7</Text>
                                        </TouchableOpacity>

                                    </View>

                                </View>

                                <View
                                    className='w-full flex-row'
                                >

                                    <TouchableOpacity
                                        className='h-24 flex-1 items-center justify-center'
                                        style={{
                                            borderColor: '#99999999',
                                            borderRightWidth: 1
                                        }}
                                    >
                                        <Text className='text-xl'>WD</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        className='h-24 flex-1 items-center justify-center'
                                        style={{
                                            borderColor: '#99999999',
                                            borderRightWidth: 1
                                        }}
                                    >
                                        <Text className='text-xl'>NB</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        className='h-24 flex-1 items-center justify-center'
                                        style={{
                                            borderColor: '#99999999',
                                            borderRightWidth: 1
                                        }}
                                    >
                                        <Text className='text-xl'>BYE</Text>
                                    </TouchableOpacity>

                                    <View className='h-24 flex-1 items-center justify-center'>

                                        <TouchableOpacity
                                            className='w-full flex-1 h-10 items-center justify-center'
                                        >
                                            <Text className='text-xl'>LB</Text>
                                        </TouchableOpacity>

                                    </View>

                                </View>


                            </View>

                            <TouchableOpacity
                                className='w-full bg-white rounded-md'
                                onPress={handleOpen}
                            >

                                <View className='w-full flex-row items-center justify-center'>

                                    <Text className='font-semibold' style={{ marginRight: -1 }}>Show More</Text>
                                    <Icon
                                        source="chevron-up"
                                        color={'#000000'}
                                        size={25}
                                    />

                                </View>

                            </TouchableOpacity>

                            <BottomSheet
                                ref={sheetRef}
                                index={-1}
                                snapPoints={snapPoints}
                                enablePanDownToClose={true}
                                onChange={handleSheetChange}
                                style={{
                                    // borderWidth : 1,
                                    borderRadius: 5,
                                    boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px'
                                }}
                            >
                                <BottomSheetView className='flex-1'>

                                    <View className='py-2 px-4 items-center justify-center flex-1 gap-4'>

                                        <View className='flex-row gap-4'>

                                            <TouchableOpacity>
                                                <View
                                                    className='w-24 h-26 bg-[#0088ea22] px-1 pt-3 pb-1 items-center justify-between rounded-md'
                                                    style={{
                                                        borderColor: '#78B9E9',
                                                        borderWidth: 1
                                                    }}
                                                >
                                                    <Image
                                                        source={require('../../assets/icons/droppedCatch.png')}
                                                        style={{ width: 38, height: 36 }}
                                                    />
                                                    <Text className='text-sm text-center'>Dropped Catch</Text>
                                                </View>
                                            </TouchableOpacity>

                                            <TouchableOpacity>
                                                <View
                                                    className='w-24 h-26 bg-[#0088ea22] px-1 pt-3 pb-1 items-center justify-between rounded-md'
                                                    style={{
                                                        borderColor: '#78B9E9',
                                                        borderWidth: 1
                                                    }}
                                                >
                                                    <Image
                                                        source={require('../../assets/icons/runsSavedMissed.png')}
                                                        style={{ width: 46, height: 36 }}
                                                    />
                                                    <Text className='text-sm text-center'>Runs Saved/Missed</Text>
                                                </View>
                                            </TouchableOpacity>

                                            <TouchableOpacity>
                                                <View
                                                    className='w-24 h-26 bg-[#0088ea22] px-1 pt-3 pb-1 items-center justify-between rounded-md'
                                                    style={{
                                                        borderColor: '#78B9E9',
                                                        borderWidth: 1
                                                    }}
                                                >
                                                    <Image
                                                        source={require('../../assets/icons/changeKeeper.png')}
                                                        style={{ width: 48, height: 36 }}
                                                    />
                                                    <Text className='text-sm text-center'>Change Keeper</Text>
                                                </View>
                                            </TouchableOpacity>
                                        </View>

                                        <View className='flex-row gap-4'>

                                            <TouchableOpacity>
                                                <View
                                                    className='w-24 h-26 bg-[#0088ea22] px-1 pt-3 pb-1 items-center justify-between rounded-md'
                                                    style={{
                                                        borderColor: '#78B9E9',
                                                        borderWidth: 1
                                                    }}
                                                >
                                                    <Image
                                                        source={require('../../assets/icons/scorerIcon.png')}
                                                        style={{ width: 48, height: 36 }}
                                                    />
                                                    <Text className='text-sm text-center'>Full Scorecard</Text>
                                                </View>
                                            </TouchableOpacity>

                                            <TouchableOpacity>
                                                <View
                                                    className='w-24 h-26 bg-[#0088ea22] px-1 pt-3 pb-1 items-center justify-between rounded-md'
                                                    style={{
                                                        borderColor: '#78B9E9',
                                                        borderWidth: 1
                                                    }}
                                                >
                                                    <Image
                                                        source={require('../../assets/icons/changeTeam.png')}
                                                        style={{ width: 36, height: 36 }}
                                                    />
                                                    <Text className='text-sm text-center'>Change Team</Text>
                                                </View>
                                            </TouchableOpacity>

                                            <TouchableOpacity>
                                                <View
                                                    className='w-24 h-26 bg-[#0088ea22] px-1 pt-3 pb-1 items-center justify-between rounded-md gap-3'
                                                    style={{
                                                        borderColor: '#78B9E9',
                                                        borderWidth: 1
                                                    }}
                                                >
                                                    <Image
                                                        source={require('../../assets/icons/matchBreak.png')}
                                                        style={{ width: 38, height: 42 }}
                                                    />
                                                    <Text className='text-sm text-center'>Match Break</Text>
                                                </View>
                                            </TouchableOpacity>
                                        </View>

                                    </View>

                                </BottomSheetView>
                            </BottomSheet>


                        </View>

                    </View>
                </ImageBackground>

            </Drawer>
        </GestureHandlerRootView>
    );
}










// import React, { useRef, useState } from 'react';
// import {
//     Animated,
//     Button,
//     Dimensions,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View
// } from 'react-native';

// const SCREEN_WIDTH = Dimensions.get('window').width;

// const RightDrawer = () => {
//   const drawerAnim = useRef(new Animated.Value(SCREEN_WIDTH)).current; // starts off-screen
//   const [isDrawerOpen, setIsDrawerOpen] = useState(false);

//   const openDrawer = () => {
//     setIsDrawerOpen(true);
//     Animated.timing(drawerAnim, {
//       toValue: 0,
//       duration: 300,
//       useNativeDriver: true,
//     }).start();
//   };

//   const closeDrawer = () => {
//     Animated.timing(drawerAnim, {
//       toValue: SCREEN_WIDTH,
//       duration: 300,
//       useNativeDriver: true,
//     }).start(() => setIsDrawerOpen(false));
//   };

//   return (
//     <View style={styles.container}>
//       <Button title="Open Drawer" onPress={openDrawer} />

//       {isDrawerOpen && (
//         <TouchableOpacity style={styles.backdrop} onPress={closeDrawer} />
//       )}

//       <Animated.View
//         style={[
//           styles.drawer,
//           { transform: [{ translateX: drawerAnim }] },
//         ]}
//       >
//         <Text style={styles.drawerText}>This is the drawer 🔥</Text>
//         <Button title="Close" onPress={closeDrawer} />
//       </Animated.View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   backdrop: {
//     position: 'absolute',
//     top: 0,
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: 'rgba(0,0,0,0.3)',
//   },
//   drawer: {
//     position: 'absolute',
//     top: 0,
//     bottom: 0,
//     width: 300,
//     right: 0,
//     backgroundColor: '#fff',
//     padding: 20,
//     elevation: 10,
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowOffset: { width: -2, height: 0 },
//   },
//   drawerText: {
//     fontSize: 18,
//     marginBottom: 20,
//   },
// });

// export default RightDrawer;
