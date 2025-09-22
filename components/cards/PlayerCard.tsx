import * as React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Avatar, Card } from 'react-native-paper';


export default function PlayerCard({
    isSelected,
    disabled,
    playerData,
    handleClick,
    nextSelection,
    addCaptain,
    addWK,
    addVC,
    addAdmin,
    isCaptain,
    isWK,
    isVC,
    isAdmin,
    extraDetails = false,
    selectionColors = { outline: "primary.main", bgcolor: "primary.o15" },
    href = "#",
}: any) {

    const getPlayerRole = () => {
        if (playerData?.playerRole) return playerData?.playerRole;
        else if (playerData?.battingStyle && playerData?.bowlingStyle)
            return playerData?.battingStyle + "\n" + playerData?.bowlingStyle;
        else if (playerData?.battingStyle) return playerData?.battingStyle;
        else if (playerData?.bowlingStyle) return playerData?.bowlingStyle;
        return "Role Not Specified";
    };

    const roleStr = () => {
        let str = [];
        if (isCaptain) str.push("C");
        if (isVC) str.push("VC");
        if (isWK) str.push("WK");
        if (isAdmin) str.push("AD");

        str = str.join(", ");
        return str ? " (" + str + ")" : "";
    };

    return (
        <Card
            style={{
                borderRadius: 6,
                backgroundColor: isSelected ? '#DDEFFC' : '#ffffff',
                borderColor: '#0088EA',
                borderWidth: isSelected ? 2 : 0
            }}
        >

            <View
                className='p-5 flex-row items-center gap-5'
            >
                <View className='relative'>
                    <Avatar.Image size={70} source={{ uri: playerData?.userProfile }} />
                    {
                        isSelected && (

                            <Avatar.Icon
                                size={70}
                                icon="check"
                                style={{
                                    position: 'absolute',
                                    backgroundColor: '#0088ea8f'
                                }}
                            />

                        )
                    }

                </View>
                <View className=''>
                    <View className='flex-row items-center'>
                        <Text className='capitalize text-xl font-semibold'>{playerData.userName}</Text>
                        <Text className='capitalize text-lg color-primary font-semibold'>{roleStr()}</Text>
                    </View>
                    <Text className='capitalize color-[#666692] leading-6'>{getPlayerRole()}</Text>
                </View>
            </View>

            {extraDetails && (
                <View className='px-5 pb-4 flex-row items-center gap-1'>

                    {playerData?.address?.city?.name && (
                        <Text className='bg-[#CCE7FB] color-[#693333] px-2 rounded-xl font-semibold' style={{ paddingVertical: 1 }}>{playerData?.address?.city?.name}</Text>
                    )}

                    {playerData?.createdAt && (
                        <Text className='bg-[#CCE7FB] color-[#693333] px-2 rounded-xl font-semibold' style={{ paddingVertical: 1 }}>{new Date(playerData?.createdAt).getFullYear()}</Text>
                    )}

                    {playerData?.battingStyle && (
                        <Text className='bg-[#CCE7FB] color-[#693333] px-2 rounded-xl font-semibold' style={{ paddingVertical: 1 }}>
                            {playerData?.battingStyle
                                .split(" ")
                                .map((word) => word[0])
                                .join("")}
                        </Text>
                    )}

                    {playerData?.bowlingStyle && (
                        <Text className='bg-[#CCE7FB] color-[#693333] px-2 rounded-xl font-semibold' style={{ paddingVertical: 1 }}>
                            {playerData?.bowlingStyle
                                .split(" ")
                                .map((word) => word[0])
                                .join("")
                                .toUpperCase()}
                        </Text>
                    )}

                </View>
            )}

            {nextSelection && (
                <View className='bg-white px-5 py-3 flex-row items-center gap-3'>

                    <TouchableOpacity
                        className='px-3 rounded-md min-w-12'
                        style={{
                            // backgroundColor: '#0088EA',
                            backgroundColor: isCaptain ? '#0088EA' : '#FFFFFF',
                            borderColor: '#0088EA',
                            borderWidth: 1,
                            paddingVertical: 1
                        }}
                        onPress={addCaptain}>
                        <Text
                            className='text-center text-lg font-semibold'
                            style={{
                                color: isCaptain ? '#ffffff' : '#0088EA',
                            }}
                        >
                            C
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        className='px-3 rounded-md min-w-12'
                        style={{
                            // backgroundColor: '#0088EA',
                            backgroundColor: isVC ? '#0088EA' : '#FFFFFF',
                            borderColor: '#0088EA',
                            borderWidth: 1,
                            paddingVertical: 1
                        }}
                        onPress={addVC}>
                        <Text
                            className='text-center text-lg font-semibold'
                            style={{
                                color: isVC ? '#ffffff' : '#0088EA',
                            }}
                        >
                            VC
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        className='px-3 rounded-md min-w-12'
                        style={{
                            // backgroundColor: '#0088EA',
                            backgroundColor: isWK ? '#0088EA' : '#FFFFFF',
                            borderColor: '#0088EA',
                            borderWidth: 1,
                            paddingVertical: 1
                        }}
                        onPress={addWK}>
                        <Text
                            className='text-center text-lg font-semibold'
                            style={{
                                color: isWK ? '#ffffff' : '#0088EA',
                            }}
                        >
                            WK
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        className='px-3 rounded-md min-w-12'
                        style={{
                            // backgroundColor: '#0088EA',
                            backgroundColor: isAdmin ? '#0088EA' : '#FFFFFF',
                            borderColor: '#0088EA',
                            borderWidth: 1,
                            paddingVertical: 1
                        }}
                        onPress={addAdmin}>
                        <Text
                            className='text-center text-lg font-semibold'
                            style={{
                                color: isAdmin ? '#ffffff' : '#0088EA',
                            }}
                        >
                            ADMIN
                        </Text>
                    </TouchableOpacity>

                </View>
            )}

        </Card>
    )
}